document.addEventListener('DOMContentLoaded', function() {
    const playerFilter = document.getElementById('player-filter');
    const addPerformanceBtn = document.getElementById('add-performance-btn');
    const addPerformanceModal = document.getElementById('addPerformanceModal');
    const addPerformanceForm = document.getElementById('addPerformanceForm');
    const closeBtn = addPerformanceModal.querySelector('.close');
    const speedSlider = document.getElementById('performanceSpeed');
    const speedValue = document.getElementById('speedValue');
    const enduranceSlider = document.getElementById('performanceEndurance');
    const enduranceValue = document.getElementById('enduranceValue');
    
    // Player filter
    if (playerFilter) {
        playerFilter.addEventListener('change', function() {
            const filterValue = this.value;
            const performanceCards = document.querySelectorAll('.performance-card');
            
            performanceCards.forEach(card => {
                const playerTeam = card.querySelector('.player-details p').textContent;
                
                if (filterValue === 'all' || 
                    (filterValue === 'varsity' && playerTeam.includes('Varsity')) ||
                    (filterValue === 'jv' && playerTeam.includes('JV'))) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
    
    // Add performance modal
    addPerformanceBtn.addEventListener('click', function() {
        addPerformanceModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        addPerformanceModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === addPerformanceModal) {
            addPerformanceModal.style.display = 'none';
        }
    });
    
    // Update slider values
    if (speedSlider && speedValue) {
        speedSlider.addEventListener('input', function() {
            speedValue.textContent = this.value;
        });
    }
    
    if (enduranceSlider && enduranceValue) {
        enduranceSlider.addEventListener('input', function() {
            enduranceValue.textContent = this.value;
        });
    }
    
    // Add performance form submission
    addPerformanceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const player = document.getElementById('performancePlayer').value;
        const date = document.getElementById('performanceDate').value;
        const speed = document.getElementById('performanceSpeed').value;
        const endurance = document.getElementById('performanceEndurance').value;
        const notes = document.getElementById('performanceNotes').value;
        
        // Update player performance (in a real app, this would save to database)
        updatePlayerPerformance(player, speed, endurance, notes);
        
        // Show success message
        showMessage('Performance data recorded successfully!', 'success');
        
        // Reset form and close modal
        addPerformanceForm.reset();
        speedValue.textContent = '5';
        enduranceValue.textContent = '5';
        addPerformanceModal.style.display = 'none';
    });
    
    // Add note functionality
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-note')) {
            const performanceCard = e.target.closest('.performance-card');
            const playerName = performanceCard.querySelector('h4').textContent;
            const currentNotes = performanceCard.querySelector('.performance-notes p').textContent;
            
            const newNote = prompt(`Add note for ${playerName}:`, currentNotes);
            
            if (newNote !== null && newNote.trim() !== '') {
                performanceCard.querySelector('.performance-notes p').textContent = newNote;
                showMessage('Note added successfully!', 'success');
            }
        }
    });
    
    // Initialize performance chart
    initializePerformanceChart();
    
    function updatePlayerPerformance(player, speed, endurance, notes) {
        // In a real app, this would update the database
        // For demo purposes, we'll just show a message
        console.log(`Updating performance for ${player}: Speed=${speed}, Endurance=${endurance}, Notes=${notes}`);
    }
    
    function initializePerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        if (ctx) {
            const performanceChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                    datasets: [{
                        label: 'Team Average Performance',
                        data: [6.8, 7.2, 7.5, 7.8, 8.1, 8.2],
                        borderColor: '#4361ee',
                        backgroundColor: 'rgba(67, 97, 238, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'top',
                        },
                        title: {
                            display: true,
                            text: 'Team Performance Trend'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 10
                        }
                    }
                }
            });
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