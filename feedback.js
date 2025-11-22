document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.feedback-tabs .tab-btn');
    const requestFeedbackBtn = document.getElementById('request-feedback-btn');
    const feedbackRequestForm = document.getElementById('feedbackRequestForm');
    const respondFeedbackModal = document.getElementById('respondFeedbackModal');
    const respondFeedbackForm = document.getElementById('respondFeedbackForm');
    const closeBtn = respondFeedbackModal.querySelector('.close');
    
    let currentFeedbackItem = null;
    
    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // In a real app, this would filter feedback items
            showMessage(`Showing ${tabId} feedback`, 'info');
        });
    });
    
    // Request feedback form submission
    feedbackRequestForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const feedbackType = document.getElementById('feedback-type').value;
        const recipients = document.getElementById('feedback-recipients').value;
        const message = document.getElementById('feedback-message').value;
        
        // Send feedback request (in a real app, this would send to server)
        sendFeedbackRequest(feedbackType, recipients, message);
        
        // Show success message
        showMessage(`Feedback request sent to ${recipients} about ${feedbackType}`, 'success');
        
        // Reset form
        feedbackRequestForm.reset();
    });
    
    // Respond to feedback
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('respond')) {
            currentFeedbackItem = e.target.closest('.feedback-item');
            respondFeedbackModal.style.display = 'block';
        }
        
        if (e.target.classList.contains('mark-read')) {
            const feedbackItem = e.target.closest('.feedback-item');
            feedbackItem.classList.remove('unread');
            e.target.remove();
            
            // Update unread count
            updateUnreadCount();
            showMessage('Feedback marked as read', 'success');
        }
    });
    
    // Close respond modal
    closeBtn.addEventListener('click', function() {
        respondFeedbackModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === respondFeedbackModal) {
            respondFeedbackModal.style.display = 'none';
        }
    });
    
    // Respond to feedback form submission
    respondFeedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const responseMessage = document.getElementById('responseMessage').value;
        
        if (currentFeedbackItem && responseMessage.trim() !== '') {
            // Add response to the feedback item
            const responseDiv = document.createElement('div');
            responseDiv.className = 'feedback-response';
            responseDiv.innerHTML = `
                <strong>Your Response:</strong>
                <p>${responseMessage}</p>
            `;
            
            currentFeedbackItem.querySelector('.feedback-actions').before(responseDiv);
            
            // Remove respond button
            const respondBtn = currentFeedbackItem.querySelector('.respond');
            if (respondBtn) {
                respondBtn.remove();
            }
            
            // Show success message
            showMessage('Response sent successfully!', 'success');
            
            // Reset form and close modal
            respondFeedbackForm.reset();
            respondFeedbackModal.style.display = 'none';
            currentFeedbackItem = null;
        }
    });
    
    function sendFeedbackRequest(type, recipients, message) {
        // In a real app, this would send the request to a server
        console.log(`Sending feedback request: Type=${type}, Recipients=${recipients}, Message=${message}`);
    }
    
    function updateUnreadCount() {
        const unreadTab = document.querySelector('.feedback-tabs .tab-btn[data-tab="unread"]');
        const unreadItems = document.querySelectorAll('.feedback-item.unread');
        
        if (unreadTab) {
            unreadTab.textContent = `Unread (${unreadItems.length})`;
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