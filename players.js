document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.player-tabs .tab-btn');
    const playerLists = document.querySelectorAll('.players-list');
    const searchInput = document.getElementById('player-search');
    const addPlayerBtn = document.getElementById('add-player-btn');
    const addPlayerModal = document.getElementById('addPlayerModal');
    const addPlayerForm = document.getElementById('addPlayerForm');
    const closeBtn = addPlayerModal.querySelector('.close');
    
    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding content
            playerLists.forEach(list => {
                list.classList.add('hidden');
            });
            
            document.getElementById(`${tabId}-players`).classList.remove('hidden');
        });
    });
    
    // Player search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const playerCards = document.querySelectorAll('.player-card');
            
            playerCards.forEach(card => {
                const playerName = card.querySelector('h4').textContent.toLowerCase();
                if (playerName.includes(searchTerm)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Add player modal
    addPlayerBtn.addEventListener('click', function() {
        addPlayerModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        addPlayerModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === addPlayerModal) {
            addPlayerModal.style.display = 'none';
        }
    });
    
    // Add player form submission
    addPlayerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('playerName').value;
        const position = document.getElementById('playerPosition').value;
        const grade = document.getElementById('playerGrade').value;
        
        // Create new player card
        const newPlayerCard = createPlayerCard(name, position, grade);
        
        // Add to players list
        const playersList = document.getElementById('all-players');
        playersList.appendChild(newPlayerCard);
        
        // Show success message
        showMessage(`Player ${name} added successfully!`, 'success');
        
        // Reset form and close modal
        addPlayerForm.reset();
        addPlayerModal.style.display = 'none';
    });
    
    // Approval actions
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('approve')) {
            const playerCard = e.target.closest('.approval-card');
            const playerName = playerCard.querySelector('h4').textContent;
            
            if (confirm(`Approve ${playerName}'s registration?`)) {
                playerCard.style.opacity = '0.5';
                setTimeout(() => {
                    playerCard.remove();
                    updatePendingCount();
                    showMessage(`${playerName}'s registration approved`, 'success');
                }, 500);
            }
        }
        
        if (e.target.classList.contains('reject')) {
            const playerCard = e.target.closest('.approval-card');
            const playerName = playerCard.querySelector('h4').textContent;
            const reason = prompt(`Enter reason for rejecting ${playerName}:`);
            
            if (reason !== null) {
                playerCard.style.opacity = '0.5';
                setTimeout(() => {
                    playerCard.remove();
                    updatePendingCount();
                    showMessage(`${playerName}'s registration rejected`, 'info');
                }, 500);
            }
        }
        
        if (e.target.classList.contains('view')) {
            const playerCard = e.target.closest('.player-card, .approval-card');
            const playerName = playerCard.querySelector('h4').textContent;
            showMessage(`Viewing details for ${playerName}`, 'info');
        }
        
        if (e.target.classList.contains('edit')) {
            const playerCard = e.target.closest('.player-card');
            const playerName = playerCard.querySelector('h4').textContent;
            showMessage(`Editing ${playerName}'s profile`, 'info');
        }
    });
    
    function updatePendingCount() {
        const pendingTab = document.querySelector('.player-tabs .tab-btn[data-tab="pending"]');
        const approvalCards = document.querySelectorAll('.approval-card');
        const pendingCount = document.getElementById('pendingCount');
        
        if (pendingTab && pendingCount) {
            pendingCount.textContent = approvalCards.length;
            pendingTab.textContent = `Pending Approvals (${approvalCards.length})`;
        }
    }
    
    function createPlayerCard(name, position, grade) {
        const card = document.createElement('div');
        card.className = 'player-card';
        card.innerHTML = `
            <div class="player-image">
                <img src="https://media.istockphoto.com/id/1303195590/vector/soccer-coach-holding-football-and-waving-cartoon-man-in-sport-uniform.jpg?s=612x612&w=0&k=20&c=oj-7rhI5XUC_b_lAfNmibfcWJD1CLfI932pbjUz9lao=" alt="${name}">
            </div>
            <div class="player-info">
                <h4>${name}</h4>
                <p>Position: ${position}</p>
                <p>Grade: ${grade}</p>
                <div class="player-stats">
                    <span>Attendance: 100%</span>
                    <span>Performance: New</span>
                </div>
            </div>
            <div class="player-actions">
                <button class="action-btn view">View Profile</button>
                <button class="action-btn edit">Edit</button>
            </div>
        `;
        
        return card;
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