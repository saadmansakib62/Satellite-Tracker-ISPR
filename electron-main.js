const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => { const w = new BrowserWindow({ width: 1440, height: 900 }); w.loadFile('index.html'); });