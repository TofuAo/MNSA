// Donation Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    setupFundSelection();
    setupDonationForm();
});

function setupFundSelection() {
    const fundCards = document.querySelectorAll('.fund-card');
    const fundSelect = document.getElementById('donationFund');

    fundCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all cards
            fundCards.forEach(c => c.classList.remove('selected'));
            
            // Add selected class to clicked card
            this.classList.add('selected');
            
            // Update select dropdown
            const fundType = this.getAttribute('data-fund');
            if (fundSelect) {
                fundSelect.value = fundType;
            }
        });
    });
}

function setupDonationForm() {
    const form = document.getElementById('donationForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            
            // Validate amount
            const amount = parseFloat(data.amount);
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid donation amount.');
                return;
            }
            
            // In a real application, this would integrate with a payment gateway
            // For now, we'll show a confirmation message
            const fundName = getFundName(data.fund);
            const recurring = data.recurring ? ' (Recurring Monthly)' : '';
            
            const confirmMessage = `Thank you for your donation!\n\n` +
                `Amount: $${amount.toFixed(2)}\n` +
                `Fund: ${fundName}${recurring}\n\n` +
                `In a production environment, you would be redirected to a secure payment gateway.`;
            
            alert(confirmMessage);
            
            // Reset form
            form.reset();
        });
    }
}

function getFundName(fundType) {
    const fundNames = {
        'general': 'General Fund',
        'building': 'Building Fund',
        'charity': 'Charity Fund',
        'zakat': 'Zakat Fund',
        'education': 'Education Fund',
        'ramadan': 'Ramadan Fund'
    };
    return fundNames[fundType] || 'General Fund';
}
