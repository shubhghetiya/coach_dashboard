document.addEventListener('DOMContentLoaded', function() {
    const addMatchBtn = document.getElementById('add-match-btn');
    const addMatchModal = document.getElementById('addMatchModal');
    const addMatchForm = document.getElementById('addMatchForm');
    const closeBtn = addMatchModal.querySelector('.close');
    
    // Add match modal
    addMatchBtn.addEventListener('click', function() {
        addMatchModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        addMatchModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === addMatchModal) {
            addMatchModal.style.display = 'none';
        }
    });
    
    // Add match form submission
    addMatchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const title = document.getElementById('matchTitle').value;
        const date = document.getElementById('matchDate').value;
        const time = document.getElementById('matchTime').value;
        const opponent = document.getElementById('matchOpponent').value;
        const venue = document.getElementById('matchVenue').value;
        
        // Create new match
        createNewMatch(title, date, time, opponent, venue);
        
        // Show success message
        showMessage(`Match "${title}" added successfully!`, 'success');
        
        // Reset form and close modal
        addMatchForm.reset();
        addMatchModal.style.display = 'none';
    });
    
    // Match actions
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('register')) {
            const matchCard = e.target.closest('.match-card');
            const matchName = matchCard.querySelector('h4').textContent;
            
            showMessage(`Opening player registration for: ${matchName}`, 'info');
        }
        
        if (e.target.classList.contains('view')) {
            const matchCard = e.target.closest('.match-card');
            const matchName = matchCard.querySelector('h4').textContent;
            
            showMessage(`Viewing details for: ${matchName}`, 'info');
        }
        
        if (e.target.classList.contains('start') || 
            e.target.classList.contains('continue') ||
            e.target.classList.contains('complete')) {
            
            const taskCard = e.target.closest('.task-card');
            const taskName = taskCard.querySelector('h4').textContent;
            
            if (e.target.classList.contains('start')) {
                taskCard.querySelector('.task-status').textContent = 'In Progress';
                taskCard.querySelector('.task-status').className = 'task-status in-progress';
                e.target.textContent = 'Continue';
                e.target.className = 'action-btn continue';
                showMessage(`Started: ${taskName}`, 'success');
            } else if (e.target.classList.contains('continue')) {
                showMessage(`Continuing work on: ${taskName}`, 'info');
            } else if (e.target.classList.contains('complete')) {
                taskCard.querySelector('.task-status').textContent = 'Completed';
                taskCard.querySelector('.task-status').className = 'task-status completed';
                e.target.style.display = 'none';
                showMessage(`Completed: ${taskName}`, 'success');
            }
        }
    });
    
    function createNewMatch(title, date, time, opponent, venue) {
        // Format date for display
        const matchDate = new Date(date);
        const formattedDate = matchDate.toLocaleDateString('en-US', { 
            month: 'long', 
            day: 'numeric', 
            year: 'numeric' 
        });
        
        const matchCards = document.querySelector('.match-cards');
        
        if (matchCards) {
            const matchCard = document.createElement('div');
            matchCard.className = 'match-card';
            matchCard.innerHTML = `
                <div class="match-header">
                    <h4>${title}</h4>
                    <span class="match-date">${formattedDate} | ${time}</span>
                </div>
                <div class="match-teams">
                    <div class="team">
                        <span class="team-name">Westside High</span>
                        <span class="team-record">(12-2)</span>
                    </div>
                    <div class="vs">vs</div>
                    <div class="team">
                        <span class="team-name">${opponent}</span>
                        <span class="team-record">(0-0)</span>
                    </div>
                </div>
                <div class="match-details">
                    <p><strong>Venue:</strong> ${venue}</p>
                    <p><strong>Rules:</strong> Standard HS basketball rules</p>
                </div>
                <div class="match-actions">
                    <button class="action-btn view">View Details</button>
                    <button class="action-btn register">Register Players</button>
                </div>
            `;
            
            matchCards.appendChild(matchCard);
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