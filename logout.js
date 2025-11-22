document.addEventListener('DOMContentLoaded', function() {
    // Clear login state
    localStorage.removeItem('coachLoggedIn');
    localStorage.removeItem('coachName');
    
    // Show logout message
    console.log('User logged out successfully');
    
    // Auto-redirect after 5 seconds
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 5000);
    
    // Add redirect countdown
    let countdown = 5;
    const countdownElement = document.createElement('div');
    countdownElement.style.cssText = `
        text-align: center;
        margin-top: 1rem;
        color: var(--gray);
        font-size: 0.9rem;
    `;
    countdownElement.textContent = `Redirecting to login page in ${countdown} seconds...`;
    
    const logoutContent = document.querySelector('.logout-content');
    if (logoutContent) {
        logoutContent.appendChild(countdownElement);
        
        // Update countdown every second
        const countdownInterval = setInterval(() => {
            countdown--;
            countdownElement.textContent = `Redirecting to login page in ${countdown} seconds...`;
            
            if (countdown <= 0) {
                clearInterval(countdownInterval);
            }
        }, 1000);
    }
});