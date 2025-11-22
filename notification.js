document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const markAllReadBtn = document.getElementById('mark-all-read');
    const notificationsList = document.getElementById('notificationsList');
    
    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter notifications based on tab
            filterNotifications(tabId);
        });
    });
    
    // Mark all as read
    markAllReadBtn.addEventListener('click', function() {
        const unreadNotifications = document.querySelectorAll('.notification-item.unread');
        
        unreadNotifications.forEach(notification => {
            notification.classList.remove('unread');
        });
        
        // Update badge count
        updateBadgeCount(0);
        
        showMessage('All notifications marked as read', 'success');
    });
    
    // Handle notification actions
    notificationsList.addEventListener('click', function(e) {
        if (e.target.classList.contains('approve')) {
            const notification = e.target.closest('.notification-item');
            handleApproval(notification, true);
        }
        
        if (e.target.classList.contains('reject')) {
            const notification = e.target.closest('.notification-item');
            handleApproval(notification, false);
        }
        
        if (e.target.classList.contains('view')) {
            showMessage('Opening notification details...', 'info');
        }
    });
    
    function filterNotifications(tab) {
        const notifications = document.querySelectorAll('.notification-item');
        
        notifications.forEach(notification => {
            switch(tab) {
                case 'all':
                    notification.style.display = 'flex';
                    break;
                case 'unread':
                    if (notification.classList.contains('unread')) {
                        notification.style.display = 'flex';
                    } else {
                        notification.style.display = 'none';
                    }
                    break;
                case 'announcements':
                    // This would filter by notification type in a real app
                    if (notification.querySelector('.fa-bullhorn') || 
                        notification.querySelector('.fa-trophy')) {
                        notification.style.display = 'flex';
                    } else {
                        notification.style.display = 'none';
                    }
                    break;
            }
        });
    }
    
    function handleApproval(notification, approved) {
        const action = approved ? 'approved' : 'rejected';
        const playerName = notification.querySelector('h4').textContent.replace('New Registration Request', '').trim();
        
        // Remove notification with animation
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(-100%)';
        
        setTimeout(() => {
            notification.remove();
            updateBadgeCount();
            showMessage(`Registration ${action} for ${playerName}`, 'success');
        }, 300);
    }
    
    function updateBadgeCount(count) {
        const badge = document.querySelector('.badge');
        if (badge) {
            if (count !== undefined) {
                badge.textContent = count;
            } else {
                // Count remaining unread notifications
                const unreadCount = document.querySelectorAll('.notification-item.unread').length;
                badge.textContent = unreadCount;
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
            messageEl.style.background = 'var(--info)';
        }
        
        document.body.appendChild(messageEl);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
});