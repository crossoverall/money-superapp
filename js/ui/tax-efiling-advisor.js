// Tax Pre-Flight, E-Filing Worksheet, Optimizer Advisor & Scenario Comparator UI — extracted from js/tax-calculator-base.js (Track 4 / v2.10.3)
// Phase 74: Statutory Pre-Flight Checklist State
let lastCalculatedDeductions = null;
let lastTaxCalculationData = null;
let preflightState = {
  doc50Tawi: false,
  pool500k: false,
  thaiEsg: false,
  consentRd: false,
  promptPayCitizen: false,
};

function loadPreflightState() {
  try {
    const raw = localStorage.getItem('moneySuperapp.efilingPreflight.v1');
    if (raw) preflightState = Object.assign(preflightState, JSON.parse(raw));
  } catch (_e) {}
}

function savePreflightState() {
  try {
    localStorage.setItem('moneySuperapp.efilingPreflight.v1', JSON.stringify(preflightState));
  } catch (_e) {}
}

function togglePreflightItem(key, checked) {
  preflightState[key] = Boolean(checked);
  savePreflightState();
  updateEFilingWorksheetView(lastCalculatedDeductions);
}

function checkAllPreflight() {
  preflightState.doc50Tawi = true;
  preflightState.pool500k = true;
  preflightState.thaiEsg = true;
  preflightState.consentRd = true;
  preflightState.promptPayCitizen = true;
  savePreflightState();
  updateEFilingWorksheetView(lastCalculatedDeductions);
}

function resetPreflightChecklist() {
  preflightState = {
    doc50Tawi: false,
    pool500k: false,
    thaiEsg: false,
    consentRd: false,
    promptPayCitizen: false,
  };
  savePreflightState();
  updateEFilingWorksheetView(lastCalculatedDeductions);
}

window.togglePreflightItem = togglePreflightItem;
window.checkAllPreflight = checkAllPreflight;
window.resetPreflightChecklist = resetPreflightChecklist;

function updateEFilingWorksheetView(deductionsArg) {
  if (window.MoneyApp?.TaxWorksheet?.updateEFilingWorksheetView) {
    window.MoneyApp.TaxWorksheet.updateEFilingWorksheetView({
      deductionsArg,
      formatMoney,
      incomeMode,
      lang: LANG,
      lastCalculatedDeductions,
      preflightState,
    });
  }
}

function copyEFilingField(valElementId, btnEl) {
  if (window.MoneyApp?.TaxWorksheet?.copyEFilingField) {
    window.MoneyApp.TaxWorksheet.copyEFilingField(valElementId, btnEl);
  }
}
window.copyEFilingField = copyEFilingField;

function copyAllEFilingSummary() {
  if (window.MoneyApp?.TaxWorksheet?.copyAllEFilingSummary) {
    window.MoneyApp.TaxWorksheet.copyAllEFilingSummary({
      formatMoney,
    });
  }
}
window.copyAllEFilingSummary = copyAllEFilingSummary;

function showCopyFeedback(btn) {
  if (window.MoneyApp?.TaxWorksheet?.showCopyFeedback) {
    window.MoneyApp.TaxWorksheet.showCopyFeedback(btn);
  }
}

function formatReportDate(d, lang) {
  if (window.MoneyApp?.TaxWorksheet?.formatReportDate) {
    return window.MoneyApp.TaxWorksheet.formatReportDate(d, lang);
  }
  return '';
}

function updatePrintReportView(data) {
  if (window.MoneyApp?.TaxWorksheet?.updatePrintReportView) {
    window.MoneyApp.TaxWorksheet.updatePrintReportView(data, {
      escapeHtml,
      formatMoney,
      incomeMode,
      lang: LANG,
      unit,
    });
  }
}

function printTaxReport() {
  calculateTax();
  window.print();
}

let advisorState = {
  originalFund: null,
  originalThaiEsg: null,
  originalInsurance: null,
  originalEasyReceipt: null,
  isApplied: false,
  selectedSimAmt: 50000,
  dropAmount: 0,
  maxAmount: 0,
  thaiEsgDrop: 0,
  fundDrop: 0,
  thaiEsgMax: 0,
  fundMax: 0,
  currentRoom: null,
  simResult: null,
};

function computeTaxForNet(net) {
  if (net <= 0) return 0;
  const brackets = [
    { limit: 150000, rate: 0 },
    { limit: 150000, rate: 0.05 },
    { limit: 200000, rate: 0.1 },
    { limit: 250000, rate: 0.15 },
    { limit: 250000, rate: 0.2 },
    { limit: 1000000, rate: 0.25 },
    { limit: 3000000, rate: 0.3 },
    { limit: Infinity, rate: 0.35 },
  ];
  let tax = 0;
  let rem = net;
  for (const b of brackets) {
    if (rem <= 0) break;
    const taxable = Math.min(rem, b.limit);
    tax += taxable * b.rate;
    rem -= taxable;
  }
  return tax;
}

function calculateTaxOptimizationRoom({
  totalIncome = 0,
  netIncome = 0,
  pvdDeduction = 0,
  currentFund = 0,
  currentThaiEsg = 0,
  currentInsurance = 0,
  currentEasyReceipt = 0,
} = {}) {
  const totInc = Math.max(0, Number(totalIncome) || 0);
  const net = Math.max(0, Number(netIncome) || 0);
  const pvd = Math.max(0, Number(pvdDeduction) || 0);
  const fund = Math.max(0, Number(currentFund) || 0);
  const esg = Math.max(0, Number(currentThaiEsg) || 0);
  const ins = Math.max(0, Number(currentInsurance) || 0);
  const receipt = Math.max(0, Number(currentEasyReceipt) || 0);

  const brackets = [
    { upper: 150000, lower: 0, rate: 0 },
    { upper: 300000, lower: 150000, rate: 0.05 },
    { upper: 500000, lower: 300000, rate: 0.1 },
    { upper: 750000, lower: 500000, rate: 0.15 },
    { upper: 1000000, lower: 750000, rate: 0.2 },
    { upper: 2000000, lower: 1000000, rate: 0.25 },
    { upper: 5000000, lower: 2000000, rate: 0.3 },
    { upper: Infinity, lower: 5000000, rate: 0.35 },
  ];

  let curBracket = brackets[0];
  for (const b of brackets) {
    if (net > b.lower) {
      curBracket = b;
    }
  }

  // 1. ThaiESG: up to 300k, capped at 30% of total income (evaluated via evaluateThaiEsgDeduction)
  const esgEval =
    typeof MoneyApp !== 'undefined' && MoneyApp.evaluateThaiEsgDeduction
      ? MoneyApp.evaluateThaiEsgDeduction(esg, totInc, 2024)
      : {
          maxAllowed: Math.min(300000, totInc > 0 ? totInc * 0.3 : 300000),
          effectiveDeduction: Math.min(esg, Math.min(300000, totInc > 0 ? totInc * 0.3 : 300000)),
        };
  const maxEsg = esgEval.maxAllowed;
  const usedEsg = esgEval.effectiveDeduction;
  const remEsg = Math.max(0, maxEsg - usedEsg);
  const pctEsg = maxEsg > 0 ? (usedEsg / maxEsg) * 100 : 0;

  // 2. Retirement Bundle: SSF + RMF + PVD combined max 500,000 THB
  const usedPvd = Math.min(pvd, 500000);
  const maxFund = Math.max(0, 500000 - usedPvd);
  const usedFund = Math.min(fund, maxFund);
  const usedRetirement = usedPvd + usedFund;
  const remRetirement = Math.max(0, 500000 - usedRetirement);
  const pctRetirement = (usedRetirement / 500000) * 100;

  // 3. Life & Health Insurance: combined max 100,000 THB
  const usedIns = Math.min(ins, 100000);
  const remIns = Math.max(0, 100000 - usedIns);
  const pctIns = (usedIns / 100000) * 100;

  // 4. Easy E-Receipt: max 50,000 THB
  const usedReceipt = Math.min(receipt, 50000);
  const remReceipt = Math.max(0, 50000 - usedReceipt);
  const pctReceipt = (usedReceipt / 50000) * 100;

  const totalRemainingRoom = remEsg + remRetirement + remIns + remReceipt;
  const currentTax = computeTaxForNet(net);

  function simulateExtraInvestment(extraAmt) {
    const extra = Math.max(0, Number(extraAmt) || 0);
    const effectiveExtra = Math.min(extra, totalRemainingRoom);
    const newNet = Math.max(0, net - effectiveExtra);
    const newTax = computeTaxForNet(newNet);
    const taxSaved = Math.max(0, currentTax - newTax);
    const effectiveRoiPct = effectiveExtra > 0 ? (taxSaved / effectiveExtra) * 100 : 0;

    let simBracket = brackets[0];
    for (const b of brackets) {
      if (newNet > b.lower) {
        simBracket = b;
      }
    }

    return {
      extraInvested: extra,
      effectiveExtra,
      newNetIncome: newNet,
      currentTax,
      newTax,
      taxSaved,
      effectiveRoiPct: Math.round(effectiveRoiPct * 10) / 10,
      newMarginalRate: simBracket.rate,
    };
  }

  return {
    marginalRate: curBracket.rate,
    marginalRatePct: Math.round(curBracket.rate * 100),
    currentTax,
    curBracket,
    totalRemainingRoom,
    categories: {
      thaiEsg: {
        limit: maxEsg,
        used: usedEsg,
        remaining: remEsg,
        pctUsed: Math.min(100, Math.round(pctEsg * 10) / 10),
      },
      retirement: {
        limit: 500000,
        used: usedRetirement,
        pvdUsed: usedPvd,
        fundUsed: usedFund,
        remaining: remRetirement,
        pctUsed: Math.min(100, Math.round(pctRetirement * 10) / 10),
      },
      insurance: {
        limit: 100000,
        used: usedIns,
        remaining: remIns,
        pctUsed: Math.min(100, Math.round(pctIns * 10) / 10),
      },
      easyReceipt: {
        limit: 50000,
        used: usedReceipt,
        remaining: remReceipt,
        pctUsed: Math.min(100, Math.round(pctReceipt * 10) / 10),
      },
    },
    simulateExtraInvestment,
  };
}

function renderCapacityMeters(categories) {
  const container = document.getElementById('capacityMetersList');
  if (!container) return;
  const isEn = LANG === 'en';
  const cats = [
    {
      name: isEn ? 'ThaiESG Fund' : 'กองทุน ThaiESG',
      tag: isEn ? '5-yr hold' : 'ถือครอง 5 ปี',
      color: '#10b981',
      data: categories.thaiEsg,
    },
    {
      name: isEn ? 'Retirement Pool (SSF/RMF/PVD)' : 'กลุ่มเกษียณ (SSF + RMF + PVD)',
      tag: isEn ? 'Max 500k' : 'รวมไม่เกิน 5 แสน',
      color: '#06b6d4',
      data: categories.retirement,
    },
    {
      name: isEn ? 'Life & Health Insurance' : 'ประกันชีวิต + สุขภาพ',
      tag: isEn ? 'Max 100k' : 'สูงสุด 1 แสน',
      color: '#6366f1',
      data: categories.insurance,
    },
    {
      name: isEn ? 'Easy E-Receipt Scheme' : 'มาตรการ Easy E-Receipt',
      tag: isEn ? 'Max 50k' : 'สูงสุด 5 หมื่น',
      color: '#f59e0b',
      data: categories.easyReceipt,
    },
  ];

  container.innerHTML = cats
    .map((c) => {
      const d = c.data;
      const usedStr = formatMoney(d.used);
      const limitStr = formatMoney(d.limit);
      const remStr = formatMoney(d.remaining);
      const isMaxed = d.remaining <= 0;
      const badgeText = isMaxed ? (isEn ? 'Maxed' : 'เต็มเพดาน') : isEn ? `+${remStr} room` : `เหลืออีก ${remStr}`;
      const badgeStyle = isMaxed
        ? 'background:var(--panel-2); color:var(--ink-dim); border:1px solid var(--line);'
        : 'background:var(--core-dim); color:var(--core);';

      return `
                    <div class="space-y-1">
                        <div class="flex justify-between items-center text-[11px]">
                            <div class="flex items-center gap-1.5 flex-wrap">
                                <span class="font-medium text-gray-800 dark:text-gray-200">${c.name}</span>
                                <span class="text-[10px] text-gray-400">(${c.tag})</span>
                            </div>
                            <div class="text-[11px] font-semibold text-gray-600 dark:text-gray-300 flex items-center gap-1.5">
                                <span>${usedStr} / ${limitStr} ${unit}</span>
                                <span class="px-1.5 py-0.5 rounded text-[10px] font-bold" style="${badgeStyle}">${badgeText}</span>
                            </div>
                        </div>
                        <div class="w-full h-1.5 rounded-full overflow-hidden" style="background:var(--line);">
                            <div class="h-full rounded-full transition-all duration-300" style="width:${Math.min(100, d.pctUsed)}%; background:${c.color};"></div>
                        </div>
                    </div>
                `;
    })
    .join('');
}

function selectSimExtra(amt) {
  if (!advisorState.currentRoom) return;
  if (amt === 'max') {
    advisorState.selectedSimAmt = advisorState.currentRoom.totalRemainingRoom;
  } else {
    advisorState.selectedSimAmt = Number(amt) || 0;
  }
  renderSimCallout();
}

function renderSimCallout() {
  const simBox = document.getElementById('advisor-sim-box');
  const callout = document.getElementById('sim-result-callout');
  const roiBadge = document.getElementById('txt-sim-roi-badge');
  const applyBtn = document.getElementById('btn-apply-sim');
  if (!simBox || !callout || !advisorState.currentRoom) return;

  const room = advisorState.currentRoom;
  if (room.totalRemainingRoom <= 0 || room.currentTax <= 0) {
    simBox.style.display = 'none';
    return;
  }
  simBox.style.display = 'block';

  // Highlight active pill
  document.querySelectorAll('.sim-pill').forEach((btn) => {
    const text = btn.textContent.trim().toLowerCase();
    const curAmt = advisorState.selectedSimAmt;
    let match = false;
    if (text.includes('10k') && curAmt === 10000) match = true;
    else if (text.includes('30k') && curAmt === 30000) match = true;
    else if (text.includes('50k') && curAmt === 50000) match = true;
    else if (text.includes('100k') && curAmt === 100000) match = true;
    else if (text.includes('max') && curAmt === room.totalRemainingRoom) match = true;
    btn.classList.toggle('active', match);
    btn.classList.toggle('border-emerald-500', match);
    btn.classList.toggle('bg-emerald-100', match);
  });

  const sim = room.simulateExtraInvestment(advisorState.selectedSimAmt);
  advisorState.simResult = sim;
  const isEn = LANG === 'en';

  if (roiBadge) {
    roiBadge.textContent = `${isEn ? 'Tax ROI: ' : 'ผลตอบแทนภาษี: '}${sim.effectiveRoiPct}%`;
  }

  if (isEn) {
    callout.innerHTML = `
                    <div class="flex justify-between items-center font-semibold mb-1">
                        <span>Investing +${formatMoney(sim.effectiveExtra)} ${unit}:</span>
                        <span class="text-emerald-700 dark:text-emerald-300 font-bold">Tax Saved: -${formatMoney(sim.taxSaved)} ${unit}</span>
                    </div>
                    <div class="text-[10px] text-gray-500 dark:text-gray-400 flex justify-between">
                        <span>Tax liability drops from ${formatMoney(sim.currentTax)} to ${formatMoney(sim.newTax)} ${unit}</span>
                        <span>Marginal rate becomes ${Math.round(sim.newMarginalRate * 100)}%</span>
                    </div>
                `;
    if (applyBtn) {
      applyBtn.textContent = `✓ Apply +${formatMoney(sim.effectiveExtra)} ${unit} to Deductions`;
    }
  } else {
    callout.innerHTML = `
                    <div class="flex justify-between items-center font-semibold mb-1">
                        <span>หากลงทุนเพิ่ม +${formatMoney(sim.effectiveExtra)} ${unit}:</span>
                        <span class="text-emerald-700 dark:text-emerald-300 font-bold">ประหยัดภาษีได้: -${formatMoney(sim.taxSaved)} ${unit}</span>
                    </div>
                    <div class="text-[10px] text-gray-500 dark:text-gray-400 flex justify-between">
                        <span>ภาษีที่ต้องจ่ายลดจาก ${formatMoney(sim.currentTax)} เหลือ ${formatMoney(sim.newTax)} ${unit}</span>
                        <span>ฐานภาษีใหม่กลายเป็น ${Math.round(sim.newMarginalRate * 100)}%</span>
                    </div>
                `;
    if (applyBtn) {
      applyBtn.textContent = `✓ นำยอด +${formatMoney(sim.effectiveExtra)} ${unit} ไปกรอกลดหย่อน`;
    }
  }
}

function applyCurrentSimulation() {
  if (!advisorState.simResult || !advisorState.currentRoom) return;
  const effAmt = advisorState.simResult.effectiveExtra;
  if (effAmt <= 0) return;

  undoMgr.push(captureSnapshot());
  if (!advisorState.isApplied) {
    advisorState.originalFund = document.getElementById('fundDeduct').value;
    advisorState.originalThaiEsg = document.getElementById('thaiEsgDeduct')?.value || '';
    advisorState.originalInsurance = document.getElementById('insuranceDeduct')?.value || '';
    advisorState.originalEasyReceipt = document.getElementById('easyReceiptDeduct')?.value || '';
  }
  advisorState.isApplied = true;

  let remToApply = effAmt;
  const room = advisorState.currentRoom;

  // 1. ThaiESG first
  const curEsg = parseNum(document.getElementById('thaiEsgDeduct')?.value);
  const addEsg = Math.min(remToApply, room.categories.thaiEsg.remaining);
  if (document.getElementById('thaiEsgDeduct') && addEsg > 0) {
    document.getElementById('thaiEsgDeduct').value = Math.round(curEsg + addEsg);
    remToApply -= addEsg;
  }

  // 2. Fund next
  const curFund = parseNum(document.getElementById('fundDeduct')?.value);
  const addFund = Math.min(remToApply, room.categories.retirement.remaining);
  if (addFund > 0) {
    document.getElementById('fundDeduct').value = Math.round(curFund + addFund);
    remToApply -= addFund;
  }

  // 3. Insurance next
  const curIns = parseNum(document.getElementById('insuranceDeduct')?.value);
  const addIns = Math.min(remToApply, room.categories.insurance.remaining);
  if (addIns > 0) {
    document.getElementById('insuranceDeduct').value = Math.round(curIns + addIns);
    remToApply -= addIns;
  }

  // 4. Easy E-Receipt next
  const curReceipt = parseNum(document.getElementById('easyReceiptDeduct')?.value);
  const addReceipt = Math.min(remToApply, room.categories.easyReceipt.remaining);
  if (addReceipt > 0) {
    document.getElementById('easyReceiptDeduct').value = Math.round(curReceipt + addReceipt);
    remToApply -= addReceipt;
  }

  calculateTax();
  updateUndoUI();
}

function updateTaxAdvisor(netIncome, totalIncome, pvdDeduction, currentFund, currentThaiEsg, ...extraArgs) {
  const [arg6, arg7, arg8] = extraArgs;
  const card = document.getElementById('taxAdvisorCard');
  if (!card) return;

  if (totalIncome <= 0) {
    card.style.display = 'none';
    return;
  }
  card.style.display = 'block';

  let currentInsurance = 0;
  let currentEasyReceipt = 0;
  let currentTax = 0;

  if (extraArgs.length <= 1) {
    currentTax = Number(arg6) || 0;
    currentInsurance = parseNum(document.getElementById('insuranceDeduct')?.value) || 0;
    currentEasyReceipt = parseNum(document.getElementById('easyReceiptDeduct')?.value) || 0;
  } else {
    currentInsurance = Number(arg6) || 0;
    currentEasyReceipt = Number(arg7) || 0;
    currentTax = Number(arg8) || 0;
  }

  const room = calculateTaxOptimizationRoom({
    totalIncome,
    netIncome,
    pvdDeduction,
    currentFund,
    currentThaiEsg,
    currentInsurance,
    currentEasyReceipt,
  });
  advisorState.currentRoom = room;

  const badgeMarginal = document.getElementById('badge-marginal-rate');
  const summaryEl = document.getElementById('advisor-summary');
  const totalRoomBadge = document.getElementById('txt-total-room-badge');
  const simBox = document.getElementById('advisor-sim-box');
  const dropBtn = document.getElementById('btn-advisor-drop');
  const maxBtn = document.getElementById('btn-advisor-max');
  const revertBtn = document.getElementById('btn-advisor-revert');
  const isEn = LANG === 'en';

  if (advisorState.isApplied) {
    revertBtn.style.display = 'inline-block';
  } else {
    revertBtn.style.display = 'none';
  }

  if (totalRoomBadge) {
    totalRoomBadge.textContent = isEn
      ? `Total Room: ${formatMoney(room.totalRemainingRoom)} ${unit}`
      : `โควตารวมคงเหลือ: ${formatMoney(room.totalRemainingRoom)} ${unit}`;
  }

  renderCapacityMeters(room.categories);

  if (netIncome <= 150000 || room.marginalRate === 0) {
    badgeMarginal.textContent = isEn ? 'Marginal Rate: 0%' : 'ฐานภาษี: 0%';
    summaryEl.textContent = isEn
      ? '🎉 Your net income is within the 0-150,000 THB tax-exempt bracket. You have 0 THB tax liability!'
      : '🎉 รายได้สุทธิของคุณไม่เกิน 150,000 บาท ได้รับการยกเว้นภาษี (0%) ไม่มีภาระภาษีที่ต้องชำระ';
    if (simBox) simBox.style.display = 'none';
    dropBtn.style.display = 'none';
    maxBtn.style.display = 'none';
    return;
  }

  badgeMarginal.textContent = isEn ? `Marginal Rate: ${room.marginalRatePct}%` : `ฐานภาษีสูงสุด: ${room.marginalRatePct}%`;

  const returnPer10k = formatMoney(10000 * room.marginalRate);
  summaryEl.innerHTML = isEn
    ? `Your assessable net income is taxed at the <strong>${room.marginalRatePct}%</strong> bracket. Every <strong>10,000 ${unit}</strong> added to deductions immediately saves <strong>${returnPer10k} ${unit}</strong> in tax (guaranteed <strong>${room.marginalRatePct}%</strong> tax return)!`
    : `คุณมีเงินได้สุทธิอยู่ในฐาน <strong>${room.marginalRatePct}%</strong> โดยทุกๆ <strong>10,000 ${unit}</strong> ที่ลงทุนเพิ่มในหมวดลดหย่อน จะช่วยประหยัดภาษีทันที <strong>${returnPer10k} ${unit}</strong> (ผลตอบแทนภาษีทันที <strong>${room.marginalRatePct}%</strong>)`;

  renderSimCallout();

  const excessIncome = netIncome - room.curBracket.lower;
  const dropDeduction = Math.min(excessIncome, room.totalRemainingRoom);
  const thaiEsgDrop = Math.min(dropDeduction, room.categories.thaiEsg.remaining);
  const fundDrop = Math.min(dropDeduction - thaiEsgDrop, room.categories.retirement.remaining);
  const newNetDrop = Math.max(0, netIncome - dropDeduction);
  const newTaxDrop = computeTaxForNet(newNetDrop);
  const taxSavedDrop = Math.max(0, currentTax - newTaxDrop);

  const newNetMax = Math.max(0, netIncome - room.totalRemainingRoom);
  const newTaxMax = computeTaxForNet(newNetMax);
  const taxSavedMax = Math.max(0, currentTax - newTaxMax);

  advisorState.dropAmount = dropDeduction;
  advisorState.thaiEsgDrop = thaiEsgDrop;
  advisorState.fundDrop = fundDrop;
  advisorState.maxAmount = room.totalRemainingRoom;
  advisorState.thaiEsgMax = room.categories.thaiEsg.remaining;
  advisorState.fundMax = room.categories.retirement.remaining;

  if (room.totalRemainingRoom <= 0) {
    dropBtn.style.display = 'none';
    maxBtn.style.display = 'none';
    if (simBox) simBox.style.display = 'none';
  } else {
    dropBtn.style.display = 'inline-block';
    maxBtn.style.display = 'inline-block';
    if (isEn) {
      dropBtn.textContent = `🎯 Drop 1 Bracket (-${formatMoney(taxSavedDrop)} ${unit})`;
      maxBtn.textContent = `🌟 Maximize All (-${formatMoney(taxSavedMax)} ${unit})`;
    } else {
      dropBtn.textContent = `🎯 ลด 1 ขั้นบันได (-${formatMoney(taxSavedDrop)} ${unit})`;
      maxBtn.textContent = `🌟 ใช้สิทธิ์เต็มเพดาน (-${formatMoney(taxSavedMax)} ${unit})`;
    }
  }
}

function applyAdvisorDropOne() {
  undoMgr.push(captureSnapshot());
  if (!advisorState.isApplied) {
    advisorState.originalFund = document.getElementById('fundDeduct').value;
    advisorState.originalThaiEsg = document.getElementById('thaiEsgDeduct')?.value || '';
    advisorState.originalInsurance = document.getElementById('insuranceDeduct')?.value || '';
    advisorState.originalEasyReceipt = document.getElementById('easyReceiptDeduct')?.value || '';
  }
  advisorState.isApplied = true;
  const curThaiEsg = parseNum(document.getElementById('thaiEsgDeduct')?.value);
  const curFund = parseNum(document.getElementById('fundDeduct')?.value);
  if (document.getElementById('thaiEsgDeduct')) {
    document.getElementById('thaiEsgDeduct').value = Math.round(curThaiEsg + advisorState.thaiEsgDrop);
  }
  document.getElementById('fundDeduct').value = Math.round(curFund + advisorState.fundDrop);
  calculateTax();
  updateUndoUI();
}

function applyAdvisorMax() {
  undoMgr.push(captureSnapshot());
  if (!advisorState.isApplied) {
    advisorState.originalFund = document.getElementById('fundDeduct').value;
    advisorState.originalThaiEsg = document.getElementById('thaiEsgDeduct')?.value || '';
    advisorState.originalInsurance = document.getElementById('insuranceDeduct')?.value || '';
    advisorState.originalEasyReceipt = document.getElementById('easyReceiptDeduct')?.value || '';
  }
  advisorState.isApplied = true;
  const curThaiEsg = parseNum(document.getElementById('thaiEsgDeduct')?.value);
  const curFund = parseNum(document.getElementById('fundDeduct')?.value);
  if (document.getElementById('thaiEsgDeduct')) {
    document.getElementById('thaiEsgDeduct').value = Math.round(curThaiEsg + advisorState.thaiEsgMax);
  }
  document.getElementById('fundDeduct').value = Math.round(curFund + advisorState.fundMax);
  calculateTax();
  updateUndoUI();
}

function revertAdvisorOptimization() {
  if (advisorState.originalFund !== null) {
    document.getElementById('fundDeduct').value = advisorState.originalFund;
  }
  if (advisorState.originalThaiEsg !== null && document.getElementById('thaiEsgDeduct')) {
    document.getElementById('thaiEsgDeduct').value = advisorState.originalThaiEsg;
  }
  if (advisorState.originalInsurance !== null && document.getElementById('insuranceDeduct')) {
    document.getElementById('insuranceDeduct').value = advisorState.originalInsurance;
  }
  if (advisorState.originalEasyReceipt !== null && document.getElementById('easyReceiptDeduct')) {
    document.getElementById('easyReceiptDeduct').value = advisorState.originalEasyReceipt;
  }
  advisorState.isApplied = false;
  calculateTax();
  updateUndoUI();
}

function toggleTaxScenarioComparator() {
  if (taxBaseLayoutManager?.toggleCard) {
    taxBaseLayoutManager.toggleCard('panelTaxScenario');
    return;
  }
  const panel = document.getElementById('taxScenarioComparePanel');
  if (!panel) return;
  const isHidden = panel.classList.contains('card-collapsed-hidden') || panel.style.display === 'none';
  if (isHidden) {
    panel.classList.remove('card-collapsed-hidden');
    panel.style.display = 'block';
    const scenIncInput = document.getElementById('scenIncome');
    if (scenIncInput && !scenIncInput.value) {
      copyCurrentToScenarioB();
    } else {
      runTaxScenarioComparison();
    }
  } else {
    panel.classList.add('card-collapsed-hidden');
  }
}

function copyCurrentToScenarioB() {
  const totInc = parseNum(document.getElementById('totalIncome')?.innerText || 0);
  const netInc = parseNum(document.getElementById('netIncome')?.innerText || 0);
  const standardDed = Math.min(totInc * 0.5, 100000) + 60000;
  const otherDed = Math.max(0, totInc - standardDed - netInc);

  const scenInc = document.getElementById('scenIncome');
  const scenDed = document.getElementById('scenDeductions');
  if (scenInc) scenInc.value = totInc > 0 ? Math.round(totInc) : '';
  if (scenDed) scenDed.value = otherDed > 0 ? Math.round(otherDed) : '';
  runTaxScenarioComparison();
}

function runTaxScenarioComparison() {
  const resultsBox = document.getElementById('scenCompareResults');
  const calloutBox = document.getElementById('scenBracketCreepCallout');
  if (!resultsBox) return;

  const baseIncome = parseNum(document.getElementById('totalIncome')?.innerText || 0);
  const baseTax = parseNum(document.getElementById('taxAmount')?.innerText || 0);
  const baseTakeHome = Math.max(0, baseIncome - baseTax);
  const baseEffectiveRate = baseIncome > 0 ? (baseTax / baseIncome) * 100 : 0;

  const scenIncomeVal = parseNum(document.getElementById('scenIncome')?.value || 0);
  const scenDedVal = parseNum(document.getElementById('scenDeductions')?.value || 0);
  const scenInflVal = parseNum(document.getElementById('scenInflation')?.value || 0);

  const scenExpDed = Math.min(scenIncomeVal * 0.5, 100000);
  const scenPersonalDed = 60000;
  const scenTotalDed = scenExpDed + scenPersonalDed + scenDedVal;
  const scenNetTaxable = Math.max(0, scenIncomeVal - scenTotalDed);
  const scenTax = computeTaxForNet(scenNetTaxable);
  const scenTakeHome = Math.max(0, scenIncomeVal - scenTax);
  const scenEffectiveRate = scenIncomeVal > 0 ? (scenTax / scenIncomeVal) * 100 : 0;

  const incomeDelta = scenIncomeVal - baseIncome;
  const taxDelta = scenTax - baseTax;
  const takeHomeDelta = scenTakeHome - baseTakeHome;
  const isEn = LANG === 'en';
  const unit = isEn ? 'THB' : 'บาท';

  const inflFactor = 1 + Math.max(0, scenInflVal) / 100;
  const realTakeHome = Math.round(scenTakeHome / inflFactor);
  const realTakeHomeDelta = realTakeHome - baseTakeHome;
  const hasBracketCreep = scenIncomeVal >= baseIncome && realTakeHomeDelta < 0 && scenInflVal > 0;

  const signStr = (n) => (n > 0 ? `+${formatMoney(n)}` : n < 0 ? `-${formatMoney(Math.abs(n))}` : '0');
  const taxSignColor = taxDelta > 0 ? 'text-red-600' : taxDelta < 0 ? 'text-emerald-600' : 'text-gray-600';
  const thSignColor = takeHomeDelta > 0 ? 'text-emerald-600' : takeHomeDelta < 0 ? 'text-red-600' : 'text-gray-600';

  resultsBox.innerHTML = `
                <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                    <div class="text-[10px] text-gray-500">${isEn ? 'Scenario B Income' : 'รายได้รวม B'}</div>
                    <div class="font-bold text-gray-800 text-xs mt-0.5">${formatMoney(scenIncomeVal)} ${unit}</div>
                    <div class="text-[10px] ${incomeDelta >= 0 ? 'text-emerald-600' : 'text-red-500'} font-semibold mt-0.5">${signStr(incomeDelta)}</div>
                </div>
                <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                    <div class="text-[10px] text-gray-500">${isEn ? 'Scenario B Tax' : 'ภาษีที่ต้องจ่าย B'}</div>
                    <div class="font-bold text-gray-800 text-xs mt-0.5">${formatMoney(scenTax)} ${unit}</div>
                    <div class="text-[10px] ${taxSignColor} font-semibold mt-0.5">${taxDelta > 0 ? '+' : ''}${formatMoney(taxDelta)} (${(scenEffectiveRate - baseEffectiveRate).toFixed(1)}%)</div>
                </div>
                <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                    <div class="text-[10px] text-gray-500">${isEn ? 'Net Take-Home B' : 'เงินได้สุทธิเข้ากระเป๋า B'}</div>
                    <div class="font-bold text-gray-800 text-xs mt-0.5">${formatMoney(scenTakeHome)} ${unit}</div>
                    <div class="text-[10px] ${thSignColor} font-semibold mt-0.5">${signStr(takeHomeDelta)}</div>
                </div>
                <div class="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                    <div class="text-[10px] text-gray-500">${isEn ? 'Effective Rate' : 'อัตราภาษีเฉลี่ย'}</div>
                    <div class="font-bold text-gray-800 text-xs mt-0.5">${scenEffectiveRate.toFixed(2)}%</div>
                    <div class="text-[10px] text-gray-500 font-semibold mt-0.5">Base: ${baseEffectiveRate.toFixed(2)}%</div>
                </div>
            `;

  if (calloutBox) {
    if (scenInflVal > 0) {
      calloutBox.style.display = 'block';
      if (hasBracketCreep) {
        calloutBox.className =
          'p-2.5 rounded-lg border border-red-200 bg-red-50 text-[11px] text-red-800 leading-relaxed';
        calloutBox.innerHTML = `⚠️ <strong>${isEn ? 'Bracket Creep Alert!' : 'เตือนภัยเงินเฟ้อ & ขั้นบันไดภาษี (Bracket Creep)!'}</strong> ${isEn ? `Even though nominal income increased, after ${scenInflVal}% inflation and higher tax bracket deductions, your real purchasing power decreases by <strong>${formatMoney(Math.abs(realTakeHomeDelta))} ${unit}/year</strong> (Real Take-Home: ${formatMoney(realTakeHome)} ${unit}).` : `แม้รายได้ตัวเลขจะเพิ่มขึ้น แต่เมื่อหักภาษีในขั้นที่สูงขึ้นร่วมกับเงินเฟ้อ ${scenInflVal}% กำลังซื้อที่แท้จริงของคุณลดลง <strong>${formatMoney(Math.abs(realTakeHomeDelta))} ${unit}/ปี</strong> (เหลือมูลค่าแท้จริง ${formatMoney(realTakeHome)} ${unit})`}`;
      } else {
        calloutBox.className =
          'p-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-[11px] text-emerald-800 leading-relaxed';
        calloutBox.innerHTML = `✅ <strong>${isEn ? 'Real Purchasing Power Protected:' : 'กำลังซื้อที่แท้จริงยังคงเพิ่มขึ้น:'}</strong> ${isEn ? `After ${scenInflVal}% inflation, your real take-home purchasing power is <strong>${formatMoney(realTakeHome)} ${unit}</strong> (${signStr(realTakeHomeDelta)} vs baseline).` : `เมื่อหักเงินเฟ้อ ${scenInflVal}% แล้ว มูลค่าเงินได้สุทธิที่แท้จริงอยู่ที่ <strong>${formatMoney(realTakeHome)} ${unit}</strong> (${signStr(realTakeHomeDelta)} เมื่อเทียบกับฐานเดิม)`}`;
      }
    } else {
      calloutBox.style.display = 'none';
    }
  }
}

function copyTaxSummary() {
  const income = document.getElementById('totalIncome').innerText;
  const net = document.getElementById('netIncome').innerText;
  const tax = `${document.getElementById('taxAmount').innerText} ${unit}`;

  const text =
    LANG === 'en'
      ? `Income Tax Estimate:\nTotal Annual Income: ${income}\nNet Taxable Income: ${net}\nEstimated Tax: ${tax}`
      : `สรุปประมาณการภาษีเงินได้:\nรายได้รวมทั้งปี: ${income}\nเงินได้สุทธิ: ${net}\nภาษีที่ต้องชำระ: ${tax}`;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      const btn = document.getElementById('lbl-copy-tax');
      const orig = btn.innerText;
      btn.innerText = LANG === 'en' ? '✓ Copied!' : '✓ คัดลอกแล้ว!';
      setTimeout(() => {
        btn.innerText = orig;
      }, 1800);
    })
    .catch(() => {});
}
