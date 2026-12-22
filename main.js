const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
const fs = require("fs");

// Lokasi database permanen di folder Documents pengguna
const dbFolder = path.join(app.getPath("documents"), "Database_SPMB_SDIT");
const dbFile = path.join(dbFolder, "database_spmb.json");

function ensureDbExists() {
  if (!fs.existsSync(dbFolder)) {
    fs.mkdirSync(dbFolder, { recursive: true });
  }
  if (!fs.existsSync(dbFile)) {
    fs.writeFileSync(
      dbFile,
      JSON.stringify({ siswa: [], pengeluaran: [], logoData: null }, null, 2),
      "utf-8"
    );
  }
}

function createWindow() {
  ensureDbExists();

  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    title: "SPMB Finance QA - SDIT Qurratu A'yun Al-Islami Maros",
    icon: path.join(__dirname, "logo.ico"),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile("index.html");
}

// Komunikasi baca/tulis database lokal dari halaman HTML
ipcMain.handle("db:load", () => {
  ensureDbExists();
  const raw = fs.readFileSync(dbFile, "utf-8");
  return JSON.parse(raw);
});

ipcMain.handle("db:save", (_event, data) => {
  ensureDbExists();
  fs.writeFileSync(dbFile, JSON.stringify(data, null, 2), "utf-8");
  return true;
});

ipcMain.handle("db:openFolder", () => {
  ensureDbExists();
  shell.openPath(dbFolder);
});

ipcMain.handle("db:getPath", () => dbFile);

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});