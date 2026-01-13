// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    setupContactForm();
});

function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // In a real application, this would send data to a server
            alert('Thank you for your message! We will get back to you as soon as possible.');
            
            // Reset form
            form.reset();
        });
    }
}
