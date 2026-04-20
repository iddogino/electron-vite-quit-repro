import { app, BrowserWindow } from 'electron'

let isShuttingDown = false

app.whenReady().then(() => {
  const w = new BrowserWindow({ width: 400, height: 300 })
  // Load anything — data: URL is enough to trigger the bug
  w.loadURL('data:text/html,<h1>quit-repro</h1>')
})

app.on('window-all-closed', () => {
  if (process.platform === 'linux') app.quit()
})

app.on('before-quit', async (event) => {
  if (isShuttingDown) return
  isShuttingDown = true
  event.preventDefault()
  // Any async cleanup — this line alone is enough
  await Promise.resolve()
  console.log('[repro] calling app.quit()')
  app.quit()
})
