# 📱 Progressive Web App (PWA) Guide

Your Masjid MNSA website is now a Progressive Web App! Users can install it on their phones and computers like a native app.

## ✨ PWA Features

✅ **Installable** - Add to home screen on mobile and desktop  
✅ **Offline Support** - Works without internet connection  
✅ **Fast Loading** - Cached assets for instant loading  
✅ **App-like Experience** - Standalone window, no browser UI  
✅ **Push Notifications** - Ready for future notifications  
✅ **Auto Updates** - Automatically checks for updates  

## 🚀 How Users Can Install

### On Mobile (Android/iPhone):

1. **Open the website** in Chrome/Safari
2. **Look for install prompt** (banner at bottom or menu option)
3. **Tap "Install"** or "Add to Home Screen"
4. **App appears** on home screen like a native app

### On Desktop (Chrome/Edge):

1. **Open the website** in Chrome or Edge
2. **Look for install icon** in address bar (or menu)
3. **Click "Install"**
4. **App opens** in its own window

## 🎨 App Icons

### Generate Icons

1. **Open `generate-icons.html`** in your browser
2. **Click "Generate All Icons"**
3. **Icons will download automatically**
4. **Place them in the `icons/` folder**

### Icon Sizes Required:
- 72x72
- 96x96
- 128x128
- 144x144
- 152x152
- 192x192 (required)
- 384x384
- 512x512 (required)

### Alternative: Use Online Tools

- **PWA Builder**: https://www.pwabuilder.com/imageGenerator
- **RealFaviconGenerator**: https://realfavicongenerator.net/
- **Favicon.io**: https://favicon.io/

## 🔧 Configuration

### Update App Name

Edit `manifest.json`:
```json
{
  "name": "Your Masjid Name",
  "short_name": "Masjid",
  ...
}
```

### Update Theme Color

Edit `manifest.json` and HTML meta tags:
```json
{
  "theme_color": "#1e7e34",
  "background_color": "#1e7e34"
}
```

### Update Icons

Replace icons in the `icons/` folder with your custom Masjid logo.

## 📱 Testing PWA

### Chrome DevTools:

1. Open DevTools (F12)
2. Go to **Application** tab
3. Check **Manifest** section
4. Test **Service Worker**
5. Use **Lighthouse** to audit PWA

### Test Install:

1. Open website in Chrome/Edge
2. Look for install button in address bar
3. Or use DevTools → Application → Manifest → "Add to homescreen"

## 🔄 Updating the App

### For Users:
- App automatically checks for updates
- Users see update notification
- Refresh to get latest version

### For Developers:
1. Make changes to files
2. Update version in `sw.js`:
   ```javascript
   const CACHE_NAME = 'masjid-mnsa-v1.0.1'; // Increment version
   ```
3. Rebuild Docker container
4. Users will get update on next visit

## 🌐 Offline Functionality

The app works offline by:
- Caching all HTML, CSS, JS files
- Storing static assets
- Showing cached content when offline
- API calls (prayer times) require internet

### Offline Features:
✅ View all pages  
✅ Navigate between pages  
✅ View cached content  
✅ Use forms (submitted when online)  

### Requires Internet:
❌ Prayer times API  
❌ Form submissions  
❌ External resources  

## 🔔 Push Notifications (Future)

The service worker is ready for push notifications. To enable:

1. Set up push notification service
2. Request notification permission
3. Send notifications for:
   - Prayer time reminders
   - Event announcements
   - Important updates

## 📊 PWA Checklist

- ✅ Web App Manifest
- ✅ Service Worker
- ✅ HTTPS (required for PWA)
- ✅ Responsive design
- ✅ App icons (all sizes)
- ✅ Install prompt
- ✅ Offline support
- ✅ Fast loading
- ✅ App shortcuts

## 🐳 Docker & PWA

The PWA works perfectly with Docker:
- All files are served via nginx
- Service worker registered correctly
- Manifest accessible
- Icons served from `/icons/` path

## 🛠️ Troubleshooting

### App won't install:
- Check if HTTPS is enabled (required)
- Verify manifest.json is valid
- Check browser console for errors
- Ensure icons are accessible

### Service Worker not working:
- Check browser console
- Verify sw.js is in root directory
- Clear browser cache
- Check network tab for 404 errors

### Icons not showing:
- Verify icons folder exists
- Check icon paths in manifest.json
- Ensure icons are correct size
- Clear browser cache

## 📚 Resources

- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [PWA Builder](https://www.pwabuilder.com/)

## 🎯 Next Steps

1. ✅ Generate app icons
2. ✅ Test installation on mobile
3. ✅ Customize app name and colors
4. ✅ Test offline functionality
5. ⏳ Set up push notifications (optional)
6. ⏳ Add app shortcuts (optional)

---

**Your Masjid website is now a fully functional Progressive Web App!** 🎉

Users can install it and use it like a native mobile app with offline support and fast loading.
