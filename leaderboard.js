// ==========================================
// LEADERBOARD PAGE FUNCTIONALITY
// ==========================================

let currentPage = 1;
let itemsPerPage = 20;
let filteredFunds = [...allFunds];
let selectedFunds = [];

document.addEventListener('DOMContentLoaded', function() {
    initializeLeaderboard();
});

function initializeLeaderboard() {
    loadFiltersFromURL();
    setupFilters();
    setupViewToggle();
    setupCompareFAB();
    renderLeaderboard();
}

// ==========================================
// LOAD FILTERS FROM URL
// ==========================================

function loadFiltersFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    
    if (category) {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) {
            categoryFilter.value = category;
            applyFilters();
        }
    }
}

// ==========================================
// SETUP FILTERS
// ==========================================

function setupFilters() {
    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    // Time period filter
    const timePeriodBtns = document.querySelectorAll('#timePeriodFilter .btn-filter');
    timePeriodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            timePeriodBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            applyFilters();
        });
    });
    
    // Risk filter
    const riskFilter = document.getElementById('riskFilter');
    if (riskFilter) {
        riskFilter.addEventListener('change', applyFilters);
    }
    
    // Momentum filter
    const momentumFilter = document.getElementById('momentumFilter');
    if (momentumFilter) {
        momentumFilter.addEventListener('change', applyFilters);
    }
    
    // Sort by
    const sortBy = document.getElementById('sortBy');
    if (sortBy) {
        sortBy.addEventListener('change', applyFilters);
    }
}

// ==========================================
// APPLY FILTERS
// ==========================================

function applyFilters() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const riskFilter = document.getElementById('riskFilter').value;
    const momentumFilter = document.getElementById('momentumFilter').value;
    const sortBy = document.getElementById('sortBy').value;
    const timePeriod = document.querySelector('#timePeriodFilter .btn-filter.active').getAttribute('data-period');
    
    // Filter funds
    filteredFunds = allFunds.filter(fund => {
        // Category filter
        if (categoryFilter !== 'all' && fund.category !== categoryFilter) return false;
        
        // Risk filter
        if (riskFilter !== 'all' && fund.riskMetrics.rating !== riskFilter) return false;
        
        // Momentum filter
        if (momentumFilter === 'strong' && fund.momentumScore < 80) return false;
        if (momentumFilter === 'moderate' && (fund.momentumScore < 50 || fund.momentumScore >= 80)) return false;
        if (momentumFilter === 'weak' && fund.momentumScore >= 50) return false;
        
        return true;
    });
    
    // Sort funds
    filteredFunds.sort((a, b) => {
        switch(sortBy) {
            case 'rank':
                return a.rank - b.rank;
            case '1d':
                return parseFloat(b.returns['1d']) - parseFloat(a.returns['1d']);
            case '1w':
                return parseFloat(b.returns['1w']) - parseFloat(a.returns['1w']);
            case '1m':
                return parseFloat(b.returns['1m']) - parseFloat(a.returns['1m']);
            case '1y':
                return parseFloat(b.returns['1y']) - parseFloat(a.returns['1y']);
            case 'momentum':
                return b.momentumScore - a.momentumScore;
            case 'aum':
                return b.aum - a.aum;
            default:
                return a.rank - b.rank;
        }
    });
    
    currentPage = 1;
    renderLeaderboard();
}

// ==========================================
// RENDER LEADERBOARD
// ==========================================

function renderLeaderboard() {
    const resultsCount = document.getElementById('resultsCount');
    if (resultsCount) {
        resultsCount.textContent = filteredFunds.length;
    }
    
    const tableView = document.getElementById('tableView');
    const gridView = document.getElementById('gridView');
    
    if (tableView && tableView.style.display !== 'none') {
        renderTableView();
    } else if (gridView && gridView.style.display !== 'none') {
        renderGridView();
    } else {
        renderTableView();
    }
    
    renderPagination();
}

function renderTableView() {
    const tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedFunds = filteredFunds.slice(startIndex, endIndex);
    
    tbody.innerHTML = paginatedFunds.map(fund => {
        const isSelected = selectedFunds.includes(fund.id);
        return `
            <tr>
                <td>
                    <input type="checkbox" ${isSelected ? 'checked' : ''} 
                           onchange="toggleFundSelection(${fund.id})" 
                           class="fund-checkbox">
                </td>
                <td class="rank-cell">#${fund.rank}</td>
                <td class="fund-cell">
                    ${fund.name}
                    <br><span class="category-tag ${fund.category}">${fund.categoryName}</span>
                </td>
                <td>${fund.categoryName}</td>
                <td>₹${fund.nav.toFixed(2)}</td>
                <td class="${parseFloat(fund.returns['1d']) >= 0 ? 'positive' : 'negative'}">
                    ${parseFloat(fund.returns['1d']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1d']).toFixed(2)}%
                </td>
                <td class="${parseFloat(fund.returns['1w']) >= 0 ? 'positive' : 'negative'}">
                    ${parseFloat(fund.returns['1w']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1w']).toFixed(2)}%
                </td>
                <td class="${parseFloat(fund.returns['1m']) >= 0 ? 'positive' : 'negative'}">
                    ${parseFloat(fund.returns['1m']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1m']).toFixed(2)}%
                </td>
                <td class="${parseFloat(fund.returns['6m']) >= 0 ? 'positive' : 'negative'}">
                    ${parseFloat(fund.returns['6m']) >= 0 ? '+' : ''}${parseFloat(fund.returns['6m']).toFixed(2)}%
                </td>
                <td class="${parseFloat(fund.returns['1y']) >= 0 ? 'positive' : 'negative'}">
                    ${parseFloat(fund.returns['1y']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1y']).toFixed(2)}%
                </td>
                <td>
                    <span class="rank-change ${fund.rankChange > 0 ? 'up' : fund.rankChange < 0 ? 'down' : ''}">
                        <i class="fas fa-${fund.rankChange > 0 ? 'arrow-up' : fund.rankChange < 0 ? 'arrow-down' : 'minus'}"></i>
                        ${Math.abs(fund.rankChange)}
                    </span>
                </td>
                <td>
                    <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}</span>
                </td>
                <td>
                    <span class="risk-badge ${fund.riskMetrics.rating}">${formatRiskRating(fund.riskMetrics.rating)}</span>
                </td>
                <td>
                    <button class="btn-icon" onclick="viewFundDetail(${fund.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

function renderGridView() {
    const fundsGrid = document.getElementById('fundsGrid');
    if (!fundsGrid) return;
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedFunds = filteredFunds.slice(startIndex, endIndex);
    
    fundsGrid.innerHTML = paginatedFunds.map(fund => `
        <div class="trending-card">
            <div class="card-header">
                <span class="rank-badge">Rank #${fund.rank}</span>
                <span class="category-tag ${fund.category}">${fund.categoryName}</span>
            </div>
            <h3 class="fund-name">${fund.name}</h3>
            <div class="fund-info">
                <div>
                    <span class="label">NAV</span>
                    <span class="value">₹${fund.nav.toFixed(2)}</span>
                </div>
                <div>
                    <span class="label">1Y Return</span>
                    <span class="value ${parseFloat(fund.returns['1y']) >= 0 ? 'positive' : 'negative'}">
                        ${parseFloat(fund.returns['1y']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1y']).toFixed(2)}%
                    </span>
                </div>
            </div>
            <div class="momentum-display">
                <span class="label">Momentum Score</span>
                <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}/100</span>
            </div>
            <button class="btn-primary" onclick="viewFundDetail(${fund.id})" style="width: 100%; margin-top: 15px;">
                View Details
            </button>
        </div>
    `).join('');
}

// ==========================================
// PAGINATION
// ==========================================

function renderPagination() {
    const totalPages = Math.ceil(filteredFunds.length / itemsPerPage);
    const pageNumbers = document.getElementById('pageNumbers');
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    
    if (!pageNumbers) return;
    
    // Page numbers
    let paginationHTML = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <div class="page-number ${i === currentPage ? 'active' : ''}" 
                 onclick="goToPage(${i})">
                ${i}
            </div>
        `;
    }
    
    pageNumbers.innerHTML = paginationHTML;
    
    // Previous/Next buttons
    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
        prevBtn.onclick = () => goToPage(currentPage - 1);
    }
    
    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.onclick = () => goToPage(currentPage + 1);
    }
}

function goToPage(page) {
    currentPage = page;
    renderLeaderboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// VIEW TOGGLE
// ==========================================

function setupViewToggle() {
    const viewButtons = document.querySelectorAll('.view-options .btn-icon');
    
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            viewButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const view = this.getAttribute('data-view');
            const tableView = document.getElementById('tableView');
            const gridView = document.getElementById('gridView');
            
            if (view === 'table') {
                tableView.style.display = 'block';
                gridView.style.display = 'none';
                renderTableView();
            } else {
                tableView.style.display = 'none';
                gridView.style.display = 'block';
                renderGridView();
            }
        });
    });
}

// ==========================================
// FUND SELECTION & COMPARISON
// ==========================================

function toggleFundSelection(fundId) {
    const index = selectedFunds.indexOf(fundId);
    
    if (index > -1) {
        selectedFunds.splice(index, 1);
    } else {
        if (selectedFunds.length >= 4) {
            alert('You can compare maximum 4 funds at a time');
            return;
        }
        selectedFunds.push(fundId);
    }
    
    updateCompareCount();
}

function updateCompareCount() {
    const compareCount = document.getElementById('compareCount');
    if (compareCount) {
        compareCount.textContent = selectedFunds.length;
    }
}

function setupCompareFAB() {
    const compareFab = document.getElementById('compareFab');
    
    if (compareFab) {
        compareFab.addEventListener('click', function() {
            if (selectedFunds.length < 2) {
                alert('Please select at least 2 funds to compare');
                return;
            }
            
            // Save selected funds to localStorage
            localStorage.setItem('compareFunds', JSON.stringify(selectedFunds));
            window.location.href = 'comparison.html';
        });
    }
}

// ==========================================
// SELECT ALL CHECKBOX
// ==========================================

const selectAllCheckbox = document.getElementById('selectAll');
if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function() {
        const checkboxes = document.querySelectorAll('.fund-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = this.checked;
        });
        
        if (this.checked) {
            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const pageFunds = filteredFunds.slice(startIndex, endIndex);
            selectedFunds = pageFunds.map(f => f.id).slice(0, 4);
        } else {
            selectedFunds = [];
        }
        
        updateCompareCount();
    });
}

// Make functions globally available
window.toggleFundSelection = toggleFundSelection;
window.goToPage = goToPage;