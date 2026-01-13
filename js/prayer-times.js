// Prayer Times API Integration for Masjid MNSA
// Uses AlAdhan API: https://aladhan.com/calculation-methods
// API Documentation: https://aladhan.com/prayer-times-api

class PrayerTimes {
    constructor(address = 'Kuala Lumpur, Malaysia', method = 8) {
        // Default: Kuala Lumpur, Malaysia
        // Method 8 = Gulf Region (can be changed based on your location)
        // Common methods: 1=MWL, 2=ISNA, 3=Egypt, 4=Makkah, 5=Karachi, 8=Gulf, 12=JAKIM (Malaysia)
        // See https://aladhan.com/calculation-methods for full list
        this.address = address;
        this.method = method;
        this.apiBase = 'https://api.aladhan.com/v1';
        this.cache = {}; // Cache for prayer times
    }

    // Format date for API (DD-MM-YYYY)
    formatDate(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }

    // Get prayer times from AlAdhan API
    async getPrayerTimes(date = new Date()) {
        const dateStr = this.formatDate(date);
        const cacheKey = `${dateStr}-${this.method}`;

        // Check cache first
        if (this.cache[cacheKey]) {
            return this.cache[cacheKey];
        }

        try {
            // Use timingsByAddress endpoint
            const url = `${this.apiBase}/timingsByAddress/${dateStr}?address=${encodeURIComponent(this.address)}&method=${this.method}`;
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.code !== 200) {
                throw new Error(`API returned error: ${data.status}`);
            }

            const timings = data.data.timings;
            const formattedTimes = {
                fajr: this.extractTime(timings.Fajr),
                dhuhr: this.extractTime(timings.Dhuhr),
                asr: this.extractTime(timings.Asr),
                maghrib: this.extractTime(timings.Maghrib),
                isha: this.extractTime(timings.Isha)
            };

            // Cache the result
            this.cache[cacheKey] = formattedTimes;
            return formattedTimes;
        } catch (error) {
            console.error('Error fetching prayer times:', error);
            // Return fallback times if API fails
            return this.getFallbackTimes(date);
        }
    }

    // Extract time from API format (HH:MM)
    extractTime(timeString) {
        // API returns time in format "HH:MM (GMT+XX:XX)" or just "HH:MM"
        return timeString.split(' ')[0];
    }

    // Fallback times if API fails (basic calculation)
    getFallbackTimes(date) {
        // Simple fallback - you can customize these
        return {
            fajr: '05:30',
            dhuhr: '12:30',
            asr: '15:45',
            maghrib: '18:30',
            isha: '19:45'
        };
    }

    // Get formatted prayer times (async version)
    async getFormattedTimes(date = new Date()) {
        return await this.getPrayerTimes(date);
    }

    // Get monthly calendar from API
    async getMonthlyCalendar(year, month) {
        try {
            const url = `${this.apiBase}/calendarByAddress/${year}/${month}?address=${encodeURIComponent(this.address)}&method=${this.method}`;
            
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.code !== 200) {
                throw new Error(`API returned error: ${data.status}`);
            }

            return data.data.map(day => ({
                date: day.date.gregorian.date,
                timings: {
                    fajr: this.extractTime(day.timings.Fajr),
                    dhuhr: this.extractTime(day.timings.Dhuhr),
                    asr: this.extractTime(day.timings.Asr),
                    maghrib: this.extractTime(day.timings.Maghrib),
                    isha: this.extractTime(day.timings.Isha)
                }
            }));
        } catch (error) {
            console.error('Error fetching monthly calendar:', error);
            return [];
        }
    }
}

// Initialize prayer times API client
// Update address and method based on your Masjid location
// Method options: 1=MWL, 2=ISNA, 3=Egypt, 4=Makkah, 5=Karachi, 8=Gulf, 12=JAKIM (Malaysia)
const prayerCalculator = new PrayerTimes('Kuala Lumpur, Malaysia', 12); // Using JAKIM method for Malaysia

// Display prayer times on page load
document.addEventListener('DOMContentLoaded', async function() {
    await displayPrayerTimes();
});

async function displayPrayerTimes() {
    const today = new Date();
    
    try {
        const times = await prayerCalculator.getFormattedTimes(today);
        
        const prayerNames = {
            fajr: 'Fajr',
            dhuhr: 'Dhuhr',
            asr: 'Asr',
            maghrib: 'Maghrib',
            isha: 'Isha'
        };

        // Display in hero section
        const heroPrayerTimes = document.getElementById('heroPrayerTimes');
        if (heroPrayerTimes) {
            heroPrayerTimes.innerHTML = '';
            Object.keys(times).forEach(key => {
                const card = document.createElement('div');
                card.className = 'prayer-time-card';
                card.innerHTML = `
                    <div class="prayer-name">${prayerNames[key]}</div>
                    <div class="prayer-time">${times[key]}</div>
                `;
                heroPrayerTimes.appendChild(card);
            });
        }
    } catch (error) {
        console.error('Error displaying prayer times:', error);
        // Show error message or fallback
        const heroPrayerTimes = document.getElementById('heroPrayerTimes');
        if (heroPrayerTimes) {
            heroPrayerTimes.innerHTML = '<p style="text-align: center; color: #dc3545;">Unable to load prayer times. Please try again later.</p>';
        }
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PrayerTimes;
}
