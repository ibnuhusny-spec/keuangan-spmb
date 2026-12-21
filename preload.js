const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("desktopDB", {
  load: () => ipcRenderer.invoke("db:load"),
  save: (data) => ipcRenderer.invoke("db:save", data),
  openFolder: () => ipcRenderer.invoke("db:openFolder"),
  getPath: () => ipcRenderer.invoke("db:getPath")
});