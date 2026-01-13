// Main JavaScript for Masjid MNSA Website

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Announcements Slider
    initAnnouncementsSlider();
    
    // Load Events
    loadEvents();
});

// Announcements Slider Functionality
function initAnnouncementsSlider() {
    const slides = document.querySelectorAll('.announcement-slide');
    const prevBtn = document.getElementById('prevAnnouncement');
    const nextBtn = document.getElementById('nextAnnouncement');
    const dotsContainer = document.getElementById('announcementDots');
    
    if (!slides.length) return;

    let currentSlide = 0;

    // Create dots
    if (dotsContainer) {
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.slider-dot');
                if (dots[i]) {
                    dots[i].classList.remove('active');
                }
            }
        });

        if (slides[index]) {
            slides[index].classList.add('active');
            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.slider-dot');
                if (dots[index]) {
                    dots[index].classList.add('active');
                }
            }
        }
        currentSlide = index;
    }

    function goToSlide(index) {
        if (index >= slides.length) {
            index = 0;
        } else if (index < 0) {
            index = slides.length - 1;
        }
        showSlide(index);
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Auto-advance slides every 5 seconds
    setInterval(nextSlide, 5000);
}

// Load Events Data
function loadEvents() {
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return;

    // Sample events data - in production, this would come from an API or CMS
    const events = [
        {
            title: 'Weekly Tafsir Class',
            date: 'Every Friday',
            time: '8:00 PM',
            type: 'Education',
            description: 'Join us for weekly Tafsir classes every Friday evening.'
        },
        {
            title: 'Community Iftar',
            date: 'March 25, 2024',
            time: '6:30 PM',
            type: 'Community',
            description: 'Community iftar dinner for all members. Please register in advance.'
        },
        {
            title: 'Quran Memorization Class',
            date: 'Starting April 1',
            time: '5:00 PM',
            type: 'Education',
            description: 'New Quran memorization classes for children and adults.'
        }
    ];

    eventsGrid.innerHTML = '';
    events.forEach(event => {
        const eventCard = document.createElement('a');
        eventCard.href = 'events.html';
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <div class="event-image">
                <i class="fas fa-calendar-alt"></i>
            </div>
            <div class="event-content">
                <div class="event-date">
                    <i class="far fa-calendar"></i> ${event.date}
                </div>
                <h3>${event.title}</h3>
                <p>${event.description}</p>
                <span class="event-type">${event.type}</span>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Form Validation Helper
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
        } else {
            input.classList.remove('error');
        }
    });

    return isValid;
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
