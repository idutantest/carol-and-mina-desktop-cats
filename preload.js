const { contextBridge, ipcRenderer } = require('electron');

const on = (ch, cb) => ipcRenderer.on(ch, (_e, data) => cb(data));
contextBridge.exposeInMainWorld('deskpet', {
  onInit: cb => on('init', cb),
  onLayout: cb => on('layout', cb),
  onCursor: cb => on('cursor', cb),
  onSettings: cb => on('settings', cb),
  onCmd: cb => on('cmd', cb),
  onSettingsSection: cb => on('settings-section', cb),
  openSettings: section => ipcRenderer.send('open-settings', section || null),
  setInteractive: v => ipcRenderer.send('set-interactive', !!v),
  contextMenu: (catId, x, y) => ipcRenderer.send('context-menu', catId, x, y),
  quit: () => ipcRenderer.send('quit'),
  log: msg => ipcRenderer.send('log', String(msg)),
  setSettings: patch => ipcRenderer.send('settings-patch', patch),
  saveReference: which => ipcRenderer.invoke('save-reference', which),
  setFocusable: v => ipcRenderer.send('set-focusable', !!v),
});
