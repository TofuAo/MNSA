# 🚀 Deployment Guide - Masjid MNSA Website

This guide explains how to deploy the Masjid MNSA website using Docker.

## 📋 Prerequisites

1. **Docker** (version 20.10 or later)
   - Download: https://www.docker.com/get-started
   - Docker Desktop includes Docker Compose

2. **Docker Compose** (version 2.0 or later)
   - Usually included with Docker Desktop

## 🐳 Quick Start

### Option 1: Using Docker Compose (Recommended)

#### Linux/Mac:
```bash
# Make deploy script executable
chmod +x deploy.sh

# Deploy
./deploy.sh
```

#### Windows (PowerShell):
```powershell
# Deploy
.\deploy.ps1
```

#### Manual Docker Compose:
```bash
# Build and start
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### Option 2: Using Docker Directly

```bash
# Build the image
docker build -t masjid-mnsa-website .

# Run the container
docker run -d \
  --name masjid-website \
  -p 80:80 \
  --restart unless-stopped \
  masjid-mnsa-website

# View logs
docker logs -f masjid-website

# Stop
docker stop masjid-website
docker rm masjid-website
```

## 🌐 Accessing the Website

After deployment, the website will be available at:
- **Local**: http://localhost
- **Network**: http://YOUR_SERVER_IP

## 🔧 Configuration

### Changing Port

Edit `docker-compose.yml`:
```yaml
ports:
  - "8080:80"  # Change 8080 to your desired port
```

### Updating Website Files

1. **Method 1: Rebuild Container** (Recommended for production)
   ```bash
   # Make your changes to files
   docker-compose up -d --build
   ```

2. **Method 2: Volume Mount** (For development)
   Uncomment the volume line in `docker-compose.yml`:
   ```yaml
   volumes:
     - ./:/usr/share/nginx/html:ro
   ```
   Then restart:
   ```bash
   docker-compose restart
   ```

### Customizing Nginx Configuration

Edit `nginx.conf` and rebuild:
```bash
docker-compose up -d --build
```

## 📦 Production Deployment

### 1. Update Configuration

Before deploying to production:

1. **Update Prayer Times Location** (`js/prayer-times.js`):
   ```javascript
   const prayerCalculator = new PrayerTimes('Your City, Your Country', METHOD);
   ```

2. **Update Contact Information** (all HTML files)

3. **Update Google Maps** (`contact.html`)

4. **Update Social Media Links** (all HTML files)

### 2. Build Production Image

```bash
docker-compose -f docker-compose.yml build --no-cache
```

### 3. Deploy to Server

#### Using Docker on Remote Server:
```bash
# Copy files to server
scp -r * user@server:/path/to/masjid-website/

# SSH into server
ssh user@server

# Navigate to directory
cd /path/to/masjid-website

# Deploy
docker-compose up -d --build
```

#### Using Docker Registry:
```bash
# Tag image
docker tag masjid-mnsa-website:latest your-registry/masjid-mnsa-website:latest

# Push to registry
docker push your-registry/masjid-mnsa-website:latest

# On server, pull and run
docker pull your-registry/masjid-mnsa-website:latest
docker run -d -p 80:80 --name masjid-website your-registry/masjid-mnsa-website:latest
```

## 🔍 Monitoring & Maintenance

### View Logs
```bash
# Docker Compose
docker-compose logs -f

# Docker
docker logs -f masjid-website
```

### Check Container Status
```bash
docker-compose ps
# or
docker ps
```

### Health Check
```bash
# Check if website is responding
curl http://localhost/health

# Should return: healthy
```

### Restart Container
```bash
docker-compose restart
# or
docker restart masjid-website
```

### Update Website
```bash
# Pull latest changes (if using git)
git pull

# Rebuild and restart
docker-compose up -d --build
```

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Find process using port 80
sudo lsof -i :80  # Linux/Mac
netstat -ano | findstr :80  # Windows

# Change port in docker-compose.yml
ports:
  - "8080:80"
```

### Permission Denied
```bash
# Linux: Add user to docker group
sudo usermod -aG docker $USER
# Log out and log back in
```

### Container Won't Start
```bash
# Check logs
docker-compose logs

# Check container status
docker-compose ps

# Rebuild from scratch
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Website Not Loading
1. Check if container is running: `docker ps`
2. Check logs: `docker-compose logs`
3. Verify port mapping: `docker-compose ps`
4. Test health endpoint: `curl http://localhost/health`

## 🔒 Security Considerations

1. **Use HTTPS in Production**
   - Set up reverse proxy (nginx, traefik, etc.)
   - Use Let's Encrypt for SSL certificates
   - Update nginx.conf to redirect HTTP to HTTPS

2. **Firewall Rules**
   - Only expose necessary ports
   - Use firewall to restrict access

3. **Regular Updates**
   - Keep Docker images updated
   - Regularly rebuild with latest nginx base image

## 📊 Performance Optimization

The Docker setup includes:
- ✅ Gzip compression
- ✅ Static asset caching
- ✅ Optimized nginx configuration
- ✅ Health checks

## 🔄 CI/CD Integration

### GitHub Actions Example:
```yaml
name: Deploy Website

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build and deploy
        run: |
          docker-compose up -d --build
```

## 📝 Notes

- The website runs on port 80 by default
- All static files are served by nginx
- Changes require container rebuild to take effect
- Health check endpoint: `/health`
- Container automatically restarts on failure

## 🆘 Support

For deployment issues:
1. Check Docker logs: `docker-compose logs`
2. Verify Docker is running: `docker ps`
3. Check nginx configuration: `docker exec masjid-website nginx -t`
4. Review this guide and README.md

---

**May Allah accept our efforts. Ameen.** 🤲
