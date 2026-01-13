// Gallery Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadGallery();
    setupGalleryFilters();
    setupLightbox();
});

const galleryData = [
    { id: 1, category: 'events', title: 'Community Iftar 2024', image: 'https://via.placeholder.com/600x400?text=Community+Iftar' },
    { id: 2, category: 'prayer', title: 'Friday Prayer', image: 'https://via.placeholder.com/600x400?text=Friday+Prayer' },
    { id: 3, category: 'education', title: 'Quran Class', image: 'https://via.placeholder.com/600x400?text=Quran+Class' },
    { id: 4, category: 'community', title: 'Community Gathering', image: 'https://via.placeholder.com/600x400?text=Community+Gathering' },
    { id: 5, category: 'events', title: 'Ramadan Preparation', image: 'https://via.placeholder.com/600x400?text=Ramadan+Preparation' },
    { id: 6, category: 'prayer', title: 'Eid Prayer', image: 'https://via.placeholder.com/600x400?text=Eid+Prayer' },
    { id: 7, category: 'education', title: 'Islamic Studies', image: 'https://via.placeholder.com/600x400?text=Islamic+Studies' },
    { id: 8, category: 'community', title: 'Charity Event', image: 'https://via.placeholder.com/600x400?text=Charity+Event' },
    { id: 9, category: 'events', title: 'Annual Dinner', image: 'https://via.placeholder.com/600x400?text=Annual+Dinner' },
    { id: 10, category: 'prayer', title: 'Tarawih Prayer', image: 'https://via.placeholder.com/600x400?text=Tarawih+Prayer' },
    { id: 11, category: 'education', title: 'Youth Program', image: 'https://via.placeholder.com/600x400?text=Youth+Program' },
    { id: 12, category: 'community', title: 'Volunteer Day', image: 'https://via.placeholder.com/600x400?text=Volunteer+Day' }
];

let filteredGallery = galleryData;
let currentImageIndex = 0;

function loadGallery() {
    displayGallery(filteredGallery);
}

function displayGallery(items) {
    const container = document.getElementById('galleryGrid');
    if (!container) return;

    container.innerHTML = '';

    if (items.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">No images found.</p>';
        return;
    }

    items.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.setAttribute('data-category', item.category);
        galleryItem.setAttribute('data-index', index);
        
        galleryItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-item-overlay">
                <h4>${item.title}</h4>
            </div>
        `;
        
        galleryItem.addEventListener('click', function() {
            openLightbox(index);
        });
        
        container.appendChild(galleryItem);
    });
}

function setupGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter gallery
            const filter = this.getAttribute('data-filter');
            if (filter === 'all') {
                filteredGallery = galleryData;
            } else {
                filteredGallery = galleryData.filter(item => item.category === filter);
            }
            
            displayGallery(filteredGallery);
        });
    });
}

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    
    if (!lightbox || !lightboxImage) return;
    
    currentImageIndex = index;
    const item = filteredGallery[index];
    
    lightboxImage.src = item.image;
    lightboxImage.alt = item.title;
    
    if (lightboxCaption) {
        lightboxCaption.textContent = item.title;
    }
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredGallery.length;
    updateLightboxImage();
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredGallery.length) % filteredGallery.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const item = filteredGallery[currentImageIndex];
    
    if (lightboxImage) {
        lightboxImage.src = item.image;
        lightboxImage.alt = item.title;
    }
    
    if (lightboxCaption) {
        lightboxCaption.textContent = item.title;
    }
}

function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.querySelector('.lightbox-close');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeLightbox);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', showPrevImage);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', showNextImage);
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (!lightbox || !lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            showPrevImage();
        } else if (e.key === 'ArrowRight') {
            showNextImage();
        }
    });
}
