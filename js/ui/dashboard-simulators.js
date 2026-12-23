// Dashboard Insurance, Three Buckets & Child Education UI — extracted from js/dashboard.js (Track 4 / v2.10.3)
// --- Life Insurance Adequacy & Family Protection Gap Engine ---
const INSURANCE_STORAGE_KEY = 'moneySuperapp.insuranceAdequacy.v1';

let insuranceAdequacyState = {
  debtClearance: null,
  monthlyExpenses: null,
  supportYears: 10,
  childEducation: 0,
  emergencyCushion: 200000,
  liquidAssets: null,
  existingCoverage: 0,
};

function initInsuranceAdequacy() {
  try {
    const raw = localStorage.getItem(INSURANCE_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        insuranceAdequacyState = { ...insuranceAdequacyState, ...parsed };
      }
    }
  } catch (_e) {}

  const p = gatherFinancialProfile();

  const debtInput = document.getElementById('inpInsDebt');
  const expensesInput = document.getElementById('inpInsExpenses');
  const supportYearsInput = document.getElementById('inpInsSupportYears');
  const childInput = document.getElementById('inpInsChild');
  const emergencyInput = document.getElementById('inpInsEmergency');
  const liquidInput = document.getElementById('inpInsLiquid');
  const existingInput = document.getElementById('inpInsExisting');

  if (debtInput) {
    debtInput.value =
      insuranceAdequacyState.debtClearance !== null ? insuranceAdequacyState.debtClearance : p.totalDebt;
  }

  if (expensesInput) {
    expensesInput.value =
      insuranceAdequacyState.monthlyExpenses !== null
        ? insuranceAdequacyState.monthlyExpenses
        : Math.round(p.monthlyExpense * 12);
  }

  if (supportYearsInput) {
    supportYearsInput.value = insuranceAdequacyState.supportYears || 10;
  }

  if (childInput) {
    childInput.value = insuranceAdequacyState.childEducation || '';
  }

  if (emergencyInput) {
    emergencyInput.value =
      insuranceAdequacyState.emergencyCushion !== undefined ? insuranceAdequacyState.emergencyCushion : 200000;
  }

  if (liquidInput) {
    liquidInput.value =
      insuranceAdequacyState.liquidAssets !== null
        ? insuranceAdequacyState.liquidAssets
        : Math.round(p.portfolioVal + p.emergencyReserve + (p.goldVal || 0));
  }

  if (existingInput) {
    existingInput.value = insuranceAdequacyState.existingCoverage || '';
  }

  updateInsuranceSupportPills(insuranceAdequacyState.supportYears || 10);
  updateInsuranceAdequacy();
}

function syncInsuranceFromTools() {
  const p = gatherFinancialProfile();
  const debtInput = document.getElementById('inpInsDebt');
  const expensesInput = document.getElementById('inpInsExpenses');
  const liquidInput = document.getElementById('inpInsLiquid');

  if (debtInput) debtInput.value = p.totalDebt;
  if (expensesInput) expensesInput.value = Math.round(p.monthlyExpense * 12);
  if (liquidInput) liquidInput.value = Math.round(p.portfolioVal + p.emergencyReserve + (p.goldVal || 0));

  updateInsuranceAdequacy();
}

function setInsuranceSupportYears(years) {
  const input = document.getElementById('inpInsSupportYears');
  if (input) {
    input.value = years;
    updateInsuranceAdequacy();
  }
}

function updateInsuranceSupportPills(activeYears) {
  const pills = [
    { el: document.getElementById('btnInsYear3'), yr: 3 },
    { el: document.getElementById('btnInsYear5'), yr: 5 },
    { el: document.getElementById('btnInsYear10'), yr: 10 },
    { el: document.getElementById('btnInsYear15'), yr: 15 },
    { el: document.getElementById('btnInsYear20'), yr: 20 },
  ];
  pills.forEach(({ el, yr }) => {
    if (el) {
      if (yr === activeYears) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    }
  });
}

function updateInsuranceAdequacy() {
  if (
    typeof MoneyApp !== 'undefined' &&
    typeof MoneyApp.isEngineLoaded === 'function' &&
    !MoneyApp.isEngineLoaded('insurance')
  ) {
    MoneyApp.loadEngine('insurance')
      .then((ok) => {
        if (ok) updateInsuranceAdequacy();
      })
      .catch(() => {});
    return;
  }
  const debtInput = document.getElementById('inpInsDebt');
  const expensesInput = document.getElementById('inpInsExpenses');
  const supportYearsInput = document.getElementById('inpInsSupportYears');
  const childInput = document.getElementById('inpInsChild');
  const emergencyInput = document.getElementById('inpInsEmergency');
  const liquidInput = document.getElementById('inpInsLiquid');
  const existingInput = document.getElementById('inpInsExisting');

  const p = gatherFinancialProfile();

  const debtClearance = debtInput ? parseNum(debtInput.value) : 0;
  const annualExpenses = expensesInput ? parseNum(expensesInput.value) : 0;
  const monthlyExpenses = annualExpenses / 12;
  const supportYears = supportYearsInput ? parseNum(supportYearsInput.value) : 10;
  const childEducation = childInput ? parseNum(childInput.value) : 0;
  const emergencyCushion = emergencyInput ? parseNum(emergencyInput.value) : 0;
  const liquidAssets = liquidInput ? parseNum(liquidInput.value) : 0;
  const existingCoverage = existingInput ? parseNum(existingInput.value) : 0;

  insuranceAdequacyState = {
    debtClearance,
    monthlyExpenses: annualExpenses,
    supportYears,
    childEducation,
    emergencyCushion,
    liquidAssets,
    existingCoverage,
  };
  try {
    localStorage.setItem(INSURANCE_STORAGE_KEY, JSON.stringify(insuranceAdequacyState));
  } catch (_e) {}

  const yrDisplay = document.getElementById('valInsSupportYearsDisplay');
  if (yrDisplay) {
    yrDisplay.textContent = `${supportYears} ${LANG === 'en' ? 'Yrs' : 'ปี'}`;
  }
  updateInsuranceSupportPills(supportYears);

  const calc = MoneyApp.calculateInsuranceAdequacy({
    debtClearance,
    monthlyExpenses,
    supportYears,
    childEducation,
    emergencyCushion,
    liquidAssets,
    existingCoverage,
    annualIncome: p.annualIncome || p.monthlyIncome * 12,
    marginalTaxRate: p.topMarginalRate,
  });

  const pctDisplay = document.getElementById('txt-ins-adequacy-pct');
  const progressBar = document.getElementById('bar-ins-adequacy');
  const badgeStatus = document.getElementById('badge-ins-status');

  const displayPct = Math.min(100, Math.round(calc.adequacyRatio));
  if (pctDisplay) {
    pctDisplay.textContent = `${calc.adequacyRatio.toFixed(1)}%`;
  }

  if (progressBar) {
    progressBar.style.width = `${displayPct}%`;
    if (calc.status === 'severe_shortfall') {
      progressBar.style.background = 'var(--danger)';
    } else if (calc.status === 'shortfall') {
      progressBar.style.background = 'var(--warn)';
    } else {
      progressBar.style.background = 'var(--ok)';
    }
  }

  if (badgeStatus) {
    if (calc.status === 'severe_shortfall') {
      badgeStatus.style.background = 'var(--danger-dim, rgba(239,68,68,0.12))';
      badgeStatus.style.color = 'var(--danger)';
      badgeStatus.style.borderColor = 'var(--danger)';
      badgeStatus.textContent =
        LANG === 'en'
          ? `⚠️ Shortfall -${formatMoney(calc.protectionGap)} THB`
          : `⚠️ ขาด -${formatMoney(calc.protectionGap)} บาท`;
    } else if (calc.status === 'shortfall') {
      badgeStatus.style.background = 'var(--warn-dim)';
      badgeStatus.style.color = 'var(--warn)';
      badgeStatus.style.borderColor = 'var(--warn)';
      badgeStatus.textContent =
        LANG === 'en' ? `⚠️ Covered ${calc.adequacyRatio.toFixed(0)}%` : `⚠️ ครอบคลุม ${calc.adequacyRatio.toFixed(0)}%`;
    } else if (calc.status === 'optimal') {
      badgeStatus.style.background = 'var(--ok-dim)';
      badgeStatus.style.color = 'var(--ok)';
      badgeStatus.style.borderColor = 'var(--ok)';
      badgeStatus.textContent = LANG === 'en' ? '✅ Adequately Protected' : '✅ คุ้มครองเพียงพอ';
    } else {
      badgeStatus.style.background = 'var(--ok-dim)';
      badgeStatus.style.color = 'var(--ok)';
      badgeStatus.style.borderColor = 'var(--ok)';
      badgeStatus.textContent =
        LANG === 'en' ? `🎉 Surplus +${formatMoney(calc.surplus)} THB` : `🎉 ส่วนเกิน +${formatMoney(calc.surplus)} บาท`;
    }
  }

  const resNote = document.getElementById('txt-ins-resources-note');
  const needsNote = document.getElementById('txt-ins-needs-note');
  if (resNote) {
    resNote.textContent = `${LANG === 'en' ? 'Resources: ' : 'ทรัพยากรที่มี: '}${formatMoney(calc.totalExistingResources)} ${unit}`;
  }
  if (needsNote) {
    needsNote.textContent = `${LANG === 'en' ? 'Total Needs: ' : 'ความต้องการทุนประกัน: '}${formatMoney(calc.totalCapitalNeeds)} ${unit}`;
  }

  const valNeeds = document.getElementById('val-ins-total-needs');
  const valResources = document.getElementById('val-ins-total-resources');
  const valGap = document.getElementById('val-ins-gap');
  const subGap = document.getElementById('sub-ins-gap-status');

  if (valNeeds) valNeeds.textContent = `${formatMoney(calc.totalCapitalNeeds)} ${unit}`;
  if (valResources) valResources.textContent = `${formatMoney(calc.totalExistingResources)} ${unit}`;

  if (valGap && subGap) {
    if (calc.protectionGap > 0) {
      valGap.textContent = `-${formatMoney(calc.protectionGap)} ${unit}`;
      valGap.style.color = calc.status === 'severe_shortfall' ? 'var(--danger)' : 'var(--warn)';
      subGap.textContent = LANG === 'en' ? 'Coverage Shortfall' : 'ขาดความคุ้มครอง';
      subGap.style.color = calc.status === 'severe_shortfall' ? 'var(--danger)' : 'var(--warn)';
    } else {
      valGap.textContent = calc.surplus > 0 ? `+${formatMoney(calc.surplus)} ${unit}` : `0 ${unit}`;
      valGap.style.color = 'var(--ok)';
      subGap.textContent =
        calc.surplus > 0
          ? LANG === 'en'
            ? 'Surplus Protection'
            : 'มีส่วนเกินความคุ้มครอง'
          : LANG === 'en'
            ? 'Adequately Covered'
            : 'ครอบคลุมเพียงพอ';
      subGap.style.color = 'var(--ok)';
    }
  }

  const hlvContent = document.getElementById('txt-ins-hlv-content');
  if (hlvContent) {
    const annualInc = p.annualIncome || p.monthlyIncome * 12;
    if (calc.hlvBenchmark > 0) {
      hlvContent.textContent =
        LANG === 'en'
          ? `Standard rule-of-thumb (7x annual income of ${formatMoney(annualInc)} THB) suggests life coverage of ~${formatMoney(calc.hlvBenchmark)} THB.`
          : `เกณฑ์มาตรฐาน 7 เท่าของรายได้ต่อปี (${formatMoney(annualInc)} บาท) แนะนำทุนประกันประมาณ ${formatMoney(calc.hlvBenchmark)} บาท`;
    } else {
      hlvContent.textContent =
        LANG === 'en'
          ? 'Enter monthly income in Remaining Money tool to view Human Life Value multiplier recommendation.'
          : 'บันทึกรายได้ในเครื่องมือ Remaining Money เพื่อประเมินมูลค่าชีวิตมนุษย์ (HLV)';
    }
  }

  const taxDesc = document.getElementById('txt-ins-tax-desc');
  if (taxDesc) {
    if (calc.protectionGap > 0 && p.topMarginalRate > 0) {
      taxDesc.innerHTML =
        LANG === 'en'
          ? `Under Section 47(1)(d), life insurance premiums are deductible up to 100,000 THB/yr. With your <strong>${p.topMarginalRate}%</strong> tax bracket, closing this gap can yield an estimated tax refund of up to <strong>${formatMoney(calc.potentialTaxSavings)} THB/year</strong>.`
          : `ตาม ม.47(1)(ง) เบี้ยประกันชีวิตทั่วไปหักลดหย่อนได้สูงสุด 100,000 บาท/ปี — ที่ฐานภาษี <strong>${p.topMarginalRate}%</strong> ของคุณ การทำประกันคุ้มครองความเสี่ยงนี้จะช่วยประหยัดภาษีคืนได้สูงสุดประมาณ <strong>${formatMoney(calc.potentialTaxSavings)} บาท/ปี</strong>`;
    } else {
      taxDesc.innerHTML =
        LANG === 'en'
          ? 'Life insurance premiums qualify for up to 100,000 THB statutory personal income tax deduction under Revenue Code Section 47(1)(d).'
          : 'เบี้ยประกันชีวิตทั่วไปสามารถนำมาหักลดหย่อนภาษีเงินได้บุคคลธรรมดาได้สูงสุด 100,000 บาท/ปี ตามมาตรา 47(1)(ง)';
    }
  }

  // Phase 81: Term Life Insurance Coverage Gap to Budget Bridge
  const bridgeBox = document.getElementById('box-ins-premium-bridge');
  if (bridgeBox) {
    if (calc.protectionGap > 0) {
      bridgeBox.style.display = 'block';
      const termCalc =
        typeof MoneyApp !== 'undefined' && MoneyApp.calculateTermLifePremiumEstimate
          ? MoneyApp.calculateTermLifePremiumEstimate(calc.protectionGap, { marginalTaxRate: p.topMarginalRate })
          : {
              coverageGap: calc.protectionGap,
              monthlyPremium: Math.max(100, Math.round((calc.protectionGap * 0.003) / 12)),
              annualPremium: Math.round(calc.protectionGap * 0.003),
              potentialTaxSavings: 0,
            };

      const valGapEl = document.getElementById('val-ins-bridge-gap');
      const valMonthlyEl = document.getElementById('val-ins-bridge-monthly');
      const valAnnualEl = document.getElementById('val-ins-bridge-annual');

      const isEn = LANG === 'en';
      if (valGapEl) valGapEl.textContent = `${formatMoney(termCalc.coverageGap)} ${unit}`;
      if (valMonthlyEl)
        valMonthlyEl.textContent = `~${formatMoney(termCalc.monthlyPremium)} ${isEn ? 'THB/mo' : 'บาท/เดือน'}`;
      if (valAnnualEl) {
        valAnnualEl.textContent = `~${formatMoney(termCalc.annualPremium)} ${isEn ? 'THB/yr' : 'บาท/ปี'}${
          termCalc.potentialTaxSavings > 0
            ? isEn
              ? ` (Tax Saved: ~${formatMoney(termCalc.potentialTaxSavings)})`
              : ` (ประหยัดภาษี: ~${formatMoney(termCalc.potentialTaxSavings)} บ.)`
            : ''
        }`;
      }
    } else {
      bridgeBox.style.display = 'none';
    }
  }
}

function bridgeInsurancePremiumToBudget() {
  const p = gatherFinancialProfile();
  const calc = MoneyApp.calculateInsuranceAdequacy({
    debtClearance: p.debts,
    monthlyExpenses: p.monthlyExpenses,
    supportYears: insuranceAdequacyState.supportYears || 5,
    childEducation: insuranceAdequacyState.childEducation || 0,
    emergencyCushion:
      insuranceAdequacyState.emergencyCushion !== undefined
        ? insuranceAdequacyState.emergencyCushion
        : p.monthlyExpenses * 6,
    liquidAssets: p.liquidAssets,
    existingCoverage: insuranceAdequacyState.existingCoverage || 0,
    annualIncome: p.annualIncome || p.monthlyIncome * 12,
    marginalTaxRate: p.topMarginalRate,
  });

  const termCalc =
    typeof MoneyApp !== 'undefined' && MoneyApp.calculateTermLifePremiumEstimate
      ? MoneyApp.calculateTermLifePremiumEstimate(calc.protectionGap, { marginalTaxRate: p.topMarginalRate })
      : {
          coverageGap: calc.protectionGap,
          monthlyPremium: Math.max(100, Math.round((calc.protectionGap * 0.003) / 12)),
          annualPremium: Math.round(calc.protectionGap * 0.003),
          potentialTaxSavings: 0,
        };

  if (termCalc.monthlyPremium <= 0) return;

  try {
    localStorage.setItem(
      'moneySuperapp.pendingInsurancePremium',
      JSON.stringify({
        amount: termCalc.monthlyPremium,
        annualPremium: termCalc.annualPremium,
        coverageGap: termCalc.coverageGap,
        taxSavings: termCalc.potentialTaxSavings,
        timestamp: Date.now(),
      }),
    );
  } catch (_e) {}

  if (window.MoneyApp?.EventBus?.postToParent({ action: 'switchToTab', target: 'remaining-money' })) {
    return;
  }
  window.location.href = 'remaining-money.html';
}
window.bridgeInsurancePremiumToBudget = bridgeInsurancePremiumToBudget;

// --- Retirement 3-Bucket Cash Flow & SSO Drawdown Simulator (Roadmap Phase 59) ---
const THREE_BUCKET_STORAGE_KEY = 'moneySuperapp.retirementThreeBuckets.state.v1';

let threeBucketState = {
  annualLivingExpense: null,
  monthlySsoPension: 4125,
  monthlyElderlyAllowance: 600,
  totalRetirementAssets: null,
  bucket1Years: 2,
  bucket2Years: 5,
};

function initThreeBucketsCalculator() {
  try {
    const raw = localStorage.getItem(THREE_BUCKET_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        threeBucketState = { ...threeBucketState, ...parsed };
      }
    }
  } catch (_e) {}

  const p = gatherFinancialProfile();
  const inpExpense = document.getElementById('inpBucketExpense');
  const inpSso = document.getElementById('inpBucketSsoPension');
  const inpElderly = document.getElementById('inpBucketElderly');
  const inpAssets = document.getElementById('inpBucketTotalAssets');
  const inpB1Y = document.getElementById('inpBucket1Years');
  const inpB2Y = document.getElementById('inpBucket2Years');

  if (inpExpense) {
    inpExpense.value =
      threeBucketState.annualLivingExpense !== null
        ? threeBucketState.annualLivingExpense
        : Math.round(p.monthlyExpense * 12 || 360000);
  }
  if (inpSso) {
    inpSso.value = threeBucketState.monthlySsoPension !== undefined ? threeBucketState.monthlySsoPension : 4125;
  }
  if (inpElderly) {
    inpElderly.value =
      threeBucketState.monthlyElderlyAllowance !== undefined ? threeBucketState.monthlyElderlyAllowance : 600;
  }
  if (inpAssets) {
    inpAssets.value =
      threeBucketState.totalRetirementAssets !== null
        ? threeBucketState.totalRetirementAssets
        : Math.round(p.portfolioVal + p.emergencyReserve + (p.goldVal || 0) || 6000000);
  }
  if (inpB1Y) inpB1Y.value = threeBucketState.bucket1Years || 2;
  if (inpB2Y) inpB2Y.value = threeBucketState.bucket2Years || 5;

  updateThreeBucketsCalculator();
}

function syncThreeBucketsFromTools() {
  const p = gatherFinancialProfile();
  const inpExpense = document.getElementById('inpBucketExpense');
  const inpAssets = document.getElementById('inpBucketTotalAssets');
  if (inpExpense) inpExpense.value = Math.round(p.monthlyExpense * 12 || 360000);
  if (inpAssets) inpAssets.value = Math.round(p.portfolioVal + p.emergencyReserve + (p.goldVal || 0) || 6000000);
  updateThreeBucketsCalculator();
}

function updateThreeBucketsCalculator() {
  const inpExpense = document.getElementById('inpBucketExpense');
  const inpSso = document.getElementById('inpBucketSsoPension');
  const inpElderly = document.getElementById('inpBucketElderly');
  const inpAssets = document.getElementById('inpBucketTotalAssets');
  const inpB1Y = document.getElementById('inpBucket1Years');
  const inpB2Y = document.getElementById('inpBucket2Years');

  const annualLivingExpense = inpExpense ? parseNum(inpExpense.value) : 360000;
  const monthlySsoPension = inpSso ? parseNum(inpSso.value) : 4125;
  const monthlyElderlyAllowance = inpElderly ? parseNum(inpElderly.value) : 600;
  const totalRetirementAssets = inpAssets ? parseNum(inpAssets.value) : 6000000;
  const bucket1Years = inpB1Y ? parseNum(inpB1Y.value) : 2;
  const bucket2Years = inpB2Y ? parseNum(inpB2Y.value) : 5;

  threeBucketState = {
    annualLivingExpense,
    monthlySsoPension,
    monthlyElderlyAllowance,
    totalRetirementAssets,
    bucket1Years,
    bucket2Years,
  };

  try {
    localStorage.setItem(THREE_BUCKET_STORAGE_KEY, JSON.stringify(threeBucketState));
  } catch (_e) {}

  const b1Display = document.getElementById('valBucket1YearsDisplay');
  const b2Display = document.getElementById('valBucket2YearsDisplay');
  if (b1Display) b1Display.textContent = `${bucket1Years} ${LANG === 'en' ? 'Yrs' : 'ปี'}`;
  if (b2Display) b2Display.textContent = `${bucket2Years} ${LANG === 'en' ? 'Yrs' : 'ปี'}`;

  if (
    typeof MoneyApp !== 'undefined' &&
    typeof MoneyApp.isEngineLoaded === 'function' &&
    !MoneyApp.isEngineLoaded('retirement-buckets')
  ) {
    MoneyApp.loadEngine('retirement-buckets')
      .then((ok) => {
        if (ok && typeof updateThreeBucketsCalculator === 'function') updateThreeBucketsCalculator();
      })
      .catch(() => {});
    return;
  }
  const calc = MoneyApp.calculateRetirementThreeBuckets({
    annualLivingExpense,
    monthlySsoPension,
    monthlyElderlyAllowance,
    totalRetirementAssets,
    bucket1Years,
    bucket2Years,
  });

  const badgeRunway = document.getElementById('badge-three-bucket-runway');
  if (badgeRunway) {
    if (calc.isUnderfunded) {
      badgeRunway.style.background = 'var(--warn-dim)';
      badgeRunway.style.color = 'var(--warn)';
      badgeRunway.style.borderColor = 'var(--warn)';
      badgeRunway.textContent =
        LANG === 'en'
          ? `⚠️ Shortfall -${formatMoney(calc.shortfallAmount)} THB`
          : `⚠️ ขาดเงินสำรอง -${formatMoney(calc.shortfallAmount)} บาท`;
    } else {
      badgeRunway.style.background = 'var(--ok-dim)';
      badgeRunway.style.color = 'var(--ok)';
      badgeRunway.style.borderColor = 'var(--ok)';
      badgeRunway.textContent =
        LANG === 'en'
          ? `🛡️ Bear-Market Buffer: ${calc.bearMarketRunwayYears} Yrs`
          : `🛡️ เกราะกันตลาดหมี ${calc.bearMarketRunwayYears} ปี`;
    }
  }

  const txtSummary = document.getElementById('txt-bucket-runway-summary');
  if (txtSummary) {
    txtSummary.textContent =
      LANG === 'en'
        ? `Defensive Cushion: ${calc.bearMarketRunwayYears} Years Protected`
        : `ถังป้องกันวิกฤตครอบคลุม ${calc.bearMarketRunwayYears} ปี`;
  }

  const barB1 = document.getElementById('bar-bucket-1');
  const barB2 = document.getElementById('bar-bucket-2');
  const barB3 = document.getElementById('bar-bucket-3');
  const total = calc.totalRetirementAssets || 1;
  const pct1 = Math.min(100, Math.round((calc.bucket1Target / total) * 1000) / 10);
  const pct2 = Math.min(100 - pct1, Math.round((calc.bucket2Target / total) * 1000) / 10);
  const pct3 = Math.max(0, Math.round((calc.bucket3Target / total) * 1000) / 10);

  if (barB1) barB1.style.width = `${pct1}%`;
  if (barB2) barB2.style.width = `${pct2}%`;
  if (barB3) barB3.style.width = `${pct3}%`;

  const legB1 = document.getElementById('leg-bucket-1');
  const legB2 = document.getElementById('leg-bucket-2');
  const legB3 = document.getElementById('leg-bucket-3');
  if (legB1) {
    legB1.textContent =
      LANG === 'en'
        ? `Bucket 1: Cash ${formatMoney(calc.bucket1Target)} THB (${pct1}%)`
        : `ถัง 1: เงินสด ${formatMoney(calc.bucket1Target)} บาท (${pct1}%)`;
  }
  if (legB2) {
    legB2.textContent =
      LANG === 'en'
        ? `Bucket 2: Bonds ${formatMoney(calc.bucket2Target)} THB (${pct2}%)`
        : `ถัง 2: ตราสารหนี้ ${formatMoney(calc.bucket2Target)} บาท (${pct2}%)`;
  }
  if (legB3) {
    legB3.textContent =
      LANG === 'en'
        ? `Bucket 3: Equities ${formatMoney(calc.bucket3Target)} THB (${pct3}%)`
        : `ถัง 3: หุ้นเติบโต ${formatMoney(calc.bucket3Target)} บาท (${pct3}%)`;
  }

  const valB1 = document.getElementById('val-card-b1');
  const valB2 = document.getElementById('val-card-b2');
  const valB3 = document.getElementById('val-card-b3');
  const valYield = document.getElementById('val-card-b-yield');
  const subYield = document.getElementById('sub-card-b-yield');

  if (valB1) valB1.textContent = `${formatMoney(calc.bucket1Target)} ${LANG === 'en' ? 'THB' : 'บาท'}`;
  if (valB2) valB2.textContent = `${formatMoney(calc.bucket2Target)} ${LANG === 'en' ? 'THB' : 'บาท'}`;
  if (valB3) valB3.textContent = `${formatMoney(calc.bucket3Target)} ${LANG === 'en' ? 'THB' : 'บาท'}`;
  if (valYield) valYield.textContent = `${formatMoney(calc.annualYieldCashFlow)} ${LANG === 'en' ? 'THB/yr' : 'บาท/ปี'}`;
  if (subYield) {
    subYield.textContent =
      LANG === 'en' ? `Blended Yield: ${calc.blendedYieldPct}% p.a.` : `ผลตอบแทนเฉลี่ย ${calc.blendedYieldPct}% ต่อปี`;
  }

  const adviceEl = document.getElementById('box-bucket-advice');
  if (adviceEl) {
    const ssoAnnual = calc.annualGuaranteedIncome;
    const netDraw = calc.netAnnualDrawdown;
    if (calc.isUnderfunded) {
      adviceEl.innerHTML =
        LANG === 'en'
          ? `⚠️ <strong>Asset Shortfall:</strong> Current retirement net worth (${formatMoney(totalRetirementAssets)} THB) is less than the required ${bucket1Years + bucket2Years}-year defensive cushion (${formatMoney(calc.defensiveNeeds)} THB). Recommended to boost savings or extend working years.`
          : `⚠️ <strong>สินทรัพย์ไม่เพียงพอ:</strong> ทรัพย์สินที่มี (${formatMoney(totalRetirementAssets)} บาท) ยังน้อยกว่าเงินสำรองฉุกเฉิน ${bucket1Years + bucket2Years} ปีที่จำเป็น (${formatMoney(calc.defensiveNeeds)} บาท) แนะนำให้เพิ่มการออมหรือพิจารณาทำงานต่อเพื่อสะสมเงิน`;
    } else {
      adviceEl.innerHTML =
        LANG === 'en'
          ? `💡 <strong>Resilience Strategy:</strong> Social Security and elderly allowances cover ${formatMoney(ssoAnnual)} THB/year (${calc.guaranteedIncomeCoveragePct}%), leaving net drawdown of ${formatMoney(netDraw)} THB/year. Your ${calc.bearMarketRunwayYears}-year defensive buffer shields you from needing to liquidate stocks during market downturns.`
          : `💡 <strong>กลยุทธ์ความยืดหยุ่น:</strong> บำนาญประกันสังคมและเบี้ยผู้สูงอายุช่วยลดภาระได้ปีละ ${formatMoney(ssoAnnual)} บาท (${calc.guaranteedIncomeCoveragePct}%) เหลือถอนเงินจากพอร์ตเพียงปีละ ${formatMoney(netDraw)} บาท ด้วยเกราะกำบัง ${calc.bearMarketRunwayYears} ปี ทำให้ไม่ต้องขายหุ้นตัดขาดทุนยามตลาดขาลง`;
    }
  }
}

window.syncThreeBucketsFromTools = syncThreeBucketsFromTools;
window.updateThreeBucketsCalculator = updateThreeBucketsCalculator;

// ── Phase 68: Child Education & Higher Learning Sinking Fund Planner ───────
const CHILD_EDU_STORAGE_KEY = 'moneySuperapp.childEducation.v1';
let childEducationState = {
  childAge: 3,
  targetAge: 18,
  educationTrack: 'thai_public',
  existingSavings: 0,
  tuitionInflationRate: 5.0,
  expectedReturn: 6.0,
};

function initChildEducationPlanner() {
  try {
    const raw = localStorage.getItem(CHILD_EDU_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        childEducationState = Object.assign({}, childEducationState, parsed);
      }
    }
  } catch (_e) {}

  const inpAge = document.getElementById('inpEduChildAge');
  const inpTarget = document.getElementById('inpEduTargetAge');
  const selTrack = document.getElementById('selEduTrack');
  const inpExist = document.getElementById('inpEduExistingSavings');
  const inpInf = document.getElementById('inpEduInflation');
  const inpRet = document.getElementById('inpEduReturn');

  if (inpAge) inpAge.value = childEducationState.childAge;
  if (inpTarget) inpTarget.value = childEducationState.targetAge;
  if (selTrack) selTrack.value = childEducationState.educationTrack;
  if (inpExist) inpExist.value = childEducationState.existingSavings;
  if (inpInf) inpInf.value = childEducationState.tuitionInflationRate;
  if (inpRet) inpRet.value = childEducationState.expectedReturn;
}

function onChildEducationParamChange() {
  updateChildEducationPlanner();
}

function onChildEducationTrackChange(val) {
  childEducationState.educationTrack = val || 'thai_public';
  updateChildEducationPlanner();
}

function updateChildEducationPlanner() {
  if (
    typeof MoneyApp !== 'undefined' &&
    typeof MoneyApp.isEngineLoaded === 'function' &&
    !MoneyApp.isEngineLoaded('stress-test')
  ) {
    MoneyApp.loadEngine('stress-test')
      .then((ok) => {
        if (ok) updateChildEducationPlanner();
      })
      .catch(() => {});
    return;
  }
  const inpAge = document.getElementById('inpEduChildAge');
  const inpTarget = document.getElementById('inpEduTargetAge');
  const selTrack = document.getElementById('selEduTrack');
  const inpExist = document.getElementById('inpEduExistingSavings');
  const inpInf = document.getElementById('inpEduInflation');
  const inpRet = document.getElementById('inpEduReturn');

  const childAge = inpAge ? parseNum(inpAge.value) : 3;
  const targetAge = inpTarget ? parseNum(inpTarget.value) : 18;
  const educationTrack = selTrack ? selTrack.value : 'thai_public';
  const existingSavings = inpExist ? parseNum(inpExist.value) : 0;
  const tuitionInflationRate = inpInf ? parseNum(inpInf.value) : 5.0;
  const expectedReturn = inpRet ? parseNum(inpRet.value) : 6.0;

  childEducationState = {
    childAge,
    targetAge,
    educationTrack,
    existingSavings,
    tuitionInflationRate,
    expectedReturn,
  };

  try {
    localStorage.setItem(CHILD_EDU_STORAGE_KEY, JSON.stringify(childEducationState));
  } catch (_e) {}

  const isEN = LANG === 'en';
  const calc = MoneyApp.calculateChildEducationFund({
    currentAge: childAge,
    targetAge: targetAge,
    educationTrack: educationTrack,
    existingEducationSavings: existingSavings,
    tuitionInflationRate: tuitionInflationRate,
    expectedInvestmentReturn: expectedReturn,
    degreeDurationYears: 4,
  });

  // Badge
  const badgeDca = document.getElementById('badge-edu-dca');
  if (badgeDca) {
    if (calc.netFundShortfall <= 0) {
      badgeDca.style.background = 'var(--ok-dim)';
      badgeDca.style.color = 'var(--ok)';
      badgeDca.style.borderColor = 'var(--ok)';
      badgeDca.textContent = isEN ? '🎉 Fully Funded' : '🎉 กองทุนพร้อมแล้ว';
    } else {
      badgeDca.style.background = 'var(--core-dim, rgba(37,99,235,0.12))';
      badgeDca.style.color = 'var(--core, #2563eb)';
      badgeDca.style.borderColor = 'var(--core, #2563eb)';
      badgeDca.textContent = isEN
        ? `DCA ${formatMoney(calc.monthlyDcaNeeded)}/mo`
        : `DCA ${formatMoney(calc.monthlyDcaNeeded)} บ./ด.`;
    }
  }

  // Tile 1: Future Total
  const valTotal = document.getElementById('val-edu-future-total');
  const subTotal = document.getElementById('sub-edu-future-total');
  if (valTotal) valTotal.textContent = `${formatMoney(calc.totalFutureTuitionNeeded)} ${unit}`;
  if (subTotal) {
    subTotal.textContent = isEN
      ? `Base ${formatMoney(calc.baseAnnualTuition)}/yr + ${calc.tuitionInflationRate}% inflation over ${calc.yearsToCollege} yrs`
      : `ฐาน ${formatMoney(calc.baseAnnualTuition)} บ./ปี + เงินเฟ้อ ${calc.tuitionInflationRate}% อีก ${calc.yearsToCollege} ปี`;
  }

  // Tile 2: Shortfall & Funded %
  const valShortfall = document.getElementById('val-edu-shortfall');
  const subFunded = document.getElementById('sub-edu-funded-pct');
  if (valShortfall) valShortfall.textContent = `${formatMoney(calc.netFundShortfall)} ${unit}`;
  if (subFunded) {
    subFunded.textContent = isEN
      ? `Funded: ${calc.fundedRatioPct}% (Future Value of Existing: ${formatMoney(calc.fvExistingSavings)} ${unit})`
      : `ความพร้อม: ${calc.fundedRatioPct}% (มูลค่าเงินเดิมทบต้น: ${formatMoney(calc.fvExistingSavings)} บาท)`;
  }

  // Tile 3: Monthly DCA Target
  const valDca = document.getElementById('val-edu-monthly-dca');
  const subDca = document.getElementById('sub-edu-dca-horizon');
  if (valDca) valDca.textContent = `${formatMoney(calc.monthlyDcaNeeded)} ${isEN ? 'THB / mo' : 'บาท / เดือน'}`;
  if (subDca) {
    const totalMonths = calc.yearsToCollege * 12;
    subDca.textContent = isEN
      ? `Invest continuously for ${totalMonths} months @ ${calc.expectedInvestmentReturn}% p.a.`
      : `สะสมต่อเนื่อง ${totalMonths} เดือน ที่ผลตอบแทน ${calc.expectedInvestmentReturn}% ต่อปี`;
  }

  // Advice
  const adviceEl = document.getElementById('txt-edu-advice');
  if (adviceEl) {
    if (calc.netFundShortfall <= 0) {
      adviceEl.innerHTML = isEN
        ? '🎉 <strong>Excellent:</strong> Your dedicated savings with compounding returns will comfortably cover expected university tuition!'
        : '🎉 <strong>ยอดเยี่ยมมาก:</strong> เงินออมที่คุณสะสมไว้ร่วมกับผลตอบแทนทบต้นจะเพียงพอครอบคลุมค่าเล่าเรียนในอนาคตได้อย่างสบายใจ';
    } else if (calc.yearsToCollege >= 10) {
      adviceEl.innerHTML = isEN
        ? `💡 <strong>Long Horizon (${calc.yearsToCollege} Years):</strong> You have a long runway. Compounding returns will fund a major portion of the goal if invested in a diversified growth portfolio.`
        : `💡 <strong>ระยะเวลาสะสมยาว (${calc.yearsToCollege} ปี):</strong> มีเวลาเตรียมตัวนาน พลังดอกเบี้ยทบต้นจะช่วยทำงานให้คุณได้มาก ควรจัดพอร์ตเติบโต (Core Portfolio) เพื่อสู้เงินเฟ้อ`;
    } else {
      adviceEl.innerHTML = isEN
        ? `⚠️ <strong>Approaching Horizon (${calc.yearsToCollege} Years):</strong> University is approaching soon. Gradually shift portfolio into defensive ballast (Bonds/MMF) to lock in gains.`
        : `⚠️ <strong>ใกล้ถึงวัยเรียน (${calc.yearsToCollege} ปี):</strong> เหลือเวลาเตรียมตัวน้อย ควรเริ่มปรับสัดส่วนเงินลงทุนเข้าสู่สินทรัพย์ปลอดภัย (ตราสารหนี้/กองทุนตลาดเงิน) เพื่อป้องกันความผันผวน`;
    }
  }
}

function bridgeEduDcaToBudget() {
  const calc = MoneyApp.calculateChildEducationFund({
    currentAge: childEducationState.childAge,
    targetAge: childEducationState.targetAge,
    educationTrack: childEducationState.educationTrack,
    existingEducationSavings: childEducationState.existingSavings,
    tuitionInflationRate: childEducationState.tuitionInflationRate,
    expectedInvestmentReturn: childEducationState.expectedReturn,
    degreeDurationYears: 4,
  });

  if (calc.monthlyDcaNeeded > 0) {
    try {
      localStorage.setItem('moneySuperapp.pendingBudget', String(calc.monthlyDcaNeeded));
    } catch (_e) {}
    if (window.parent && typeof window.parent.switchToTab === 'function') {
      window.parent.switchToTab('remaining');
    } else {
      const targetOrigin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
      window.parent.postMessage({ action: 'switchToTab', target: 'remaining' }, targetOrigin);
    }
  }
}

window.initChildEducationPlanner = initChildEducationPlanner;
window.onChildEducationParamChange = onChildEducationParamChange;
window.onChildEducationTrackChange = onChildEducationTrackChange;
window.updateChildEducationPlanner = updateChildEducationPlanner;
window.bridgeEduDcaToBudget = bridgeEduDcaToBudget;
