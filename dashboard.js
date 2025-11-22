document.addEventListener('DOMContentLoaded', function() {
    // Set coach name if available
    const coachName = localStorage.getItem('coachName');
    if (coachName) {
        const userInfoElements = document.querySelectorAll('#userWelcome');
        userInfoElements.forEach(el => {
            el.textContent = `Welcome, ${coachName}`;
        });
        
        const dashboardWelcome = document.getElementById('dashboardWelcome');
        if (dashboardWelcome) {
            dashboardWelcome.textContent = `Welcome back, ${coachName}!`;
        }
    }
    
    // Update dashboard counts
    updateDashboardCounts();
    
    // Add sample activity
    addSampleActivity();
    
    // Initialize dashboard functionality
    initializeDashboard();
});

function updateDashboardCounts() {
    // In a real app, these would be fetched from an API
    const counts = {
        pending: 5,
        sessions: 3,
        performance: 12,
        feedback: 7
    };
    
    document.getElementById('pendingCount').textContent = counts.pending;
    document.getElementById('sessionCount').textContent = counts.sessions;
    document.getElementById('performanceCount').textContent = counts.performance;
    document.getElementById('feedbackCount').textContent = counts.feedback;
}

function addSampleActivity() {
    const activities = [
        'Team meeting scheduled for next Monday',
        'New training equipment arrived',
        'Player performance reviews completed',
        'Upcoming match strategy session planned'
    ];
    
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    const activityList = document.getElementById('activityList');
    
    if (activityList) {
        const newActivity = document.createElement('li');
        newActivity.textContent = randomActivity;
        newActivity.style.animation = 'fadeIn 0.5s ease';
        activityList.insertBefore(newActivity, activityList.firstChild);
        
        // Remove oldest activity if more than 5
        if (activityList.children.length > 5) {
            activityList.removeChild(activityList.lastChild);
        }
    }
}

function initializeDashboard() {
    // Add click handlers for dashboard cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            const cardTitle = this.querySelector('h3').textContent;
            showMessage(`Navigating to ${cardTitle} section...`, 'info');
        });
    });
    
    // Add hover effects
    const dashboardCards = document.querySelectorAll('.dashboard-cards .card');
    dashboardCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        });
    });
}

// Update dashboard every 30 seconds (simulated real-time updates)
setInterval(() => {
    addSampleActivity();
}, 30000);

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
        messageEl.style.background = 'var(--info)';
    }
    
    document.body.appendChild(messageEl);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageEl.remove();
    }, 3000);
}