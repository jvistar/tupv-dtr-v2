const { app, BrowserWindow } = require('electron')
const path = require('path');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 600,
    height: 600,
    backgroundColor: '#ffffff',
    icon: `${__dirname}/dist/assets/images/logo.ico`
    //icon: path.join(__dirname, 'dist', 'assets', 'images', 'logo.png')
  })

  win.menuBarVisible = false

  win.maximize()

  win.loadURL(`file://${__dirname}/dist/index.html`)

  // uncomment below to open the DevTools
  win.webContents.openDevTools()

  win.on('closed', function() {
    win = null
  })
}

app.on('ready', createWindow)

app.on('window-all-closed', function() {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', function() {
  if (win === null) {
    createWindow()
  }
})
