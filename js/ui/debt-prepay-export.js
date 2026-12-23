// Debt Prepayment Simulator, Refinance & Drive Export UI — extracted from js/debt-calculator.js (Track 4 / v2.10.3)
function onTogglePrepay(checked) {
  undoMgr.push(state);
  state.prepayEnabled = checked;
  syncPrepayInputs();
  saveState();
  computePrepay();
  updateUndoUI();
}

function onPrepayChange() {
  const p = Math.max(0, parseNum(document.getElementById('txtPrepayPrincipal')?.value));
  const r = Math.max(0, Math.min(36, parseNum(document.getElementById('txtPrepayRate')?.value)));
  const term = Math.max(1, Math.min(480, parseNum(document.getElementById('txtPrepayTerm')?.value)));
  const em = Math.max(0, parseNum(document.getElementById('txtPrepayExtraMonthly')?.value));
  const ls = Math.max(0, parseNum(document.getElementById('txtPrepayLumpSum')?.value));
  const stratReducePmt = document.getElementById('stratReducePmt');
  const strategy = stratReducePmt?.checked ? 'reduce_payment' : 'reduce_term';

  state.prepayPrincipal = p;
  state.prepayRate = r;
  state.prepayTerm = term;
  state.prepayExtraMonthly = em;
  state.prepayLumpSum = ls;
  state.prepayStrategy = strategy;

  saveState();
  computePrepay();
}

function computePrepay() {
  const container = document.getElementById('prepayInputsContainer');
  if (!container || !state.prepayEnabled) return;

  const result = calculateLoanPrepayment({
    principal: state.prepayPrincipal,
    annualInterestRatePct: state.prepayRate,
    termMonths: state.prepayTerm,
    extraMonthlyPayment: state.prepayExtraMonthly,
    lumpSumPrepayment: state.prepayLumpSum,
    strategy: state.prepayStrategy,
    taxBracketPct: 15,
  });

  const horizonEl = document.getElementById('valPrepayHorizon');
  const savedEl = document.getElementById('valPrepayInterestSaved');
  const pmtEl = document.getElementById('valPrepayPayment');
  const taxBadge = document.getElementById('mortgageTaxDeductionBadge');

  if (horizonEl) {
    if (result.prepaymentPayoffMonths <= 0) {
      horizonEl.textContent = '-';
    } else {
      const yrs = (result.prepaymentPayoffMonths / 12).toFixed(1);
      const moUnit = LANG === 'en' ? 'Mo' : 'เดือน';
      const yrUnit = LANG === 'en' ? 'Yrs' : 'ปี';
      let text = `${result.prepaymentPayoffMonths} ${moUnit} (${yrs} ${yrUnit})`;
      if (result.monthsSaved > 0) {
        text += ` [${LANG === 'en' ? 'Faster' : 'เร็วขึ้น'} ${result.monthsSaved} ${LANG === 'en' ? 'Mo' : 'ด.'}]`;
      }
      horizonEl.textContent = text;
    }
  }

  if (savedEl) {
    savedEl.textContent = `${formatMoney(result.interestSaved)} ${LANG === 'en' ? 'THB' : 'บาท'}`;
  }

  if (pmtEl) {
    const unitText = LANG === 'en' ? 'THB/mo' : 'บาท/ด.';
    if (state.prepayStrategy === 'reduce_payment') {
      pmtEl.textContent = `${formatMoney(result.newMonthlyPayment)} ${unitText}`;
    } else {
      pmtEl.textContent = `${formatMoney(result.newMonthlyPayment)} ${unitText} (+${formatMoney(state.prepayExtraMonthly)})`;
    }
  }

  if (taxBadge) {
    const isEn = LANG === 'en';
    if (isEn) {
      taxBadge.innerHTML = `🏛️ <strong>Thai Tax Code Sec. 47(1)(h) Housing Loan Interest Deduction:</strong> Estimated Year 1 interest paid is <strong>${formatMoney(result.firstYearInterest)} THB</strong>, eligible for up to <strong>${formatMoney(result.firstYearTaxDeduction)} THB</strong> deduction (statutory cap 100,000 THB/yr), saving approx <strong>${formatMoney(result.firstYearTaxSaved)} THB</strong> in income taxes (at 15% marginal bracket).`;
    } else {
      taxBadge.innerHTML = `🏛️ <strong>สิทธิประโยชน์ภาษี ดอกเบี้ยกู้บ้าน ม.47(1)(ช):</strong> ปีแรกจ่ายดอกเบี้ยประมาณ <strong>${formatMoney(result.firstYearInterest)} บาท</strong> นำไปหักลดหย่อนภาษีได้ <strong>${formatMoney(result.firstYearTaxDeduction)} บาท</strong> (เพดาน 100,000 บาท/ปี) ช่วยประหยัดภาษีได้ราว <strong>${formatMoney(result.firstYearTaxSaved)} บาท</strong> (ที่ฐานภาษี 15%)`;
    }
  }
}

function calculateCarLoanFlatVsEffective({ loanAmount = 600000, flatRatePct = 2.5, termMonths = 48, vatPct = 7 }) {
  const p = Math.max(0, Number(loanAmount) || 0);
  const flatR = Math.max(0, Number(flatRatePct) || 0) / 100;
  const n = Math.max(1, Math.round(Number(termMonths) || 48));
  const years = n / 12;

  const totalFlatInterest = Math.round(p * flatR * years * 100) / 100;
  const totalPrincipalAndInterest = p + totalFlatInterest;
  const monthlyPaymentExVat = Math.round((totalPrincipalAndInterest / n) * 100) / 100;
  const vatMonthly = Math.round(monthlyPaymentExVat * (vatPct / 100) * 100) / 100;
  const monthlyPaymentIncVat = Math.round((monthlyPaymentExVat + vatMonthly) * 100) / 100;

  let effectiveApr = 0;
  if (p > 0 && totalFlatInterest > 0) {
    let low = 0;
    let high = 1.0;
    for (let iter = 0; iter < 50; iter++) {
      const mid = (low + high) / 2;
      const pv = mid === 0 ? monthlyPaymentExVat * n : (monthlyPaymentExVat * (1 - (1 + mid) ** -n)) / mid;
      if (pv > p) {
        low = mid;
      } else {
        high = mid;
      }
    }
    const rMonthly = (low + high) / 2;
    effectiveApr = Math.round(rMonthly * 12 * 100 * 100) / 100;
  }

  const rateMultiplier = flatR > 0 ? Math.round((effectiveApr / (flatR * 100)) * 100) / 100 : 1;

  return {
    loanAmount: p,
    flatRatePct,
    effectiveApr,
    termMonths: n,
    totalFlatInterest,
    monthlyPaymentExVat,
    monthlyPaymentIncVat,
    rateMultiplier,
  };
}

function onToggleCarLoan(enabled) {
  undoMgr.push(state);
  state.carLoanEnabled = Boolean(enabled);
  const box = document.getElementById('carLoanInputsContainer');
  if (box) box.style.display = state.carLoanEnabled ? 'block' : 'none';
  computeCarLoan();
  saveState();
  updateUndoUI();
}

function onCarLoanChange() {
  const amt = Number(document.getElementById('txtCarLoanAmount')?.value) || 0;
  const rate = Number(document.getElementById('txtCarFlatRate')?.value) || 0;
  const term = Number(document.getElementById('txtCarLoanTerm')?.value) || 48;

  state.carLoanAmount = amt;
  state.carFlatRate = rate;
  state.carLoanTerm = term;

  computeCarLoan();
  saveState();
}

function computeCarLoan() {
  const container = document.getElementById('carLoanInputsContainer');
  if (!container || !state.carLoanEnabled) return;

  const result = calculateCarLoanFlatVsEffective({
    loanAmount: state.carLoanAmount,
    flatRatePct: state.carFlatRate,
    termMonths: state.carLoanTerm,
    vatPct: 7,
  });

  const aprEl = document.getElementById('valCarEffectiveApr');
  const multEl = document.getElementById('valCarMultiplier');
  const pmtEl = document.getElementById('valCarPayment');
  const interestEl = document.getElementById('valCarTotalInterest');
  const noteEl = document.getElementById('carLoanConsumerNote');

  if (aprEl) {
    aprEl.textContent = `${result.effectiveApr.toFixed(2)}% / ${LANG === 'en' ? 'year' : 'ปี'}`;
  }
  if (multEl) {
    const isEn = LANG === 'en';
    multEl.textContent = isEn
      ? `~${result.rateMultiplier.toFixed(2)}x of Flat Rate`
      : `สูงกว่า Flat Rate ~${result.rateMultiplier.toFixed(2)} เท่า`;
  }
  if (pmtEl) {
    const isEn = LANG === 'en';
    const unitText = isEn ? 'THB/mo' : 'บาท/ด.';
    const exVatText = isEn ? 'excl. VAT' : 'ก่อน VAT';
    pmtEl.textContent = `${formatMoney(result.monthlyPaymentIncVat)} ${unitText} (${exVatText} ${formatMoney(result.monthlyPaymentExVat)})`;
  }
  if (interestEl) {
    interestEl.textContent = `${formatMoney(result.totalFlatInterest)} ${LANG === 'en' ? 'THB' : 'บาท'}`;
  }
  if (noteEl) {
    const isEn = LANG === 'en';
    if (isEn) {
      noteEl.innerHTML = `🛡️ <strong>OCPB Consumer Protection Rules (eff. Jan 2023):</strong> Statutory interest caps: New cars &le; 10% APR, Used cars &le; 15% APR | <strong>Early Payoff Discounts:</strong> Pay off within &le; 1/3 term: &ge; 60% discount on unearned interest; 1/3&ndash;2/3 term: &ge; 70% discount; &gt; 2/3 term: 100% discount.`;
    } else {
      noteEl.innerHTML = `🛡️ <strong>สิทธิผู้บริโภคตามประกาศ สคบ. (มีผล ม.ค. 2566):</strong> เพดานดอกเบี้ยแท้จริง (Effective APR): รถใหม่ไม่เกิน 10% / รถมือสองไม่เกิน 15% ต่อปี | <strong>หากปิดบัญชีก่อนกำหนด</strong> ได้รับส่วนลดดอกเบี้ยที่ยังไม่ถึงกำหนด: จ่ายไม่เกิน 1/3 ของสัญญา ลด &ge; 60%, เกิน 1/3 ถึง 2/3 ลด &ge; 70%, เกิน 2/3 ลด 100% (คำนวณแบบลดต้นลดดอกแท้จริง)`;
    }
  }
}

// Global exports for HTML handlers
window.onTogglePrepay = onTogglePrepay;
window.onPrepayChange = onPrepayChange;
window.calculateStandardMonthlyPayment = calculateStandardMonthlyPayment;
window.calculateLoanPrepayment = calculateLoanPrepayment;
window.computePrepay = computePrepay;
window.onToggleCarLoan = onToggleCarLoan;
window.onCarLoanChange = onCarLoanChange;
window.calculateCarLoanFlatVsEffective = calculateCarLoanFlatVsEffective;
window.computeCarLoan = computeCarLoan;

function checkInboundBridge() {
  try {
    let importedAmt = 0;
    // 1. Check URL search param
    const params = new URLSearchParams(window.location.search);
    const queryExtra = params.get('extra');
    if (queryExtra) {
      importedAmt = parseNum(queryExtra);
    }
    // 2. Check pending bridge storage
    if (importedAmt <= 0) {
      const storedPending = localStorage.getItem('moneySuperapp.pendingDebtExtra');
      if (storedPending) {
        importedAmt = parseNum(storedPending);
        localStorage.removeItem('moneySuperapp.pendingDebtExtra');
      }
    }

    if (importedAmt > 0) {
      state.extraPayment = importedAmt;
      saveState();
      setTimeout(() => {
        const banner = document.getElementById('bridgeAlertBanner');
        const bannerText = document.getElementById('bridgeAlertText');
        if (bannerText) {
          bannerText.textContent =
            LANG === 'en'
              ? `✓ Imported ${formatMoney(importedAmt)} THB monthly disposable savings from Remaining Money into Debt Payoff!`
              : `✓ ดึงเงินคงเหลือจำนวน ${formatMoney(importedAmt)} บาท/เดือน มาตั้งเป็นเงินโปะหนี้เรียบร้อยแล้ว!`;
        }
        if (banner) {
          banner.style.display = 'flex';
          setTimeout(() => {
            banner.style.display = 'none';
          }, 4500);
        }
      }, 100);
    }

    // 3. Check pending tax refund windfall
    let windfallAmt = 0;
    let windfallMonth = 3;
    const queryWindfall = params.get('windfall');
    if (queryWindfall) {
      windfallAmt = parseNum(queryWindfall);
    }
    const storedWindfall = localStorage.getItem('moneySuperapp.pendingDebtWindfall');
    if (storedWindfall) {
      try {
        const wfPayload = JSON.parse(storedWindfall);
        localStorage.removeItem('moneySuperapp.pendingDebtWindfall');
        if (wfPayload && wfPayload.amount > 0) {
          windfallAmt = wfPayload.amount;
          if (wfPayload.month) windfallMonth = wfPayload.month;
        }
      } catch (_e) {}
    }

    if (windfallAmt > 0) {
      state.windfallEnabled = true;
      state.windfallAmount = windfallAmt;
      state.windfallMonth = windfallMonth;
      saveState();
      const chk = document.getElementById('chkEnableWindfall');
      if (chk) chk.checked = true;
      syncWindfallInputs();
      computePayoff();

      setTimeout(() => {
        const banner = document.getElementById('windfallBridgeAlert') || document.getElementById('bridgeAlertBanner');
        const bannerText =
          document.getElementById('windfallBridgeAlertText') || document.getElementById('bridgeAlertText');
        if (bannerText) {
          bannerText.textContent =
            LANG === 'en'
              ? `🎉 Imported ${formatMoney(windfallAmt)} THB Tax Refund as lump-sum debt payoff windfall (Month ${state.windfallMonth})!`
              : `🎉 นำเข้าเงินคืนภาษีจำนวน ${formatMoney(windfallAmt)} บาท เป็นเงินก้อนโปะหนี้พิเศษ (เดือนที่ ${state.windfallMonth}) เรียบร้อยแล้ว!`;
        }
        if (banner) {
          banner.style.display = 'flex';
          setTimeout(() => {
            banner.style.display = 'none';
          }, 5500);
        }
      }, 100);
    }
  } catch (_e) {}
}

window.addEventListener('storage', (e) => {
  if (e.key === 'moneySuperapp.pendingDebtExtra' || e.key === 'moneySuperapp.pendingDebtWindfall') {
    checkInboundBridge();
  }
});
window.addEventListener('message', (e) => {
  if (e.data && (e.data.action === 'importPendingData' || e.data.action === 'importDebtData')) {
    checkInboundBridge();
  }
});

// Initialize
loadState();
checkInboundBridge();
document.getElementById('txtExtraPayment').value = state.extraPayment;
syncWindfallInputs();
syncRefinanceInputs();
syncPrepayInputs();
syncCarLoanInputs();
renderTable();
setStrategy(state.strategy);
setDebtChartMode(state.chartMode || 'dual');
setupDebtChartInteractions();
computePrepay();
computeCarLoan();
let debtLayoutManager = null;
initDebtLayout();

function initDebtLayout() {
  if (typeof MoneyApp !== 'undefined' && MoneyApp.initCardLayoutManager) {
    debtLayoutManager = MoneyApp.initCardLayoutManager({
      container: document.body,
      cardSelector: '.reorder-card',
      storageKey: 'moneySuperapp.layout.debt.v1',
    });
  }
}

function resetDebtLayout() {
  if (debtLayoutManager?.reset) {
    debtLayoutManager.reset();
  } else {
    localStorage.removeItem('moneySuperapp.layout.debt.v1');
    window.location.reload();
  }
}
window.resetDebtLayout = resetDebtLayout;

function openDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'flex';
}

function closeDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'none';
}

function generateDebtAmortizationCSV() {
  const dateStr = new Date().toISOString().slice(0, 10);
  const debts = state?.debts || [];
  const strategy = state?.strategy || 'avalanche';
  const windfall =
    state?.windfallEnabled && state?.windfallAmount > 0
      ? { amount: state.windfallAmount, month: Math.max(1, state.windfallMonth) }
      : null;
  const extra = state?.extraPayment || 0;
  const sim =
    typeof simulate === 'function'
      ? simulate(debts, extra, strategy, windfall)
      : { months: 0, totalInterest: 0, payoffOrder: [] };

  const header = 'Date,DebtName,Balance,InterestRate,MonthlyPayment,Strategy,PayoffMonths,TotalInterest';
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

  const stratName = strategy === 'snowball' ? 'Snowball' : 'Avalanche';

  debts.forEach((d) => {
    const match = (sim.payoffOrder || []).find((p) => p.name === d.name);
    const months = match ? match.month : sim.months;
    rows.push(
      [
        csvSafe(dateStr),
        csvSafe(d.name),
        typeof d.balance === 'number' ? d.balance : csvSafe(d.balance),
        typeof d.rate === 'number' ? d.rate : csvSafe(d.rate),
        typeof d.minPayment === 'number' ? d.minPayment : csvSafe(d.minPayment),
        csvSafe(stratName),
        months,
        Math.round(sim.totalInterest),
      ].join(','),
    );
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
    if (typeof printDebtPlan === 'function') {
      printDebtPlan();
    } else {
      window.print();
    }
    return;
  }

  const csvContent = generateDebtAmortizationCSV();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `debt_amortization_${dateStr}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // Web Share API with file payload
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined' ? new File([blob], fileName, { type: 'text/csv' }) : null;
      if (file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isEN ? 'Debt Amortization Schedule for Google Drive' : 'ตารางปลดหนี้สำหรับ Google Drive',
          text: isEN
            ? 'Debt Freedom Amortization & Strategy Schedule (CSV)'
            : 'ตารางแผนการปลดหนี้และเปรียบเทียบกลยุทธ์ (CSV)',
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

window.generateDebtAmortizationCSV = generateDebtAmortizationCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;
