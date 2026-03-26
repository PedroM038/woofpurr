/* ========================================
   WoofPurr — Smart Collar App Prototype
   JavaScript Logic
   ======================================== */

// ============ Splash Screen ============
document.addEventListener('DOMContentLoaded', () => {
    updateStatusTime();
    setInterval(updateStatusTime, 60000);

    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hidden');
        initCharts();

        // Simulate push notification after 5s
        setTimeout(showPushNotification, 5000);
    }, 2500);
});

// ============ Navigation ============
function navigateTo(pageId) {
    // Deactivate all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Activate target page
    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update nav buttons
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('active');
    });

    const activeBtn = document.querySelector(`.nav-item[data-page="${pageId}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// ============ Status Bar Time ============
function updateStatusTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('status-time').textContent = hours + ':' + minutes;
}

// ============ Toast Notification ============
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// ============ Push Notification ============
function showPushNotification() {
    const push = document.getElementById('push-notification');
    push.classList.add('show');
    setTimeout(() => {
        dismissPush();
    }, 6000);
}

function dismissPush() {
    document.getElementById('push-notification').classList.remove('show');
}

// ============ Notification Badge ============
function showNotificationBadge() {
    navigateTo('alerts');
}

// ============ Perimeter Toggle ============
function togglePerimeter() {
    const config = document.getElementById('perimeter-config');
    config.style.display = config.style.display === 'none' ? 'block' : 'none';
}

function updatePerimeter(value) {
    document.getElementById('perimeter-value').textContent = value + 'm';

    // Visually update geofence circle
    const geofence = document.getElementById('geofence-main');
    if (geofence) {
        const size = 100 + (value / 200) * 200;
        geofence.style.width = size + 'px';
        geofence.style.height = size + 'px';
    }
}

// ============ Activity Tab Switch ============
function switchActivityTab(btn, period) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showToast('Visualizando: ' + period.charAt(0).toUpperCase() + period.slice(1));
}

// ============ Charts (Chart.js) ============
function initCharts() {
    initActivityChart();
    initWeeklyChart();
}

function initActivityChart() {
    const ctx = document.getElementById('activityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['6h', '7h', '8h', '9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h', '19h', '20h'],
            datasets: [{
                label: 'Nível de Atividade',
                data: [10, 45, 70, 30, 15, 55, 80, 40, 20, 60, 75, 90, 50, 35, 10],
                backgroundColor: function(context) {
                    const value = context.raw;
                    if (value >= 70) return '#FF6B6B';
                    if (value >= 40) return '#FFD93D';
                    return '#4ECDC4';
                },
                borderRadius: 6,
                borderSkipped: false,
                maxBarThickness: 16
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1A1A2E',
                    titleFont: { size: 11 },
                    bodyFont: { size: 12 },
                    cornerRadius: 8,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            return 'Atividade: ' + context.raw + '%';
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        font: { size: 10 },
                        color: '#9CA3AF',
                        callback: function(value) {
                            return value + '%';
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.04)'
                    }
                },
                x: {
                    ticks: {
                        font: { size: 9 },
                        color: '#9CA3AF',
                        maxRotation: 0
                    },
                    grid: { display: false }
                }
            }
        }
    });
}

function initWeeklyChart() {
    const ctx = document.getElementById('weeklyChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
            datasets: [{
                label: 'Passos',
                data: [5200, 4800, 6100, 3900, 5500, 7200, 4320],
                borderColor: '#6C63FF',
                backgroundColor: function(context) {
                    const chart = context.chart;
                    const { ctx: c, chartArea } = chart;
                    if (!chartArea) return 'rgba(108, 99, 255, 0.1)';
                    const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                    gradient.addColorStop(0, 'rgba(108, 99, 255, 0.3)');
                    gradient.addColorStop(1, 'rgba(108, 99, 255, 0.02)');
                    return gradient;
                },
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#6C63FF',
                pointBorderColor: '#FFFFFF',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
                borderWidth: 2.5
            }, {
                label: 'Meta',
                data: [6000, 6000, 6000, 6000, 6000, 6000, 6000],
                borderColor: '#E5E7EB',
                borderDash: [6, 4],
                borderWidth: 1.5,
                pointRadius: 0,
                fill: false,
                tension: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1A1A2E',
                    titleFont: { size: 11 },
                    bodyFont: { size: 12 },
                    cornerRadius: 8,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            if (context.datasetIndex === 1) return 'Meta: 6.000';
                            return 'Passos: ' + context.raw.toLocaleString('pt-BR');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 2000,
                    max: 8000,
                    ticks: {
                        font: { size: 10 },
                        color: '#9CA3AF',
                        callback: function(value) {
                            return (value / 1000).toFixed(0) + 'k';
                        }
                    },
                    grid: {
                        color: 'rgba(0,0,0,0.04)'
                    }
                },
                x: {
                    ticks: {
                        font: { size: 11 },
                        color: '#9CA3AF'
                    },
                    grid: { display: false }
                }
            }
        }
    });
}
