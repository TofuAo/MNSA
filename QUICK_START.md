# ⚡ Quick Start Guide

Get your Masjid MNSA website up and running in minutes!

## 🚀 Fastest Way to Deploy

### Step 1: Install Docker
- Download Docker Desktop: https://www.docker.com/get-started
- Install and start Docker Desktop

### Step 2: Deploy

**Windows (PowerShell):**
```powershell
.\deploy.ps1
```

**Linux/Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

**Or manually:**
```bash
docker-compose up -d --build
```

### Step 3: Access
Open your browser and go to: **http://localhost**

That's it! 🎉

## 📝 Before Production

1. **Update Prayer Times Location**
   - Edit `js/prayer-times.js`
   - Change: `new PrayerTimes('Your City, Your Country', METHOD)`

2. **Update Contact Information**
   - Edit all HTML files
   - Update addresses, phone numbers, emails

3. **Update Google Maps**
   - Edit `contact.html`
   - Replace the iframe src with your Masjid location

4. **Update Social Media Links**
   - Edit footer sections in all HTML files

## 🔄 Updating the Website

After making changes:
```bash
docker-compose up -d --build
```

## 🛑 Stopping the Website

```bash
docker-compose down
```

## 📖 Need More Help?

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

---

**Ready to deploy? Run the deploy script now!** 🚀
