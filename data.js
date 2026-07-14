// ==========================================
// SAMPLE MUTUAL FUND DATA
// ==========================================

const mutualFundsData = [
    {
        id: 1,
        name: "Quant Small Cap Fund - Direct Plan - Growth",
        category: "small-cap",
        categoryName: "Small Cap",
        nav: 245.67,
        aum: 12456,
        expenseRatio: 0.65,
        fundManager: "Sandeep Tandon",
        fundHouse: "Quant Mutual Fund",
        launchDate: "2019-03-15",
        benchmark: "Nifty Smallcap 250",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 8.45,
            "1w": 12.34,
            "1m": 18.67,
            "6m": 45.23,
            "1y": 89.45,
            "3y": 32.15,
            "5y": 28.90
        },
        riskMetrics: {
            rating: "very-high",
            standardDeviation: 24.5,
            sharpeRatio: 1.85,
            beta: 1.12,
            alpha: 8.5,
            maxDrawdown: -18.5
        },
        momentumScore: 94,
        rank: 1,
        rankChange: 2,
        holdings: [
            { company: "Dixon Technologies", sector: "Technology", percentage: 4.5, value: 560.52 },
            { company: "Kalyan Jewellers", sector: "Consumer Goods", percentage: 3.8, value: 473.33 },
            { company: "PB Fintech", sector: "Financial Services", percentage: 3.5, value: 435.96 },
            { company: "Trent Limited", sector: "Consumer Goods", percentage: 3.2, value: 398.59 },
            { company: "Varun Beverages", sector: "Consumer Goods", percentage: 3.0, value: 373.68 }
        ],
        assetAllocation: {
            equity: 96.5,
            debt: 2.1,
            cash: 1.4
        },
        sectorAllocation: {
            "Financial Services": 22,
            "Technology": 18,
            "Consumer Goods": 15,
            "Healthcare": 12,
            "Industrials": 10,
            "Others": 23
        }
    },
    {
        id: 2,
        name: "Nippon India Small Cap Fund - Direct Plan - Growth",
        category: "small-cap",
        categoryName: "Small Cap",
        nav: 198.45,
        aum: 28934,
        expenseRatio: 0.58,
        fundManager: "Samir Rachh",
        fundHouse: "Nippon India Mutual Fund",
        launchDate: "2013-09-01",
        benchmark: "Nifty Smallcap 250",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 6.23,
            "1w": 9.87,
            "1m": 15.34,
            "6m": 38.56,
            "1y": 72.34,
            "3y": 28.45,
            "5y": 25.67
        },
        riskMetrics: {
            rating: "very-high",
            standardDeviation: 22.8,
            sharpeRatio: 1.65,
            beta: 1.08,
            alpha: 7.2,
            maxDrawdown: -16.8
        },
        momentumScore: 87,
        rank: 2,
        rankChange: -1,
        holdings: [
            { company: "Hitachi Energy", sector: "Industrials", percentage: 3.9, value: 1128.43 },
            { company: "Fortis Healthcare", sector: "Healthcare", percentage: 3.5, value: 1012.69 },
            { company: "JK Cement", sector: "Materials", percentage: 3.2, value: 925.89 },
            { company: "Cochin Shipyard", sector: "Industrials", percentage: 3.0, value: 868.02 },
            { company: "Craftsman Automation", sector: "Industrials", percentage: 2.8, value: 810.15 }
        ],
        assetAllocation: {
            equity: 95.8,
            debt: 2.8,
            cash: 1.4
        },
        sectorAllocation: {
            "Industrials": 25,
            "Healthcare": 18,
            "Financial Services": 16,
            "Technology": 14,
            "Materials": 12,
            "Others": 15
        }
    },
    {
        id: 3,
        name: "ICICI Prudential Bluechip Fund - Direct Plan - Growth",
        category: "large-cap",
        categoryName: "Large Cap",
        nav: 189.23,
        aum: 56789,
        expenseRatio: 0.42,
        fundManager: "Ihab Dalwai & Sankaran Naren",
        fundHouse: "ICICI Prudential Mutual Fund",
        launchDate: "2008-05-01",
        benchmark: "Nifty 100",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 3.25,
            "1w": 5.67,
            "1m": 8.45,
            "6m": 22.34,
            "1y": 38.67,
            "3y": 18.45,
            "5y": 16.78
        },
        riskMetrics: {
            rating: "moderate",
            standardDeviation: 14.2,
            sharpeRatio: 1.42,
            beta: 0.95,
            alpha: 5.6,
            maxDrawdown: -12.3
        },
        momentumScore: 78,
        rank: 1,
        rankChange: 0,
        holdings: [
            { company: "HDFC Bank", sector: "Financial Services", percentage: 8.5, value: 4826.57 },
            { company: "Infosys", sector: "Technology", percentage: 7.8, value: 4429.52 },
            { company: "ICICI Bank", sector: "Financial Services", percentage: 7.2, value: 4089.21 },
            { company: "Reliance Industries", sector: "Energy", percentage: 6.9, value: 3918.83 },
            { company: "TCS", sector: "Technology", percentage: 6.5, value: 3691.29 }
        ],
        assetAllocation: {
            equity: 97.2,
            debt: 1.5,
            cash: 1.3
        },
        sectorAllocation: {
            "Financial Services": 28,
            "Technology": 22,
            "Energy": 15,
            "Consumer Goods": 12,
            "Healthcare": 10,
            "Others": 13
        }
    },
    {
        id: 4,
        name: "Parag Parikh Flexi Cap Fund - Direct Plan - Growth",
        category: "flexi-cap",
        categoryName: "Flexi Cap",
        nav: 156.78,
        aum: 45678,
        expenseRatio: 0.68,
        fundManager: "Rajeev Thakkar & Raunak Onkar",
        fundHouse: "PPFAS Mutual Fund",
        launchDate: "2013-05-28",
        benchmark: "Nifty 500",
        exitLoad: "2% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 4.56,
            "1w": 7.89,
            "1m": 12.34,
            "6m": 28.45,
            "1y": 52.67,
            "3y": 24.56,
            "5y": 21.34
        },
        riskMetrics: {
            rating: "high",
            standardDeviation: 16.8,
            sharpeRatio: 1.58,
            beta: 1.02,
            alpha: 6.8,
            maxDrawdown: -14.2
        },
        momentumScore: 85,
        rank: 1,
        rankChange: 1,
        holdings: [
            { company: "Alphabet Inc", sector: "Technology", percentage: 5.2, value: 2374.86 },
            { company: "HDFC Bank", sector: "Financial Services", percentage: 4.8, value: 2192.14 },
            { company: "Infosys", sector: "Technology", percentage: 4.5, value: 2055.51 },
            { company: "Bajaj Holdings", sector: "Financial Services", percentage: 4.2, value: 1918.88 },
            { company: "Maruti Suzuki", sector: "Automotive", percentage: 3.9, value: 1782.24 }
        ],
        assetAllocation: {
            equity: 94.5,
            debt: 3.2,
            cash: 2.3
        },
        sectorAllocation: {
            "Technology": 30,
            "Financial Services": 25,
            "Consumer Goods": 15,
            "Automotive": 12,
            "Healthcare": 8,
            "Others": 10
        }
    },
    {
        id: 5,
        name: "Axis Midcap Fund - Direct Plan - Growth",
        category: "mid-cap",
        categoryName: "Mid Cap",
        nav: 167.89,
        aum: 34567,
        expenseRatio: 0.55,
        fundManager: "Shreyash Devalkar",
        fundHouse: "Axis Mutual Fund",
        launchDate: "2011-03-30",
        benchmark: "Nifty Midcap 150",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 5.67,
            "1w": 8.45,
            "1m": 14.56,
            "6m": 32.45,
            "1y": 58.34,
            "3y": 26.78,
            "5y": 23.45
        },
        riskMetrics: {
            rating: "high",
            standardDeviation: 18.5,
            sharpeRatio: 1.52,
            beta: 1.05,
            alpha: 7.1,
            maxDrawdown: -15.6
        },
        momentumScore: 82,
        rank: 1,
        rankChange: 0,
        holdings: [
            { company: "Persistent Systems", sector: "Technology", percentage: 4.2, value: 1451.81 },
            { company: "Coforge", sector: "Technology", percentage: 3.9, value: 1348.11 },
            { company: "Max Healthcare", sector: "Healthcare", percentage: 3.7, value: 1279.18 },
            { company: "Tube Investments", sector: "Industrials", percentage: 3.5, value: 1210.25 },
            { company: "Cummins India", sector: "Industrials", percentage: 3.3, value: 1141.31 }
        ],
        assetAllocation: {
            equity: 96.8,
            debt: 1.9,
            cash: 1.3
        },
        sectorAllocation: {
            "Technology": 24,
            "Industrials": 20,
            "Healthcare": 16,
            "Financial Services": 15,
            "Consumer Goods": 12,
            "Others": 13
        }
    },
    {
        id: 6,
        name: "Motilal Oswal Midcap Fund - Direct Plan - Growth",
        category: "mid-cap",
        categoryName: "Mid Cap",
        nav: 143.56,
        aum: 23456,
        expenseRatio: 0.61,
        fundManager: "Rakesh Shetty & Niket Shah",
        fundHouse: "Motilal Oswal Mutual Fund",
        launchDate: "2014-02-14",
        benchmark: "Nifty Midcap 150",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 5.23,
            "1w": 7.89,
            "1m": 13.45,
            "6m": 30.67,
            "1y": 54.23,
            "3y": 25.34,
            "5y": 22.67
        },
        riskMetrics: {
            rating: "high",
            standardDeviation: 17.9,
            sharpeRatio: 1.48,
            beta: 1.03,
            alpha: 6.9,
            maxDrawdown: -15.2
        },
        momentumScore: 80,
        rank: 2,
        rankChange: 1,
        holdings: [
            { company: "Polycab India", sector: "Industrials", percentage: 4.0, value: 938.24 },
            { company: "Solar Industries", sector: "Materials", percentage: 3.8, value: 891.33 },
            { company: "Apar Industries", sector: "Industrials", percentage: 3.6, value: 844.42 },
            { company: "CCL Products", sector: "Consumer Goods", percentage: 3.4, value: 797.50 },
            { company: "Aarti Industries", sector: "Materials", percentage: 3.2, value: 750.59 }
        ],
        assetAllocation: {
            equity: 95.5,
            debt: 2.5,
            cash: 2.0
        },
        sectorAllocation: {
            "Industrials": 26,
            "Materials": 18,
            "Consumer Goods": 16,
            "Technology": 14,
            "Financial Services": 12,
            "Others": 14
        }
    },
    {
        id: 7,
        name: "Mirae Asset Tax Saver Fund - Direct Plan - Growth",
        category: "elss",
        categoryName: "ELSS",
        nav: 134.67,
        aum: 18765,
        expenseRatio: 0.51,
        fundManager: "Neelesh Surana",
        fundHouse: "Mirae Asset Mutual Fund",
        launchDate: "2015-12-28",
        benchmark: "Nifty 500",
        exitLoad: "Nil",
        minInvestment: 500,
        returns: {
            "1d": 4.12,
            "1w": 6.78,
            "1m": 11.23,
            "6m": 26.45,
            "1y": 46.78,
            "3y": 22.34,
            "5y": 19.56
        },
        riskMetrics: {
            rating: "high",
            standardDeviation: 16.2,
            sharpeRatio: 1.44,
            beta: 0.98,
            alpha: 6.2,
            maxDrawdown: -13.8
        },
        momentumScore: 76,
        rank: 1,
        rankChange: 0,
        holdings: [
            { company: "ICICI Bank", sector: "Financial Services", percentage: 5.5, value: 1032.08 },
            { company: "Infosys", sector: "Technology", percentage: 5.2, value: 975.78 },
            { company: "Axis Bank", sector: "Financial Services", percentage: 4.8, value: 900.72 },
            { company: "Larsen & Toubro", sector: "Industrials", percentage: 4.5, value: 844.43 },
            { company: "Bharti Airtel", sector: "Telecom", percentage: 4.2, value: 788.13 }
        ],
        assetAllocation: {
            equity: 96.2,
            debt: 2.1,
            cash: 1.7
        },
        sectorAllocation: {
            "Financial Services": 26,
            "Technology": 22,
            "Industrials": 16,
            "Consumer Goods": 14,
            "Telecom": 10,
            "Others": 12
        }
    },
    {
        id: 8,
        name: "UTI Nifty 50 Index Fund - Direct Plan - Growth",
        category: "index",
        categoryName: "Index",
        nav: 245.34,
        aum: 67890,
        expenseRatio: 0.12,
        fundManager: "Index Fund Manager",
        fundHouse: "UTI Mutual Fund",
        launchDate: "2012-01-01",
        benchmark: "Nifty 50",
        exitLoad: "Nil",
        minInvestment: 5000,
        returns: {
            "1d": 2.89,
            "1w": 4.56,
            "1m": 7.23,
            "6m": 18.45,
            "1y": 32.56,
            "3y": 16.78,
            "5y": 14.89
        },
        riskMetrics: {
            rating: "moderate",
            standardDeviation: 12.5,
            sharpeRatio: 1.38,
            beta: 1.00,
            alpha: 0.2,
            maxDrawdown: -11.2
        },
        momentumScore: 72,
        rank: 1,
        rankChange: 0,
        holdings: [
            { company: "Reliance Industries", sector: "Energy", percentage: 10.2, value: 6925.18 },
            { company: "HDFC Bank", sector: "Financial Services", percentage: 9.8, value: 6653.82 },
            { company: "ICICI Bank", sector: "Financial Services", percentage: 8.5, value: 5770.65 },
            { company: "Infosys", sector: "Technology", percentage: 7.9, value: 5363.31 },
            { company: "TCS", sector: "Technology", percentage: 7.2, value: 4888.48 }
        ],
        assetAllocation: {
            equity: 99.5,
            debt: 0,
            cash: 0.5
        },
        sectorAllocation: {
            "Financial Services": 32,
            "Technology": 18,
            "Energy": 15,
            "Consumer Goods": 12,
            "Automotive": 8,
            "Others": 15
        }
    },
    {
        id: 9,
        name: "HDFC Hybrid Equity Fund - Direct Plan - Growth",
        category: "hybrid",
        categoryName: "Hybrid",
        nav: 178.45,
        aum: 43210,
        expenseRatio: 0.48,
        fundManager: "Hybrid Fund Manager",
        fundHouse: "HDFC Mutual Fund",
        launchDate: "2000-01-01",
        benchmark: "CRISIL Hybrid 35+65",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": 2.45,
            "1w": 3.89,
            "1m": 6.12,
            "6m": 15.67,
            "1y": 28.34,
            "3y": 14.56,
            "5y": 12.78
        },
        riskMetrics: {
            rating: "moderate",
            standardDeviation: 10.8,
            sharpeRatio: 1.32,
            beta: 0.85,
            alpha: 4.5,
            maxDrawdown: -9.8
        },
        momentumScore: 68,
        rank: 1,
        rankChange: 0,
        holdings: [
            { company: "HDFC Bank", sector: "Financial Services", percentage: 6.5, value: 2808.65 },
            { company: "Infosys", sector: "Technology", percentage: 5.8, value: 2506.18 },
            { company: "Reliance Industries", sector: "Energy", percentage: 5.2, value: 2247.32 },
            { company: "ICICI Bank", sector: "Financial Services", percentage: 4.9, value: 2117.69 },
            { company: "Government Bonds", sector: "Debt", percentage: 25.0, value: 10802.50 }
        ],
        assetAllocation: {
            equity: 68.5,
            debt: 29.8,
            cash: 1.7
        },
        sectorAllocation: {
            "Financial Services": 24,
            "Technology": 16,
            "Energy": 12,
            "Consumer Goods": 10,
            "Debt Securities": 30,
            "Others": 8
        }
    },
    {
        id: 10,
        name: "ICICI Prudential Corporate Bond Fund - Direct Plan - Growth",
        category: "debt",
        categoryName: "Debt",
        nav: 98.34,
        aum: 54321,
        expenseRatio: 0.28,
        fundManager: "Manish Banthia",
        fundHouse: "ICICI Prudential Mutual Fund",
        launchDate: "2009-11-02",
        benchmark: "CRISIL Corporate Bond",
        exitLoad: "1% (within 1 year)",
        minInvestment: 5000,
        returns: {
            "1d": -2.15,
            "1w": 0.45,
            "1m": 1.23,
            "6m": 3.45,
            "1y": 6.78,
            "3y": 5.89,
            "5y": 6.23
        },
        riskMetrics: {
            rating: "low",
            standardDeviation: 3.2,
            sharpeRatio: 1.15,
            beta: 0.15,
            alpha: 1.2,
            maxDrawdown: -2.5
        },
        momentumScore: 45,
        rank: 5,
        rankChange: -2,
        holdings: [
            { company: "HDFC Ltd Bonds", sector: "Debt", percentage: 8.5, value: 4617.29 },
            { company: "Bajaj Finance Bonds", sector: "Debt", percentage: 7.8, value: 4237.24 },
            { company: "Power Finance Corp", sector: "Debt", percentage: 7.2, value: 3911.14 },
            { company: "NTPC Bonds", sector: "Debt", percentage: 6.9, value: 3748.15 },
            { company: "Government Securities", sector: "Debt", percentage: 45.0, value: 24444.45 }
        ],
        assetAllocation: {
            equity: 0,
            debt: 98.5,
            cash: 1.5
        },
        sectorAllocation: {
            "Government Securities": 45,
            "Corporate Bonds AAA": 35,
            "Corporate Bonds AA": 15,
            "Money Market": 5
        }
    }
];

// Additional funds for complete leaderboard
const generateMoreFunds = () => {
    const categories = ['small-cap', 'mid-cap', 'large-cap', 'flexi-cap', 'multi-cap', 'elss', 'index', 'hybrid', 'debt'];
    const fundHouses = ['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'DSP', 'Franklin Templeton', 'Aditya Birla'];
    const additionalFunds = [];
    
    for (let i = 11; i <= 100; i++) {
        const category = categories[Math.floor(Math.random() * categories.length)];
        const fundHouse = fundHouses[Math.floor(Math.random() * fundHouses.length)];
        
        additionalFunds.push({
            id: i,
            name: `${fundHouse} ${category.replace('-', ' ')} Fund - Direct Plan - Growth`,
            category: category,
            categoryName: category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
            nav: Math.random() * 300 + 50,
            aum: Math.random() * 50000 + 5000,
            expenseRatio: Math.random() * 1 + 0.3,
            fundManager: "Fund Manager " + i,
            fundHouse: fundHouse + " Mutual Fund",
            launchDate: `${2010 + Math.floor(Math.random() * 12)}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-01`,
            benchmark: "Benchmark Index",
            exitLoad: "1% (within 1 year)",
            minInvestment: 5000,
            returns: {
                "1d": (Math.random() * 20 - 5).toFixed(2),
                "1w": (Math.random() * 25 - 5).toFixed(2),
                "1m": (Math.random() * 35 - 5).toFixed(2),
                "6m": (Math.random() * 50 - 10).toFixed(2),
                "1y": (Math.random() * 100 - 20).toFixed(2),
                "3y": (Math.random() * 40 - 5).toFixed(2),
                "5y": (Math.random() * 30 - 2).toFixed(2)
            },
            riskMetrics: {
                rating: ['low', 'moderate', 'high', 'very-high'][Math.floor(Math.random() * 4)],
                standardDeviation: (Math.random() * 20 + 5).toFixed(2),
                sharpeRatio: (Math.random() * 2 + 0.5).toFixed(2),
                beta: (Math.random() * 1.5 + 0.5).toFixed(2),
                alpha: (Math.random() * 10 - 2).toFixed(2),
                maxDrawdown: -(Math.random() * 20 + 5).toFixed(2)
            },
            momentumScore: Math.floor(Math.random() * 60 + 40),
            rank: i,
            rankChange: Math.floor(Math.random() * 10 - 5),
            assetAllocation: {
                equity: category === 'debt' ? 0 : Math.random() * 20 + 75,
                debt: category === 'debt' ? Math.random() * 15 + 80 : Math.random() * 10 + 2,
                cash: Math.random() * 3 + 0.5
            }
        });
    }
    
    return additionalFunds;
};

const allFunds = [...mutualFundsData, ...generateMoreFunds()];

// News data
const newsData = [
    {
        id: 1,
        title: "Quant Small Cap Fund hits new all-time high NAV",
        date: "2024-01-15",
        category: "Fund Performance",
        excerpt: "The fund has delivered exceptional returns of 89% in the last year, outperforming its benchmark significantly.",
        icon: "fa-trophy"
    },
    {
        id: 2,
        title: "SEBI introduces new mutual fund regulations",
        date: "2024-01-14",
        category: "Regulation",
        excerpt: "New guidelines aim to improve transparency and investor protection in mutual fund schemes.",
        icon: "fa-balance-scale"
    },
    {
        id: 3,
        title: "Fund Manager Change: ICICI Bluechip Fund",
        date: "2024-01-13",
        category: "Fund Management",
        excerpt: "Experienced fund manager takes over portfolio management with proven track record.",
        icon: "fa-user-tie"
    },
    {
        id: 4,
        title: "Small Cap funds see highest inflows in December",
        date: "2024-01-12",
        category: "Market Trends",
        excerpt: "Investor confidence in small cap segment grows as markets rally.",
        icon: "fa-chart-line"
    },
    {
        id: 5,
        title: "Top 5 ELSS funds for tax-saving in 2024",
        date: "2024-01-11",
        category: "Investment Tips",
        excerpt: "Tax-saving mutual funds that offer best returns with tax benefits under Section 80C.",
        icon: "fa-piggy-bank"
    },
    {
        id: 6,
        title: "AUM of Indian mutual fund industry crosses ₹50 Lakh Crore",
        date: "2024-01-10",
        category: "Industry News",
        excerpt: "Mutual fund industry achieves new milestone with record assets under management.",
        icon: "fa-building"
    }
];

// Export data
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { mutualFundsData, allFunds, newsData };
}