// ==========================================
// fetch-data.js
// Fetches REAL mutual fund NAV data from MFAPI.in
// and generates a data.js file matching your
// existing frontend's data structure.
//
// Run with: node scripts/fetch-data.js
// Requires: Node.js 18+ (has built-in fetch)
// ==========================================

const fs = require('fs');
const path = require('path');

// ------------------------------------------
// STEP 1: Curated fund list
// Add/remove funds here. "search" should match
// the scheme name closely (Direct + Growth plan).
// This keeps the script safe — we search by name
// instead of hardcoding scheme codes we can't verify.
// ------------------------------------------
const FUND_LIST = [
  { search: "Quant Small Cap Fund Direct Plan Growth", category: "small-cap", categoryName: "Small Cap" },
  { search: "Nippon India Small Cap Fund Direct Plan Growth", category: "small-cap", categoryName: "Small Cap" },
  { search: "SBI Small Cap Fund Direct Plan Growth", category: "small-cap", categoryName: "Small Cap" },
  { search: "HDFC Mid-Cap Opportunities Fund Direct Plan Growth", category: "mid-cap", categoryName: "Mid Cap" },
  { search: "Kotak Emerging Equity Fund Direct Plan Growth", category: "mid-cap", categoryName: "Mid Cap" },
  { search: "HDFC Top 100 Fund Direct Plan Growth", category: "large-cap", categoryName: "Large Cap" },
  { search: "ICICI Prudential Bluechip Fund Direct Plan Growth", category: "large-cap", categoryName: "Large Cap" },
  { search: "SBI Bluechip Fund Direct Plan Growth", category: "large-cap", categoryName: "Large Cap" },
  { search: "Parag Parikh Flexi Cap Fund Direct Plan Growth", category: "flexi-cap", categoryName: "Flexi Cap" },
  { search: "HDFC Flexi Cap Fund Direct Plan Growth", category: "flexi-cap", categoryName: "Flexi Cap" },
  { search: "Kotak Multicap Fund Direct Plan Growth", category: "multi-cap", categoryName: "Multi Cap" },
  { search: "Mirae Asset Tax Saver Fund Direct Plan Growth", category: "elss", categoryName: "ELSS" },
  { search: "Axis Long Term Equity Fund Direct Plan Growth", category: "elss", categoryName: "ELSS" },
  { search: "UTI Nifty 50 Index Fund Direct Plan Growth", category: "index", categoryName: "Index" },
  { search: "HDFC Index Fund Nifty 50 Direct Plan Growth", category: "index", categoryName: "Index" },
  { search: "ICICI Prudential Equity & Debt Fund Direct Plan Growth", category: "hybrid", categoryName: "Hybrid" },
  { search: "HDFC Balanced Advantage Fund Direct Plan Growth", category: "hybrid", categoryName: "Hybrid" },
  { search: "HDFC Short Term Debt Fund Direct Plan Growth", category: "debt", categoryName: "Debt" },
  { search: "ICICI Prudential Corporate Bond Fund Direct Plan Growth", category: "debt", categoryName: "Debt" },
];

// ------------------------------------------
// Helpers
// ------------------------------------------
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function parseDDMMYYYY(dateStr) {
  // MFAPI gives dates as "DD-MM-YYYY"
  const [d, m, y] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

// Find the NAV closest to (but not after) a target date
function findNavNearDate(history, targetDate) {
  // history is sorted newest-first from MFAPI
  for (const entry of history) {
    const entryDate = parseDDMMYYYY(entry.date);
    if (entryDate <= targetDate) {
      return parseFloat(entry.nav);
    }
  }
  return null;
}

function calcReturn(currentNav, pastNav) {
  if (!pastNav || pastNav === 0) return 0;
  return ((currentNav - pastNav) / pastNav) * 100;
}

// Simple momentum score using the blueprint's weighting idea
// (we only have return data, so risk/expense terms are simplified)
function calcMomentumScore(returns) {
  const r1m = returns['1m'] || 0;
  const r3m = returns['3m'] || returns['6m'] / 2 || 0; // approx if 3m missing
  const r1y = returns['1y'] || 0;
  let raw = (r1m * 0.4) + (r3m * 0.35) + (r1y * 0.25);
  // squash into 0-100 range roughly
  let score = 50 + raw * 1.5;
  return Math.max(0, Math.min(100, Math.round(score)));
}

function riskRatingFromCategory(category) {
  const map = {
    'small-cap': 'very-high',
    'mid-cap': 'high',
    'large-cap': 'moderate',
    'flexi-cap': 'high',
    'multi-cap': 'high',
    'elss': 'high',
    'index': 'moderate',
    'hybrid': 'moderate',
    'debt': 'low',
  };
  return map[category] || 'moderate';
}

// ------------------------------------------
// STEP 2: Search MFAPI for a scheme code matching a name
// ------------------------------------------
async function searchScheme(query) {
  const url = `https://api.mfapi.in/mf/search?q=${encodeURIComponent(query)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Search failed for "${query}": ${res.status}`);
  const results = await res.json();
  if (!results || results.length === 0) return null;

  // Prefer exact-ish "Direct Plan" + "Growth" matches, skip "Regular" and "IDCW/Dividend"
  const preferred = results.find(r =>
    /direct/i.test(r.schemeName) &&
    /growth/i.test(r.schemeName) &&
    !/idcw|dividend/i.test(r.schemeName)
  );

  return preferred || results[0];
}

// ------------------------------------------
// STEP 3: Fetch full historical NAV for a scheme code
// ------------------------------------------
async function getSchemeHistory(schemeCode) {
  const url = `https://api.mfapi.in/mf/${schemeCode}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed for scheme ${schemeCode}: ${res.status}`);
  return res.json();
}

// ------------------------------------------
// MAIN
// ------------------------------------------
async function main() {
  console.log(`Fetching ${FUND_LIST.length} funds from MFAPI.in...\n`);

  const funds = [];
  let id = 1;

  for (const fundDef of FUND_LIST) {
    try {
      console.log(`Searching: ${fundDef.search}`);
      const match = await searchScheme(fundDef.search);

      if (!match) {
        console.warn(`  -> No match found, skipping.`);
        continue;
      }

      await sleep(300); // be polite to the free API

      const schemeData = await getSchemeHistory(match.schemeCode);
      const history = schemeData.data; // newest first
      if (!history || history.length === 0) {
        console.warn(`  -> No NAV history, skipping.`);
        continue;
      }

      const currentNav = parseFloat(history[0].nav);
      const today = parseDDMMYYYY(history[0].date);

      const dateMinus = (days) => {
        const d = new Date(today);
        d.setDate(d.getDate() - days);
        return d;
      };

      const returns = {
        '1d': calcReturn(currentNav, findNavNearDate(history, dateMinus(1))),
        '1w': calcReturn(currentNav, findNavNearDate(history, dateMinus(7))),
        '1m': calcReturn(currentNav, findNavNearDate(history, dateMinus(30))),
        '6m': calcReturn(currentNav, findNavNearDate(history, dateMinus(182))),
        '1y': calcReturn(currentNav, findNavNearDate(history, dateMinus(365))),
        '3y': calcReturn(currentNav, findNavNearDate(history, dateMinus(365 * 3))),
        '5y': calcReturn(currentNav, findNavNearDate(history, dateMinus(365 * 5))),
      };

      const momentumScore = calcMomentumScore(returns);
      const rating = riskRatingFromCategory(fundDef.category);

      funds.push({
        id: id++,
        name: schemeData.meta.scheme_name,
        category: fundDef.category,
        categoryName: fundDef.categoryName,
        nav: currentNav,
        // NOTE: below fields are NOT available from free NAV APIs.
        // Kept as reasonable placeholders — replace manually or
        // via a paid data source (Value Research / Morningstar) later.
        aum: null,
        expenseRatio: null,
        fundManager: "N/A",
        fundHouse: schemeData.meta.fund_house,
        launchDate: null,
        benchmark: "N/A",
        exitLoad: "N/A",
        minInvestment: 5000,
        returns: {
          '1d': +returns['1d'].toFixed(2),
          '1w': +returns['1w'].toFixed(2),
          '1m': +returns['1m'].toFixed(2),
          '6m': +returns['6m'].toFixed(2),
          '1y': +returns['1y'].toFixed(2),
          '3y': +returns['3y'].toFixed(2),
          '5y': +returns['5y'].toFixed(2),
        },
        riskMetrics: {
          rating: rating,
          standardDeviation: null,
          sharpeRatio: null,
          beta: null,
          alpha: null,
          maxDrawdown: null,
        },
        momentumScore: momentumScore,
        rank: 0, // assigned below
        rankChange: 0,
        holdings: [],
        assetAllocation: { equity: null, debt: null, cash: null },
        sectorAllocation: {},
      });

      console.log(`  -> OK: ${schemeData.meta.scheme_name} | NAV ₹${currentNav}`);
    } catch (err) {
      console.error(`  -> Error: ${err.message}`);
    }
  }

  // Assign ranks based on 1Y return (highest first)
  funds.sort((a, b) => b.returns['1y'] - a.returns['1y']);
  funds.forEach((f, i) => { f.rank = i + 1; });

  // ------------------------------------------
  // STEP 4: Write output as data.js
  // (keeps the SAME variable name your frontend uses:
  //  mutualFundsData / allFunds — see data.js bottom)
  // ------------------------------------------
  const outputPath = path.join(__dirname, '..', 'data.js');
  const fileContent = `// ==========================================
// MUTUAL FUND DATA
// AUTO-GENERATED on ${new Date().toISOString()}
// Source: MFAPI.in (real NAV + calculated returns)
// Fields marked null are not available from free APIs.
// ==========================================

const mutualFundsData = ${JSON.stringify(funds, null, 4)};

// Keep same variable your app.js/leaderboard.js expect:
const allFunds = mutualFundsData;

// News stays static/manual for now
const newsData = [];
`;

  fs.writeFileSync(outputPath, fileContent, 'utf-8');
  console.log(`\nDone! Wrote ${funds.length} funds to ${outputPath}`);
}

main();
