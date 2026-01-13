// Preload script for Electron
// This runs in a context that has access to both DOM and Node.js APIs

const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  },
  // Add any other APIs you want to expose
});

// Listen for DOM ready
window.addEventListener('DOMContentLoaded', () => {
  // Add desktop app indicator
  document.body.classList.add('electron-app');
  
  // Override console to show in DevTools
  console.log('Masjid MNSA Desktop App Loaded');
  console.log('Platform:', process.platform);
});
