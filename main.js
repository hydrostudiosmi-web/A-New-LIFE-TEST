const { app, BrowserWindow } = require('electron');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false
    }
  });
  win.loadFile('sky_grapple (1).html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
