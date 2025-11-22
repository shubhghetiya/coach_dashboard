document.addEventListener('DOMContentLoaded', function() {
    const prevWeekBtn = document.getElementById('prev-week');
    const nextWeekBtn = document.getElementById('next-week');
    const currentWeekElement = document.getElementById('current-week');
    const addSessionBtn = document.getElementById('add-session-btn');
    const addSessionModal = document.getElementById('addSessionModal');
    const addSessionForm = document.getElementById('addSessionForm');
    const closeBtns = document.querySelectorAll('.close');
    const cancelSessionBtn = document.getElementById('cancelSession');
    
    let currentDate = new Date();
    
    // Calendar navigation
    if (prevWeekBtn && nextWeekBtn && currentWeekElement) {
        updateWeekDisplay();
        
        prevWeekBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() - 7);
            updateWeekDisplay();
            showMessage('Showing previous week', 'info');
        });
        
        nextWeekBtn.addEventListener('click', function() {
            currentDate.setDate(currentDate.getDate() + 7);
            updateWeekDisplay();
            showMessage('Showing next week', 'info');
        });
    }
    
    // Add session modal
    addSessionBtn.addEventListener('click', function() {
        openModal(addSessionModal);
        // Set default date to today
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('sessionDate').value = today;
    });
    
    // Close modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            closeModal(addSessionModal);
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === addSessionModal) {
            closeModal(addSessionModal);
        }
    });
    
    // Cancel session
    cancelSessionBtn.addEventListener('click', function() {
        closeModal(addSessionModal);
    });
    
    // Add session form submission
    addSessionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('sessionTitle').value;
        const date = document.getElementById('sessionDate').value;
        const time = document.getElementById('sessionTime').value;
        const duration = document.getElementById('sessionDuration').value;
        const location = document.getElementById('sessionLocation').value;
        const focus = document.getElementById('sessionFocus').value;
        const players = document.getElementById('sessionPlayers').value;
        const notes = document.getElementById('sessionNotes').value;
        
        // Create new session
        createNewSession(title, date, time, duration, location, focus, players, notes);
        
        // Show success message
        showMessage(`Training session "${title}" created successfully!`, 'success');
        
        // Reset form and close modal
        addSessionForm.reset();
        closeModal(addSessionModal);
    });
    
    // Session actions
    document.addEventListener('click', function(e) {
        // Notify players
        if (e.target.classList.contains('notify') || e.target.closest('.notify')) {
            const sessionItem = e.target.closest('.session-item, .session-card');
            const sessionName = sessionItem.querySelector('h4').textContent;
            showMessage(`Notification sent to players about: ${sessionName}`, 'success');
        }
        
        // Edit session
        if (e.target.classList.contains('edit') || e.target.closest('.edit')) {
            const sessionItem = e.target.closest('.session-item');
            const sessionName = sessionItem.querySelector('h4').textContent;
            showMessage(`Editing session: ${sessionName}`, 'info');
        }
        
        // Delete session
        if (e.target.classList.contains('delete') || e.target.closest('.delete')) {
            const sessionItem = e.target.closest('.session-item');
            const sessionName = sessionItem.querySelector('h4').textContent;
            
            if (confirm(`Are you sure you want to delete "${sessionName}"?`)) {
                sessionItem.style.opacity = '0.5';
                setTimeout(() => {
                    sessionItem.remove();
                    showMessage(`Session "${sessionName}" deleted successfully`, 'success');
                }, 500);
            }
        }
        
        // View details
        if (e.target.classList.contains('view-details') || e.target.closest('.view-details')) {
            const sessionCard = e.target.closest('.session-card');
            const sessionName = sessionCard.querySelector('h4').textContent;
            showMessage(`Viewing details for: ${sessionName}`, 'info');
        }
    });
    
    function updateWeekDisplay() {
        const startOfWeek = new Date(currentDate);
        startOfWeek.setDate(currentDate.getDate() - currentDate.getDay() + 1); // Start on Monday
        
        const options = { month: 'long', day: 'numeric', year: 'numeric' };
        currentWeekElement.textContent = `Week of ${startOfWeek.toLocaleDateString('en-US', options)}`;
    }
    
    function createNewSession(title, date, time, duration, location, focus, players, notes) {
        // Format date for display
        const sessionDate = new Date(date);
        const dayName = sessionDate.toLocaleDateString('en-US', { weekday: 'long' });
        
        // Calculate end time
        const startTime = new Date(`2000-01-01T${time}`);
        const endTime = new Date(startTime.getTime() + (duration * 60 * 60 * 1000));
        const endTimeString = endTime.toTimeString().slice(0, 5);
        const timeDisplay = `${time} - ${endTimeString}`;
        
        // Find the appropriate day container
        const dayContainers = document.querySelectorAll('.calendar-day');
        let targetContainer = null;
        
        dayContainers.forEach(container => {
            if (container.querySelector('.day-header').textContent === dayName) {
                targetContainer = container.querySelector('.day-sessions');
            }
        });
        
        if (targetContainer) {
            const sessionItem = document.createElement('div');
            sessionItem.className = 'session-item';
            sessionItem.innerHTML = `
                <div class="session-header">
                    <h4>${title}</h4>
                    <span class="session-time">${timeDisplay}</span>
                </div>
                <p><i class="fas fa-map-marker-alt"></i> ${location}</p>
                <p><i class="fas fa-bullseye"></i> Focus: ${focus}</p>
                <div class="session-stats">
                    <span><i class="fas fa-users"></i> ${players === 'all' ? 'All' : players} players</span>
                    <span><i class="fas fa-check-circle"></i> 0 confirmed</span>
                </div>
                <div class="session-actions">
                    <button class="action-btn edit">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="action-btn notify">
                        <i class="fas fa-bell"></i> Notify
                    </button>
                    <button class="action-btn delete">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            `;
            
            targetContainer.appendChild(sessionItem);
        }
        
        // Also add to upcoming sessions
        const upcomingSessions = document.querySelector('.session-list');
        if (upcomingSessions) {
            const sessionCard = document.createElement('div');
            sessionCard.className = 'session-card';
            sessionCard.innerHTML = `
                <div class="session-card-header">
                    <h4>${title}</h4>
                    <span class="session-badge upcoming">${dayName}</span>
                </div>
                <p><i class="far fa-clock"></i> ${timeDisplay}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${location}</p>
                <div class="session-card-stats">
                    <span><i class="fas fa-users"></i> 0/${players === 'all' ? 'All' : players} players</span>
                    <span class="attendance-low">0% attendance</span>
                </div>
                <button class="action-btn view-details">
                    <i class="fas fa-eye"></i> View Details
                </button>
            `;
            
            upcomingSessions.appendChild(sessionCard);
        }
    }
    
    function openModal(modal) {
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModal(modal) {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = 'auto';
    }
    
    function showMessage(message, type) {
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
        } else if (type === 'error') {
            messageEl.style.background = 'var(--danger)';
        } else {
            messageEl.style.background = 'var(--info)';
        }
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
});