#include <emscripten.h>
#include <sys/types.h>
#include <stddef.h>
#include <stdint.h>
#include <stdlib.h>
#include <fcntl.h>
#include <errno.h>
#include <signal.h>

EM_JS(void, nano_js_exit, (int code), {
  var hooks = Module['nanoHooks'];
  if (hooks && hooks.exit) hooks.exit(code);
});

static void nano_exit_handler(void) {
  nano_js_exit(0);
}

__attribute__((constructor)) static void nano_env_setup(void) {
  atexit(nano_exit_handler);
  setenv("TERM", "xterm-256color", 1);
  setenv("HOME", "/home/hummingbird", 1);
  setenv("USER", "hummingbird", 1);
  setenv("LOGNAME", "hummingbird", 1);
  setenv("LANG", "C.UTF-8", 1);
}

extern ssize_t __real_read(int fd, void *buf, size_t count);
extern ssize_t __real_write(int fd, const void *buf, size_t count);

EM_ASYNC_JS(int, nano_js_read_byte, (), {
  var hooks = Module['nanoHooks'];
  if (!hooks || !hooks.readByte) return -1;
  return await hooks.readByte();
});

EM_JS(int, nano_js_read_pending, (), {
  var hooks = Module['nanoHooks'];
  if (!hooks || !hooks.readPending) return -1;
  return hooks.readPending();
});

EM_JS(void, nano_js_write, (int fd, const char *buf, int len), {
  var hooks = Module['nanoHooks'];
  if (!hooks || !hooks.write || len <= 0) return;
  var bytes = HEAPU8.subarray(buf, buf + len);
  hooks.write(fd, bytes);
});

void nano_send_winch(void) {
  raise(SIGWINCH);
}

ssize_t __wrap_read(int fd, void *buf, size_t count) {
  if (fd != 0) return __real_read(fd, buf, count);
  if (count == 0) return 0;
  unsigned char *out = (unsigned char *)buf;
  size_t filled = 0;
  static int nano_burst = 0;
  int flags = fcntl(fd, F_GETFL);
  if ((flags >= 0 && (flags & O_NONBLOCK)) || nano_burst) {
    int next = nano_js_read_pending();
    if (next < 0) {
      if (nano_burst) nano_burst = 0;
      errno = EAGAIN;
      return -1;
    }
    out[filled++] = (unsigned char)next;
    nano_burst = 1;
  } else {
    int first = nano_js_read_byte();
    if (first == -2) {
      errno = EINTR;
      return -1;
    }
    if (first < 0) return 0;
    out[filled++] = (unsigned char)first;
    nano_burst = 1;
  }
  while (filled < count) {
    int next = nano_js_read_pending();
    if (next < 0) break;
    out[filled++] = (unsigned char)next;
  }
  return (ssize_t)filled;
}

ssize_t __wrap_write(int fd, const void *buf, size_t count) {
  if (fd == 1 || fd == 2) {
    if (count > 0) nano_js_write(fd, (const char *)buf, (int)count);
    return (ssize_t)count;
  }
  return __real_write(fd, buf, count);
}

int __wrap_isatty(int fd) {
  if (fd == 0 || fd == 1 || fd == 2) return 1;
  return 0;
}
