document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Accept any username and password
            if (username.trim() !== '' && password.trim() !== '') {
                // Store login state
                localStorage.setItem('coachLoggedIn', 'true');
                localStorage.setItem('coachName', username);
                
                // Show success message
                showMessage('Login successful! Redirecting...', 'success');
                
                // Redirect to dashboard
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            } else {
                showMessage('Please enter both username and password', 'error');
            }
        });
    }
    
    // Check if user is logged in on protected pages
    const protectedPages = [
        'dashboard.html', 'profile.html', 'notifications.html', 
        'players.html', 'training.html', 'performance.html',
        'attendance.html', 'matches.html', 'feedback.html', 'reports.html'
    ];
    
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage)) {
        const isLoggedIn = localStorage.getItem('coachLoggedIn');
        
        if (!isLoggedIn) {
            window.location.href = 'index.html';
        } else {
            // Set coach name if available
            const coachName = localStorage.getItem('coachName');
            if (coachName) {
                const userInfoElements = document.querySelectorAll('#userWelcome');
                userInfoElements.forEach(el => {
                    if (el) el.textContent = `Welcome, ${coachName}`;
                });
                
                const dashboardWelcome = document.getElementById('dashboardWelcome');
                if (dashboardWelcome) {
                    dashboardWelcome.textContent = `Welcome back, ${coachName}!`;
                }
            }
        }
    }
    
    function showMessage(message, type) {
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
        `;
        
        if (type === 'success') {
            messageEl.style.background = 'var(--success)';
        } else {
            messageEl.style.background = 'var(--danger)';
        }
        
        document.body.appendChild(messageEl);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
});