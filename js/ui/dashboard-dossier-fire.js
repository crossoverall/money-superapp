// Dashboard Executive Dossier & FIRE Planner UI — extracted from js/dashboard.js (Track 4 / v2.10.3)
function renderExecutiveDossier() {
  const panel = document.getElementById('panelExecutiveDossier');
  if (!panel) return;

  const t = translations[LANG] || translations.th;
  const isEn = LANG === 'en';
  const curUnit = isEn ? 'THB' : 'บาท';

  const p = gatherFinancialProfile();

  const portState = safeJsonParse('moneySuperapp.portfolio.v1', { totalValue: 0, monthlyBudget: 0 });
  const debtState = safeJsonParse('debtCalculator.state.v1', {
    totalDebt: 0,
    monthlyPayment: 0,
    monthsToFreedom: 0,
    strategy: 'avalanche',
  });
  const taxBaseState = safeJsonParse('taxCalculatorBase.state.v1', {
    totalIncome: 0,
    totalDeductions: 0,
    netTax: 0,
    withholding50Tawi: 0,
  });
  const slipsState = safeJsonParse('moneySuperapp.slips.v1', {
    annualTotalIncome: 0,
    annualDeductions: 0,
    annualProjectedTax: 0,
    annualTaxWithheld: 0,
  });
  const remState = safeJsonParse(
    'moneySuperapp.cashflow.v1',
    safeJsonParse('remainingData', { monthlyIncome: 0, monthlyExpense: 0, monthlySavings: 0 }),
  );
  const insState =
    typeof insuranceAdequacyState !== 'undefined' ? insuranceAdequacyState : safeJsonParse(INSURANCE_STORAGE_KEY, {});
  const ret3bState =
    typeof threeBucketState !== 'undefined' ? threeBucketState : safeJsonParse(THREE_BUCKET_STORAGE_KEY, {});
  const glideState = safeJsonParse('moneySuperapp.glidepath.v1', { equityPct: 80 });

  const isMasked = typeof isPrivacyMaskActive === 'function' ? isPrivacyMaskActive() : false;
  if (typeof applyPrivacyMaskUI === 'function') applyPrivacyMaskUI(isMasked);

  const healthMetrics =
    typeof calculateFinancialHealthScore === 'function'
      ? calculateFinancialHealthScore({
          runwayMonths: p.runwayMonths,
          savingsRatePct: p.savingsRate,
          debt: p.totalDebt,
          assets: p.portfolioVal + p.emergencyReserve + (p.goldVal || 0),
          netWorth: p.netWorth,
        })
      : { compositeScore: 75 };

  const dossier = MoneyApp.generateExecutiveDossier({
    dashboardState: {
      netWorth: p.netWorth,
      assets: p.portfolioVal + p.emergencyReserve + (p.goldVal || 0),
      debts: p.totalDebt,
      monthlySavings: p.monthlySavings + p.monthlyInvest,
      runway: p.runwayMonths,
      financialHealthScore: healthMetrics.compositeScore,
      emergencyFund: p.emergencyReserve,
    },
    portfolioState: portState,
    debtState: debtState,
    taxBaseState: taxBaseState,
    slipsState: slipsState,
    remainingState: remState,
    insuranceState: {
      totalNeed: insState
        ? insState.totalDebt +
          insState.livingExpenses * insState.supportYears +
          insState.childEducation +
          insState.emergencyReserve
        : 0,
      existingCoverage: insState ? insState.liquidAssets + insState.existingLifeInsurance : 0,
      protectionGap: insState
        ? Math.max(
            0,
            insState.totalDebt +
              insState.livingExpenses * insState.supportYears +
              insState.childEducation +
              insState.emergencyReserve -
              (insState.liquidAssets + insState.existingLifeInsurance),
          )
        : 0,
    },
    retire3bState: {
      bucket1: ret3bState ? ret3bState.annualLivingExpense * (ret3bState.bucket1Years || 2) : 0,
      bucket2: ret3bState ? ret3bState.annualLivingExpense * (ret3bState.bucket2Years || 5) : 0,
      bucket3: ret3bState ? Math.max(0, (ret3bState.totalAssets || 0) - ret3bState.annualLivingExpense * 7) : 0,
      ssoPension: ret3bState ? ret3bState.ssoPensionMonthly : 0,
    },
    glidepathState: glideState,
    isMasked: isMasked,
  });

  // Tile 1: Net Worth & Solvency
  const elNw = document.getElementById('dossier-networth-val');
  if (elNw) elNw.textContent = `${formatMoney(dossier.summary.netWorth)} ${curUnit}`;
  const elAssets = document.getElementById('dossier-gross-assets');
  if (elAssets) elAssets.textContent = `${formatMoney(dossier.summary.grossAssets)} ${curUnit}`;
  const elDebt = document.getElementById('dossier-total-debt');
  if (elDebt) elDebt.textContent = `${formatMoney(dossier.summary.totalDebts)} ${curUnit}`;
  const badgeSolv = document.getElementById('dossier-solvency-badge');
  if (badgeSolv) {
    badgeSolv.textContent = `${dossier.summary.solvencyRatioPct}% ${isEn ? 'Solvent' : 'มั่นคง'}`;
    badgeSolv.style.background = dossier.summary.solvencyRatioPct >= 70 ? 'var(--ok-dim)' : 'var(--warn-dim)';
    badgeSolv.style.color = dossier.summary.solvencyRatioPct >= 70 ? 'var(--ok)' : 'var(--warn)';
  }

  // Tile 2: Runway & Liquidity
  const elEmg = document.getElementById('dossier-emergency-val');
  if (elEmg) elEmg.textContent = `${formatMoney(dossier.pillars.runway.emergencyFunds)} ${curUnit}`;
  const elSav = document.getElementById('dossier-monthly-savings');
  if (elSav) elSav.textContent = `${formatMoney(dossier.summary.monthlySavings)} ${curUnit}`;
  const elSr = document.getElementById('dossier-savings-rate');
  if (elSr) elSr.textContent = `${p.savingsRate.toFixed(1)}%`;
  const badgeRw = document.getElementById('dossier-runway-badge');
  if (badgeRw) {
    badgeRw.textContent = `${dossier.pillars.runway.runwayMonths > 0 ? dossier.pillars.runway.runwayMonths.toFixed(1) : '-'} ${t.monthsUnit}`;
    badgeRw.style.background = dossier.pillars.runway.status === 'healthy' ? 'var(--ok-dim)' : 'var(--warn-dim)';
    badgeRw.style.color = dossier.pillars.runway.status === 'healthy' ? 'var(--ok)' : 'var(--warn)';
  }

  // Tile 3: Portfolio & Glidepath
  const elPort = document.getElementById('dossier-portfolio-val');
  if (elPort) elPort.textContent = `${formatMoney(dossier.pillars.investments.portfolioValue)} ${curUnit}`;
  const elDca = document.getElementById('dossier-dca-budget');
  if (elDca) elDca.textContent = `${formatMoney(dossier.pillars.investments.monthlyDca)} ${curUnit}`;
  const elAuxInvest = document.getElementById('dossier-aux-invest');
  if (elAuxInvest) elAuxInvest.textContent = `${formatMoney(p.goldVal || 0)} ${curUnit}`;
  const badgeGlide = document.getElementById('dossier-glidepath-badge');
  if (badgeGlide) badgeGlide.textContent = `Equity ${dossier.pillars.investments.glidepathEquityPct}%`;

  // Tile 4: Debts & Payoff
  const elDebtPayoff = document.getElementById('dossier-debt-payoff-date');
  if (elDebtPayoff) {
    if (dossier.pillars.debts.isDebtFree) {
      elDebtPayoff.textContent = t.dossierDebtFree;
      elDebtPayoff.style.color = 'var(--ok)';
    } else {
      elDebtPayoff.textContent =
        p.debtFreeText ||
        `${isEn ? 'Payoff in ' : 'ปลอดหนี้ใน '}${dossier.pillars.debts.monthsToFreedom} ${t.monthsUnit}`;
      elDebtPayoff.style.color = 'var(--ink)';
    }
  }
  const elDebtMonths = document.getElementById('dossier-debt-months');
  if (elDebtMonths)
    elDebtMonths.textContent =
      dossier.pillars.debts.monthsToFreedom > 0 ? `${dossier.pillars.debts.monthsToFreedom} ${t.monthsUnit}` : '-';
  const elDebtPay = document.getElementById('dossier-debt-payment');
  if (elDebtPay) elDebtPay.textContent = `${formatMoney(debtState.monthlyPayment || 0)} ${curUnit}`;

  // Tile 5: Insurance
  const elInsCov = document.getElementById('dossier-ins-coverage-val');
  if (elInsCov) elInsCov.textContent = `${formatMoney(dossier.pillars.insurance.existingCoverage)} ${curUnit}`;
  const elInsNeed = document.getElementById('dossier-ins-need');
  if (elInsNeed) elInsNeed.textContent = `${formatMoney(dossier.pillars.insurance.totalNeed)} ${curUnit}`;
  const elInsGap = document.getElementById('dossier-ins-gap');
  if (elInsGap) {
    if (dossier.pillars.insurance.protectionGap <= 0) {
      elInsGap.textContent = t.dossierAdequate;
      elInsGap.style.color = 'var(--ok)';
    } else {
      elInsGap.textContent = `-${formatMoney(dossier.pillars.insurance.protectionGap)} ${curUnit}`;
      elInsGap.style.color = 'var(--danger)';
    }
  }
  const badgeIns = document.getElementById('dossier-ins-badge');
  if (badgeIns) {
    const isAdequate = dossier.pillars.insurance.protectionGap <= 0;
    badgeIns.textContent = isAdequate ? t.dossierAdequate : t.dossierUnderinsured;
    badgeIns.style.background = isAdequate ? 'var(--ok-dim)' : 'var(--warn-dim)';
    badgeIns.style.color = isAdequate ? 'var(--ok)' : 'var(--warn)';
  }

  // Tile 6: Tax
  const elTaxBal = document.getElementById('dossier-tax-balance-val');
  if (elTaxBal) {
    const bal = dossier.pillars.tax.refundOrPayable;
    if (bal >= 0) {
      elTaxBal.textContent = `${t.dossierTaxRefund} ${formatMoney(bal)} ${curUnit}`;
      elTaxBal.style.color = 'var(--ok)';
    } else {
      elTaxBal.textContent = `${t.dossierTaxPayable} ${formatMoney(Math.abs(bal))} ${curUnit}`;
      elTaxBal.style.color = 'var(--danger)';
    }
  }
  const elTaxAnn = document.getElementById('dossier-annual-tax');
  if (elTaxAnn) elTaxAnn.textContent = `${formatMoney(dossier.pillars.tax.projectedTax || p.estimatedTax)} ${curUnit}`;
  const elTaxWith = document.getElementById('dossier-tax-withheld');
  if (elTaxWith) elTaxWith.textContent = `${formatMoney(dossier.pillars.tax.withheld50Tawi)} ${curUnit}`;
}

function initDashboardLayout() {
  if (typeof MoneyApp !== 'undefined' && MoneyApp.initCardLayoutManager) {
    dashboardLayoutManager = MoneyApp.initCardLayoutManager({
      container: document.body,
      cardSelector: '.reorder-card',
      storageKey: 'moneySuperapp.layout.dashboard.v1',
    });
  }
}

function resetDashboardLayout() {
  if (dashboardLayoutManager?.reset) {
    dashboardLayoutManager.reset();
  } else {
    localStorage.removeItem('moneySuperapp.layout.dashboard.v1');
    window.location.reload();
  }
}
window.resetDashboardLayout = resetDashboardLayout;

const FIRE_STORAGE_KEY = 'moneySuperapp.fire.v1';

function loadFireState() {
  const defaults = {
    monthlyExpenses: 35000,
    monthlySavings: 15000,
    expectedReturnPct: 7,
    inflationPct: 3,
    swrPct: 4,
    useRealTerms: true,
  };
  try {
    const raw = localStorage.getItem(FIRE_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? { ...defaults, ...parsed } : defaults;
  } catch (_e) {
    return defaults;
  }
}

function hydrateFireInputs() {
  const state = loadFireState();
  const expEl = document.getElementById('inpFireExpenses');
  const savEl = document.getElementById('inpFireMonthlySave');
  const retEl = document.getElementById('inpFireReturn');
  const infEl = document.getElementById('inpFireInflation');
  const swrEl = document.getElementById('inpFireSwr');
  const realEl = document.getElementById('chkFireRealTerms');
  if (expEl) expEl.value = state.monthlyExpenses;
  if (savEl) savEl.value = state.monthlySavings;
  if (retEl) retEl.value = state.expectedReturnPct;
  if (infEl) infEl.value = state.inflationPct;
  if (swrEl) swrEl.value = state.swrPct;
  if (realEl) realEl.checked = state.useRealTerms !== false;
}

function updateFirePlanner() {
  const panel = document.getElementById('panelFireCalculator');
  if (!panel) return null;
  const fireFn = window.MoneyApp?.FIRE?.calculateFireMetrics;
  if (typeof fireFn !== 'function') return null;

  const monthlyExpenses = Math.max(0, Number(document.getElementById('inpFireExpenses')?.value) || 0);
  const monthlySavings = Math.max(0, Number(document.getElementById('inpFireMonthlySave')?.value) || 0);
  const expectedReturnPct = Number(document.getElementById('inpFireReturn')?.value);
  const inflationPct = Number(document.getElementById('inpFireInflation')?.value);
  const swrPct = Number(document.getElementById('inpFireSwr')?.value);
  const useRealTerms = document.getElementById('chkFireRealTerms')?.checked !== false;

  const state = {
    monthlyExpenses,
    monthlySavings,
    expectedReturnPct: Number.isFinite(expectedReturnPct) ? expectedReturnPct : 7,
    inflationPct: Number.isFinite(inflationPct) ? inflationPct : 3,
    swrPct: Number.isFinite(swrPct) ? swrPct : 4,
    useRealTerms,
  };
  try {
    localStorage.setItem(FIRE_STORAGE_KEY, JSON.stringify(state));
  } catch (_e) {}

  let currentPortfolio = 0;
  try {
    const profile = typeof gatherFinancialProfile === 'function' ? gatherFinancialProfile() : null;
    currentPortfolio = Math.max(0, (profile?.portfolioVal || 0) + (profile?.goldVal || 0));
  } catch (_e) {}

  const metrics = fireFn({ currentPortfolio, ...state });
  const t = translations[LANG] || translations.th;
  const numEl = document.getElementById('valFireNumber');
  const yrsEl = document.getElementById('valFireYears');
  const progEl = document.getElementById('valFireProgress');
  const leanEl = document.getElementById('valFireLean');
  const fatEl = document.getElementById('valFireFat');

  if (numEl) numEl.textContent = `${formatMoney(metrics.fireNumber)} ${unit}`;
  if (yrsEl) {
    yrsEl.textContent =
      metrics.yearsToFire === 0
        ? t.fireReached
        : metrics.yearsToFire === null
          ? t.fireUnreachable
          : `${metrics.yearsToFire} ${t.fireYearsUnit}`;
  }
  if (progEl) progEl.textContent = `${metrics.progressPct.toFixed(1)}%`;
  if (leanEl) leanEl.textContent = formatMoney(metrics.leanFireNumber);
  if (fatEl) fatEl.textContent = formatMoney(metrics.fatFireNumber);
  return metrics;
}
window.updateFirePlanner = updateFirePlanner;
