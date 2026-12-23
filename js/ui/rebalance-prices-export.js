// Rebalance Live Price Settings, Orders CSV & Drive Export UI — extracted from js/rebalance.js (Track 4 / v2.10.3)
function getApiSettings() {
  return MoneyApp.safeJsonParse('moneySuperapp.apiSettings', {});
}

function saveApiSettingsToStorage(settings) {
  try {
    localStorage.setItem('moneySuperapp.apiSettings', JSON.stringify(settings));
  } catch (_e) {}
}

function calculateCrossRates(rates) {
  if (!rates || typeof rates.THB !== 'number') return null;
  const thb = rates.THB;
  const result = { THB: 1.0, USD: thb };
  ['EUR', 'GBP', 'JPY', 'SGD'].forEach((c) => {
    if (typeof rates[c] === 'number' && rates[c] > 0) {
      result[c] = parseFloat((thb / rates[c]).toFixed(4));
    } else {
      result[c] = DEFAULT_FX_RATES[c];
    }
  });
  return result;
}

async function fetchFxRates() {
  try {
    const res = await fetchWithTimeout('https://open.er-api.com/v6/latest/USD');
    if (!res.ok) throw new Error(`FX HTTP ${res.status}`);
    const data = await res.json();
    if (data?.rates && typeof data.rates.THB === 'number') {
      return calculateCrossRates(data.rates);
    }
  } catch (err) {
    console.warn('FX fetch failed:', err);
  }
  return null;
}

async function fetchUsdThbRate() {
  const fx = await fetchFxRates();
  return fx ? fx.USD : null;
}

async function fetchAssetPrice(rawSymbol, apiSettings) {
  if (!rawSymbol) return null;
  const sym = rawSymbol.toUpperCase().trim();

  // 1. Try Thai Gold API for Thai Gold / Bullion (e.g. YLG-GOLD)
  if (isThaiGoldSymbol(sym)) {
    const gold = await fetchThaiGoldPrice();
    if (gold) return gold;
  }

  // 2. Try Coinbase for known Crypto symbols (e.g. BTC, ETH)
  if (isCryptoSymbol(sym)) {
    const cleanSym = sym.replace(/-USD$|-THB$|USDT$/, '');
    try {
      const res = await fetchWithTimeout(`https://api.coinbase.com/v2/prices/${encodeURIComponent(cleanSym)}-USD/spot`);
      if (res.ok) {
        const data = await res.json();
        const amt = parseFloat(data?.data?.amount);
        if (!Number.isNaN(amt) && amt > 0) {
          return { price: amt, currency: 'USD' };
        }
      }
    } catch (_e) {}
  }

  // 2b. Short-circuit Thai mutual funds — no open-CORS public NAV API exists.
  //     User must enter NAV manually. Prevents spurious 404s to Twelve Data / Coinbase
  //     for tickers like K-WORLDX, KFCSI300-A, SCBCE, B-INNOTECH, etc.
  if (isThaiFundSymbol(sym)) {
    return null;
  }

  // 3. Try Finnhub for US Stocks & ETFs (or .BK SET stocks)
  if (apiSettings.finnhubKey) {
    const isThai = isSetStockSymbol(sym);
    const querySym = isThai && !sym.includes('.') ? `${sym}.BK` : sym;
    try {
      const res = await fetchWithTimeout(
        `https://finnhub.io/api/v1/quote?symbol=${encodeURIComponent(querySym)}&token=${encodeURIComponent(apiSettings.finnhubKey)}`,
      );
      if (res.ok) {
        const data = await res.json();
        if (data && typeof data.c === 'number' && data.c > 0) {
          const isTHB = isThai || querySym.endsWith('.BK');
          return { price: data.c, currency: isTHB ? 'THB' : 'USD' };
        }
      }
    } catch (_e) {}
  }

  // 4. Try Twelve Data for US Stocks & ETFs and Thai SET Stocks
  if (apiSettings.twelveDataKey) {
    const isThai = isSetStockSymbol(sym);
    // Normalise the base symbol (strip any existing exchange suffix) then build clean variants
    const baseSym = sym
      .replace(/\.BK$/i, '')
      .replace(/:SET$/i, '')
      .replace(/:XBKK$/i, '');
    const querySymbols = isThai ? [...new Set([baseSym, `${baseSym}:SET`, `${baseSym}.BK`])] : [sym];
    for (const qSym of querySymbols) {
      try {
        const res = await fetchWithTimeout(
          `https://api.twelvedata.com/price?symbol=${encodeURIComponent(qSym)}&apikey=${encodeURIComponent(apiSettings.twelveDataKey)}`,
        );
        if (res.ok) {
          const data = await res.json();
          const p = parseFloat(data?.price);
          if (!Number.isNaN(p) && p > 0) {
            const isTHB = isThai || qSym.includes(':SET') || qSym.endsWith('.BK');
            return { price: p, currency: isTHB ? 'THB' : 'USD' };
          }
        }
      } catch (_e) {}
    }
  }

  // 5. Coinbase fallback — only for short unknown tickers that might be crypto.
  //    Explicitly skip US equities/ETFs so they don't hit Coinbase and return 404.
  const looksLikeCrypto =
    !isThaiAssetSymbol(sym) &&
    !sym.includes('.') &&
    !sym.includes(':') &&
    sym.length <= 6 &&
    !KNOWN_US_EQUITIES.test(sym);
  if (looksLikeCrypto) {
    try {
      const res = await fetchWithTimeout(`https://api.coinbase.com/v2/prices/${encodeURIComponent(sym)}-USD/spot`);
      if (res.ok) {
        const data = await res.json();
        const amt = parseFloat(data?.data?.amount);
        if (!Number.isNaN(amt) && amt > 0) {
          return { price: amt, currency: 'USD' };
        }
      }
    } catch (_e) {}
  }

  return null;
}

let isFetchingPrices = false;

async function fetchAllPrices() {
  if (isFetchingPrices) return;
  isFetchingPrices = true;

  const btn = document.getElementById('btnRefreshPrices');
  const tsEl = document.getElementById('priceFetchTimestamp');
  if (btn) {
    btn.classList.add('loading');
    btn.disabled = true;
  }
  if (tsEl) tsEl.textContent = t('priceFetching');

  const apiSettings = getApiSettings();

  try {
    // 1. Fetch live FX rates (USD, EUR, GBP, JPY, SGD)
    const fxRates = await fetchFxRates();
    if (fxRates) {
      state.fxRates = fxRates;
      state.usdThbRate = fxRates.USD;
    }

    // 2. Collect all assets that have a ticker and CAN be auto-fetched.
    //    Thai mutual funds (isThaiFundSymbol) return null immediately — skip them
    //    so we don't waste a delay slot or show a spurious "loading" state.
    const fetchTargets = [];
    state.buckets.forEach((bucket) => {
      bucket.assets.forEach((a) => {
        const sym = (a.ticker || '').toUpperCase().trim();
        if (sym && !isThaiFundSymbol(sym)) {
          fetchTargets.push(a);
        }
      });
    });

    // 3. Cap to prevent indefinitely-long refresh runs (50 assets × 2s = 100s max)
    const MAX_FETCH = 50;
    if (fetchTargets.length > MAX_FETCH) {
      fetchTargets.length = MAX_FETCH;
    }

    // 3. Clear old fetched prices before starting so the UI shows "—" while loading,
    //    giving the user clear visual feedback that a refresh is in progress.
    //    We preserve lastPrice so that manual NAV entries (mutual funds) are untouched.
    fetchTargets.forEach((a) => {
      // Only wipe if the price was previously auto-fetched (lastFetched exists)
      if (a.lastFetched) {
        a._prevPrice = a.lastPrice; // stash for rollback on total failure
        a.lastPrice = null;
        a.lastFetched = null;
      }
    });
    renderBuckets(); // show "—" immediately

    // 4. Fetch sequentially with a per-request delay to respect Twelve Data free tier
    //    (8 req/min). 2 s gap means max 30 req/min — well within any free-tier limit
    //    while still completing a typical 6-asset portfolio in ~12 s.
    const FETCH_DELAY_MS = 2000;
    for (let idx = 0; idx < fetchTargets.length; idx++) {
      const a = fetchTargets[idx];
      const res = await fetchAssetPrice(a.ticker, apiSettings);
      if (res && res.price > 0) {
        a.lastPrice = res.price;
        a.currency = res.currency || (isThaiAssetSymbol(a.ticker) ? 'THB' : 'USD');
        a.lastFetched = Date.now();
        delete a._prevPrice;
        if (a.units != null && a.units > 0) {
          const effectiveRate = getFxRate(a.currency);
          a.value = Math.round(a.units * a.lastPrice * effectiveRate);
        }
      } else {
        // Restore stashed price so the asset still shows a value
        if (a._prevPrice != null) {
          a.lastPrice = a._prevPrice;
          delete a._prevPrice;
        }
        if (a.units != null && a.units > 0 && a.lastPrice > 0) {
          const effectiveRate = getFxRate(a.currency);
          a.value = Math.round(a.units * a.lastPrice * effectiveRate);
        }
      }
      // Render after each individual asset so the user sees prices fill in one by one
      renderBuckets();
      compute();

      // Delay before next request (skip delay after the last one)
      if (idx < fetchTargets.length - 1) {
        await new Promise((r) => setTimeout(r, FETCH_DELAY_MS));
      }
    }

    state.lastPriceFetch = Date.now();
    // Cleanup: ensure no stash properties persist across sessions
    fetchTargets.forEach((a) => {
      delete a._prevPrice;
    });
    saveState();
    renderBuckets();
    compute();
    updatePriceTimestampUI();
  } catch (err) {
    console.error('Price refresh error:', err);
    if (tsEl) tsEl.textContent = t('priceFetchError');
  } finally {
    isFetchingPrices = false;
    if (btn) {
      btn.classList.remove('loading');
      btn.disabled = false;
    }
  }
}

function updatePriceTimestampUI() {
  const tsEl = document.getElementById('priceFetchTimestamp');
  const fxEl = document.getElementById('fxRateBadge');
  if (fxEl) {
    const usdRate = (state.usdThbRate || getFxRate('USD')).toFixed(2);
    const eurRate = getFxRate('EUR').toFixed(2);
    fxEl.textContent = `USD: ${usdRate} | EUR: ${eurRate}`;
    fxEl.title = `USD: ${usdRate}฿ | EUR: ${eurRate}฿ | GBP: ${getFxRate('GBP').toFixed(2)}฿ | JPY: ${getFxRate('JPY').toFixed(2)}฿ | SGD: ${getFxRate('SGD').toFixed(2)}฿`;
  }
  if (!tsEl) return;
  if (!state.lastPriceFetch) {
    tsEl.textContent = LANG === 'en' ? 'Prices not fetched yet' : 'ยังไม่ได้ดึงราคาล่าสุด';
    return;
  }
  const d = new Date(state.lastPriceFetch);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  const ss = String(d.getSeconds()).padStart(2, '0');
  const timeStr = `${hh}:${mm}:${ss}`;
  const rateStr = state.usdThbRate ? state.usdThbRate.toFixed(2) : '33.39';
  tsEl.textContent = t('priceFetchDone', timeStr, rateStr);
}

let autoRefreshTimer = null;

function initAutoRefresh() {
  if (autoRefreshTimer) clearInterval(autoRefreshTimer);
  const chk = document.getElementById('chkAutoRefresh');
  if (chk) chk.checked = state.autoRefreshEnabled !== false;

  // 10-minute recurring auto-refresh (600,000 ms)
  autoRefreshTimer = setInterval(
    () => {
      if (state.autoRefreshEnabled !== false && document.visibilityState === 'visible') {
        const hasTickers = state.buckets.some((b) => b.assets.some((a) => a.ticker?.trim()));
        if (hasTickers) {
          fetchAllPrices();
        }
      }
    },
    10 * 60 * 1000,
  );
}

function toggleAutoRefresh(enabled) {
  state.autoRefreshEnabled = enabled;
  saveState();
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && state.autoRefreshEnabled !== false) {
    const elapsed = Date.now() - (state.lastPriceFetch || 0);
    if (elapsed >= 10 * 60 * 1000) {
      const hasTickers = state.buckets.some((b) => b.assets.some((a) => a.ticker?.trim()));
      if (hasTickers) {
        fetchAllPrices();
      }
    }
  }
});

// Modal Management
function openApiSettingsModal() {
  const modal = document.getElementById('apiSettingsModal');
  const finnhubInput = document.getElementById('inputFinnhubKey');
  const twelveDataInput = document.getElementById('inputTwelveDataKey');
  const statusEl = document.getElementById('apiTestStatus');

  const settings = getApiSettings();
  if (finnhubInput) finnhubInput.value = settings.finnhubKey || '';
  if (twelveDataInput) twelveDataInput.value = settings.twelveDataKey || '';
  if (statusEl) statusEl.style.display = 'none';

  if (modal) modal.style.display = 'flex';
}

function closeApiSettingsModal() {
  const modal = document.getElementById('apiSettingsModal');
  if (modal) modal.style.display = 'none';
}

function saveApiSettings() {
  const finnhubKey = document.getElementById('inputFinnhubKey').value.trim();
  const twelveDataKey = document.getElementById('inputTwelveDataKey').value.trim();

  saveApiSettingsToStorage({ finnhubKey, twelveDataKey });
  closeApiSettingsModal();
  fetchAllPrices();
}

async function testApiKeys() {
  const statusEl = document.getElementById('apiTestStatus');
  if (!statusEl) return;
  statusEl.style.display = 'block';
  statusEl.style.background = 'var(--panel-2)';
  statusEl.style.color = 'var(--ink)';
  statusEl.textContent = t('testTesting');

  const finnhubKey = document.getElementById('inputFinnhubKey').value.trim();
  const twelveDataKey = document.getElementById('inputTwelveDataKey').value.trim();

  let cryptoOk = false;
  try {
    const cb = await fetch('https://api.coinbase.com/v2/prices/BTC-USD/spot');
    cryptoOk = cb.ok;
  } catch (_e) {}

  let goldOk = false;
  try {
    const gold = await fetchThaiGoldPrice();
    goldOk = !!(gold && gold.price > 0);
  } catch (_e) {}

  if (finnhubKey) {
    try {
      const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=NVDA&token=${encodeURIComponent(finnhubKey)}`);
      const data = await res.json();
      if (data && typeof data.c === 'number' && data.c > 0) {
        statusEl.style.background = 'rgba(47, 139, 118, 0.15)';
        statusEl.style.color = 'var(--core)';
        statusEl.textContent = t('testSuccess', 'NVDA (Finnhub)', data.c.toFixed(2));
        return;
      }
    } catch (_e) {}
  }

  if (twelveDataKey) {
    try {
      const res = await fetch(
        `https://api.twelvedata.com/price?symbol=NVDA&apikey=${encodeURIComponent(twelveDataKey)}`,
      );
      const data = await res.json();
      if (data?.price) {
        statusEl.style.background = 'rgba(47, 139, 118, 0.15)';
        statusEl.style.color = 'var(--core)';
        statusEl.textContent = t('testSuccess', 'NVDA (Twelve Data)', parseFloat(data.price).toFixed(2));
        return;
      }
    } catch (_e) {}
  }

  if (!finnhubKey && !twelveDataKey) {
    if (cryptoOk && goldOk) {
      statusEl.style.background = 'rgba(47, 139, 118, 0.15)';
      statusEl.style.color = 'var(--core)';
      statusEl.textContent = t('testCryptoAndGoldReady');
    } else if (cryptoOk || goldOk) {
      statusEl.style.background = 'rgba(47, 139, 118, 0.15)';
      statusEl.style.color = 'var(--core)';
      statusEl.textContent = t('testCryptoOnly');
    } else {
      statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
      statusEl.style.color = 'var(--danger)';
      statusEl.textContent = t('testFailed');
    }
  } else {
    statusEl.style.background = 'rgba(239, 68, 68, 0.15)';
    statusEl.style.color = 'var(--danger)';
    statusEl.textContent = t('testFailed');
  }
}

window.addEventListener('focus', () => {
  checkPendingBudget();
  compute();
});

// ==========================================
// Portfolio Auxiliary Sub-tools Delegation (Roadmap Phase 98)
// Delegated to MoneyApp.RebalanceSubtools (Thai Gold, Foreign Tax, Glidepath)
// ==========================================

const getSubtools = () => window.MoneyApp?.RebalanceSubtools;

let goldState = getSubtools()?.getGoldState() || {
  isOpen: false,
  goldType: 'bar',
  weightUnit: 'baht',
  weight: 1,
  costPerBaht: 40000,
  blockFee: 150,
  marketPrice: 42000,
  lots: [],
};

function loadGoldState() {
  return getSubtools()?.loadGoldState?.() || goldState;
}

function saveGoldState() {
  getSubtools()?.saveGoldState?.();
}

function toggleThaiGoldCalculator() {
  getSubtools()?.toggleThaiGoldCalculator?.(rebalanceLayoutManager);
}

function updateGoldCalculator(save = true) {
  getSubtools()?.updateGoldCalculator?.(save, {
    lang: LANG,
    formatMoney: MoneyApp.formatMoney,
  });
}

function setGoldWeightPreset(weight, unit = 'baht') {
  getSubtools()?.setGoldWeightPreset?.(weight, unit);
}

function syncGoldMarketPrice() {
  return getSubtools()?.syncGoldMarketPrice?.(fetchThaiGoldPrice);
}

function renderGoldLotsTable() {
  getSubtools()?.renderGoldLotsTable?.({
    lang: LANG,
    formatMoney: MoneyApp.formatMoney,
    escapeHtml: MoneyApp.escapeHtml,
  });
}

function addGoldLotToHistory() {
  getSubtools()?.addGoldLotToHistory?.();
}

function removeGoldLot(idx) {
  getSubtools()?.removeGoldLot?.(idx);
}

function clearGoldLots() {
  getSubtools()?.clearGoldLots?.();
}

function exportGoldToPortfolio() {
  getSubtools()?.exportGoldToPortfolio?.({
    lang: LANG,
    state,
    saveState,
    renderBuckets,
    compute,
  });
}

function initGoldCalculator() {
  getSubtools()?.initGoldCalculator?.({
    lang: LANG,
    formatMoney: MoneyApp.formatMoney,
    escapeHtml: MoneyApp.escapeHtml,
    fetchThaiGoldPrice,
  });
}

// ==========================================
// Foreign Investment & Crypto Repatriation Tax Advisor (Roadmap Phase 63)
// ==========================================
const FOREIGN_TAX_STORAGE_KEY = 'money_superapp_foreign_tax_v1';
let foreignTaxState = getSubtools()?.getForeignTaxState() || {
  isOpen: false,
  remittanceAmount: 500000,
  pre2024Amount: 0,
  principalAmount: 0,
  daysInThailand: 200,
  foreignTaxPaid: 0,
  otherDomesticNetIncome: 500000,
};

function loadForeignTaxState() {
  return getSubtools()?.loadForeignTaxState?.() || foreignTaxState;
}

function saveForeignTaxState() {
  getSubtools()?.saveForeignTaxState?.();
}

function toggleForeignTaxAdvisor() {
  getSubtools()?.toggleForeignTaxAdvisor?.(rebalanceLayoutManager);
}

function setRemittancePreset(amt) {
  getSubtools()?.setRemittancePreset?.(amt);
}

function setRemittancePre2024Full() {
  getSubtools()?.setRemittancePre2024Full?.();
}

function updateForeignTaxUI() {
  getSubtools()?.updateForeignTaxUI?.({
    lang: LANG,
    formatMoney: MoneyApp.formatMoney,
  });
}

function initForeignTaxAdvisor() {
  getSubtools()?.initForeignTaxAdvisor?.({
    lang: LANG,
    formatMoney: MoneyApp.formatMoney,
  });
}

// ==========================================
// Target Date Fund Glidepath Model (Roadmap Phase 64)
// ==========================================
const GLIDEPATH_STORAGE_KEY = 'money_superapp_glidepath_v1';
let glidepathState = getSubtools()?.getGlidepathState() || {
  isOpen: false,
  currentAge: 30,
  retireAge: 60,
  targetYear: null,
  riskTolerance: 'moderate',
};

function loadGlidepathState() {
  return getSubtools()?.loadGlidepathState?.() || glidepathState;
}

function saveGlidepathState() {
  getSubtools()?.saveGlidepathState?.();
}

function toggleTargetDateGlidepath() {
  getSubtools()?.toggleTargetDateGlidepath?.(rebalanceLayoutManager);
}

function setGlidepathCohortPreset(year) {
  getSubtools()?.setGlidepathCohortPreset?.(year);
}

function calculateGlidepathData() {
  return getSubtools()?.calculateGlidepathData?.();
}

function updateGlidepathUI() {
  getSubtools()?.updateGlidepathUI?.({
    lang: LANG,
  });
}

function applyGlidepathSplitToPortfolio() {
  getSubtools()?.applyGlidepathSplitToPortfolio?.({
    lang: LANG,
    state,
    undoMgr,
    captureSnapshot,
    renderSplit,
    compute,
    saveState,
    updateUndoUI,
  });
}

function initTargetDateGlidepath() {
  getSubtools()?.initTargetDateGlidepath?.({
    lang: LANG,
  });
}

// Storage key for Phase 83: moneySuperapp.pendingDcaBudget
function bridgeDcaToBudget(source) {
  getSubtools()?.bridgeDcaToBudget?.(source, { state });
}
window.bridgeDcaToBudget = bridgeDcaToBudget;

// Global window exposure for inline handlers
if (typeof window !== 'undefined') {
  window.toggleThaiGoldCalculator = toggleThaiGoldCalculator;
  window.setGoldWeightPreset = setGoldWeightPreset;
  window.updateGoldCalculator = updateGoldCalculator;
  window.syncGoldMarketPrice = syncGoldMarketPrice;
  window.addGoldLotToHistory = addGoldLotToHistory;
  window.removeGoldLot = removeGoldLot;
  window.clearGoldLots = clearGoldLots;
  window.exportGoldToPortfolio = exportGoldToPortfolio;
  window.toggleForeignTaxAdvisor = toggleForeignTaxAdvisor;
  window.setRemittancePreset = setRemittancePreset;
  window.setRemittancePre2024Full = setRemittancePre2024Full;
  window.updateForeignTaxUI = updateForeignTaxUI;
  window.toggleTargetDateGlidepath = toggleTargetDateGlidepath;
  window.setGlidepathCohortPreset = setGlidepathCohortPreset;
  window.updateGlidepathUI = updateGlidepathUI;
  window.applyGlidepathSplitToPortfolio = applyGlidepathSplitToPortfolio;
  window.resetRebalanceLayout = resetRebalanceLayout;
  window.applySuggestedAllocation = applySuggestedAllocation;
}

let rebalanceLayoutManager = null;

function resetRebalanceLayout() {
  if (rebalanceLayoutManager) {
    rebalanceLayoutManager.resetLayout();
  } else {
    try {
      localStorage.removeItem('moneySuperapp.layout.rebalance.v1');
    } catch (_e) {}
    window.location.reload();
  }
}

renderSplit();
renderBuckets();
checkPendingBudget();
compute();
updatePriceTimestampUI();
initAutoRefresh();
try {
  initGoldCalculator();
} catch (e) {
  console.warn('initGoldCalculator failed:', e);
}
try {
  initForeignTaxAdvisor();
} catch (e) {
  console.warn('initForeignTaxAdvisor failed:', e);
}
try {
  initTargetDateGlidepath();
} catch (e) {
  console.warn('initTargetDateGlidepath failed:', e);
}

if (typeof MoneyApp !== 'undefined' && MoneyApp.initCardLayoutManager) {
  rebalanceLayoutManager = MoneyApp.initCardLayoutManager({
    container: document.querySelector('.content') || document.body,
    cardSelector: '.reorder-card',
    storageKey: 'moneySuperapp.layout.rebalance.v1',
    defaultCollapsed: ['panelTargetDateGlidepath', 'panelThaiGold', 'panelForeignTaxAdvisor'],
    defaultOrder: [
      'panelBudget',
      'panelBuckets',
      'howto',
      'panelTargetDateGlidepath',
      'panelThaiGold',
      'panelForeignTaxAdvisor',
    ],
    onToggle: (id, isCollapsed) => {
      if (!isCollapsed) {
        if (id === 'panelThaiGold') updateGoldCalculator();
        else if (id === 'panelForeignTaxAdvisor') updateForeignTaxUI();
        else if (id === 'panelTargetDateGlidepath') updateGlidepathUI();
      }
    },
  });
}

function openDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'flex';
}

function closeDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'none';
}

function generateRebalanceOrdersCSV() {
  const dateStr = new Date().toISOString().slice(0, 10);
  const totalBudget = state?.totalBudget || 0;
  const buckets = state?.buckets || [];
  const totalPortfolioVal = buckets.reduce(
    (sum, b) => sum + (b.assets || []).reduce((s, a) => s + (Number(a.value) || 0), 0),
    0,
  );
  const bucketBudgets = typeof allocateBuckets === 'function' ? allocateBuckets(totalBudget) : [];

  const header = 'Date,AssetClass,CurrentAmount,CurrentWeightPct,TargetWeightPct,TargetAmount,Action,OrderAmount';
  const rows = [header];

  function csvSafe(val) {
    let str = String(val == null ? '' : val);
    if (/^\s*[\t\r=+\-@]/.test(str)) {
      if (Number.isNaN(Number(str))) {
        str = `'${str}`;
      }
    }
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  if (Array.isArray(state?.orders) && state.orders.length > 0) {
    state.orders.forEach((o) => {
      rows.push(
        [
          csvSafe(dateStr),
          csvSafe(o.assetClass || o.name || 'Asset'),
          typeof o.currentAmount === 'number' ? o.currentAmount : 0,
          typeof o.currentWeightPct === 'number' ? o.currentWeightPct : 0,
          typeof o.targetWeightPct === 'number' ? o.targetWeightPct : 0,
          typeof o.targetAmount === 'number' ? o.targetAmount : 0,
          csvSafe(o.action || 'HOLD'),
          typeof o.orderAmount === 'number' ? o.orderAmount : 0,
        ].join(','),
      );
    });
    const bom = '\uFEFF';
    return bom + rows.join('\r\n');
  }

  buckets.forEach((bucket, bi) => {
    const isBucketEx = bucket.enabled === false;
    const bucketBudget = isBucketEx ? 0 : bucketBudgets[bi] || 0;
    const assets = bucket.assets || [];
    const activeIndices = [];
    assets.forEach((a, idx) => {
      if (a.enabled !== false && !isBucketEx) activeIndices.push(idx);
    });
    const activeAssets = activeIndices.map((idx) => assets[idx]);
    const activeAlloc = isBucketEx || typeof allocate !== 'function' ? [] : allocate(activeAssets, bucketBudget);
    const allocMap = new Array(assets.length).fill(0);
    activeIndices.forEach((origIdx, activeIdx) => {
      allocMap[origIdx] = activeAlloc[activeIdx] || 0;
    });

    assets.forEach((a, i) => {
      const isEx = isBucketEx || a.enabled === false;
      const add = isEx ? 0 : Math.round(allocMap[i] || 0);
      const curVal = Math.round(Number(a.value) || 0);
      const targetVal = Math.round(curVal + add);
      const curPct = totalPortfolioVal > 0 ? Math.round((curVal / totalPortfolioVal) * 1000) / 10 : 0;
      const targetPct = bucket.weight
        ? Math.round(((bucket.weight * (Number(a.weight) || 0)) / 100) * 10) / 10
        : Number(a.weight) || 0;
      const action = isEx ? 'EXCLUDED' : add > 0 ? 'BUY' : 'HOLD';

      const assetClass = a.assetClass || a.name || bucket.label;

      rows.push(
        [csvSafe(dateStr), csvSafe(assetClass), curVal, curPct, targetPct, targetVal, csvSafe(action), add].join(','),
      );
    });
  });

  const bom = '\uFEFF';
  return bom + rows.join('\r\n');
}

async function saveToGoogleDrive() {
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const formatInput = document.querySelector('input[name="driveFormat"]:checked');
  const format = formatInput ? formatInput.value : 'csv';

  if (format === 'pdf') {
    closeDriveModal();
    window.print();
    return;
  }

  const csvContent = generateRebalanceOrdersCSV();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `rebalance_orders_${dateStr}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // Web Share API with file payload
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined' ? new File([blob], fileName, { type: 'text/csv' }) : null;
      if (file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isEN ? 'Rebalance Orders for Google Drive' : 'รายการคำสั่ง Rebalance สำหรับ Google Drive',
          text: isEN
            ? 'Asset Allocation Rebalance Orders & Target Schedule (CSV)'
            : 'รายการสั่งซื้อปรับสมดุลพอร์ตและเป้าหมายสัดส่วน (CSV)',
        });
        closeDriveModal();
        return;
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        return;
      }
    }
  }

  // Fallback anchor download
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  closeDriveModal();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDriveModal();
  }
});

window.generateRebalanceOrdersCSV = generateRebalanceOrdersCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;
