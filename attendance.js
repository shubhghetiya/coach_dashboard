document.addEventListener('DOMContentLoaded', function() {
    const sessionFilter = document.getElementById('session-filter');
    const markAttendanceBtn = document.getElementById('mark-attendance-btn');
    const markAttendanceModal = document.getElementById('markAttendanceModal');
    const markAttendanceForm = document.getElementById('markAttendanceForm');
    const closeBtn = markAttendanceModal.querySelector('.close');
    
    // Session filter
    if (sessionFilter) {
        sessionFilter.addEventListener('change', function() {
            // In a real app, this would filter the displayed sessions
            showMessage(`Filtering sessions by: ${this.value}`, 'info');
        });
    }
    
    // Mark attendance modal
    markAttendanceBtn.addEventListener('click', function() {
        markAttendanceModal.style.display = 'block';
    });
    
    closeBtn.addEventListener('click', function() {
        markAttendanceModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === markAttendanceModal) {
            markAttendanceModal.style.display = 'none';
        }
    });
    
    // Mark attendance form submission
    markAttendanceForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const session = document.getElementById('attendanceSession').value;
        
        // Get attendance data
        const attendanceData = {
            sarah: document.querySelector('input[name="sarah"]:checked').value,
            james: document.querySelector('input[name="james"]:checked').value
        };
        
        // Update attendance (in a real app, this would save to database)
        updateAttendance(session, attendanceData);
        
        // Show success message
        showMessage('Attendance recorded successfully!', 'success');
        
        // Close modal
        markAttendanceModal.style.display = 'none';
    });
    
    // Toggle attendance status
    document.addEventListener('click', function(e) {
        if (e.target.closest('.attendance-item')) {
            const attendanceItem = e.target.closest('.attendance-item');
            const playerName = attendanceItem.querySelector('.player-name').textContent;
            const currentStatus = attendanceItem.classList.contains('present') ? 'present' : 'absent';
            const newStatus = currentStatus === 'present' ? 'absent' : 'present';
            
            // Update UI
            attendanceItem.classList.remove('present', 'absent');
            attendanceItem.classList.add(newStatus);
            
            // Update status text
            const statusElement = attendanceItem.querySelector('.attendance-status');
            statusElement.textContent = newStatus === 'present' ? 'Present' : 'Absent';
            
            showMessage(`Updated ${playerName}'s attendance to ${newStatus}`, 'info');
        }
    });
    
    function updateAttendance(session, attendanceData) {
        // In a real app, this would update the database
        console.log(`Updating attendance for ${session}:`, attendanceData);
        
        // Update overall attendance rate (demo)
        const overallRate = document.querySelector('.attendance-overview .attendance-rate');
        if (overallRate) {
            const currentRate = parseInt(overallRate.textContent);
            const newRate = Math.min(100, currentRate + 1); // Increase by 1% for demo
            overallRate.textContent = `${newRate}%`;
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