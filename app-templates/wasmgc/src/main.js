const result = document.getElementById('result');

async function boot() {
  const wasm = window.hummingos?.wasm;
  if (wasm && wasm.features && !wasm.features.gc) {
    result.textContent = 'This browser does not support WebAssembly GC. Use the default build of this application.';
    return;
  }
  const modulePath = ['..', 'wasm', 'app.mjs'].join('/');
  try {
    const generated = await import(modulePath);
    result.textContent = typeof generated.main === 'function' ? String(generated.main()) : 'WasmGC module loaded.';
  } catch (error) {
    result.textContent = `The WasmGC module is not built yet. Run "hmngc build" with a Kotlin/Wasm toolchain. (${error.message})`;
  }
}

void boot();
