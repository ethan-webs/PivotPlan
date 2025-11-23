// PivotPlan - Interactive Dashboard Demo
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all charts and interactive elements
    initializeCharts();
    initializeAnimations();
    initializeDashboardControls();
    initializeTabInteractions();
});

// Chart.js configurations and initialization
function initializeCharts() {
    // Main demo chart in hero section
    const demoCtx = document.getElementById('demoChart');
    if (demoCtx) {
        new Chart(demoCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue',
                    data: [1200000, 1350000, 1500000, 1420000, 1680000, 1950000],
                    borderColor: '#F59E0B',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Users',
                    data: [25000, 28000, 32000, 30000, 38000, 45200],
                    borderColor: '#1E40AF',
                    backgroundColor: 'rgba(30, 64, 175, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                if (value >= 1000000) {
                                    return '$' + (value / 1000000).toFixed(1) + 'M';
                                } else if (value >= 1000) {
                                    return (value / 1000).toFixed(0) + 'K';
                                }
                                return value;
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }

    // Sales chart for use cases
    const salesCtx = document.getElementById('salesChart');
    if (salesCtx) {
        new Chart(salesCtx, {
            type: 'bar',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Sales Pipeline',
                    data: [450000, 520000, 480000, 620000],
                    backgroundColor: '#F59E0B',
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '$' + (value / 1000) + 'K';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Marketing chart for use cases
    const marketingCtx = document.getElementById('marketingChart');
    if (marketingCtx) {
        new Chart(marketingCtx, {
            type: 'doughnut',
            data: {
                labels: ['Email', 'Social', 'Paid Ads', 'Organic', 'Direct'],
                datasets: [{
                    data: [35, 25, 20, 15, 5],
                    backgroundColor: [
                        '#F59E0B',
                        '#1E40AF',
                        '#10B981',
                        '#8B5CF6',
                        '#EF4444'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: {
                                size: 11
                            }
                        }
                    }
                }
            }
        });
    }

    // Executive chart for use cases
    const executiveCtx = document.getElementById('executiveChart');
    if (executiveCtx) {
        new Chart(executiveCtx, {
            type: 'radar',
            data: {
                labels: ['Revenue', 'Growth', 'Efficiency', 'Innovation', 'Market Share', 'Customer Satisfaction'],
                datasets: [{
                    label: 'Current Performance',
                    data: [85, 78, 92, 65, 70, 88],
                    borderColor: '#F59E0B',
                    backgroundColor: 'rgba(245, 158, 11, 0.2)',
                    borderWidth: 2,
                    pointBackgroundColor: '#F59E0B',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#F59E0B'
                }, {
                    label: 'Industry Average',
                    data: [70, 65, 75, 60, 55, 72],
                    borderColor: '#1E40AF',
                    backgroundColor: 'rgba(30, 64, 175, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#1E40AF',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#1E40AF'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            font: {
                                size: 11
                            }
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        pointLabels: {
                            font: {
                                size: 10
                            }
                        }
                    }
                }
            }
        });
    }
}

// Dashboard controls functionality
function initializeDashboardControls() {
    const controlButtons = document.querySelectorAll('.control-btn');
    
    controlButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            controlButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Simulate data update with animation
            updateDashboardMetrics(this.textContent);
        });
    });
}

// Simulate real-time data updates
function updateDashboardMetrics(timeframe) {
    const metricValues = document.querySelectorAll('.metric-value');
    const metricChanges = document.querySelectorAll('.metric-change');
    
    // Add loading animation
    metricValues.forEach(value => {
        value.style.opacity = '0.5';
    });
    
    setTimeout(() => {
        // Simulate different data based on timeframe
        const data = {
            'Real-time': {
                revenue: '$2.4M',
                users: '45.2K',
                conversion: '3.2%',
                churn: '2.1%',
                changes: ['+12.5%', '+8.3%', '-0.5%', '-0.3%']
            },
            'Weekly': {
                revenue: '$16.8M',
                users: '45.2K',
                conversion: '3.1%',
                churn: '2.0%',
                changes: ['+15.2%', '+8.3%', '-0.2%', '-0.5%']
            },
            'Monthly': {
                revenue: '$72.4M',
                users: '45.2K',
                conversion: '3.3%',
                churn: '1.9%',
                changes: ['+18.7%', '+8.3%', '+0.3%', '-0.7%']
            }
        };
        
        const currentData = data[timeframe] || data['Real-time'];
        
        // Update values with animation
        metricValues[0].textContent = currentData.revenue;
        metricValues[1].textContent = currentData.users;
        metricValues[2].textContent = currentData.conversion;
        metricValues[3].textContent = currentData.churn;
        
        metricChanges.forEach((change, index) => {
            change.textContent = currentData.changes[index];
            change.className = `metric-change ${currentData.changes[index].startsWith('+') ? 'positive' : 'negative'}`;
        });
        
        // Restore opacity
        metricValues.forEach(value => {
            value.style.opacity = '1';
        });
    }, 500);
}

// Tab interactions for use cases
function initializeTabInteractions() {
    const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
    
    tabButtons.forEach(button => {
        button.addEventListener('shown.bs.tab', function(event) {
            const targetTab = event.target.getAttribute('data-bs-target');
            const chartId = targetTab.replace('#', '') + 'Chart';
            const chartElement = document.getElementById(chartId);
            
            if (chartElement) {
                // Trigger chart resize to ensure proper rendering
                setTimeout(() => {
                    const chart = Chart.getChart(chartElement);
                    if (chart) {
                        chart.resize();
                    }
                }, 100);
            }
        });
    });
}

// Scroll animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.integration-item, .pricing-card, .case-study-content');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add hover effects to integration items
document.querySelectorAll('.integration-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Pricing card interactions
document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(-10px)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(0)';
        }
    });
});

// Add click tracking for demo buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Simulate real-time updates for hero stats
setInterval(() => {
    const statNumbers = document.querySelectorAll('.hero-stats .stat-number');
    statNumbers.forEach(stat => {
        const currentValue = stat.textContent;
        if (currentValue.includes('+')) {
            // Add slight variation to make it feel live
            const baseValue = currentValue.replace(/[^\d.]/g, '');
            const variation = (Math.random() - 0.5) * 0.1;
            const newValue = parseFloat(baseValue) + variation;
            
            if (currentValue.includes('K')) {
                stat.textContent = newValue.toFixed(1) + 'K';
            } else if (currentValue.includes('%')) {
                stat.textContent = newValue.toFixed(1) + '%';
            }
        }
    });
}, 5000);

// Add loading states for better UX
function showLoading(element) {
    element.style.opacity = '0.5';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Initialize tooltips if Bootstrap is available
if (typeof bootstrap !== 'undefined') {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}
