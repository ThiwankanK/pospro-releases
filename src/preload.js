// Only a few small functions are given to the page — nothing from Node.js.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('posDesktop', {
  isDesktop: true, platform: process.platform,
  chooseMode: m => ipcRenderer.invoke('pos:chooseMode', m),
  getMode: () => ipcRenderer.invoke('pos:getMode'),
  machineId: () => ipcRenderer.invoke('pos:machineId'),
  licGet: () => ipcRenderer.invoke('pos:licGet'),
  licSet: v => ipcRenderer.invoke('pos:licSet', v),
  comList: () => ipcRenderer.invoke('pos:comList'),
  comWrite: (port, b64) => ipcRenderer.invoke('pos:comWrite', port, b64),
  bkInfo: () => ipcRenderer.invoke('pos:bkInfo'),
  bkWrite: (name, text) => ipcRenderer.invoke('pos:bkWrite', name, text),
  bkChoose: off => ipcRenderer.invoke('pos:bkChoose', !!off),
  bkOpen: () => ipcRenderer.invoke('pos:bkOpen'),
  appVersion: () => ipcRenderer.invoke('pos:appVersion'),
  updCheck: () => ipcRenderer.invoke('pos:updCheck'),
  updGet: () => ipcRenderer.invoke('pos:updGet'),
  updRun: () => ipcRenderer.invoke('pos:updRun'),
  onUpdProg: f => { ipcRenderer.removeAllListeners('pos:updProg'); ipcRenderer.on('pos:updProg', (e, p) => f(p)); }
});
