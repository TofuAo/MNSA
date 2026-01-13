# Masjid MNSA Website

A comprehensive, modern, and responsive website for Masjid MNSA featuring all essential functionalities for a mosque website.

## 🌟 Features

### 💻 Desktop Application

✅ **Standalone Desktop App** - Run as native Windows/Mac/Linux application  
✅ **No Browser Required** - Works independently  
✅ **Native Menus** - File, View, Navigation menus  
✅ **Keyboard Shortcuts** - Quick navigation  
✅ **System Integration** - Appears in Start Menu/Applications  

**Quick Start:**
```powershell
npm install
npm start
```

See [DESKTOP_APP.md](DESKTOP_APP.md) for complete desktop app guide.

### 📱 Progressive Web App (PWA)

✅ **Installable App** - Install on mobile and desktop like a native app  
✅ **Offline Support** - Works without internet connection  
✅ **Fast Loading** - Cached assets for instant access  
✅ **App-like Experience** - Standalone window, no browser UI  
✅ **Auto Updates** - Automatically checks for updates  

See [PWA_GUIDE.md](PWA_GUIDE.md) for complete PWA documentation.

### Core Functionalities

✅ **Prayer Times**
- Powered by AlAdhan API (https://aladhan.com) for accurate calculations
- Supports multiple calculation methods (MWL, ISNA, JAKIM, Gulf, etc.)
- Daily prayer times display
- Monthly prayer schedule table
- Real-time updates via API

✅ **Events & Activities**
- Interactive events calendar
- Event filtering by category
- Event registration system
- Upcoming events preview

✅ **Announcements**
- Rotating announcement slider
- Urgent notices highlighting
- Multiple announcement types

✅ **Online Donations**
- Multiple donation funds (General, Building, Charity, Zakat, Education, Ramadan)
- Recurring donation option
- Multiple payment methods (Online, Bank Transfer, QR Code, Cash)
- Donation form with validation

✅ **Contact & Community**
- Contact form with subject categories
- Google Maps integration
- WhatsApp click-to-chat
- Office hours display

✅ **Gallery**
- Photo gallery with filtering
- Lightbox image viewer
- Category-based organization
- Responsive grid layout

✅ **About & Mission**
- Mission and vision statements
- Core values display
- Masjid history
- Leadership information

✅ **Blog & Articles**
- Article listings with categories
- Khutbah summaries
- Educational content
- Filterable by topic

✅ **Social Media Integration**
- Links to Facebook, Instagram, YouTube, Twitter
- Social sharing ready

## 📁 Project Structure

```
Masjid_MNSA/
├── index.html              # Homepage
├── about.html              # About page
├── prayer-times.html       # Prayer times page
├── events.html             # Events page
├── gallery.html            # Gallery page
├── blog.html               # Blog page
├── contact.html            # Contact page
├── donate.html             # Donation page
├── css/
│   ├── style.css          # Main stylesheet
│   └── pages.css          # Page-specific styles
├── js/
│   ├── main.js            # Main JavaScript
│   ├── prayer-times.js    # Prayer times API integration
│   ├── prayer-times-page.js
│   ├── events.js          # Events functionality
│   ├── donate.js          # Donation functionality
│   ├── contact.js         # Contact form
│   ├── gallery.js         # Gallery functionality
│   ├── blog.js            # Blog functionality
│   └── pwa.js              # PWA functionality
├── icons/                  # App icons (PWA)
├── electron/
│   ├── main.js            # Electron main process
│   └── preload.js         # Electron preload script
├── package.json           # Node.js & Electron configuration
├── manifest.json         # PWA manifest
├── sw.js                 # Service Worker
├── generate-icons.html   # Icon generator tool
├── run-desktop-app.ps1   # Quick start script
├── Dockerfile             # Docker image configuration
├── docker-compose.yml     # Docker Compose configuration
├── nginx.conf             # Nginx server configuration
├── deploy.sh              # Deployment script (Linux/Mac)
├── deploy.ps1             # Deployment script (Windows)
├── DEPLOYMENT.md          # Detailed deployment guide
├── PWA_GUIDE.md           # PWA documentation
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- For local development: A simple HTTP server OR Docker
- For production deployment: Docker (recommended)

### Installation Options

#### Option 1: Docker Deployment (Recommended) 🐳

**Quick Deploy:**
```bash
# Linux/Mac
chmod +x deploy.sh
./deploy.sh

# Windows (PowerShell)
.\deploy.ps1

# Or manually
docker-compose up -d --build
```

The website will be available at `http://localhost`

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

#### Option 2: Local Development Server

1. Clone or download this repository
2. Open the project folder
3. Serve the files using a local web server:

   **Using Python:**
   ```bash
   python -m http.server 8000
   ```

   **Using Node.js (http-server):**
   ```bash
   npx http-server
   ```

   **Using PHP:**
   ```bash
   php -S localhost:8000
   ```

4. Open your browser and navigate to `http://localhost:8000`

## ⚙️ Configuration

### Prayer Times

Update the address and calculation method in `js/prayer-times.js`:

```javascript
// Update address and method based on your Masjid location
// Method options: 1=MWL, 2=ISNA, 3=Egypt, 4=Makkah, 5=Karachi, 8=Gulf, 12=JAKIM (Malaysia)
// See https://aladhan.com/calculation-methods for full list
const prayerCalculator = new PrayerTimes('Your City, Your Country', 12);
```

**Available Calculation Methods:**
- 1: Muslim World League
- 2: Islamic Society of North America (ISNA)
- 3: Egyptian General Authority of Survey
- 4: Umm Al-Qura University, Makkah
- 5: University of Islamic Sciences, Karachi
- 8: Gulf Region
- 12: Jabatan Kemajuan Islam Malaysia (JAKIM)
- And more... See [AlAdhan Calculation Methods](https://aladhan.com/calculation-methods)

### Contact Information

Update contact details in:
- `index.html` (footer)
- `contact.html` (contact page)
- All other pages (footer sections)

### Google Maps

Update the Google Maps embed URL in `contact.html` with your Masjid's location.

### Social Media Links

Update social media links in the footer of all pages.

## 🎨 Customization

### Colors

Modify CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #1e7e34;
    --secondary-color: #0066cc;
    --accent-color: #ffc107;
    /* ... */
}
```

### Content

- Update event data in `js/events.js`
- Update gallery images in `js/gallery.js`
- Update blog posts in `js/blog.js`
- Modify announcement content in `index.html`

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🔧 Features to Customize

### Payment Integration

The donation form is ready for integration with payment gateways like:
- PayPal
- Stripe
- Square
- Bank payment APIs

### Backend Integration

Forms are currently set up for frontend-only. To make them functional:
1. Set up a backend server (Node.js, PHP, Python, etc.)
2. Create API endpoints for form submissions
3. Update form submission handlers in respective JavaScript files

### Content Management

For easier content management, consider integrating:
- WordPress (convert to theme)
- Headless CMS (Contentful, Strapi)
- Custom admin panel

## 🐳 Docker Deployment

The website is containerized for easy deployment. See [DEPLOYMENT.md](DEPLOYMENT.md) for complete deployment instructions.

**Quick Start:**
```bash
docker-compose up -d --build
```

**Features:**
- ✅ Production-ready nginx configuration
- ✅ Gzip compression enabled
- ✅ Static asset caching
- ✅ Health check endpoint
- ✅ Automatic restart on failure
- ✅ Easy updates with rebuild

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Notes

- Placeholder images are used for gallery items. Replace with actual photos.
- Sample data is included for events, blog posts, and gallery items.
- Update all placeholder text with actual Masjid information.
- **Prayer times are powered by the AlAdhan API** - a trusted and widely-used Islamic prayer times service. The API supports multiple calculation methods used around the world. Choose the method that matches your region's official calculation method.
- The API is free to use and doesn't require an API key for basic usage.
- For more information about calculation methods, visit: https://aladhan.com/calculation-methods

## 🤝 Contributing

This is a template website. Feel free to customize it according to your Masjid's specific needs.

## 📄 License

This project is provided as-is for use by Masjid MNSA and similar organizations.

## 🙏 Support

For questions or support, please contact the Masjid administration.

---

**May Allah accept our efforts and make this website beneficial for the community. Ameen.**
