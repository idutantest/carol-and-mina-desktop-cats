// Carol & Mina — Settings window. All changes go through deskpet.setSettings(patch);
// main validates, saves, and broadcasts the new settings back to every window.
(() => {
'use strict';
const api = window.deskpet || { onInit() {}, onSettings() {}, onSettingsSection() {}, setSettings() {} };
const BREEDS = window.PET_BREEDS || [];
const breedOf = id => BREEDS.find(b => b.id === id) || { id, nameEn: id, nameRo: id, traits: { energy: 1, vocal: 1, social: 1, size: 1 }, bioEn: '', bioRo: '' };

let S = { profiles: [], phrases: [], size: 1, chase: 'sometimes', sound: 'quiet', lang: 'en', quiet: 'off', accessory: 'none', battery: true, autostart: false, displayId: null };
let displays = [], version = '';
let selectedBreed = BREEDS.length > 2 ? BREEDS[2].id : 'carol';
let search = '', newName = '', newNameTouched = false;
let previewFrame = 0;

const T = {
  en: { title: 'Settings', myCats: 'My cats', addCat: 'Add a cat', general: 'General', phrases: 'Custom phrases',
    enabled: 'On screen', delete: 'Delete', confirmDelete: 'Remove %s from your desktop cats?', moveUp: 'Move up', moveDown: 'Move down',
    lastCat: 'At least one cat stays on screen.', maxCats: 'Maximum 12 cats.', search: 'Search breeds…', name: 'Name', add: 'Add cat',
    size: 'Size', small: 'Small', normal: 'Normal', large: 'Large', huge: 'Huge',
    sounds: 'Sounds (meows & purrs)', off: 'Off', quietS: 'Quiet', normalS: 'Normal',
    language: 'Language / Limbă', quietHours: 'Quiet hours', night: 'Night (22:00-08:00)', work: 'Work hours (09:00-17:00)',
    accessories: 'Accessories', none: 'None', bow: 'Bow', collar: 'Collar with bell', hat: 'Hat', holiday: 'Holiday (auto)',
    chasing: 'Cursor chasing', often: 'Often', sometimes: 'Sometimes', never: 'Never',
    battery: 'Show energy battery', autostart: 'Start automatically when I log in', display: 'Display', primary: 'Primary display (auto)',
    phrasePh: 'Your phrase (max 40 chars)', addPhrase: 'Add phrase', clearPhrases: 'Clear phrases', noPhrases: 'No custom phrases yet. Cats will say these in speech bubbles.',
    energy: 'energy', vocal: 'vocal', social: 'social', sizeT: 'size', favToy: 'Favourite toy' },
  ro: { title: 'Setări', myCats: 'Pisicile mele', addCat: 'Adaugă o pisică', general: 'General', phrases: 'Fraze proprii',
    enabled: 'Pe ecran', delete: 'Șterge', confirmDelete: 'O scoți pe %s dintre pisicile de pe desktop?', moveUp: 'Mută sus', moveDown: 'Mută jos',
    lastCat: 'Cel puțin o pisică rămâne pe ecran.', maxCats: 'Maximum 12 pisici.', search: 'Caută rase…', name: 'Nume', add: 'Adaugă pisica',
    size: 'Mărime', small: 'Mică', normal: 'Normală', large: 'Mare', huge: 'Uriașă',
    sounds: 'Sunete (mieunat și tors)', off: 'Oprite', quietS: 'Încet', normalS: 'Normal',
    language: 'Language / Limbă', quietHours: 'Ore de liniște', night: 'Noaptea (22:00-08:00)', work: 'Program de lucru (09:00-17:00)',
    accessories: 'Accesorii', none: 'Niciunul', bow: 'Fundiță', collar: 'Zgardă cu clopoțel', hat: 'Pălărie', holiday: 'Sărbători (automat)',
    chasing: 'Vânătoare de cursor', often: 'Des', sometimes: 'Uneori', never: 'Niciodată',
    battery: 'Arată bateria de energie', autostart: 'Pornește automat la autentificare', display: 'Ecran', primary: 'Ecran principal (automat)',
    phrasePh: 'Fraza ta (max 40 de caractere)', addPhrase: 'Adaugă fraza', clearPhrases: 'Șterge frazele', noPhrases: 'Nicio frază proprie încă. Pisicile le vor spune în balonașe.',
    energy: 'energie', vocal: 'vocală', social: 'sociabilă', sizeT: 'mărime', favToy: 'Jucăria preferată' },
  es: { title: 'Ajustes', myCats: 'Mis gatas', addCat: 'Añadir una gata', general: 'General', phrases: 'Frases propias',
    enabled: 'En pantalla', delete: 'Eliminar', search: 'Buscar razas…', name: 'Nombre', add: 'Añadir gata',
    size: 'Tamaño', sounds: 'Sonidos', language: 'Idioma', quietHours: 'Horas de silencio', accessories: 'Accesorios',
    chasing: 'Perseguir cursor', battery: 'Mostrar batería de energía', autostart: 'Iniciar al iniciar sesión', display: 'Pantalla',
    energy: 'energía', vocal: 'vocal', social: 'social', sizeT: 'tamaño' },
  fr: { title: 'Réglages', myCats: 'Mes chattes', addCat: 'Ajouter une chatte', general: 'Général', phrases: 'Phrases perso',
    enabled: "À l'écran", delete: 'Supprimer', search: 'Chercher une race…', name: 'Nom', add: 'Ajouter',
    size: 'Taille', sounds: 'Sons', language: 'Langue', quietHours: 'Heures calmes', accessories: 'Accessoires',
    chasing: 'Chasse du curseur', battery: "Afficher la batterie d'énergie", autostart: "Démarrer à l'ouverture de session", display: 'Écran',
    energy: 'énergie', vocal: 'vocale', social: 'sociale', sizeT: 'taille' },
  de: { title: 'Einstellungen', myCats: 'Meine Katzen', addCat: 'Katze hinzufügen', general: 'Allgemein', phrases: 'Eigene Sprüche',
    enabled: 'Auf dem Bildschirm', delete: 'Löschen', search: 'Rassen suchen…', name: 'Name', add: 'Katze hinzufügen',
    size: 'Größe', sounds: 'Geräusche', language: 'Sprache', quietHours: 'Ruhezeiten', accessories: 'Accessoires',
    chasing: 'Cursor jagen', battery: 'Energiebatterie anzeigen', autostart: 'Automatisch bei Anmeldung starten', display: 'Bildschirm',
    energy: 'Energie', vocal: 'stimmlich', social: 'sozial', sizeT: 'Größe' },
};
const t = k => (T[S.lang] && T[S.lang][k]) || T.en[k] || k;
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const breedName = b => (S.lang === 'ro' ? b.nameRo : b.nameEn) || b.nameEn;
const breedBio = b => (S.lang === 'ro' ? b.bioRo : b.bioEn) || b.bioEn || '';
const profiles = () => Array.isArray(S.profiles) ? S.profiles : [];
const sendProfiles = list => api.setSettings({ profiles: list });

function traitBars(b) {
  const tr = b.traits || {};
  return '<div class="traits">' + ['energy', 'vocal', 'social', 'size'].map(k => {
    const v = Math.max(0.5, Math.min(1.5, tr[k] || 1));
    return `<div class="trait"><span>${esc(t(k === 'size' ? 'sizeT' : k))}</span><div class="bar"><div class="fill" style="width:${Math.round((v - 0.5) * 100)}%"></div></div></div>`;
  }).join('') + '</div>';
}

function galleryHtml() {
  const q = search.trim().toLowerCase();
  const list = BREEDS.filter(b => !q || b.nameEn.toLowerCase().includes(q) || b.nameRo.toLowerCase().includes(q) || b.id.includes(q));
  if (!list.length) return '<div class="hint">—</div>';
  return list.map(b => `
    <button type="button" class="breed-card${b.id === selectedBreed ? ' sel' : ''}" data-breed="${esc(b.id)}">
      <img src="../assets/${esc(b.id)}/idle_0.png" alt="">
      <div class="bn">${esc(breedName(b))}</div>
      ${traitBars(b)}
    </button>`).join('');
}

function addAreaHtml() {
  const b = breedOf(selectedBreed);
  const nameVal = newNameTouched ? newName : breedName(b).replace(/\s*\(.*\)\s*$/, '');
  const full = profiles().length >= 12;
  return `
    <img id="preview" src="../assets/${esc(b.id)}/walk_0.png" alt="">
    <div class="grow">
      <div><strong>${esc(breedName(b))}</strong></div>
      <div class="bio">${esc(breedBio(b))}</div>
      <input type="text" id="new-name" maxlength="16" placeholder="${esc(t('name'))}" value="${esc(nameVal)}">
      <button type="button" class="primary" id="add-btn" ${full ? 'disabled' : ''}>${esc(t('add'))}</button>
      ${full ? `<span class="hint">${esc(t('maxCats'))}</span>` : ''}
    </div>`;
}

function selectHtml(id, label, options, value) {
  return `<div class="frm"><label for="${id}">${esc(label)}</label><select id="${id}">` +
    options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(l)}</option>`).join('') +
    '</select></div>';
}

function render() {
  const list = profiles();
  const enabledCount = list.filter(p => p.enabled).length;
  document.title = 'Carol & Mina — ' + t('title');
  document.getElementById('app').innerHTML = `
    <h1>🐱 ${esc(t('title'))}</h1>
    <div class="ver">Carol &amp; Mina${version ? ' v' + esc(version) : ''}</div>

    <section id="sec-cats">
      <h2>${esc(t('myCats'))}</h2>
      ${list.map((p, i) => `
        <div class="cat-row">
          <img src="../assets/${esc(p.breed)}/idle_0.png" alt="">
          <div class="grow">
            <input type="text" class="cat-name" data-uid="${esc(p.uid)}" maxlength="16" value="${esc(p.name)}" aria-label="${esc(t('name'))}">
            <div class="breed">${esc(breedName(breedOf(p.breed)))}</div>
          </div>
          <label class="en"><input type="checkbox" class="cat-enabled" data-uid="${esc(p.uid)}" ${p.enabled ? 'checked' : ''} ${p.enabled && enabledCount <= 1 ? 'disabled' : ''}> ${esc(t('enabled'))}</label>
          <div class="btns">
            <button type="button" class="cat-up" data-uid="${esc(p.uid)}" title="${esc(t('moveUp'))}" ${i === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="cat-down" data-uid="${esc(p.uid)}" title="${esc(t('moveDown'))}" ${i === list.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="cat-del" data-uid="${esc(p.uid)}" title="${esc(t('delete'))}" ${list.length <= 1 ? 'disabled' : ''}>🗑</button>
          </div>
        </div>`).join('')}
      <div class="hint">${esc(t('lastCat'))}</div>
    </section>

    <section id="sec-add">
      <h2>${esc(t('addCat'))}</h2>
      <input type="text" class="search" id="breed-search" placeholder="${esc(t('search'))}" value="${esc(search)}">
      <div class="gallery" id="gallery">${galleryHtml()}</div>
      <div class="add-row" id="add-area">${addAreaHtml()}</div>
    </section>

    <section id="sec-general">
      <h2>${esc(t('general'))}</h2>
      ${selectHtml('opt-size', t('size'), [[0.75, t('small')], [1, t('normal')], [1.5, t('large')], [2, t('huge')]], S.size)}
      ${selectHtml('opt-sound', t('sounds'), [['off', t('off')], ['quiet', t('quietS')], ['normal', t('normalS')]], S.sound)}
      ${selectHtml('opt-lang', t('language'), [['en', 'English'], ['ro', 'Română'], ['es', 'Español'], ['fr', 'Français'], ['de', 'Deutsch']], S.lang)}
      ${selectHtml('opt-quiet', t('quietHours'), [['off', t('off')], ['night', t('night')], ['work', t('work')]], S.quiet)}
      ${selectHtml('opt-accessory', t('accessories'), [['none', t('none')], ['bow', t('bow')], ['collar', t('collar')], ['hat', t('hat')], ['holiday', t('holiday')]], S.accessory)}
      ${selectHtml('opt-chase', t('chasing'), [['often', t('often')], ['sometimes', t('sometimes')], ['never', t('never')]], S.chase)}
      ${selectHtml('opt-display', t('display'), [['', t('primary')], ...displays.map(d => [d.id, d.label])], S.displayId == null ? '' : S.displayId)}
      <div class="frm"><label for="opt-battery">${esc(t('battery'))}</label><input type="checkbox" id="opt-battery" ${S.battery !== false ? 'checked' : ''}></div>
      <div class="frm"><label for="opt-autostart">${esc(t('autostart'))}</label><input type="checkbox" id="opt-autostart" ${S.autostart ? 'checked' : ''}></div>
    </section>

    <section id="sec-phrases">
      <h2>${esc(t('phrases'))}</h2>
      ${(S.phrases && S.phrases.length)
        ? '<ul class="phrases">' + S.phrases.map(p => `<li>${esc(p)}</li>`).join('') + '</ul>'
        : `<div class="hint">${esc(t('noPhrases'))}</div>`}
      <div class="phrase-add">
        <input type="text" id="phrase-input" maxlength="40" placeholder="${esc(t('phrasePh'))}">
        <button type="button" id="phrase-add-btn">${esc(t('addPhrase'))}</button>
        <button type="button" id="phrase-clear-btn" ${S.phrases && S.phrases.length ? '' : 'disabled'}>${esc(t('clearPhrases'))}</button>
      </div>
    </section>`;
}

// Live preview: cycle the selected breed's walk frames.
setInterval(() => {
  const img = document.getElementById('preview');
  if (!img) return;
  previewFrame = (previewFrame + 1) % 4;
  img.src = `../assets/${selectedBreed}/walk_${previewFrame}.png`;
}, 180);

function focusSection(section) {
  if (!section) return;
  const el = document.getElementById(section === 'add' ? 'sec-add' : 'sec-' + section);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 1600);
  if (section === 'add') { const s = document.getElementById('breed-search'); if (s) s.focus(); }
}

const app = document.getElementById('app');
app.addEventListener('input', e => {
  if (e.target.id === 'breed-search') {
    search = e.target.value;
    document.getElementById('gallery').innerHTML = galleryHtml(); // keep search focus
  } else if (e.target.id === 'new-name') {
    newName = e.target.value; newNameTouched = true;
  }
});
app.addEventListener('change', e => {
  const el = e.target;
  if (el.classList.contains('cat-name')) {
    const name = el.value.trim().slice(0, 16);
    if (!name) { render(); return; }
    sendProfiles(profiles().map(p => p.uid === el.dataset.uid ? { ...p, name } : p));
  } else if (el.classList.contains('cat-enabled')) {
    const list = profiles().map(p => p.uid === el.dataset.uid ? { ...p, enabled: el.checked } : p);
    if (!list.some(p => p.enabled)) { render(); return; } // never disable the last cat
    sendProfiles(list);
  } else if (el.id === 'opt-size') api.setSettings({ size: parseFloat(el.value) });
  else if (el.id === 'opt-sound') api.setSettings({ sound: el.value });
  else if (el.id === 'opt-lang') api.setSettings({ lang: el.value });
  else if (el.id === 'opt-quiet') api.setSettings({ quiet: el.value });
  else if (el.id === 'opt-accessory') api.setSettings({ accessory: el.value });
  else if (el.id === 'opt-chase') api.setSettings({ chase: el.value });
  else if (el.id === 'opt-display') api.setSettings({ displayId: el.value === '' ? null : Number(el.value) });
  else if (el.id === 'opt-battery') api.setSettings({ battery: el.checked });
  else if (el.id === 'opt-autostart') api.setSettings({ autostart: el.checked });
});
app.addEventListener('click', e => {
  const breedBtn = e.target.closest('.breed-card');
  if (breedBtn) {
    selectedBreed = breedBtn.dataset.breed;
    previewFrame = 0;
    document.getElementById('gallery').innerHTML = galleryHtml();
    document.getElementById('add-area').innerHTML = addAreaHtml();
    return;
  }
  const el = e.target.closest('button');
  if (!el) return;
  const list = profiles();
  const idx = list.findIndex(p => p.uid === el.dataset.uid);
  if (el.classList.contains('cat-del') && idx >= 0 && list.length > 1) {
    if (window.confirm(t('confirmDelete').replace('%s', list[idx].name))) {
      sendProfiles(list.filter((_, i) => i !== idx));
    }
  } else if ((el.classList.contains('cat-up') || el.classList.contains('cat-down')) && idx >= 0) {
    const j = idx + (el.classList.contains('cat-up') ? -1 : 1);
    if (j < 0 || j >= list.length) return;
    const next = list.slice();
    [next[idx], next[j]] = [next[j], next[idx]];
    sendProfiles(next);
  } else if (el.id === 'add-btn') {
    if (list.length >= 12) return;
    const b = breedOf(selectedBreed);
    const input = document.getElementById('new-name');
    const name = ((input && input.value.trim()) || breedName(b)).slice(0, 16);
    let uid = `${selectedBreed}-${Date.now().toString(36)}`;
    while (list.some(p => p.uid === uid)) uid += 'x';
    newName = ''; newNameTouched = false;
    sendProfiles([...list, { uid, breed: selectedBreed, name, enabled: true }]);
  } else if (el.id === 'phrase-add-btn') {
    const input = document.getElementById('phrase-input');
    const v = input && input.value.trim().slice(0, 40);
    if (v) api.setSettings({ phrases: [...(S.phrases || []), v].slice(0, 20) });
  } else if (el.id === 'phrase-clear-btn') {
    api.setSettings({ phrases: [] });
  }
});
app.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'phrase-input') document.getElementById('phrase-add-btn').click();
});

function applyIncoming(settings, force) {
  if (settings) S = { ...S, ...settings };
  // Don't yank the UI from under someone typing in a text field.
  const a = document.activeElement;
  if (!force && a && a.tagName === 'INPUT' && a.type === 'text') return;
  render();
}
api.onInit(data => {
  if (!data) return;
  if (Array.isArray(data.displays)) displays = data.displays;
  if (data.version) version = data.version;
  applyIncoming(data.settings, true);
  if (data.section) setTimeout(() => focusSection(data.section), 60);
});
api.onSettings(settings => applyIncoming(settings, false));
api.onSettingsSection(section => focusSection(section));
render();
})();
