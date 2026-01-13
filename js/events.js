// Events Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadAllEvents();
    setupEventFilters();
    setupEventModal();
});

const eventsData = [
    {
        id: 1,
        title: 'Weekly Tafsir Class',
        date: '2024-03-22',
        time: '8:00 PM',
        type: 'education',
        category: 'Education',
        description: 'Join us for weekly Tafsir classes every Friday evening. Learn the meanings and interpretations of the Quran.',
        location: 'Main Hall',
        registration: true
    },
    {
        id: 2,
        title: 'Community Iftar',
        date: '2024-03-25',
        time: '6:30 PM',
        type: 'community',
        category: 'Community',
        description: 'Community iftar dinner for all members. Please register in advance to help us prepare.',
        location: 'Community Center',
        registration: true
    },
    {
        id: 3,
        title: 'Quran Memorization Class',
        date: '2024-04-01',
        time: '5:00 PM',
        type: 'education',
        category: 'Education',
        description: 'New Quran memorization classes for children and adults. Multiple levels available.',
        location: 'Education Wing',
        registration: true
    },
    {
        id: 4,
        title: 'Charity Drive - Food Distribution',
        date: '2024-03-28',
        time: '10:00 AM',
        type: 'charity',
        category: 'Charity',
        description: 'Help us distribute food packages to families in need. Volunteers welcome!',
        location: 'Main Entrance',
        registration: false
    },
    {
        id: 5,
        title: 'Friday Khutbah - Unity in Community',
        date: '2024-03-29',
        time: '1:00 PM',
        type: 'spiritual',
        category: 'Spiritual',
        description: 'Special Friday sermon focusing on building unity within our community.',
        location: 'Main Prayer Hall',
        registration: false
    },
    {
        id: 6,
        title: 'Ramadan Preparation Workshop',
        date: '2024-04-05',
        time: '7:00 PM',
        type: 'spiritual',
        category: 'Spiritual',
        description: 'Learn how to prepare spiritually and physically for the upcoming Ramadan.',
        location: 'Community Center',
        registration: true
    }
];

let filteredEvents = eventsData;

function loadAllEvents() {
    displayEvents(filteredEvents);
}

function displayEvents(events) {
    const container = document.getElementById('eventsList');
    if (!container) return;

    container.innerHTML = '';

    if (events.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">No events found.</p>';
        return;
    }

    events.forEach(event => {
        const eventItem = document.createElement('div');
        eventItem.className = 'event-item';
        eventItem.setAttribute('data-type', event.type);
        
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric',
            year: 'numeric'
        });

        eventItem.innerHTML = `
            <div class="event-item-image">
                <i class="fas fa-calendar-alt"></i>
            </div>
            <div class="event-item-content">
                <div class="event-item-header">
                    <div>
                        <h3>${event.title}</h3>
                        <div class="event-item-meta">
                            <span><i class="far fa-calendar"></i> ${formattedDate}</span>
                            <span><i class="far fa-clock"></i> ${event.time}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${event.location}</span>
                        </div>
                    </div>
                    <span class="event-type">${event.category}</span>
                </div>
                <p>${event.description}</p>
                <div class="event-item-actions">
                    ${event.registration ? `<button class="btn btn-primary register-btn" data-event-id="${event.id}">Register</button>` : ''}
                </div>
            </div>
        `;
        container.appendChild(eventItem);
    });

    // Add event listeners to register buttons
    document.querySelectorAll('.register-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const eventId = parseInt(this.getAttribute('data-event-id'));
            openEventModal(eventId);
        });
    });
}

function setupEventFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter events
            const filter = this.getAttribute('data-filter');
            if (filter === 'all') {
                filteredEvents = eventsData;
            } else {
                filteredEvents = eventsData.filter(event => event.type === filter);
            }
            
            displayEvents(filteredEvents);
        });
    });
}

function openEventModal(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;

    const modal = document.getElementById('eventModal');
    const modalTitle = document.getElementById('modalEventTitle');
    const form = document.getElementById('eventRegistrationForm');

    if (modalTitle) {
        modalTitle.textContent = `Register for: ${event.title}`;
    }

    if (modal) {
        modal.style.display = 'block';
    }

    // Store event ID in form
    if (form) {
        form.setAttribute('data-event-id', eventId);
    }
}

function setupEventModal() {
    const modal = document.getElementById('eventModal');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('eventRegistrationForm');

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }

    if (modal) {
        window.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const eventId = form.getAttribute('data-event-id');
            
            // In a real application, this would send data to a server
            alert('Thank you for registering! We will contact you soon with confirmation details.');
            
            form.reset();
            if (modal) {
                modal.style.display = 'none';
            }
        });
    }
}
