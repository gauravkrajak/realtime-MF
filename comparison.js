// ==========================================
// FUND COMPARISON PAGE FUNCTIONALITY
// ==========================================

let selectedSlots = {
    1: null,
    2: null,
    3: null,
    4: null
};

let currentSelectingSlot = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeComparison();
});

function initializeComparison() {
    loadPreselectedFunds();
    setupFundSelectors();
    setupModal();
    renderComparison();
}

// ==========================================
// LOAD PRESELECTED FUNDS FROM LEADERBOARD
// ==========================================

function loadPreselectedFunds() {
    const compareFunds = localStorage.getItem('compareFunds');
    
    if (compareFunds) {
        const fundIds = JSON.parse(compareFunds);
        
        fundIds.forEach((id, index) => {
            if (index < 4) {
                const fund = allFunds.find(f => f.id === id);
                if (fund) {
                    selectedSlots[index + 1] = fund;
                    updateSelectorCard(index + 1, fund);
                }
            }
        });
        
        // Clear from localStorage
        localStorage.removeItem('compareFunds');
        
        // Render comparison if at least 2 funds selected
        if (fundIds.length >= 2) {
            renderComparison();
        }
    }
}

// ==========================================
// SETUP FUND SELECTORS
// ==========================================

function setupFundSelectors() {
    const selectButtons = document.querySelectorAll('.select-fund-btn');
    
    selectButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const slot = parseInt(this.getAttribute('data-slot'));
            currentSelectingSlot = slot;
            openFundSelectionModal();
        });
    });
    
    // Setup remove buttons
    const removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(btn => {
        const card = btn.closest('.selector-card');
        const slot = parseInt(card.getAttribute('data-slot'));
        
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            removeFund(slot);
        });
    });
}

function updateSelectorCard(slot, fund) {
    const card = document.querySelector(`.selector-card[data-slot="${slot}"]`);
    if (!card) return;
    
    const content = card.querySelector('.selector-content');
    const removeBtn = card.querySelector('.remove-btn');
    
    if (fund) {
        const return1y = parseFloat(fund.returns['1y']);
        const returnClass = return1y >= 0 ? 'positive' : 'negative';
        const returnSign = return1y >= 0 ? '+' : '';
        
        content.classList.remove('empty');
        content.innerHTML = `
            <div class="selected-fund-info">
                <span class="category-badge ${fund.category}">${fund.categoryName}</span>
                <h4 style="margin: 15px 0; font-size: 16px; line-height: 1.4;">${fund.name}</h4>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 15px;">
                    <div>
                        <span style="color: #64748b; font-size: 12px;">NAV</span>
                        <div style="font-weight: 700; font-size: 18px;">₹${fund.nav.toFixed(2)}</div>
                    </div>
                    <div>
                        <span style="color: #64748b; font-size: 12px;">1Y Return</span>
                        <div class="${returnClass}" style="font-weight: 700; font-size: 18px;">
                            ${returnSign}${return1y.toFixed(2)}%
                        </div>
                    </div>
                </div>
                <div style="margin-top: 15px;">
                    <span style="color: #64748b; font-size: 12px;">Momentum Score</span>
                    <div>
                        <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}/100</span>
                    </div>
                </div>
            </div>
        `;
        
        removeBtn.style.display = 'flex';
    } else {
        content.classList.add('empty');
        content.innerHTML = `
            <i class="fas fa-plus-circle"></i>
            <p>Select a fund${slot > 2 ? ' (Optional)' : ''}</p>
            <button class="btn-outline select-fund-btn" data-slot="${slot}">
                Choose Fund
            </button>
        `;
        
        removeBtn.style.display = 'none';
        
        // Re-setup button
        const newBtn = content.querySelector('.select-fund-btn');
        newBtn.addEventListener('click', function() {
            currentSelectingSlot = slot;
            openFundSelectionModal();
        });
    }
}

function removeFund(slot) {
    selectedSlots[slot] = null;
    updateSelectorCard(slot, null);
    renderComparison();
}

// ==========================================
// MODAL FUNCTIONALITY
// ==========================================

function setupModal() {
    const modal = document.getElementById('fundSelectionModal');
    const closeBtn = document.getElementById('closeModal');
    const searchInput = document.getElementById('fundSearchInput');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFundSelectionModal);
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeFundSelectionModal();
            }
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            filterFundList(e.target.value);
        });
    }
}

function openFundSelectionModal() {
    const modal = document.getElementById('fundSelectionModal');
    const searchInput = document.getElementById('fundSearchInput');
    
    if (modal) {
        modal.classList.add('active');
        
        if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
        }
        
        loadFundList();
    }
}

function closeFundSelectionModal() {
    const modal = document.getElementById('fundSelectionModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

function loadFundList(funds = allFunds) {
    const fundList = document.getElementById('fundList');
    if (!fundList) return;
    
    // Sort by momentum score
    const sortedFunds = [...funds].sort((a, b) => b.momentumScore - a.momentumScore);
    
    fundList.innerHTML = sortedFunds.map(fund => {
        const return1y = parseFloat(fund.returns['1y']);
        const returnClass = return1y >= 0 ? 'positive' : 'negative';
        const returnSign = return1y >= 0 ? '+' : '';
        
        return `
            <div class="fund-list-item" onclick="selectFund(${fund.id})">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                    <h4 style="font-size: 15px; font-weight: 600; margin: 0; flex: 1;">${fund.name}</h4>
                    <span class="momentum-score ${getMomentumClass(fund.momentumScore)}" style="margin-left: 10px;">
                        ${fund.momentumScore}
                    </span>
                </div>
                <div style="display: flex; gap: 15px; font-size: 13px; color: #64748b;">
                    <span><i class="fas fa-tag"></i> ${fund.categoryName}</span>
                    <span><i class="fas fa-rupee-sign"></i> ${fund.nav.toFixed(2)}</span>
                    <span class="${returnClass}">
                        <i class="fas fa-chart-line"></i> ${returnSign}${return1y.toFixed(2)}% (1Y)
                    </span>
                </div>
            </div>
        `;
    }).join('');
}

function filterFundList(query) {
    if (!query || query.length < 2) {
        loadFundList();
        return;
    }
    
    const filtered = allFunds.filter(fund => 
        fund.name.toLowerCase().includes(query.toLowerCase()) ||
        fund.categoryName.toLowerCase().includes(query.toLowerCase()) ||
        fund.fundHouse.toLowerCase().includes(query.toLowerCase())
    );
    
    loadFundList(filtered);
}

function selectFund(fundId) {
    const fund = allFunds.find(f => f.id === fundId);
    
    if (fund && currentSelectingSlot) {
        selectedSlots[currentSelectingSlot] = fund;
        updateSelectorCard(currentSelectingSlot, fund);
        closeFundSelectionModal();
        renderComparison();
    }
}

// ==========================================
// RENDER COMPARISON
// ==========================================

function renderComparison() {
    const selectedCount = Object.values(selectedSlots).filter(f => f !== null).length;
    const comparisonSection = document.getElementById('comparisonSection');
    
    if (selectedCount < 2) {
        if (comparisonSection) {
            comparisonSection.style.display = 'none';
        }
        return;
    }
    
    if (comparisonSection) {
        comparisonSection.style.display = 'block';
    }
    
    renderQuickComparison();
    renderComparisonChart();
    renderDetailedComparison();
}

// ==========================================
// QUICK COMPARISON CARDS
// ==========================================

function renderQuickComparison() {
    const grid = document.getElementById('quickCompareGrid');
    if (!grid) return;
    
    const funds = Object.values(selectedSlots).filter(f => f !== null);
    
    grid.innerHTML = funds.map(fund => {
        const return1y = parseFloat(fund.returns['1y']);
        const returnClass = return1y >= 0 ? 'positive' : 'negative';
        const returnSign = return1y >= 0 ? '+' : '';
        
        return `
            <div class="metric-card">
                <div class="metric-header">
                    <span class="category-badge ${fund.category}">${fund.categoryName}</span>
                    <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}</span>
                </div>
                <h3 style="font-size: 16px; margin: 15px 0; line-height: 1.4;">${fund.name}</h3>
                <div class="metric-table">
                    <div class="metric-row">
                        <span>NAV</span>
                        <span>₹${fund.nav.toFixed(2)}</span>
                    </div>
                    <div class="metric-row">
                        <span>1Y Return</span>
                        <span class="${returnClass}">${returnSign}${return1y.toFixed(2)}%</span>
                    </div>
                    <div class="metric-row">
                        <span>AUM</span>
                        <span>₹${fund.aum.toFixed(0)} Cr</span>
                    </div>
                    <div class="metric-row">
                        <span>Expense Ratio</span>
                        <span>${fund.expenseRatio.toFixed(2)}%</span>
                    </div>
                    <div class="metric-row">
                        <span>Risk</span>
                        <span class="risk-badge ${fund.riskMetrics.rating}">${formatRiskRating(fund.riskMetrics.rating)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// ==========================================
// COMPARISON CHART
// ==========================================

function renderComparisonChart() {
    const canvas = document.getElementById('returnsComparisonChart');
    if (!canvas) return;
    
    const funds = Object.values(selectedSlots).filter(f => f !== null);
    
    // Destroy existing chart if any
    if (window.comparisonChart) {
        window.comparisonChart.destroy();
    }
    
    const ctx = canvas.getContext('2d');
    
    const datasets = funds.map((fund, index) => {
        const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];
        
        return {
            label: fund.name.substring(0, 30) + '...',
            data: [
                parseFloat(fund.returns['1d']),
                parseFloat(fund.returns['1w']),
                parseFloat(fund.returns['1m']),
                parseFloat(fund.returns['6m']),
                parseFloat(fund.returns['1y']),
                parseFloat(fund.returns['3y'])
            ],
            borderColor: colors[index],
            backgroundColor: colors[index] + '20',
            borderWidth: 3,
            tension: 0.4,
            fill: true
        };
    });
    
    window.comparisonChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['1 Day', '1 Week', '1 Month', '6 Months', '1 Year', '3 Years'],
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15,
                        font: {
                            size: 12,
                            family: 'Inter'
                        }
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += context.parsed.y.toFixed(2) + '%';
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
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

// ==========================================
// DETAILED COMPARISON TABLE
// ==========================================

function renderDetailedComparison() {
    const funds = Object.values(selectedSlots).filter(f => f !== null);
    
    // Update table headers
    funds.forEach((fund, index) => {
        const header = document.getElementById(`fund${index + 1}Header`);
        if (header) {
            header.textContent = `Fund ${index + 1}`;
            header.style.display = 'table-cell';
        }
    });
    
    // Hide unused columns
    for (let i = funds.length + 1; i <= 4; i++) {
        const header = document.getElementById(`fund${i}Header`);
        if (header) {
            header.style.display = 'none';
        }
        
        // Hide all cells in this column
        const cells = document.querySelectorAll(`#name${i}, #category${i}, #nav${i}, #aum${i}, 
            #expense${i}, #launch${i}, #return1d_${i}, #return1w_${i}, #return1m_${i}, 
            #return6m_${i}, #return1y_${i}, #return3y_${i}, #risk${i}, #sd${i}, 
            #sharpe${i}, #beta${i}, #drawdown${i}, #momentum${i}, #volatility${i}, #consistency${i}`);
        
        cells.forEach(cell => {
            if (cell) cell.style.display = 'none';
        });
    }
    
    // Populate data
    funds.forEach((fund, index) => {
        const i = index + 1;
        
        // Basic Information
        updateCell(`name${i}`, fund.name);
        updateCell(`category${i}`, `<span class="category-badge ${fund.category}">${fund.categoryName}</span>`);
        updateCell(`nav${i}`, `₹${fund.nav.toFixed(2)}`);
        updateCell(`aum${i}`, `₹${fund.aum.toFixed(0)} Cr`);
        updateCell(`expense${i}`, `${fund.expenseRatio.toFixed(2)}%`);
        updateCell(`launch${i}`, formatDate(fund.launchDate));
        
        // Returns
        updateReturnCell(`return1d_${i}`, fund.returns['1d']);
        updateReturnCell(`return1w_${i}`, fund.returns['1w']);
        updateReturnCell(`return1m_${i}`, fund.returns['1m']);
        updateReturnCell(`return6m_${i}`, fund.returns['6m']);
        updateReturnCell(`return1y_${i}`, fund.returns['1y']);
        updateReturnCell(`return3y_${i}`, fund.returns['3y']);
        
        // Risk Metrics
        updateCell(`risk${i}`, `<span class="risk-badge ${fund.riskMetrics.rating}">${formatRiskRating(fund.riskMetrics.rating)}</span>`);
        updateCell(`sd${i}`, `${fund.riskMetrics.standardDeviation}%`);
        updateCell(`sharpe${i}`, fund.riskMetrics.sharpeRatio);
        updateCell(`beta${i}`, fund.riskMetrics.beta);
        updateReturnCell(`drawdown${i}`, fund.riskMetrics.maxDrawdown);
        
        // AI Analysis
        updateCell(`momentum${i}`, `<span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}/100</span>`);
        updateCell(`volatility${i}`, getVolatilityLabel(fund.riskMetrics.standardDeviation));
        updateCell(`consistency${i}`, getConsistencyScore(fund));
        
        // Show cells
        const cells = document.querySelectorAll(`#name${i}, #category${i}, #nav${i}, #aum${i}, 
            #expense${i}, #launch${i}, #return1d_${i}, #return1w_${i}, #return1m_${i}, 
            #return6m_${i}, #return1y_${i}, #return3y_${i}, #risk${i}, #sd${i}, 
            #sharpe${i}, #beta${i}, #drawdown${i}, #momentum${i}, #volatility${i}, #consistency${i}`);
        
        cells.forEach(cell => {
            if (cell) cell.style.display = 'table-cell';
        });
    });
    
    // Highlight best values
    highlightBestValues(funds);
}

function updateCell(id, value) {
    const cell = document.getElementById(id);
    if (cell) {
        cell.innerHTML = value;
    }
}

function updateReturnCell(id, value) {
    const returnValue = parseFloat(value);
    const returnClass = returnValue >= 0 ? 'positive' : 'negative';
    const returnSign = returnValue >= 0 ? '+' : '';
    
    updateCell(id, `<span class="${returnClass}">${returnSign}${returnValue.toFixed(2)}%</span>`);
}

function getVolatilityLabel(sd) {
    const sdValue = parseFloat(sd);
    if (sdValue < 8) return '<span class="badge badge-success">Low</span>';
    if (sdValue < 15) return '<span class="badge badge-primary">Moderate</span>';
    if (sdValue < 22) return '<span class="badge" style="background: rgba(245, 158, 11, 0.1); color: #f59e0b;">High</span>';
    return '<span class="badge badge-danger">Very High</span>';
}

function getConsistencyScore(fund) {
    // Calculate consistency based on positive returns
    let score = 0;
    const returns = Object.values(fund.returns);
    const positiveReturns = returns.filter(r => parseFloat(r) > 0).length;
    score = Math.round((positiveReturns / returns.length) * 100);
    
    const scoreClass = score >= 70 ? 'strong' : score >= 40 ? 'moderate' : 'weak';
    return `<span class="momentum-score ${scoreClass}">${score}%</span>`;
}

function highlightBestValues(funds) {
    // Highlight best 1Y return
    const returns1y = funds.map(f => parseFloat(f.returns['1y']));
    const maxReturn = Math.max(...returns1y);
    
    funds.forEach((fund, index) => {
        if (parseFloat(fund.returns['1y']) === maxReturn) {
            const cell = document.getElementById(`return1y_${index + 1}`);
            if (cell) {
                cell.style.background = 'rgba(16, 185, 129, 0.1)';
                cell.style.fontWeight = '700';
            }
        }
    });
    
    // Highlight lowest expense ratio
    const expenseRatios = funds.map(f => f.expenseRatio);
    const minExpense = Math.min(...expenseRatios);
    
    funds.forEach((fund, index) => {
        if (fund.expenseRatio === minExpense) {
            const cell = document.getElementById(`expense${index + 1}`);
            if (cell) {
                cell.style.background = 'rgba(16, 185, 129, 0.1)';
                cell.style.fontWeight = '700';
            }
        }
    });
    
    // Highlight highest momentum
    const momentumScores = funds.map(f => f.momentumScore);
    const maxMomentum = Math.max(...momentumScores);
    
    funds.forEach((fund, index) => {
        if (fund.momentumScore === maxMomentum) {
            const cell = document.getElementById(`momentum${index + 1}`);
            if (cell) {
                cell.style.background = 'rgba(16, 185, 129, 0.1)';
            }
        }
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

function formatRiskRating(rating) {
    return rating.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function getMomentumClass(score) {
    if (score >= 80) return 'strong';
    if (score >= 50) return 'moderate';
    return 'weak';
}

// Make functions globally available
window.selectFund = selectFund;