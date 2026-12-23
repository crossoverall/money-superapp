// Remaining Money Cashflow Drilldown, Surplus Simulator & Income Shock UI — extracted from js/remaining-money.js (Track 4 / v2.10.3)
function selectCashflowCategory(category) {
  currentWaterfallCategory = category || 'all';

  const chipContainer = document.getElementById('cfCategoryChips');
  if (chipContainer) {
    chipContainer.querySelectorAll('.btn-cf-chip').forEach((btn) => {
      const match = btn.getAttribute('data-category') === currentWaterfallCategory;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', match ? 'true' : 'false');
    });
  }

  renderCashflowWaterfall(
    lastCashflowTotals.totalIncome,
    lastCashflowTotals.deductions,
    lastCashflowTotals.generalExpenses,
    lastCashflowTotals.totalSavings,
    lastCashflowTotals.remaining,
  );

  updateCashflowDrilldownUI();
  updateSurplusSimulatorUI();
}

function updateCashflowDrilldownUI() {
  const card = document.getElementById('cfDrilldownCard');
  if (!card) return;
  if (!currentWaterfallCategory || currentWaterfallCategory === 'all') {
    card.style.display = 'none';
    return;
  }
  const viz = window.MoneyApp?.CashflowViz;
  if (!viz?.getCategoryDrilldown) return;

  const isEN = LANG === 'en';
  const unit = isEN ? ' THB' : ' บาท';

  const drill = viz.getCategoryDrilldown({
    category: currentWaterfallCategory,
    totalIncome: lastCashflowTotals.totalIncome,
    deductions: lastCashflowTotals.deductions,
    deductionItems: lastCashflowTotals.deductionItems,
    expenses: state.expenses || [],
    savings: state.savings || [],
    remaining: lastCashflowTotals.remaining,
    isEN,
  });

  card.style.display = 'block';
  const titleEl = document.getElementById('cfDrilldownTitle');
  if (titleEl) titleEl.textContent = isEN ? drill.titleEn : drill.titleTh;

  const totalEl = document.getElementById('cfDrilldownTotal');
  if (totalEl) {
    totalEl.textContent = `${fmtCurrency(drill.totalAmount)}${unit} (${drill.pctOfIncome}%)`;
  }

  const nwBox = document.getElementById('cfDrilldownNeedsWants');
  if (nwBox) {
    if (drill.category === 'expenses' && drill.meta) {
      nwBox.style.display = 'block';
      const nVal = document.getElementById('cfDrillNeedsVal');
      const wVal = document.getElementById('cfDrillWantsVal');
      if (nVal) nVal.textContent = `${fmtCurrency(drill.meta.needsTotal)}${unit} (${drill.meta.needsPct}%)`;
      if (wVal) wVal.textContent = `${fmtCurrency(drill.meta.wantsTotal)}${unit} (${drill.meta.wantsPct}%)`;
    } else {
      nwBox.style.display = 'none';
    }
  }

  const listEl = document.getElementById('cfDrilldownList');
  if (listEl) {
    listEl.innerHTML = '';
    (drill.items || []).forEach((item) => {
      const row = document.createElement('div');
      row.style.cssText =
        'display:flex; justify-content:space-between; align-items:center; padding:4px 8px; background:var(--panel-2); border-radius:6px;';
      const typeBadge = item.type
        ? `<span style="font-size:9px; padding:1px 5px; border-radius:4px; margin-left:6px; background:var(--line); color:var(--ink-dim); text-transform:uppercase;">${item.type}</span>`
        : '';
      row.innerHTML = `
        <div style="display:flex; align-items:center;">
          <span style="color:var(--ink); font-weight:500;">${item.name || ''}</span>
          ${typeBadge}
        </div>
        <div style="font-weight:700; color:var(--ink);">
          ${fmtCurrency(item.value)}${unit}
          <span style="font-size:10px; font-weight:400; color:var(--ink-dim); margin-left:4px;">(${item.pctOfIncome}%)</span>
        </div>
      `;
      listEl.appendChild(row);
    });
  }
}

function updateSurplusSimulatorUI() {
  const card = document.getElementById('cfSurplusSimCard');
  if (!card) return;
  const surplus = lastCashflowTotals.remaining;
  const isSurplusCategory = currentWaterfallCategory === 'remaining';
  const shouldShow = surplus > 0 && (isSurplusCategory || currentWaterfallCategory === 'all');
  if (!shouldShow) {
    card.style.display = 'none';
    return;
  }
  card.style.display = 'block';

  const viz = window.MoneyApp?.CashflowViz;
  if (!viz?.calculateSurplusDistribution) return;

  const dist = viz.calculateSurplusDistribution({
    surplus,
    reservePct: surplusSliders.reservePct,
    debtPct: surplusSliders.debtPct,
    dcaPct: surplusSliders.dcaPct,
  });

  const isEN = LANG === 'en';
  const unit = isEN ? ' THB' : ' บาท';

  const badgeEl = document.getElementById('cfSurplusSimTotalBadge');
  if (badgeEl) badgeEl.textContent = `+${fmtCurrency(dist.surplus)}${unit}`;

  const resVal = document.getElementById('valSimReserve');
  if (resVal) resVal.textContent = `${fmtCurrency(dist.reserveAmount)}${unit} (${dist.reservePct}%)`;

  const debtVal = document.getElementById('valSimDebt');
  if (debtVal) debtVal.textContent = `${fmtCurrency(dist.debtAmount)}${unit} (${dist.debtPct}%)`;

  const dcaVal = document.getElementById('valSimDca');
  if (dcaVal) dcaVal.textContent = `${fmtCurrency(dist.dcaAmount)}${unit} (${dist.dcaPct}%)`;
}

function bridgeSurplusDcaToRebalance() {
  const surplus = lastCashflowTotals.remaining;
  if (surplus <= 0) return;
  const viz = window.MoneyApp?.CashflowViz;
  const dist = viz?.calculateSurplusDistribution
    ? viz.calculateSurplusDistribution({
        surplus,
        reservePct: surplusSliders.reservePct,
        debtPct: surplusSliders.debtPct,
        dcaPct: surplusSliders.dcaPct,
      })
    : { dcaAmount: surplus };

  const dcaAmount = dist.dcaAmount;
  if (dcaAmount > 0) {
    try {
      localStorage.setItem('moneySuperapp.pendingBudget', String(dcaAmount));
    } catch (_e) {}
    if (window.parent && typeof window.parent.switchToTab === 'function') {
      window.parent.switchToTab('rebalance');
    } else {
      const targetOrigin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
      window.parent.postMessage({ action: 'switchToTab', target: 'rebalance' }, targetOrigin);
    }
  }
}

function bridgeSurplusToGoals() {
  const surplus = lastCashflowTotals.remaining;
  if (surplus <= 0) return;
  const amount = surplus;
  try {
    if (window.MoneyApp?.Bridge?.send) {
      window.MoneyApp.Bridge.send('dashboard', 'savings_goals_budget', amount);
    }
  } catch (_e) {}
  try {
    localStorage.setItem('moneySuperapp.pendingGoalsBudget', String(amount));
  } catch (_e) {}
  if (window.parent && typeof window.parent.switchToTab === 'function') {
    window.parent.switchToTab('dashboard');
  } else {
    const targetOrigin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
    window.parent.postMessage({ action: 'switchToTab', target: 'dashboard' }, targetOrigin);
  }
}

// Bind Waterfall Category Chips and Simulator Controls
const chipContainer = document.getElementById('cfCategoryChips');
if (chipContainer) {
  chipContainer.querySelectorAll('.btn-cf-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category');
      selectCashflowCategory(cat);
    });
  });
}

const rngReserve = document.getElementById('rngSimReserve');
const rngDebt = document.getElementById('rngSimDebt');
const rngDca = document.getElementById('rngSimDca');

function handleSurplusSliderChange() {
  surplusSliders.reservePct = Number(rngReserve?.value) || 0;
  surplusSliders.debtPct = Number(rngDebt?.value) || 0;
  surplusSliders.dcaPct = Number(rngDca?.value) || 0;
  updateSurplusSimulatorUI();
}

if (rngReserve) rngReserve.addEventListener('input', handleSurplusSliderChange);
if (rngDebt) rngDebt.addEventListener('input', handleSurplusSliderChange);
if (rngDca) rngDca.addEventListener('input', handleSurplusSliderChange);

const btnBridgeDca = document.getElementById('btnBridgeSurplusDca');
if (btnBridgeDca) {
  btnBridgeDca.addEventListener('click', bridgeSurplusDcaToRebalance);
}

const btnBridgeGoals = document.getElementById('btnBridgeSurplusGoals');
if (btnBridgeGoals) {
  btnBridgeGoals.addEventListener('click', bridgeSurplusToGoals);
}

if (typeof window !== 'undefined') {
  window.selectCashflowCategory = selectCashflowCategory;
  window.bridgeSurplusDcaToRebalance = bridgeSurplusDcaToRebalance;
  window.bridgeSurplusToGoals = bridgeSurplusToGoals;
}

function onToggleRunway(checked) {
  state.showEmergencyRunway = !!checked;
  const content = document.getElementById('runwayContent');
  if (content) {
    content.style.display = checked ? '' : 'none';
  }
  if (checked) {
    const input = document.getElementById('txtCurrentReserve');
    if (input && state.currentEmergencyReserve > 0) {
      input.value = state.currentEmergencyReserve;
    }
  }
  compute();
  saveState();
}

function onCurrentReserveChange(val) {
  const num = Math.max(0, parseFloat(val) || 0);
  state.currentEmergencyReserve = num;
  compute();
  saveState();
}

function onToggleShockTester(checked) {
  state.showIncomeShockTester = !!checked;
  const content = document.getElementById('shockTesterContent');
  if (content) {
    content.style.display = checked ? '' : 'none';
  }
  if (checked) {
    renderIncomeShockStressTester();
  }
  saveState();
}

function onShockScenarioChange(val) {
  state.shockScenario = val || 'layoff';
  renderIncomeShockStressTester();
  saveState();
}

function onShockSeveranceChange(val) {
  state.shockSeverance = Math.max(0, parseFloat(val) || 0);
  renderIncomeShockStressTester();
  saveState();
}

function renderIncomeShockStressTester() {
  const content = document.getElementById('shockTesterContent');
  if (!state.showIncomeShockTester || !content) return;

  const isEN = LANG === 'en';
  const reserve = Math.max(0, Number(state.currentEmergencyReserve) || 0);
  const severance = Math.max(0, Number(state.shockSeverance) || 0);

  const totalIncome = (state.incomes || []).reduce((s, item) => s + (item.value || 0), 0);
  const totalExpense = (state.expenses || []).reduce((s, item) => s + (item.value || 0), 0);
  const totalSavings = (state.savings || []).reduce((s, item) => s + (item.value || 0), 0);
  const remaining = Math.round(totalIncome - totalExpense - totalSavings);

  const budget = calculateBudgetRule503020({
    totalIncome: totalIncome,
    expenses: state.expenses,
    savings: state.savings,
    remaining: remaining,
  });

  let debtService = 0;
  const DEBT_KEYWORDS = ['หนี้', 'ผ่อน', 'กู้', 'loan', 'debt', 'mortgage', 'บัตรเครดิต', 'card'];
  (state.expenses || []).forEach((item) => {
    const nm = (item.name || '').toLowerCase();
    if (DEBT_KEYWORDS.some((kw) => nm.includes(kw))) {
      debtService += Math.max(0, Number(item.value) || 0);
    }
  });

  const shockRes = MoneyApp.calculateIncomeShockStressTest({
    liquidReserve: reserve,
    severanceBuffer: severance,
    monthlyNeeds: budget.needsTotal > 0 ? budget.needsTotal : totalExpense,
    monthlyWants: budget.wantsTotal,
    monthlyDebtService: debtService,
    shockType: state.shockScenario || 'layoff',
  });

  // 1. Barebones Runway Card
  const barebonesMoEl = document.getElementById('valShockBarebonesMonths');
  const barebonesDrainEl = document.getElementById('valShockBarebonesDrain');
  if (barebonesMoEl) {
    barebonesMoEl.textContent = `${shockRes.scenarios.barebones.runwayMonths.toFixed(1)} ${isEN ? 'mo.' : 'เดือน'}`;
  }
  if (barebonesDrainEl) {
    barebonesDrainEl.textContent = `${isEN ? 'Monthly Burn' : 'รายจ่าย'}: ${fmt(shockRes.barebonesMonthlyExpense)} ${unit}`;
  }

  // 2. With SSO Offset Card
  const ssoMoEl = document.getElementById('valShockSsoMonths');
  const ssoBonusEl = document.getElementById('valShockSsoBonus');
  if (ssoMoEl) {
    ssoMoEl.textContent = `${shockRes.scenarios.withSsoOffset.runwayMonths.toFixed(1)} ${isEN ? 'mo.' : 'เดือน'}`;
  }
  if (ssoBonusEl) {
    ssoBonusEl.textContent = isEN
      ? `+${shockRes.scenarios.withSsoOffset.extendedMonths.toFixed(1)} mo. buffer from SSO`
      : `ช่วยยืดเวลาได้ +${shockRes.scenarios.withSsoOffset.extendedMonths.toFixed(1)} เดือน จาก ปกส.`;
  }

  // 3. Standard Lifestyle Card
  const stdMoEl = document.getElementById('valShockStandardMonths');
  const stdDrainEl = document.getElementById('valShockStandardDrain');
  if (stdMoEl) {
    stdMoEl.textContent = `${shockRes.scenarios.standard.runwayMonths.toFixed(1)} ${isEN ? 'mo.' : 'เดือน'}`;
  }
  if (stdDrainEl) {
    stdDrainEl.textContent = `${isEN ? 'Standard Burn' : 'รายจ่ายปกติ'}: ${fmt(shockRes.standardMonthlyExpense)} ${unit}`;
  }

  // 4. Verdict Box
  const boxVerdict = document.getElementById('boxShockVerdict');
  const icoVerdict = document.getElementById('icoShockVerdict');
  const titVerdict = document.getElementById('txtShockVerdictTitle');
  const descVerdict = document.getElementById('txtShockVerdictDesc');

  if (boxVerdict && titVerdict && descVerdict) {
    if (shockRes.riskLevel === 'safe') {
      boxVerdict.style.background = 'rgba(34,197,94,0.12)';
      boxVerdict.style.border = '1px solid rgba(34,197,94,0.3)';
      boxVerdict.style.color = '#16a34a';
      if (icoVerdict) icoVerdict.textContent = '🛡️';
      titVerdict.textContent = isEN ? 'Safe Buffer (≥ 12 Months Survival)' : 'ระดับความปลอดภัยสูง (รอดได้ ≥ 12 เดือน)';
      descVerdict.textContent = isEN
        ? 'Your liquid reserves can sustain extended hardship and allow thorough career transition.'
        : 'เงินสำรองและสิทธิประโยชน์ครอบคลุมเกิน 1 ปี คุณมีเวลาเพียงพอสำหรับการหางานใหม่หรือฟื้นฟูโดยไม่ต้องรีบร้อน';
    } else if (shockRes.riskLevel === 'moderate') {
      boxVerdict.style.background = 'rgba(234,179,8,0.12)';
      boxVerdict.style.border = '1px solid rgba(234,179,8,0.3)';
      boxVerdict.style.color = '#ca8a04';
      if (icoVerdict) icoVerdict.textContent = '⚠️';
      titVerdict.textContent = isEN
        ? 'Moderate Buffer (6–12 Months Survival)'
        : 'ระดับความปลอดภัยปานกลาง (รอดได้ 6–12 เดือน)';
      descVerdict.textContent = isEN
        ? 'Meets standard emergency cushion. Prioritize cutting non-essential wants immediately if income ceases.'
        : 'ผ่านเกณฑ์มาตรฐาน 6 เดือน แนะนำให้เริ่มตัดรายจ่ายฟุ่มเฟือยทันทีเมื่อเกิดเหตุเพื่อขยายระยะเวลา';
    } else if (shockRes.riskLevel === 'high_risk') {
      boxVerdict.style.background = 'rgba(249,115,22,0.12)';
      boxVerdict.style.border = '1px solid rgba(249,115,22,0.3)';
      boxVerdict.style.color = '#ea580c';
      if (icoVerdict) icoVerdict.textContent = '🚨';
      titVerdict.textContent = isEN ? 'High Vulnerability (3–6 Months Survival)' : 'มีความเสี่ยงสูง (รอดได้ 3–6 เดือน)';
      descVerdict.textContent = isEN
        ? 'Tight survival window. Apply for SSO benefits immediately and secure emergency credit/moratorium.'
        : 'ระยะเวลาสั้นมาก ควรยื่นขอรับเงินชดเชยว่างงาน ปกส. ทันทีใน 30 วัน และพิจารณาเจรจาพักหนี้';
    } else {
      // critical
      boxVerdict.style.background = 'rgba(239,68,68,0.12)';
      boxVerdict.style.border = '1px solid rgba(239,68,68,0.3)';
      boxVerdict.style.color = '#dc2626';
      if (icoVerdict) icoVerdict.textContent = '🔥';
      titVerdict.textContent = isEN ? 'Critical Alert (< 3 Months Survival)' : 'วิกฤติต้องจัดการด่วน (รอดได้ < 3 เดือน)';
      descVerdict.textContent = isEN
        ? 'Severely inadequate reserves. Immediate barebones cut and debt restructuring required.'
        : 'เงินสำรองไม่เพียงพอต่อการอยู่รอด ต้องตัดค่าใช้จ่ายฟุ่มเฟือย 100% ทันทีและเข้าโครงการปรับโครงสร้างหนี้';
    }
  }

  // 5. Liquidity Ladder
  const ladderEl = document.getElementById('listShockLadder');
  if (ladderEl && shockRes.liquidityLadder) {
    ladderEl.innerHTML = shockRes.liquidityLadder
      .map((item) => {
        const title = isEN ? item.titleEn : item.titleTh;
        const note = isEN ? item.noteEn : item.noteTh;
        const amtStr = typeof item.amount === 'number' ? ` · <strong>${fmt(item.amount)} ${unit}</strong>` : '';
        return `
          <div style="display:flex; align-items:flex-start; gap:8px; padding:6px 0; border-bottom:1px dashed var(--line);">
            <div style="font-weight:700; color:var(--brand); min-width:54px;">ขั้นที่ ${item.step}:</div>
            <div style="flex:1;">
              <span style="font-weight:600; color:var(--ink);">${title}</span>${amtStr}
              <div style="font-size:11px; color:var(--ink-dim); margin-top:1px;">${note}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }
}
