// Progressive Web App functionality for Masjid MNSA

// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker registered:', registration.scope);
        
        // Check for updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New service worker available
              showUpdateNotification();
            }
          });
        });
      })
      .catch((error) => {
        console.error('Service Worker registration failed:', error);
      });
  });
}

// Install prompt handling (simplified - browser will show native prompt)
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  // Allow browser's native install prompt
  deferredPrompt = e;
  console.log('Install prompt available');
});

// Check if running as installed app
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches ||
         window.navigator.standalone ||
         document.referrer.includes('android-app://');
}

// Update UI if running as app
if (isStandalone()) {
  document.body.classList.add('standalone-mode');
}

// Offline/Online status
window.addEventListener('online', () => {
  showNotification('Connection restored', 'success');
  updateOnlineStatus(true);
});

window.addEventListener('offline', () => {
  showNotification('You are offline. Some features may be limited.', 'warning');
  updateOnlineStatus(false);
});

function updateOnlineStatus(isOnline) {
  const statusIndicator = document.getElementById('onlineStatus');
  if (statusIndicator) {
    statusIndicator.textContent = isOnline ? 'Online' : 'Offline';
    statusIndicator.className = isOnline ? 'online' : 'offline';
  }
}

// Show notification
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.className = `pwa-notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  // Show notification
  setTimeout(() => {
    notification.classList.add('show');
  }, 100);

  // Hide after 3 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Check for updates
function checkForUpdates() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then((registration) => {
      if (registration) {
        registration.update();
        showNotification('Checking for updates...', 'info');
      }
    });
  }
}

// Expose update check function
window.checkForUpdates = checkForUpdates;


// Debug PWA status
function debugPWAStatus() {
  console.log('=== PWA Status ===');
  console.log('Service Worker:', 'serviceWorker' in navigator);
  console.log('Standalone:', isStandalone());
  console.log('Deferred Prompt:', !!deferredPrompt);
  console.log('Manifest:', document.querySelector('link[rel="manifest"]')?.href);
  
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistration().then(reg => {
      console.log('SW Registered:', !!reg);
      if (reg) {
        console.log('SW Scope:', reg.scope);
        console.log('SW State:', reg.active?.state);
      }
    });
  }
}

// Expose debug function
window.debugPWA = debugPWAStatus;

// Run debug on load (in development)
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  setTimeout(debugPWAStatus, 2000);
}

// Periodic update check (every 24 hours)
setInterval(checkForUpdates, 24 * 60 * 60 * 1000);
