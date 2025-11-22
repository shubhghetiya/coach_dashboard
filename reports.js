document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.report-tabs .tab-btn');
    const exportReportBtn = document.getElementById('export-report-btn');
    const reportPeriod = document.getElementById('report-period');
    const viewReportModal = document.getElementById('viewReportModal');
    const closeBtn = viewReportModal.querySelector('.close');
    
    // Initialize circle animations
    initializeCircleMetrics();
    
    // Tab functionality
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter reports based on tab
            filterReports(tabId);
        });
    });
    
    // Export report
    exportReportBtn.addEventListener('click', function() {
        const period = reportPeriod.value;
        showMessage(`Exporting ${period} report...`, 'info');
        
        // Simulate export process
        setTimeout(() => {
            showMessage('Report exported successfully!', 'success');
        }, 2000);
    });
    
    // Report actions
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('view')) {
            const reportItem = e.target.closest('.report-item');
            const reportName = reportItem.querySelector('h4').textContent;
            
            // Show report in modal
            showReportInModal(reportName);
        }
        
        if (e.target.classList.contains('download')) {
            const reportItem = e.target.closest('.report-item');
            const reportName = reportItem.querySelector('h4').textContent;
            
            showMessage(`Downloading: ${reportName}`, 'info');
            
            // Simulate download process
            setTimeout(() => {
                showMessage('Report downloaded successfully!', 'success');
            }, 2000);
        }
        
        if (e.target.classList.contains('share')) {
            const reportItem = e.target.closest('.report-item');
            const reportName = reportItem.querySelector('h4').textContent;
            
            showMessage(`Sharing: ${reportName}`, 'info');
        }
        
        if (e.target.classList.contains('view-full')) {
            const reportCard = e.target.closest('.report-card');
            const reportName = reportCard.querySelector('h3').textContent;
            
            // Show report in modal
            showReportInModal(reportName);
        }
    });
    
    // Close view report modal
    closeBtn.addEventListener('click', function() {
        viewReportModal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === viewReportModal) {
            viewReportModal.style.display = 'none';
        }
    });
    
    function initializeCircleMetrics() {
        const circles = document.querySelectorAll('.circle');
        circles.forEach(circle => {
            const percent = circle.getAttribute('data-percent');
            circle.style.setProperty('--percent', `${percent}%`);
        });
    }
    
    function filterReports(tab) {
        const reportItems = document.querySelectorAll('.report-item');
        
        reportItems.forEach(item => {
            const reportTitle = item.querySelector('h4').textContent.toLowerCase();
            
            switch(tab) {
                case 'performance':
                    if (reportTitle.includes('performance')) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
                case 'attendance':
                    if (reportTitle.includes('attendance')) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
                case 'training':
                    if (reportTitle.includes('training')) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
                case 'matches':
                    if (reportTitle.includes('match')) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                    break;
                default:
                    item.style.display = 'flex';
            }
        });
    }
    
    function showReportInModal(reportName) {
        const reportModalTitle = document.getElementById('reportModalTitle');
        const reportContent = document.getElementById('reportContent');
        
        if (reportModalTitle && reportContent) {
            reportModalTitle.textContent = reportName;
            
            // Generate sample report content
            reportContent.innerHTML = generateReportContent(reportName);
            
            viewReportModal.style.display = 'block';
        }
    }
    
    function generateReportContent(reportName) {
        return `
            <div class="report-details">
                <h4>Report Summary</h4>
                <p>This is a detailed analysis of ${reportName.toLowerCase()}.</p>
                
                <div class="report-stats-grid">
                    <div class="stat-card">
                        <h5>Key Metrics</h5>
                        <div class="metric-list">
                            <div class="metric-item">
                                <span>Total Players:</span>
                                <strong>15</strong>
                            </div>
                            <div class="metric-item">
                                <span>Time Period:</span>
                                <strong>Last 30 Days</strong>
                            </div>
                            <div class="metric-item">
                                <span>Overall Rating:</span>
                                <strong>8.2/10</strong>
                            </div>
                            <div class="metric-item">
                                <span>Improvement Rate:</span>
                                <strong>+12%</strong>
                            </div>
                        </div>
                    </div>
                </div>
                
                <h4>Key Findings</h4>
                <ul>
                    <li>Team performance improved by 12% over the period</li>
                    <li>Attendance rate remained stable at 89%</li>
                    <li>3 players showed significant improvement</li>
                    <li>2 players need additional training support</li>
                    <li>Training session effectiveness rated at 4.2/5</li>
                </ul>
                
                <h4>Top Performers</h4>
                <ol>
                    <li>Sarah Williams - 8.9/10 (+8%)</li>
                    <li>James Wilson - 8.5/10 (+6%)</li>
                    <li>Marcus Lee - 8.2/10 (+5%)</li>
                </ol>
                
                <h4>Recommendations</h4>
                <ol>
                    <li>Continue current training regimen for maintaining performance</li>
                    <li>Implement targeted exercises for players needing improvement</li>
                    <li>Schedule individual feedback sessions</li>
                    <li>Focus on defensive strategies in upcoming training</li>
                </ol>
            </div>
        `;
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