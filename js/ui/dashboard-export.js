/**
 * Money Superapp — Dashboard Export, Print Report & Executive Dossier Sharing Module
 * Extracted from js/dashboard.js (Track 2 — v2.8.1).
 * Loaded immediately before js/dashboard.js; preserves all window.* globals.
 */

const PRIVACY_KEY = 'moneySuperapp.privacyMask.v1';

function isPrivacyMaskActive() {
  try {
    return localStorage.getItem(PRIVACY_KEY) === 'true';
  } catch (_e) {
    return false;
  }
}

function toggleDossierPrivacyMask() {
  const current = isPrivacyMaskActive();
  const next = !current;
  try {
    localStorage.setItem(PRIVACY_KEY, String(next));
  } catch (_e) {}
  applyPrivacyMaskUI(next);
}
window.toggleDossierPrivacyMask = toggleDossierPrivacyMask;

function applyPrivacyMaskUI(isActive) {
  const panel = document.getElementById('panelExecutiveDossier');
  if (panel) {
    panel.classList.toggle('privacy-mode-active', isActive);
  }
  const lbl = document.getElementById('lblBtnPrivacyMask');
  const t = translations[LANG] || translations.th;
  if (lbl) {
    lbl.textContent = isActive ? t.btnUnmaskAmounts : t.btnMaskAmounts;
  }
}

function formatReportDate(d, lang) {
  const enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const thMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const day = d.getDate();
  const m = lang === 'en' ? enMonths[d.getMonth()] : thMonths[d.getMonth()];
  const y = lang === 'en' ? d.getFullYear() : d.getFullYear() + 543;
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${m} ${y} ${hh}:${mm}`;
}

function printDossierExecutiveReport() {
  const panel = document.getElementById('panelExecutiveDossier');
  if (panel) {
    const body = panel.querySelector('#panelExecutiveDossierBody');
    if (body) body.classList.remove('card-collapsed-hidden');
  }
  const now = new Date();
  const tsEl = document.getElementById('print-timestamp');
  if (tsEl) {
    const formatted = formatReportDate(now, LANG);
    tsEl.textContent = `${LANG === 'en' ? 'Generated: ' : 'สร้างเมื่อ: '}${formatted}`;
  }
  window.print();
}
window.printDossierExecutiveReport = printDossierExecutiveReport;

function printDashboardReport() {
  const now = new Date();
  const tsEl = document.getElementById('print-timestamp');
  if (tsEl) {
    const formatted = formatReportDate(now, LANG);
    tsEl.textContent = `${LANG === 'en' ? 'Generated: ' : 'สร้างเมื่อ: '}${formatted}`;
  }
  window.print();
}

async function shareDossierExecutiveSummary() {
  const isEn = LANG === 'en';
  const t = translations[LANG] || translations.th;
  const isMasked = isPrivacyMaskActive();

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
  const remState = safeJsonParse('remainingMoneyCalculator.state.v1', {
    monthlyIncome: 0,
    monthlyExpense: 0,
    monthlySavings: 0,
  });
  const insState = safeJsonParse('moneySuperapp.insurance.v1', {
    existingCoverage: 0,
    totalNeed: 0,
    protectionGap: 0,
  });
  const ret3bState = safeJsonParse('moneySuperapp.retirement3b.v1', {
    bucket1: 0,
    bucket2: 0,
    bucket3: 0,
    ssoPension: 0,
  });
  const glideState = safeJsonParse('moneySuperapp.glidepath.v1', { equityPct: 0 });

  const dossierParams = {
    dashboardState: {
      netWorth: p.netWorth,
      assets: p.assets,
      debts: p.debts,
      monthlyExpenses: p.monthlyExpenses,
      monthlySavings: p.monthlySavings,
      emergencyFund: p.emergencyFund,
      runway: p.runway,
      financialHealthScore: p.financialHealthScore,
      investments: p.investments,
    },
    portfolioState: portState,
    debtState: debtState,
    taxBaseState: taxBaseState,
    slipsState: slipsState,
    remainingState: remState,
    insuranceState: insState,
    retire3bState: ret3bState,
    glidepathState: glideState,
    isMasked: isMasked,
  };

  const genFn =
    (typeof MoneyApp !== 'undefined' && MoneyApp.generateExecutiveDossier) || window.generateExecutiveDossier;
  const dossier = genFn ? genFn(dossierParams) : { isMasked: isMasked, summary: {}, pillars: {} };

  const formatFn =
    (typeof MoneyApp !== 'undefined' && MoneyApp.formatExecutiveDossierSummaryText) ||
    window.formatExecutiveDossierSummaryText;
  const summaryText = formatFn ? formatFn(dossier, { isMasked: isMasked, lang: LANG }) : '';

  if (!summaryText) return;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: isEn ? 'Money Superapp — Executive Financial Dossier' : 'Money Superapp — แฟ้มสรุปการเงินฉบับผู้บริหาร',
        text: summaryText,
      });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }

  // Fallback to clipboard
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(summaryText);
      MoneyApp.toast(
        t.dossierShareCopied ||
          (isEn ? '✓ Executive Dossier summary copied to clipboard!' : '✓ คัดลอกแฟ้มสรุปฉบับผู้บริหารลง Clipboard แล้ว!'),
        { type: 'success' },
      );
      return;
    } catch (_clipErr) {}
  }

  MoneyApp.toast(summaryText, { type: 'info', duration: 6000 });
}
window.shareDossierExecutiveSummary = shareDossierExecutiveSummary;

function openDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'flex';
}

function closeDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'none';
}

function generateDashboardDossierCSV() {
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const dateStr = new Date().toISOString().slice(0, 10);
  const p = typeof gatherFinancialProfile === 'function' ? gatherFinancialProfile() : {};

  const netWorth = Math.round(p.netWorth || 0);
  const cash = Math.round(p.emergencyReserve || 0);
  const investments = Math.round((p.portfolioVal || 0) + (p.goldVal || 0));
  const debts = Math.round(p.totalDebt || 0);
  const savingsRate = Math.round((p.savingsRate || 0) * 10) / 10;
  const runway = Math.round((p.runwayMonths || 0) * 10) / 10;

  let healthScore = 50;
  let healthTier = 'moderate';
  try {
    if (typeof calculateFinancialHealthScore === 'function') {
      const goals = typeof getFinancialGoals === 'function' ? getFinancialGoals() : { netWorthTarget: 0 };
      const grossAssets = p.grossAssets !== undefined ? p.grossAssets : cash + investments;
      const annualExp = (p.monthlyExpense || 0) * 12;
      const h = calculateFinancialHealthScore({
        runwayMonths: p.runwayMonths || 0,
        savingsRatePct: p.savingsRate || 0,
        debt: p.totalDebt || 0,
        assets: grossAssets,
        netWorth: p.netWorth || 0,
        fireTarget: 0,
        targetNetWorth: goals.netWorthTarget || 0,
        annualExpenses: annualExp,
        taxDeductionsUtilizedPct: p.topMarginalRate === 0 && p.estimatedTax === 0 ? 100 : 75,
      });
      if (h && typeof h.compositeScore === 'number') {
        healthScore = h.compositeScore;
        healthTier = h.tier || 'moderate';
      }
    }
  } catch (_e) {}

  const header = 'Date,Category,Metric,Value,Unit,Note';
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

  function addRow(cat, metric, val, un, note) {
    rows.push(
      [
        csvSafe(dateStr),
        csvSafe(cat),
        csvSafe(metric),
        typeof val === 'number' ? val : csvSafe(val),
        csvSafe(un),
        csvSafe(note),
      ].join(','),
    );
  }

  // 1. Net Worth
  addRow(
    isEN ? 'Wealth' : 'ความมั่งคั่ง',
    isEN ? 'Net Worth' : 'ความมั่งคั่งสุทธิ',
    netWorth,
    'THB',
    netWorth >= 0 ? (isEN ? 'Positive' : 'บวก') : isEN ? 'Deficit' : 'ติดลบ',
  );

  // 2. Cash / Liquid Emergency Reserve
  addRow(
    isEN ? 'Assets' : 'สินทรัพย์',
    isEN ? 'Cash & Liquid Reserves' : 'เงินสดและเงินสำรองฉุกเฉิน',
    cash,
    'THB',
    isEN ? 'Liquid' : 'สภาพคล่อง',
  );

  // 3. Investments (Portfolio + Gold)
  addRow(
    isEN ? 'Assets' : 'สินทรัพย์',
    isEN ? 'Investments & Portfolio' : 'เงินลงทุนและพอร์ตการลงทุน',
    investments,
    'THB',
    (p.goldVal || 0) > 0
      ? isEN
        ? `Includes Gold ${Math.round(p.goldVal)} THB`
        : `รวมทองคำ ${Math.round(p.goldVal)} บาท`
      : '',
  );

  // 4. Debts
  addRow(
    isEN ? 'Liabilities' : 'หนี้สิน',
    isEN ? 'Total Outstanding Debts' : 'ภาระหนี้สินคงค้างรวม',
    debts,
    'THB',
    p.debtFreeText ? p.debtFreeText : debts === 0 ? (isEN ? 'Debt Free' : 'ปลอดหนี้') : '',
  );

  // 5. Savings Rate
  addRow(
    isEN ? 'Cash Flow' : 'กระแสเงินสด',
    isEN ? 'Savings Rate' : 'อัตราการออม',
    savingsRate,
    '%',
    savingsRate >= 20 ? (isEN ? 'Strong' : 'แข็งแกร่ง') : isEN ? 'Needs Improvement' : 'ควรปรับปรุง',
  );

  // 6. Emergency Runway
  addRow(
    isEN ? 'Resilience' : 'ความมั่นคง',
    isEN ? 'Emergency Runway' : 'เงินสำรองฉุกเฉิน',
    runway,
    isEN ? 'Months' : 'เดือน',
    runway >= 6
      ? isEN
        ? 'Robust buffer (6+ mos)'
        : 'สำรองเพียงพอ (6+ เดือน)'
      : isEN
        ? 'Caution (< 6 mos)'
        : 'ควรสะสมเพิ่ม (< 6 เดือน)',
  );

  // 7. Financial Health Score
  addRow(
    isEN ? 'Scorecard' : 'คะแนนสุขภาพ',
    isEN ? 'Financial Health Score' : 'คะแนนสุขภาพทางการเงิน 360°',
    healthScore,
    'Points (0-100)',
    healthTier,
  );

  const bom = '\uFEFF';
  return bom + rows.join('\r\n');
}

async function saveToGoogleDrive() {
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const formatInput = document.querySelector('input[name="driveFormat"]:checked');
  const format = formatInput ? formatInput.value : 'csv';

  if (format === 'pdf') {
    closeDriveModal();
    if (typeof printDossierExecutiveReport === 'function') {
      printDossierExecutiveReport();
    } else {
      window.print();
    }
    return;
  }

  const csvContent = generateDashboardDossierCSV();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `financial_dossier_${dateStr}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // Web Share API with file payload
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined' ? new File([blob], fileName, { type: 'text/csv' }) : null;
      if (file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isEN ? 'Financial Dossier for Google Drive' : 'แฟ้มสรุปการเงินสำหรับ Google Drive',
          text: isEN
            ? 'Executive Net Worth & Financial Health Dossier (CSV)'
            : 'แฟ้มสรุปความมั่งคั่งและสุขภาพการเงินฉบับผู้บริหาร (CSV)',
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

window.generateDashboardDossierCSV = generateDashboardDossierCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;
