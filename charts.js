// ==========================================
// FUND DETAIL PAGE - CHARTS & ANALYTICS
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeFundDetail();
});

function initializeFundDetail() {
    const fundId = localStorage.getItem('selectedFundId');
    
    if (!fundId) {
        alert('No fund selected');
        window.location.href = 'index.html';
        return;
    }
    
    const fund = allFunds.find(f => f.id === parseInt(fundId));
    
    if (!fund) {
        alert('Fund not found');
        window.location.href = 'index.html';
        return;
    }
    
    loadFundDetails(fund);
    createNAVChart(fund);
    createAssetAllocationChart(fund);
    setupChartPeriodButtons(fund);
}

// ==========================================
// LOAD FUND DETAILS
// ==========================================

function loadFundDetails(fund) {
    // Update fund name and details
    document.getElementById('fundName').textContent = fund.name;
    document.getElementById('fundNameBreadcrumb').textContent = fund.name.substring(0, 30) + '...';
    
    // Update all fund information on the page
    updateFundInfo(fund);
}

function updateFundInfo(fund) {
    // This would update all the static information shown on fund detail page
    // NAV, AUM, Expense Ratio, Returns, Risk Metrics, etc.
    
    // Example updates:
    const elements = {
        currentNav: `₹${fund.nav.toFixed(2)}`,
        todayChange: formatReturn(fund.returns['1d']),
        aum: `₹${fund.aum.toFixed(0)} Cr`,
        expenseRatio: `${fund.expenseRatio.toFixed(2)}%`,
        minInvestment: `₹${fund.minInvestment.toLocaleString()}`,
        fundManager: fund.fundManager,
        fundHouse: fund.fundHouse,
        launchDate: formatDate(fund.launchDate),
        benchmark: fund.benchmark,
        exitLoad: fund.exitLoad
    };
    
    // Update returns
    const returns = ['1d', '1w', '1m', '6m', '1y', '3y', '5y'];
    returns.forEach(period => {
        const element = document.querySelector(`[data-return="${period}"]`);
        if (element && fund.returns[period]) {
            element.textContent = formatReturn(fund.returns[period]);
            element.className = parseFloat(fund.returns[period]) >= 0 ? 'positive' : 'negative';
        }
    });
}

function formatReturn(value) {
    const num = parseFloat(value);
    const sign = num >= 0 ? '+' : '';
    return `${sign}${num.toFixed(2)}%`;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// ==========================================
// NAV PERFORMANCE CHART
// ==========================================

function createNAVChart(fund, period = '1m') {
    const canvas = document.getElementById('navChart');
    if (!canvas) return;
    
    // Destroy existing chart
    if (window.navChart) {
        window.navChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const data = generateNAVData(fund, period);
    
    window.navChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'NAV (₹)',
                data: data.values,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#3b82f6',
                pointHoverBorderColor: '#fff',
                pointHoverBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        family: 'Inter'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Inter'
                    },
                    callbacks: {
                        label: function(context) {
                            return 'NAV: ₹' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11,
                            family: 'Inter'
                        },
                        maxRotation: 0,
                        autoSkip: true,
                        maxTicksLimit: 8
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '₹' + value.toFixed(0);
                        },
                        font: {
                            size: 11,
                            family: 'Inter'
                        }
                    }
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            }
        }
    });
}

function generateNAVData(fund, period) {
    const currentNAV = fund.nav;
    let dataPoints = 30;
    let labelFormat = 'day';
    
    switch(period) {
        case '1d':
            dataPoints = 24; // Hourly data
            labelFormat = 'hour';
            break;
        case '1w':
            dataPoints = 7;
            labelFormat = 'day';
            break;
        case '1m':
            dataPoints = 30;
            labelFormat = 'day';
            break;
        case '6m':
            dataPoints = 26; // Weekly data
            labelFormat = 'week';
            break;
        case '1y':
            dataPoints = 12; // Monthly data
            labelFormat = 'month';
            break;
        case '5y':
            dataPoints = 60; // Monthly data
            labelFormat = 'month';
            break;
    }
    
    // Generate sample historical NAV data
    const returnPercent = parseFloat(fund.returns[period] || fund.returns['1y']);
    const startNAV = currentNAV / (1 + (returnPercent / 100));
    
    const labels = [];
    const values = [];
    
    for (let i = 0; i < dataPoints; i++) {
        // Generate label
        if (labelFormat === 'hour') {
            labels.push(`${i}:00`);
        } else if (labelFormat === 'day') {
            const date = new Date();
            date.setDate(date.getDate() - (dataPoints - i));
            labels.push(date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
        } else if (labelFormat === 'week') {
            labels.push(`W${i + 1}`);
        } else if (labelFormat === 'month') {
            const date = new Date();
            date.setMonth(date.getMonth() - (dataPoints - i));
            labels.push(date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' }));
        }
        
        // Generate value with some randomness for realistic chart
        const progress = i / (dataPoints - 1);
        const baseValue = startNAV + (currentNAV - startNAV) * progress;
        const randomVariation = (Math.random() - 0.5) * (currentNAV * 0.02);
        values.push(baseValue + randomVariation);
    }
    
    // Ensure last value is current NAV
    values[values.length - 1] = currentNAV;
    
    return { labels, values };
}

// ==========================================
// SETUP CHART PERIOD BUTTONS
// ==========================================

function setupChartPeriodButtons(fund) {
    const periodButtons = document.querySelectorAll('.chart-controls .btn-filter');
    
    periodButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            periodButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const period = this.getAttribute('data-period');
            createNAVChart(fund, period);
        });
    });
}

// ==========================================
// ASSET ALLOCATION PIE CHART
// ==========================================

function createAssetAllocationChart(fund) {
    const canvas = document.getElementById('assetChart');
    if (!canvas) return;
    
    // Destroy existing chart
    if (window.assetChart) {
        window.assetChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    const allocation = fund.assetAllocation;
    const data = [];
    const labels = [];
    const colors = [];
    
    if (allocation.equity > 0) {
        data.push(allocation.equity.toFixed(1));
        labels.push('Equity');
        colors.push('#3b82f6');
    }
    
    if (allocation.debt > 0) {
        data.push(allocation.debt.toFixed(1));
        labels.push('Debt');
        colors.push('#10b981');
    }
    
    if (allocation.cash > 0) {
        data.push(allocation.cash.toFixed(1));
        labels.push('Cash');
        colors.push('#f59e0b');
    }
    
    window.assetChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        family: 'Inter'
                    },
                    bodyFont: {
                        size: 13,
                        family: 'Inter'
                    },
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });
}

// ==========================================
// SECTOR ALLOCATION CHART (Optional)
// ==========================================

function createSectorAllocationChart(fund) {
    const canvas = document.getElementById('sectorChart');
    if (!canvas) return;
    
    // Destroy existing chart
    if (window.sectorChart) {
        window.sectorChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    const sectorData = fund.sectorAllocation;
    
    window.sectorChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: Object.keys(sectorData),
            datasets: [{
                label: 'Allocation %',
                data: Object.values(sectorData),
                backgroundColor: '#3b82f6',
                borderRadius: 6,
                barThickness: 30
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.parsed.x + '%';
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// ==========================================
// EXPORT FUNCTIONS
// ==========================================

if (typeof window !== 'undefined') {
    window.createNAVChart = createNAVChart;
    window.createAssetAllocationChart = createAssetAllocationChart;
}