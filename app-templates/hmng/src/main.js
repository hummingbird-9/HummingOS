const api = window.hummingos;
const platform = document.getElementById('platform');
const saved = document.getElementById('saved');
const notifyButton = document.getElementById('notify');

if (api) {
  platform.textContent = `Running inside ${api.platform?.name ?? 'HummingOS'} as ${api.app?.name ?? 'an application'} (SDK v${api.sdkVersion ?? 1}).`;
} else {
  platform.textContent = 'Running outside HummingOS. The SDK APIs are optional outside the desktop.';
}

notifyButton.addEventListener('click', async () => {
  if (!api?.notifications) {
    notifyButton.textContent = 'Notifications need HummingOS';
    return;
  }
  const sent = await api.notifications.send('HMNG Starter', { body: 'This notification came from a packaged application.' });
  notifyButton.textContent = sent ? 'Notification sent' : 'Notifications are not allowed';
});

async function boot() {
  if (!api?.storage) return;
  const count = (await api.storage.get('launches')) ?? 0;
  await api.storage.set('launches', count + 1);
  saved.textContent = `This application has been opened ${count + 1} time${count === 0 ? '' : 's'} in this account.`;
}

void boot();
