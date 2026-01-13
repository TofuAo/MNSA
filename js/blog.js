// Blog Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadBlogPosts();
    setupBlogFilters();
});

const blogPosts = [
    {
        id: 1,
        title: 'The Importance of Community in Islam',
        date: '2024-03-15',
        author: 'Imam [Name]',
        category: 'community',
        excerpt: 'Community is at the heart of Islamic teachings. Learn how we can strengthen our bonds and support one another...',
        image: 'https://via.placeholder.com/600x400?text=Community+Article'
    },
    {
        id: 2,
        title: 'Friday Khutbah: Patience and Perseverance',
        date: '2024-03-08',
        author: 'Imam [Name]',
        category: 'khutbah',
        excerpt: 'This week\'s khutbah explores the virtue of patience (sabr) and how it helps us navigate life\'s challenges...',
        image: 'https://via.placeholder.com/600x400?text=Khutbah+Summary'
    },
    {
        id: 3,
        title: 'Preparing for Ramadan: A Spiritual Guide',
        date: '2024-03-01',
        author: 'Community Team',
        category: 'ramadan',
        excerpt: 'As Ramadan approaches, here are some tips to help you prepare spiritually and physically for this blessed month...',
        image: 'https://via.placeholder.com/600x400?text=Ramadan+Guide'
    },
    {
        id: 4,
        title: 'Understanding Zakat: Your Obligation and Impact',
        date: '2024-02-22',
        author: 'Education Committee',
        category: 'education',
        excerpt: 'Learn about the importance of Zakat, how to calculate it, and the positive impact it has on our community...',
        image: 'https://via.placeholder.com/600x400?text=Zakat+Article'
    },
    {
        id: 5,
        title: 'Building Strong Families: Islamic Principles',
        date: '2024-02-15',
        author: 'Community Team',
        category: 'community',
        excerpt: 'Discover Islamic teachings on family values and how to build strong, loving relationships at home...',
        image: 'https://via.placeholder.com/600x400?text=Family+Values'
    },
    {
        id: 6,
        title: 'The Power of Dua: Connecting with Allah',
        date: '2024-02-08',
        author: 'Imam [Name]',
        category: 'spiritual',
        excerpt: 'Explore the significance of dua (supplication) and how it strengthens our relationship with Allah...',
        image: 'https://via.placeholder.com/600x400?text=Dua+Article'
    }
];

let filteredPosts = blogPosts;

function loadBlogPosts() {
    displayBlogPosts(filteredPosts);
}

function displayBlogPosts(posts) {
    const container = document.getElementById('blogGrid');
    if (!container) return;

    container.innerHTML = '';

    if (posts.length === 0) {
        container.innerHTML = '<p style="text-align: center; padding: 2rem; color: var(--text-light);">No articles found.</p>';
        return;
    }

    posts.forEach(post => {
        const blogCard = document.createElement('a');
        blogCard.href = '#';
        blogCard.className = 'blog-card';
        blogCard.setAttribute('data-category', post.category);
        
        const postDate = new Date(post.date);
        const formattedDate = postDate.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
        });

        const categoryLabels = {
            'khutbah': 'Khutbah',
            'ramadan': 'Ramadan',
            'education': 'Education',
            'community': 'Community',
            'spiritual': 'Spiritual'
        };

        blogCard.innerHTML = `
            <div class="blog-card-image">
                <i class="fas fa-book-open"></i>
            </div>
            <div class="blog-card-content">
                <div class="blog-card-meta">
                    <span><i class="far fa-calendar"></i> ${formattedDate}</span>
                    <span><i class="fas fa-user"></i> ${post.author}</span>
                </div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <span class="blog-card-tag">${categoryLabels[post.category] || 'Article'}</span>
            </div>
        `;
        
        container.appendChild(blogCard);
    });
}

function setupBlogFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            // Filter posts
            const filter = this.getAttribute('data-filter');
            if (filter === 'all') {
                filteredPosts = blogPosts;
            } else {
                filteredPosts = blogPosts.filter(post => post.category === filter);
            }
            
            displayBlogPosts(filteredPosts);
        });
    });
}
