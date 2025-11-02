/**
 * Chart Initialization
 * 
 * Creates and manages the recruitment analytics chart using Chart.js.
 * Matches the Figma design exactly with proper colors and styling.
 */

let chartInstance = null;

/**
 * Initialize the analytics chart
 */
function initChart() {
    const ctx = document.getElementById('analyticsChart');
    if (!ctx) return;

    const canvas = ctx.getContext('2d');
    const data = DashboardData.chartData;

    // Destroy existing chart if it exists
    if (chartInstance) {
        chartInstance.destroy();
    }

    // Chart configuration matching Figma design
    chartInstance = new Chart(canvas, {
        type: 'line',
        data: {
            labels: data.map(d => d.month),
            datasets: [
                {
                    label: 'Applicants',
                    data: data.map(d => d.applicants),
                    borderColor: '#7C3AED',
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#7C3AED',
                    pointBorderWidth: 0,
                    tension: 0.4,
                },
                {
                    label: 'Hired',
                    data: data.map(d => d.hired),
                    borderColor: '#06B6D4',
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#06B6D4',
                    pointBorderWidth: 0,
                    tension: 0.4,
                },
                {
                    label: 'Interviews',
                    data: data.map(d => d.interviews),
                    borderColor: '#10B981',
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#10B981',
                    pointBorderWidth: 0,
                    tension: 0.4,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false, // We use custom legend below the chart
                },
                tooltip: {
                    backgroundColor: '#1e293b',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    borderRadius: 8,
                    padding: 12,
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    titleFont: {
                        size: 14,
                        weight: '700',
                    },
                    bodyFont: {
                        size: 12,
                    },
                    displayColors: true,
                    callbacks: {
                        title: function(context) {
                            return context[0].label;
                        },
                        label: function(context) {
                            return context.dataset.label + ': ' + context.parsed.y;
                        },
                    },
                },
            },
            scales: {
                x: {
                    grid: {
                        display: false,
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            size: 12,
                        },
                    },
                    border: {
                        display: false,
                    },
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.06)',
                        drawBorder: false,
                        drawTicks: false,
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            size: 12,
                        },
                        stepSize: 200,
                    },
                    border: {
                        display: false,
                    },
                    min: 0,
                    max: 800,
                    ticks: {
                        callback: function(value) {
                            return value === 0 || value === 200 || value === 400 || 
                                   value === 600 || value === 800 ? value : '';
                        },
                    },
                },
            },
            interaction: {
                intersect: false,
                mode: 'index',
            },
        },
    });

    // Period button handlers
    const periodButtons = document.querySelectorAll('.period-btn');
    periodButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            periodButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update chart data based on period
            const period = this.dataset.period;
            updateChartPeriod(period);
        });
    });
}

/**
 * Update chart data based on selected period
 * @param {string} period - Selected period ('6months' or '1year')
 */
function updateChartPeriod(period) {
    // For now, we use the same data for both periods
    // In a real app, this would fetch different data based on period
    const data = DashboardData.chartData;
    
    chartInstance.data.labels = data.map(d => d.month);
    chartInstance.data.datasets[0].data = data.map(d => d.applicants);
    chartInstance.data.datasets[1].data = data.map(d => d.hired);
    chartInstance.data.datasets[2].data = data.map(d => d.interviews);
    chartInstance.update();
}

// Make functions globally available
window.initChart = initChart;
window.updateChartPeriod = updateChartPeriod;

