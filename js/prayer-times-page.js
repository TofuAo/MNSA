// Prayer Times Page JavaScript
// Uses AlAdhan API for accurate prayer times

document.addEventListener('DOMContentLoaded', async function() {
    await displayTodayPrayerTimes();
    await displayMonthlyPrayerTimes();
    setupMonthNavigation();
    
    // Display current date
    const currentDate = document.getElementById('currentDate');
    if (currentDate) {
        const today = new Date();
        currentDate.textContent = today.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }
});

async function displayTodayPrayerTimes() {
    const container = document.getElementById('todayPrayerTimes');
    if (!container) return;

    // Show loading state
    container.innerHTML = '<p style="text-align: center; padding: 2rem;">Loading prayer times...</p>';

    try {
        const today = new Date();
        const times = await prayerCalculator.getFormattedTimes(today);
        
        const prayerNames = {
            fajr: 'Fajr',
            dhuhr: 'Dhuhr',
            asr: 'Asr',
            maghrib: 'Maghrib',
            isha: 'Isha'
        };

        container.innerHTML = '';
        Object.keys(times).forEach(key => {
            const card = document.createElement('div');
            card.className = 'today-prayer-time-card';
            card.innerHTML = `
                <div class="prayer-name">${prayerNames[key]}</div>
                <div class="prayer-time">${times[key]}</div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error loading prayer times:', error);
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: #dc3545;">Unable to load prayer times. Please try again later.</p>';
    }
}

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

async function displayMonthlyPrayerTimes() {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const monthHeader = document.getElementById('currentMonth');
    if (monthHeader) {
        monthHeader.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    }

    const tableBody = document.getElementById('monthlyTableBody');
    if (!tableBody) return;

    // Show loading state
    tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">Loading monthly schedule...</td></tr>';

    try {
        // Note: AlAdhan API uses 1-based months, JavaScript uses 0-based
        const calendar = await prayerCalculator.getMonthlyCalendar(currentYear, currentMonth + 1);
        
        tableBody.innerHTML = '';

        if (calendar.length === 0) {
            tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #dc3545;">Unable to load prayer times. Please try again later.</td></tr>';
            return;
        }

        calendar.forEach(day => {
            const dayNumber = parseInt(day.date.split('-')[0]);
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${dayNumber}</td>
                <td>${day.timings.fajr}</td>
                <td>${day.timings.dhuhr}</td>
                <td>${day.timings.asr}</td>
                <td>${day.timings.maghrib}</td>
                <td>${day.timings.isha}</td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.error('Error loading monthly calendar:', error);
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #dc3545;">Unable to load prayer times. Please try again later.</td></tr>';
    }
}

function setupMonthNavigation() {
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');

    if (prevBtn) {
        prevBtn.addEventListener('click', async function() {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            await displayMonthlyPrayerTimes();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', async function() {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            await displayMonthlyPrayerTimes();
        });
    }
}
