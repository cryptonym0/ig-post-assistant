'use strict';

const brandFileStatus = document.getElementById('brand-file-status');
document.getElementById('save-brand-file').addEventListener('click', () => {
  const data = Object.fromEntries(brandFields.map(id => [id, document.getElementById(id).value]));
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'brand-defaults.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  brandFileStatus.textContent = 'Your brand defaults file is ready in your downloads.';
});

document.getElementById('load-brand-file').addEventListener('change', async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!data || Array.isArray(data) || typeof data !== 'object' ||
        !brandFields.every(id => typeof data[id] === 'string') ||
        !['short', 'reflective'].includes(data.style)) throw new Error('Invalid brand file');
    brandFields.forEach(id => {
      const field = document.getElementById(id);
      field.value = data[id];
      field.dispatchEvent(new Event('input', { bubbles: true }));
    });
    brandFileStatus.textContent = document.getElementById('save-status').textContent === 'SAVING UNAVAILABLE'
      ? 'Brand defaults loaded, but browser storage is unavailable.'
      : 'Brand defaults loaded and saved on this device.';
  } catch {
    brandFileStatus.textContent = 'Could not load that file. Choose a valid brand-defaults.json file.';
  } finally { input.value = ''; }
});
