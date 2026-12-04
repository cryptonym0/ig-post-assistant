'use strict';
const $ = id => document.getElementById(id);
const brandFields = ['voice', 'style', 'values', 'sponsors', 'hashtags', 'avoid'];
const eventFields = ['event', 'location', 'result', 'date', 'notes', 'mentions', 'collaborators', 'photo-tags', 'post-time'];
const storageKey = 'runback-brand-v1';
let photos = [];
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  brandFields.forEach(id => { if (typeof saved[id] === 'string') $(id).value = saved[id]; });
} catch { $('save-status').textContent = 'SAVING UNAVAILABLE'; }
brandFields.forEach(id => $(id).addEventListener('input', () => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(brandFields.map(key => [key, $(key).value]))));
    $('save-status').textContent = 'SAVED ON THIS DEVICE';
  } catch { $('save-status').textContent = 'SAVING UNAVAILABLE'; }
}));
function renderPhotos() {
  $('photo-list').replaceChildren();
  photos.forEach((photo, index) => {
    const thumb = document.createElement('div'); thumb.className = 'thumb';
    const img = document.createElement('img'); img.src = photo.url; img.alt = photo.file.name;
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Remove ${photo.file.name}`);
    remove.addEventListener('click', () => { URL.revokeObjectURL(photo.url); photos.splice(index, 1); renderPhotos(); });
    thumb.append(img, remove); $('photo-list').append(thumb);
  });
  $('preview-photo').replaceChildren();
  if (photos.length) { const img = document.createElement('img'); img.src = photos[0].url; img.alt = 'First selected photo'; $('preview-photo').append(img); }
  else { const text = document.createElement('span'); text.textContent = 'YOUR PHOTOS GO HERE'; $('preview-photo').append(text); }
  $('preview-count').textContent = photos.length ? `${photos.length} PHOTO${photos.length === 1 ? '' : 'S'} SELECTED · FIRST SHOWN` : 'NO PHOTOS ADDED';
}
$('photos').addEventListener('change', e => {
  photos.push(...Array.from(e.target.files).filter(file => file.type.startsWith('image/')).map(file => ({file, url: URL.createObjectURL(file)})));
  e.target.value = ''; renderPhotos();
});
const value = id => $(id).value.trim();
function renderDetails() {
  const details = $('details'); details.replaceChildren();
  const time = value('post-time');
  const items = [['Location', value('location')], ['Photo tags', value('photo-tags')], ['Collaborators', value('collaborators')], ['Post time', time ? `${time.replace('T', ' ')} (your device time zone)` : 'Not selected']];
  items.forEach(([name, content]) => { const p = document.createElement('p'); const strong = document.createElement('strong'); strong.textContent = `${name}: `; p.append(strong, document.createTextNode(content || 'Not specified')); details.append(p); });
}
$('generate').addEventListener('click', () => {
  const event = value('event'); const result = value('result'); const notes = value('notes');
  const lines = [];
  if (event && result) lines.push(`${event} — ${result}.`);
  else if (event) lines.push(event);
  else if (result) lines.push(result);
  if (notes) lines.push(notes);
  if (value('style') === 'reflective' && (event || result || notes)) lines.push('Thanks to everyone who was part of it.');
  const mentions = [value('sponsors'), value('mentions')].filter(Boolean).join(' ');
  if (mentions) lines.push(`Thanks: ${mentions}`);
  if (value('hashtags')) lines.push(value('hashtags'));
  $('caption').value = lines.join('\n\n');
  renderDetails();
  $('copy-status').textContent = lines.length ? 'Draft built. Review the wording and handles before posting.' : 'Add event details or notes to build a draft.';
});
eventFields.forEach(id => $(id).addEventListener('input', renderDetails));
$('copy').addEventListener('click', async () => {
  if (!$('caption').value.trim()) { $('copy-status').textContent = 'Build or write a caption first.'; return; }
  try { await navigator.clipboard.writeText($('caption').value); $('copy-status').textContent = 'Caption copied.'; }
  catch { $('caption').focus(); $('caption').select(); $('copy-status').textContent = 'Select and copy the caption manually.'; }
});
