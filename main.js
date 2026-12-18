const { app, BrowserWindow, shell, nativeImage } = require("electron");
const path = require("node:path");

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1240,
    height: 880,
    minWidth: 380,
    minHeight: 480,
    icon: path.join(__dirname, "web/icon.png"),
    webPreferences: {
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.removeMenu();
  win.webContents.on("page-favicon-updated", (_, urls) => {
    const src = urls.find(
      (url) => url.startsWith("data:image/png;base64,") && url.length < 65536,
    );
    if (!src) return;
    const icon = nativeImage.createFromDataURL(src);
    if (!icon.isEmpty()) win.setIcon(icon);
  });
  win.webContents.session.setPermissionRequestHandler(
    (contents, permission, respond) =>
      respond(contents === win.webContents && permission === "notifications"),
  );
  win.webContents.on("will-navigate", (event) => event.preventDefault());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url === "http://localhost:631/")
      shell.openExternal(url);
    return { action: "deny" };
  });
  win.loadFile(path.join(__dirname, "web/index.html"));
});
app.on("window-all-closed", () => app.quit());
