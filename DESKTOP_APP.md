# 💻 Desktop Application Guide

Your Masjid MNSA website can now run as a **standalone desktop application** on Windows, Mac, and Linux!

## 🚀 Quick Start

### Option 1: Run from Source (Development)

1. **Install Node.js** (if not already installed):
   - Download from: https://nodejs.org/
   - Install version 18 or higher

2. **Install dependencies:**
   ```powershell
   npm install
   ```

3. **Run the app:**
   ```powershell
   npm start
   ```

The app will open in a desktop window!

### Option 2: Build Installer (Production)

1. **Build for Windows:**
   ```powershell
   npm run build:win
   ```

2. **Build for Mac:**
   ```powershell
   npm run build:mac
   ```

3. **Build for Linux:**
   ```powershell
   npm run build:linux
   ```

4. **Build for all platforms:**
   ```powershell
   npm run build
   ```

The installer will be in the `dist/` folder.

## 📦 What Gets Built

### Windows:
- **NSIS Installer** (.exe) - Full installer with setup wizard
- **Portable** (.exe) - No installation needed, just run

### Mac:
- **DMG** - Disk image for easy installation
- **ZIP** - Archive for distribution

### Linux:
- **AppImage** - Universal Linux app
- **DEB** - Debian/Ubuntu package
- **RPM** - Red Hat/Fedora package

## 🎯 Features

✅ **Standalone Desktop App** - No browser needed  
✅ **Native Menu Bar** - File, View, Navigation menus  
✅ **Keyboard Shortcuts** - Quick navigation  
✅ **System Integration** - Appears in Start Menu/Applications  
✅ **Auto-updates Ready** - Can be configured for updates  
✅ **Offline Support** - Works without internet (PWA features)  

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + H` - Go to Home
- `Ctrl/Cmd + P` - Prayer Times
- `Ctrl/Cmd + E` - Events
- `Ctrl/Cmd + D` - Donate
- `Ctrl/Cmd + R` - Reload
- `Ctrl/Cmd + Shift + R` - Force Reload
- `Ctrl/Cmd + Q` - Quit
- `F11` - Toggle Fullscreen

## 🔧 Development

### Run in Development Mode:
```powershell
$env:NODE_ENV="development"
npm start
```

This will:
- Open DevTools automatically
- Enable hot reload
- Show debug information

### Project Structure:
```
Masjid_MNSA/
├── electron/
│   ├── main.js       # Main Electron process
│   └── preload.js    # Preload script
├── package.json      # Node.js configuration
└── ... (website files)
```

## 🐳 Docker + Desktop App

You can run both:
1. **Docker version** - For web server deployment
2. **Desktop app** - For local desktop use

They share the same website files!

## 📝 Building for Distribution

### Windows Installer:
```powershell
npm run build:win
```

Creates:
- `dist/Masjid MNSA Setup 1.0.0.exe` - Installer
- `dist/Masjid MNSA 1.0.0.exe` - Portable version

### Customize Build:

Edit `package.json` → `build` section:
- Change app name
- Change icon
- Modify installer options
- Add custom branding

## 🎨 Customization

### Change App Icon:
1. Replace `icons/icon-512x512.png` with your icon
2. Rebuild: `npm run build`

### Change App Name:
Edit `package.json`:
```json
{
  "name": "your-app-name",
  "build": {
    "productName": "Your App Name"
  }
}
```

### Change Window Size:
Edit `electron/main.js`:
```javascript
mainWindow = new BrowserWindow({
  width: 1400,  // Change default width
  height: 900,  // Change default height
  // ...
});
```

## 🐛 Troubleshooting

### App won't start:
1. Check Node.js is installed: `node --version`
2. Install dependencies: `npm install`
3. Check for errors in console

### Build fails:
1. Make sure all dependencies installed: `npm install`
2. Check `package.json` is valid
3. Try: `npm run build:win -- --x64`

### Icons not showing:
1. Make sure icons exist in `icons/` folder
2. Rebuild after adding icons
3. Check icon paths in `package.json`

## 📚 Requirements

- **Node.js** 18+ (for development)
- **npm** (comes with Node.js)
- **Windows 10+** (for Windows build)
- **macOS 10.13+** (for Mac build)
- **Linux** (for Linux build)

## 🚀 Distribution

After building, distribute:
- **Windows**: Share the `.exe` installer
- **Mac**: Share the `.dmg` file
- **Linux**: Share `.AppImage`, `.deb`, or `.rpm`

Users can install and run without Node.js or any dependencies!

## 💡 Tips

1. **Test before building**: Always test with `npm start` first
2. **Version numbers**: Update version in `package.json` before building
3. **Icons**: Use high-quality icons (512x512 minimum)
4. **Signing**: For production, consider code signing certificates

---

**Your Masjid website is now a full desktop application!** 🎉

Run `npm install` then `npm start` to try it out!
