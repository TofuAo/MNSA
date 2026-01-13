# 🔧 PWA Install Troubleshooting Guide

## Why the Install Button Might Not Show

The browser's automatic install prompt only appears when ALL these conditions are met:

1. ✅ **HTTPS or localhost** - You're using localhost:8888 ✓
2. ✅ **Valid manifest.json** - Must be accessible
3. ✅ **Service Worker registered** - Must be working
4. ❌ **Icons present** - Need actual icon files (192x192 and 512x512 required)
5. ✅ **User engagement** - User must interact with the page
6. ✅ **Not already installed** - App can't be installed twice

## Quick Fixes

### 1. Generate Icons First (IMPORTANT!)

The install prompt **won't show** without proper icons:

1. Open `generate-icons.html` in your browser
2. Click "Generate All Icons"
3. Icons will download automatically
4. Place them in the `icons/` folder
5. Rebuild Docker: `docker-compose up -d --build`

### 2. Check Browser Console

Open browser DevTools (F12) and check:
- Any errors in Console tab?
- Service Worker registered? (Application tab → Service Workers)
- Manifest valid? (Application tab → Manifest)

### 3. Use "Check Install" Button

I've added a **"Check Install"** button in the navigation that:
- Shows install instructions if prompt isn't available
- Tries to trigger install if possible
- Shows manual installation steps

### 4. Manual Installation Methods

#### Chrome/Edge (Desktop):
1. Look for install icon in address bar (usually appears after a few seconds)
2. Or: Menu (3 dots) → "Install Masjid MNSA"
3. Or: Settings → Apps → "Install site as app"

#### Chrome (Android):
1. Menu (3 dots) → "Add to Home screen"
2. Or: Menu → "Install app"

#### Safari (iPhone/iPad):
1. Share button → "Add to Home Screen"

## Debugging Steps

### Step 1: Check Service Worker

Open browser console (F12) and run:
```javascript
navigator.serviceWorker.getRegistration().then(reg => {
  console.log('SW Registered:', !!reg);
  if (reg) console.log('SW Scope:', reg.scope);
});
```

### Step 2: Check Manifest

Open browser console and run:
```javascript
fetch('/manifest.json')
  .then(r => r.json())
  .then(m => console.log('Manifest:', m))
  .catch(e => console.error('Manifest error:', e));
```

### Step 3: Check Icons

Visit these URLs directly:
- http://localhost:8888/icons/icon-192x192.png
- http://localhost:8888/icons/icon-512x512.png

If you get 404, icons are missing!

### Step 4: Run PWA Debug

Open browser console and run:
```javascript
debugPWA()
```

This will show the PWA status.

## Common Issues

### Issue: "Install button not showing"

**Solution:**
1. Generate icons using `generate-icons.html`
2. Rebuild Docker container
3. Hard refresh browser (Ctrl+Shift+R)
4. Wait a few seconds for browser to detect PWA

### Issue: "Service Worker not registering"

**Solution:**
1. Check browser console for errors
2. Verify `sw.js` is accessible: http://localhost:8888/sw.js
3. Clear browser cache
4. Try incognito/private mode

### Issue: "Manifest not found"

**Solution:**
1. Check: http://localhost:8888/manifest.json
2. Verify nginx is serving it correctly
3. Check Docker logs: `docker-compose logs`

### Issue: "Already installed"

**Solution:**
- Uninstall from browser settings
- Or use a different browser/device

## Testing Checklist

- [ ] Icons generated and in `icons/` folder
- [ ] Docker container rebuilt
- [ ] Browser cache cleared
- [ ] Service Worker registered (check DevTools)
- [ ] Manifest accessible (check DevTools)
- [ ] Icons accessible (check URLs)
- [ ] Used "Check Install" button
- [ ] Tried manual installation method
- [ ] Checked browser console for errors

## Still Not Working?

1. **Check browser compatibility:**
   - Chrome/Edge: Full support
   - Firefox: Limited support
   - Safari: iOS only, requires manual install

2. **Try different browser:**
   - Chrome is most reliable for PWA testing

3. **Check if already installed:**
   - Browser might think it's already installed
   - Clear browser data and try again

4. **Verify HTTPS in production:**
   - PWAs require HTTPS (except localhost)
   - Make sure production uses HTTPS

## Quick Test Commands

```bash
# Check if container is running
docker ps | grep masjid

# Check nginx logs
docker-compose logs masjid-website

# Rebuild and restart
docker-compose up -d --build

# Test manifest
curl http://localhost:8888/manifest.json

# Test service worker
curl http://localhost:8888/sw.js
```

## Need More Help?

1. Open browser DevTools (F12)
2. Go to Application tab
3. Check:
   - Manifest section
   - Service Workers section
   - Storage section
4. Look for any errors or warnings

---

**Most common issue: Missing icons!** Generate them first using `generate-icons.html` 🎨
