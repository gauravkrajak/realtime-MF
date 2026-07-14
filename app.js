// ==========================================
// MAIN APPLICATION LOGIC
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateCurrentDate();
    loadMarketSummary();
    loadTopMovers();
    loadTrendingFunds();
    loadLeaderboardPreview();
    loadNews();
    setupSearchFunctionality();
    setupCategoryCards();
    startAutoUpdate();
}

// ==========================================
// DATE AND TIME
// ==========================================

function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const today = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = today.toLocaleDateString('en-IN', options);
    }
}

// ==========================================
// MARKET SUMMARY
// ==========================================

function loadMarketSummary() {
    // Update stats
    const totalFunds = allFunds.length;
    const positiveFunds = allFunds.filter(fund => parseFloat(fund.returns['1d']) > 0).length;
    const negativeFunds = totalFunds - positiveFunds;
    
    updateElementById('totalFunds', totalFunds.toLocaleString());
    updateElementById('positiveFunds', positiveFunds.toLocaleString());
    updateElementById('negativeFunds', negativeFunds.toLocaleString());
    updateElementById('lastUpdate', getRandomUpdateTime());
}

function getRandomUpdateTime() {
    const minutes = Math.floor(Math.random() * 30) + 1;
    return minutes === 1 ? '1 min ago' : `${minutes} mins ago`;
}

// ==========================================
// TOP MOVERS (GAINERS & LOSERS)
// ==========================================

function loadTopMovers() {
    const gainersContainer = document.getElementById('topGainers');
    const losersContainer = document.getElementById('topLosers');
    
    if (!gainersContainer || !losersContainer) return;
    
    // Sort by 1-day return
    const sortedFunds = [...allFunds].sort((a, b) => parseFloat(b.returns['1d']) - parseFloat(a.returns['1d']));
    
    const topGainers = sortedFunds.slice(0, 5);
    const topLosers = sortedFunds.slice(-5).reverse();
    
    gainersContainer.innerHTML = topGainers.map(fund => createMoverItem(fund)).join('');
    losersContainer.innerHTML = topLosers.map(fund => createMoverItem(fund)).join('');
}

function createMoverItem(fund) {
    const return1d = parseFloat(fund.returns['1d']);
    const returnClass = return1d >= 0 ? 'positive' : 'negative';
    const returnSign = return1d >= 0 ? '+' : '';
    
    return `
        <div class="mover-item" onclick="viewFundDetail(${fund.id})">
            <div class="mover-info">
                <h4>${fund.name}</h4>
                <p>${fund.categoryName}</p>
            </div>
            <div class="mover-stats">
                <div class="return ${returnClass}">${returnSign}${return1d.toFixed(2)}%</div>
                <div class="nav">NAV: ₹${fund.nav.toFixed(2)}</div>
            </div>
        </div>
    `;
}

// ==========================================
// TRENDING FUNDS
// ==========================================

function loadTrendingFunds() {
    const trendingContent = document.getElementById('trendingContent');
    if (!trendingContent) return;
    
    // Initially load fastest rising funds
    loadFastestRising();
    
    // Setup tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const tab = this.getAttribute('data-tab');
            switch(tab) {
                case 'fastest-rising':
                    loadFastestRising();
                    break;
                case 'most-searched':
                    loadMostSearched();
                    break;
                case 'highest-momentum':
                    loadHighestMomentum();
                    break;
            }
        });
    });
}

function loadFastestRising() {
    const trendingContent = document.getElementById('trendingContent');
    const fastestRising = [...allFunds]
        .sort((a, b) => parseFloat(b.returns['1m']) - parseFloat(a.returns['1m']))
        .slice(0, 6);
    
    trendingContent.innerHTML = fastestRising.map(fund => createTrendingCard(fund, 'fire')).join('');
}

function loadMostSearched() {
    const trendingContent = document.getElementById('trendingContent');
    // Simulate most searched (randomly pick top funds)
    const mostSearched = [...allFunds]
        .sort(() => Math.random() - 0.5)
        .slice(0, 6);
    
    trendingContent.innerHTML = mostSearched.map(fund => createTrendingCard(fund, 'eye')).join('');
}

function loadHighestMomentum() {
    const trendingContent = document.getElementById('trendingContent');
    const highestMomentum = [...allFunds]
        .sort((a, b) => b.momentumScore - a.momentumScore)
        .slice(0, 6);
    
    trendingContent.innerHTML = highestMomentum.map(fund => createTrendingCard(fund, 'bolt')).join('');
}

function createTrendingCard(fund, iconType) {
    const return1m = parseFloat(fund.returns['1m']);
    const returnClass = return1m >= 0 ? 'positive' : 'negative';
    const returnSign = return1m >= 0 ? '+' : '';
    
    return `
        <div class="trending-card" onclick="viewFundDetail(${fund.id})">
            <div class="card-header">
                <span class="badge badge-primary"><i class="fas fa-${iconType}"></i> Trending</span>
                <span class="category-tag ${fund.category}">${fund.categoryName}</span>
            </div>
            <h3 class="fund-name">${fund.name}</h3>
            <div class="fund-info">
                <div>
                    <span class="label">NAV</span>
                    <span class="value">₹${fund.nav.toFixed(2)}</span>
                </div>
                <div>
                    <span class="label">1M Return</span>
                    <span class="value ${returnClass}">${returnSign}${return1m.toFixed(2)}%</span>
                </div>
            </div>
            <div class="momentum-display">
                <span class="label">Momentum Score</span>
                <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}/100</span>
            </div>
        </div>
    `;
}

// ==========================================
// LEADERBOARD PREVIEW
// ==========================================

function loadLeaderboardPreview() {
    const tbody = document.getElementById('leaderboardPreview');
    if (!tbody) return;
    
    const topFunds = allFunds.slice(0, 10);
    
    tbody.innerHTML = topFunds.map(fund => createLeaderboardRow(fund)).join('');
}

function createLeaderboardRow(fund) {
    const rankChangeIcon = fund.rankChange > 0 ? 'fa-arrow-up' : fund.rankChange < 0 ? 'fa-arrow-down' : 'fa-minus';
    const rankChangeClass = fund.rankChange > 0 ? 'up' : fund.rankChange < 0 ? 'down' : '';
    
    return `
        <tr onclick="viewFundDetail(${fund.id})" style="cursor: pointer;">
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
            <td class="${parseFloat(fund.returns['1y']) >= 0 ? 'positive' : 'negative'}">
                ${parseFloat(fund.returns['1y']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1y']).toFixed(2)}%
            </td>
            <td>
                <span class="momentum-score ${getMomentumClass(fund.momentumScore)}">${fund.momentumScore}</span>
            </td>
            <td>
                <span class="risk-badge ${fund.riskMetrics.rating}">${formatRiskRating(fund.riskMetrics.rating)}</span>
            </td>
        </tr>
    `;
}

// ==========================================
// NEWS SECTION
// ==========================================

function loadNews() {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;
    
    newsGrid.innerHTML = newsData.map(news => createNewsCard(news)).join('');
}

function createNewsCard(news) {
    return `
        <div class="news-card">
            <div class="news-card-image">
                <i class="fas ${news.icon}"></i>
            </div>
            <div class="news-card-content">
                <div class="news-meta">
                    <span><i class="far fa-calendar"></i> ${formatDate(news.date)}</span>
                    <span><i class="fas fa-tag"></i> ${news.category}</span>
                </div>
                <h3>${news.title}</h3>
                <p>${news.excerpt}</p>
            </div>
        </div>
    `;
}

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================

function setupSearchFunctionality() {
    const searchBtn = document.getElementById('searchBtn');
    const searchModal = document.getElementById('searchModal');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchBtn || !searchModal) return;
    
    searchBtn.addEventListener('click', () => {
        searchModal.classList.add('active');
        searchInput.focus();
    });
    
    if (closeSearch) {
        closeSearch.addEventListener('click', () => {
            searchModal.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
    }
    
    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            
            if (query.length < 2) {
                searchResults.innerHTML = '';
                return;
            }
            
            const results = allFunds.filter(fund => 
                fund.name.toLowerCase().includes(query) ||
                fund.categoryName.toLowerCase().includes(query) ||
                fund.fundHouse.toLowerCase().includes(query)
            ).slice(0, 10);
            
            searchResults.innerHTML = results.map(fund => `
                <div class="search-result-item" onclick="viewFundDetail(${fund.id})">
                    <h4>${fund.name}</h4>
                    <p>${fund.categoryName} | NAV: ₹${fund.nav.toFixed(2)} | 
                    <span class="${parseFloat(fund.returns['1d']) >= 0 ? 'positive' : 'negative'}">
                        ${parseFloat(fund.returns['1d']) >= 0 ? '+' : ''}${parseFloat(fund.returns['1d']).toFixed(2)}%
                    </span>
                    </p>
                </div>
            `).join('');
        });
    }
}

// ==========================================
// CATEGORY CARDS INTERACTION
// ==========================================

function setupCategoryCards() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            window.location.href = `leaderboard.html?category=${category}`;
        });
    });
}

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================

function viewFundDetail(fundId) {
    localStorage.setItem('selectedFundId', fundId);
    window.location.href = 'fund-detail.html';
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function updateElementById(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

function getMomentumClass(score) {
    if (score >= 80) return 'strong';
    if (score >= 50) return 'moderate';
    return 'weak';
}

function formatRiskRating(rating) {
    return rating.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-IN', options);
}

// ==========================================
// AUTO UPDATE
// ==========================================

function startAutoUpdate() {
    // Update last update time every minute
    setInterval(() => {
        updateElementById('lastUpdate', getRandomUpdateTime());
    }, 60000);
}

// ==========================================
// EXPORT FOR OTHER SCRIPTS
// ==========================================

if (typeof window !== 'undefined') {
    window.viewFundDetail = viewFundDetail;
    window.allFunds = allFunds;
}