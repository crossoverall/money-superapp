const translations = {
  th: {
    title: 'วางแผนปลดหนี้ (Debt Payoff)',
    subtitle: 'เปรียบเทียบวิธี Snowball (หนี้เล็กก่อน) และ Avalanche (ดอกสูงก่อน) เพื่อปลดหนี้เร็วที่สุด',
    importSavings: 'ดึงเงินออมจากหน้าคงเหลือ',
    copyPlan: '📋 คัดลอกแผน',
    copied: '✓ คัดลอกแล้ว!',
    printPlan: '🖨️ พิมพ์',
    kpiTotalDebt: 'ยอดหนี้รวมทั้งหมด',
    kpiDebtFreeDate: 'วันปลดหนี้สำเร็จ',
    kpiTotalInterest: 'ดอกเบี้ยรวมที่ต้องจ่าย',
    kpiInterestSaved: 'ประหยัดดอกเบี้ยได้',
    kpiTotalPaid: 'รวมจ่ายทั้งหมด',
    kpiMonthsSaved: 'เร็วขึ้น',
    kpiMonthsToFree: 'เดือน',
    strategyTitle: 'กลยุทธ์การปลดหนี้ (Strategy)',
    extraPay: 'เงินจ่ายเพิ่มรายเดือน (Extra Payment)',
    unitMonthly: 'บาท/เดือน',
    debtListTitle: 'รายการหนี้สิน (Debt Accounts)',
    btnAddDebt: '+ เพิ่มรายการหนี้',
    tdTotalLabel: 'รวมทุกรายการ',
    compareTitle: 'เปรียบเทียบผลลัพธ์ (Comparison)',
    cmpAvMonths: 'ระยะเวลา:',
    cmpAvInterest: 'ดอกเบี้ยรวม:',
    cmpAvSaved: 'ประหยัดดอกเบี้ย vs ขั้นต่ำ:',
    cmpAvFirstWin: 'ปิดหนี้ก้อนแรก:',
    cmpSnMonths: 'ระยะเวลา:',
    cmpSnInterest: 'ดอกเบี้ยรวม:',
    cmpSnSaved: 'ประหยัดดอกเบี้ย vs ขั้นต่ำ:',
    cmpSnFirstWin: 'ปิดหนี้ก้อนแรก:',
    velTitle: '⏱️ ความเร็วในการปลดหนี้ (Payoff Velocity)',
    velBaseline: 'จ่ายขั้นต่ำเท่านั้น (Minimum Only)',
    velSnowball: 'Snowball (ยอดน้อยสุดก่อน)',
    velAvalanche: 'Avalanche (ดอกสูงสุดก่อน)',
    scheduleTitle: '📅 ดูตารางกำหนดการปลดหนี้ (Timeline & Schedule)',
    schedulePanelTitle: '📅 ตารางกำหนดการปลดหนี้ (Payoff Schedule)',
    resetLayout: 'จัดลำดับเดิม',
    thSchMonth: 'เดือนที่',
    thSchPayment: 'จ่ายรวม',
    thSchPrincipal: 'ตัดเงินต้น',
    thSchInterest: 'ดอกเบี้ย',
    thSchRemaining: 'คงเหลือ',
    btnResetDebts: 'รีเซ็ตค่าเริ่มต้น',
    avalancheExpl: '<strong>Avalanche Method:</strong> นำเงินส่วนเกินทั้งหมดไปโปะหนี้ที่มีอัตราดอกเบี้ยสูงสุด ช่วยประหยัดเงินได้มากที่สุด',
    snowballExpl: '<strong>Snowball Method:</strong> ชำระหนี้ที่ยอดน้อยที่สุดก่อน เพื่อสร้างกำลังใจและ momentum ในการปลดหนี้',
    stratAvSub: 'ดอกสูงสุดก่อน',
    stratSnSub: 'ยอดน้อยสุดก่อน',
    cmpAvSub: 'คุ้มค่าเงินที่สุด',
    cmpSnSub: 'สร้างกำลังใจ',
    avgRateLabel: 'ดอกเบี้ยเฉลี่ย',
    minPayLabel: 'ขั้นต่ำรวมต่อเดือน',
    colBalance: 'ยอดคงเหลือ',
    colRate: 'ดอกเบี้ย %',
    colMin: 'ขั้นต่ำ',
    rowItemsCount: 'รายการ',
    chartTitle: 'กราฟการลดลงของหนี้สิน (Payoff Trajectory)',
    legAvalanche: 'Avalanche (ดอกสูงสุดก่อน)',
    legSnowball: 'Snowball (ยอดน้อยสุดก่อน)',
    legMinOnly: 'จ่ายขั้นต่ำเท่านั้น (Minimum Only)',
    legMilestone: 'จุดปลดหนี้ (Milestone)',
    windfallTitle: '🎁 เงินก้อนโปะหนี้ครั้งเดียว (Lump-Sum / Bonus)',
    enableWindfall: 'เปิดใช้งาน',
    windfallAmt: 'จำนวนเงินก้อน (บาท)',
    windfallMonth: 'โปะในเดือนที่',
    legWindfall: 'โปะเงินก้อน (Windfall)',
    refinanceTitle: '🔄 จำลองรวมหนี้ & รีไฟแนนซ์ (Refinance Simulator)',
    enableRefinance: 'เปิดใช้งาน',
    currentRateRefinance: 'อัตราดอกเบี้ยเดิมเฉลี่ย:',
    refinanceRateLabel: 'ดอกเบี้ยใหม่ (% ต่อปี)',
    refinanceTermLabel: 'ระยะเวลาผ่อน (เดือน)',
    refinancePmtLabel: 'ค่างวดใหม่/เดือน',
    refinanceSavedLabel: 'ประหยัดดอกเบี้ย',
    refinanceReliefLabel: 'ภาระผ่อน/เดือน',
    refinanceBridgeHeading: '🚀 ส่งต่อผลลัพธ์ไปยังเครื่องมืออื่น (Cross-Tool Bridges):',
    btnBridgeRefinanceToBudget: '💰 บันทึกเงินประหยัดค่างวด (+{amount} บ./ด.) เข้าสู่งบประมาณ',
    btnBridgeRefinanceToRebalance: '📈 ส่งเงินประหยัดค่างวด (+{amount} บ./ด.) ไปจัดพอร์ตลงทุน DCA',
    btnBridgeRefinanceExpenseToBudget: '⚠️ ส่งภาระผ่อนเพิ่ม (+{amount} บ./ด.) ไปบันทึกในงบประมาณ',
    milestoneRoadTitle: '🛣️ แผนที่สู่เสรีภาพทางการเงิน (Payoff Milestone Road)',
    prepayTitle: '🏡 จำลองโปะหนี้บ้าน & สินเชื่อ (Mortgage & Loan Prepayment)',
    enablePrepay: 'เปิดใช้งาน',
    prepayPrincipal: 'ยอดเงินกู้คงเหลือ (บาท)',
    prepayRate: 'อัตราดอกเบี้ย (% ต่อปี)',
    prepayTerm: 'ระยะเวลาผ่อนที่เหลือ (เดือน)',
    prepayExtra: 'โปะเพิ่มต่อเดือน (บาท)',
    prepayLump: 'โปะเงินก้อนพิเศษ (บาท)',
    prepayStrategyTitle: '🎯 เลือกกลยุทธ์การโปะ (Prepayment Strategy):',
    stratReduceTerm: 'ย่นระยะเวลาผ่อน (Reduce Term — ประหยัดดอกเบี้ยสูงสุด)',
    stratReducePmt: 'ลดค่างวดรายเดือน (Reduce Payment — ผ่อนเบาลง)',
    resPrepayHorizon: 'ระยะเวลาผ่อนใหม่',
    resPrepaySaved: 'ประหยัดดอกเบี้ย',
    resPrepayPmt: 'ค่างวดต่อเดือน',
    carLoanTitle: '🚗 เปรียบเทียบดอกเบี้ยคงที่ vs ลดต้นลดดอก สินเชื่อรถยนต์ (Car Loan Flat vs Effective Rate)',
    enableCarLoan: 'เปิดใช้งาน',
    carAmount: 'ยอดจัดสินเชื่อรถยนต์ (บาท)',
    carFlatRate: 'ดอกเบี้ยคงที่ Flat Rate (% ต่อปี)',
    carTerm: 'ระยะเวลาผ่อน (เดือน)',
    resCarApr: 'อัตราดอกเบี้ยแท้จริง (Effective APR)',
    resCarPmt: 'ค่างวดต่อเดือน (รวม VAT 7%)',
    resCarInterest: 'ดอกเบี้ยรวมตลอดสัญญา',
    btnSaveToDrive: 'บันทึกไปยัง Google Drive',
    driveModalTitle: 'บันทึกข้อมูลไปยัง Google Drive',
    driveModalSub: 'ส่งออกข้อมูลไปยัง Google Drive เพื่อเปิดใน Google Sheets หรือเก็บบันทึกประวัติ',
    driveFormatLabel: 'เลือกรูปแบบไฟล์ที่ต้องการส่งออก:',
    driveFormatCsv: 'CSV (เหมาะสำหรับ Google Sheets / วิเคราะห์ข้อมูล)',
    driveFormatPdf: 'PDF (เหมาะสำหรับพิมพ์ / บันทึกเอกสารสรุป)',
    btnDriveShareOrSave: 'แชร์ / บันทึกไฟล์',
    btnOpenDrive: 'เปิด Google Drive',
    btnOpenSheets: 'เปิด Google Sheets',
    driveGuide:
      '💡 เคล็ดลับ: เมื่อเลือก CSV ระบบจะเตรียมไฟล์ที่พร้อมเปิดด้วย Google Sheets ได้ทันที หากเปิดบนมือถือสามารถกดบันทึกลง Google Drive ได้โดยตรง',
    chartModeDual: 'เปรียบเทียบทั้งคู่',
    chartModeAvalanche: '⚡ Avalanche',
    chartModeSnowball: '⛄ Snowball',
    chartTooltipBalance: 'คงเหลือ',
    chartTooltipSaved: 'ประหยัดดอกเบี้ย',
  },
  en: {
    title: 'Debt Payoff Calculator',
    subtitle: 'Compare Snowball and Avalanche to become debt-free fastest',
    importSavings: 'Import Savings',
    copyPlan: '📋 Copy Plan',
    copied: '✓ Copied!',
    printPlan: '🖨️ Print',
    kpiTotalDebt: 'Total Debt Balance',
    kpiDebtFreeDate: 'Debt-Free Date',
    kpiTotalInterest: 'Total Interest Payable',
    kpiInterestSaved: 'Interest Saved',
    kpiTotalPaid: 'Total Repayment',
    kpiMonthsSaved: 'Faster by',
    kpiMonthsToFree: 'months',
    strategyTitle: 'Payoff Strategy',
    extraPay: 'Extra Monthly Payment',
    unitMonthly: 'THB/month',
    debtListTitle: 'Your Debt Accounts',
    btnAddDebt: '+ Add Debt Account',
    tdTotalLabel: 'Total',
    compareTitle: 'Strategy Comparison',
    cmpAvMonths: 'Timeline:',
    cmpAvInterest: 'Total Interest:',
    cmpAvSaved: 'Saved vs Minimum:',
    cmpAvFirstWin: 'First Debt Knockout:',
    cmpSnMonths: 'Timeline:',
    cmpSnInterest: 'Total Interest:',
    cmpSnSaved: 'Saved vs Minimum:',
    cmpSnFirstWin: 'First Debt Knockout:',
    velTitle: '⏱️ Payoff Velocity & Timeline Comparison',
    velBaseline: 'Minimum Payment Only',
    velSnowball: 'Snowball (Lowest Balance First)',
    velAvalanche: 'Avalanche (Highest APR First)',
    scheduleTitle: '📅 View Payoff Timeline & Schedule',
    thSchMonth: 'Month',
    thSchPayment: 'Total Paid',
    thSchPrincipal: 'Principal',
    thSchInterest: 'Interest',
    thSchRemaining: 'Remaining',
    btnResetDebts: 'Reset to Defaults',
    avalancheExpl:
      '<strong>Avalanche Method:</strong> Put all extra cash towards the debt with the highest interest rate. Mathematically saves the most money.',
    snowballExpl:
      '<strong>Snowball Method:</strong> Pay off the smallest balance first to build momentum and psychological wins.',
    stratAvSub: 'Highest Rate First',
    stratSnSub: 'Smallest Bal First',
    cmpAvSub: 'Mathematically Optimal',
    cmpSnSub: 'Psychological Wins',
    avgRateLabel: 'Avg Interest',
    minPayLabel: 'Total Min Payment',
    colBalance: 'Balance',
    colRate: 'Interest %',
    colMin: 'Min Pay',
    rowItemsCount: 'Accounts',
    chartTitle: 'Debt Payoff Trajectory',
    legAvalanche: 'Avalanche (Highest Rate First)',
    legSnowball: 'Snowball (Smallest Bal First)',
    legMinOnly: 'Minimum Payment Only',
    legMilestone: 'Debt-Free Milestone',
    windfallTitle: '🎁 One-Time Lump-Sum / Bonus Payoff',
    enableWindfall: 'Enable',
    windfallAmt: 'Lump-Sum Amount (THB)',
    windfallMonth: 'Inject in Month #',
    legWindfall: 'Lump-Sum (Windfall)',
    refinanceTitle: '🔄 Debt Consolidation & Refinance Simulator',
    enableRefinance: 'Enable',
    currentRateRefinance: 'Current Weighted APR:',
    refinanceRateLabel: 'New Interest APR (%)',
    refinanceTermLabel: 'Loan Term (Months)',
    refinancePmtLabel: 'New Payment / Mo',
    refinanceSavedLabel: 'Interest Saved',
    refinanceReliefLabel: 'Monthly Cash Flow',
    refinanceBridgeHeading: '🚀 Next Steps via Cross-Tool Bridges:',
    btnBridgeRefinanceToBudget: '💰 Send monthly savings (+{amount} /mo) to Budget',
    btnBridgeRefinanceToRebalance: '📈 Send monthly savings (+{amount} /mo) to DCA Rebalancing',
    btnBridgeRefinanceExpenseToBudget: '⚠️ Send extra monthly payment (+{amount} /mo) to Budget',
    milestoneRoadTitle: '🛣️ Payoff Milestone Road & Financial Freedom',
    prepayTitle: '🏡 Mortgage & Loan Prepayment Engine',
    enablePrepay: 'Enable',
    prepayPrincipal: 'Remaining Principal (THB)',
    prepayRate: 'Interest Rate (% APR)',
    prepayTerm: 'Remaining Term (Months)',
    prepayExtra: 'Extra Monthly Payment (THB)',
    prepayLump: 'One-Time Lump Sum (THB)',
    prepayStrategyTitle: '🎯 Choose Prepayment Strategy:',
    stratReduceTerm: 'Reduce Loan Term (Maximum Interest Saved)',
    stratReducePmt: 'Reduce Monthly Payment (Cash Flow Relief)',
    resPrepayHorizon: 'New Payoff Horizon',
    resPrepaySaved: 'Interest Saved',
    resPrepayPmt: 'New Monthly Payment',
    carLoanTitle: '🚗 Car Loan Flat vs Effective Rate Comparator',
    enableCarLoan: 'Enable',
    carAmount: 'Car Loan Principal (THB)',
    carFlatRate: 'Flat Interest Rate (% per year)',
    carTerm: 'Repayment Term (Months)',
    resCarApr: 'True Effective APR',
    resCarPmt: 'Monthly Payment (incl. 7% VAT)',
    resCarInterest: 'Total Interest Paid',
    schedulePanelTitle: '📅 Payoff Schedule & Timeline',
    resetLayout: 'Reset Layout',
    btnSaveToDrive: 'Save to Google Drive',
    driveModalTitle: 'Save to Google Drive',
    driveModalSub: 'Export dossier records to Google Drive for Google Sheets or archival',
    driveFormatLabel: 'Select Export Format:',
    driveFormatCsv: 'CSV (Best for Google Sheets / spreadsheet analysis)',
    driveFormatPdf: 'PDF (Best for print / dossier statement summary)',
    btnDriveShareOrSave: 'Share / Save File',
    btnOpenDrive: 'Open Google Drive',
    btnOpenSheets: 'Open Google Sheets',
    driveGuide:
      '💡 Tip: When exporting as CSV, the file is ready for Google Sheets. On mobile devices, you can tap to upload directly to Google Drive via native share.',
    chartModeDual: 'Compare Both',
    chartModeAvalanche: '⚡ Avalanche',
    chartModeSnowball: '⛄ Snowball',
    chartTooltipBalance: 'Balance',
    chartTooltipSaved: 'Interest Saved',
  },
};

if (typeof window !== 'undefined' && window.MoneyApp?.I18n) {
  window.MoneyApp.I18n.register('th', translations.th);
  window.MoneyApp.I18n.register('en', translations.en);
  window.MoneyApp.I18n.setLanguage(LANG);
  window.MoneyApp.I18n.applyLocalization(document, LANG);
}

if (LANG === 'en') {
  const t = translations.en;
  document.title = 'Debt Payoff Calculator — Money Superapp';

  const map = {
    'txt-title': t.title,
    'lbl-subtitle': t.subtitle,
    'lbl-import-savings': t.importSavings,
    'lbl-copy-plan': t.copyPlan,
    'lbl-print-plan': t.printPlan,
    lblResetDebtLayout: t.resetLayout,
    txtScheduleTitle: t.schedulePanelTitle,
    'lbl-kpi-total-debt': t.kpiTotalDebt,
    'lbl-kpi-debtfree-date': t.kpiDebtFreeDate,
    'lbl-kpi-total-interest': t.kpiTotalInterest,
    'lbl-kpi-interest-saved': t.kpiInterestSaved,
    'lbl-strategy-title': t.strategyTitle,
    'lbl-extra-pay': t.extraPay,
    'lbl-unit-monthly': t.unitMonthly,
    'lbl-windfall-title': t.windfallTitle,
    'lbl-enable-windfall': t.enableWindfall,
    'lbl-windfall-amt': t.windfallAmt,
    'lbl-windfall-month': t.windfallMonth,
    'lbl-debt-list-title': t.debtListTitle,
    'lbl-btn-add-debt': t.btnAddDebt,
    'td-total-label': t.tdTotalLabel,
    'lbl-compare-title': t.compareTitle,
    'lbl-vel-title': t.velTitle,
    'lbl-vel-baseline': t.velBaseline,
    'lbl-vel-snowball': t.velSnowball,
    'lbl-vel-avalanche': t.velAvalanche,
    'lbl-cmp-av-months': t.cmpAvMonths,
    'lbl-cmp-av-interest': t.cmpAvInterest,
    'lbl-cmp-av-saved': t.cmpAvSaved,
    'lbl-cmp-av-firstwin': t.cmpAvFirstWin,
    'lbl-cmp-sn-months': t.cmpSnMonths,
    'lbl-cmp-sn-interest': t.cmpSnInterest,
    'lbl-cmp-sn-saved': t.cmpSnSaved,
    'lbl-cmp-sn-firstwin': t.cmpSnFirstWin,
    'lbl-schedule-title': t.scheduleTitle,
    'th-sch-month': t.thSchMonth,
    'th-sch-payment': t.thSchPayment,
    'th-sch-principal': t.thSchPrincipal,
    'th-sch-interest': t.thSchInterest,
    'th-sch-remaining': t.thSchRemaining,
    'btn-reset-debts': t.btnResetDebts,
    'strat-av-sub': t.stratAvSub,
    'strat-sn-sub': t.stratSnSub,
    'cmp-av-sub': t.cmpAvSub,
    'cmp-sn-sub': t.cmpSnSub,
    'lbl-avg-rate': t.avgRateLabel,
    'lbl-min-pay': t.minPayLabel,
    'lbl-chart-title': t.chartTitle,
    'lbl-leg-avalanche': t.legAvalanche,
    'lbl-leg-snowball': t.legSnowball,
    'lbl-leg-min': t.legMinOnly,
    'lbl-leg-milestone': t.legMilestone,
    'lbl-leg-windfall': t.legWindfall,
    'lbl-refinance-title': t.refinanceTitle,
    'lbl-enable-refinance': t.enableRefinance,
    'lbl-current-rate-refinance': t.currentRateRefinance,
    'lbl-refinance-rate': t.refinanceRateLabel,
    'lbl-refinance-term': t.refinanceTermLabel,
    'lbl-refinance-pmt': t.refinancePmtLabel,
    'lbl-refinance-interest-saved': t.refinanceSavedLabel,
    'lbl-refinance-cashflow-relief': t.refinanceReliefLabel,
    'lbl-refinance-bridge-heading': t.refinanceBridgeHeading,
    'lbl-milestone-road-title': t.milestoneRoadTitle,
    'lbl-print-debt-doc-sub': 'Debt Payoff Strategy & Freedom Horizon Simulation',
    'btn-wf-preset-1': '20K (Mo 1)',
    'btn-wf-preset-2': '50K (Mo 3)',
    'btn-wf-preset-3': '100K (Mo 6)',
    'btn-wf-preset-4': '200K (Mo 12)',
    'btn-refi-12': '12 Mo (1 Yr)',
    'btn-refi-24': '24 Mo (2 Yrs)',
    'btn-refi-36': '36 Mo (3 Yrs)',
    'btn-refi-48': '48 Mo (4 Yrs)',
    'btn-refi-60': '60 Mo (5 Yrs)',
    'lbl-prepay-title': t.prepayTitle,
    'lbl-enable-prepay': t.enablePrepay,
    'lbl-prepay-principal': t.prepayPrincipal,
    'lbl-prepay-rate': t.prepayRate,
    'lbl-prepay-term': t.prepayTerm,
    'lbl-prepay-extra': t.prepayExtra,
    'lbl-prepay-lump': t.prepayLump,
    'lbl-prepay-strategy-title': t.prepayStrategyTitle,
    'lbl-strat-reduce-term': t.stratReduceTerm,
    'lbl-strat-reduce-pmt': t.stratReducePmt,
    'lbl-res-prepay-horizon': t.resPrepayHorizon,
    'lbl-res-prepay-saved': t.resPrepaySaved,
    'lbl-res-prepay-pmt': t.resPrepayPmt,
    'lbl-car-loan-title': t.carLoanTitle,
    'lbl-enable-car-loan': t.enableCarLoan,
    'lbl-car-amount': t.carAmount,
    'lbl-car-flat-rate': t.carFlatRate,
    'lbl-car-term': t.carTerm,
    'lbl-res-car-apr': t.resCarApr,
    'lbl-res-car-pmt': t.resCarPmt,
    'lbl-res-car-interest': t.resCarInterest,
    bridgeAlertText: '✓ Imported successfully',
    windfallBridgeAlertText: 'Tax refund windfall imported for debt payoff!',
    lblBridgeRefinanceToBudget: '💰 Record payment savings into Budget',
    lblBridgeRefinanceToRebalance: '📈 Send payment savings to DCA Portfolio',
    lblBridgeRefinanceExpenseToBudget: '⚠️ Send increased payment to Budget',
    valCarMultiplier: '~1.9x higher than Flat Rate',
    btnChartModeDual: t.chartModeDual,
    btnChartModeAvalanche: t.chartModeAvalanche,
    btnChartModeSnowball: t.chartModeSnowball,
  };
  for (let id in map) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = map[id];
  }
}

const STORAGE_KEY = 'moneySuperapp.debtCalculator.state.v1';

const defaultState = {
  strategy: 'avalanche',
  chartMode: 'dual',
  extraPayment: 5000,
  windfallEnabled: false,
  windfallAmount: 50000,
  windfallMonth: 1,
  refinanceEnabled: false,
  refinanceRate: 9.9,
  refinanceTerm: 36,
  prepayEnabled: false,
  prepayPrincipal: 3000000,
  prepayRate: 5.0,
  prepayTerm: 360,
  prepayExtraMonthly: 5000,
  prepayLumpSum: 0,
  prepayStrategy: 'reduce_term',
  carLoanEnabled: false,
  carLoanAmount: 600000,
  carFlatRate: 2.5,
  carLoanTerm: 48,
  debts: [
    { id: 1, name: LANG === 'en' ? 'Credit Card A' : 'บัตรเครดิต KBank', balance: 45000, rate: 16, minPayment: 2500 },
    { id: 2, name: LANG === 'en' ? 'Personal Loan' : 'สินเชื่อส่วนบุคคล', balance: 120000, rate: 18, minPayment: 4200 },
    { id: 3, name: LANG === 'en' ? 'Auto Loan' : 'ผ่อนรถยนต์', balance: 280000, rate: 4.5, minPayment: 7800 },
  ],
};

let state = JSON.parse(JSON.stringify(defaultState));

function syncWindfallInputs() {
  const chk = document.getElementById('chkEnableWindfall');
  const amt = document.getElementById('txtWindfallAmount');
  const m = document.getElementById('txtWindfallMonth');
  const box = document.getElementById('windfallInputsContainer');
  if (chk) chk.checked = Boolean(state.windfallEnabled);
  if (amt) amt.value = state.windfallAmount ?? 50000;
  if (m) m.value = state.windfallMonth ?? 1;
  if (box) box.style.display = state.windfallEnabled ? 'block' : 'none';
}

function syncRefinanceInputs() {
  const chk = document.getElementById('chkEnableRefinance');
  const rate = document.getElementById('txtRefinanceRate');
  const term = document.getElementById('txtRefinanceTerm');
  const box = document.getElementById('refinanceInputsContainer');
  if (chk) chk.checked = Boolean(state.refinanceEnabled);
  if (rate) rate.value = state.refinanceRate ?? 9.9;
  if (term) term.value = state.refinanceTerm ?? 36;
  if (box) box.style.display = state.refinanceEnabled ? 'block' : 'none';
}

function syncPrepayInputs() {
  const chk = document.getElementById('chkEnablePrepay');
  const p = document.getElementById('txtPrepayPrincipal');
  const r = document.getElementById('txtPrepayRate');
  const t = document.getElementById('txtPrepayTerm');
  const em = document.getElementById('txtPrepayExtraMonthly');
  const ls = document.getElementById('txtPrepayLumpSum');
  const box = document.getElementById('prepayInputsContainer');
  const stratTerm = document.getElementById('stratReduceTerm');
  const stratPmt = document.getElementById('stratReducePmt');

  if (chk) chk.checked = Boolean(state.prepayEnabled);
  if (p) p.value = state.prepayPrincipal ?? 3000000;
  if (r) r.value = state.prepayRate ?? 5.0;
  if (t) t.value = state.prepayTerm ?? 360;
  if (em) em.value = state.prepayExtraMonthly ?? 5000;
  if (ls) ls.value = state.prepayLumpSum ?? 0;
  if (stratTerm && stratPmt) {
    if (state.prepayStrategy === 'reduce_payment') {
      stratPmt.checked = true;
    } else {
      stratTerm.checked = true;
    }
  }
  if (box) box.style.display = state.prepayEnabled ? 'block' : 'none';
}

function syncCarLoanInputs() {
  const chk = document.getElementById('chkEnableCarLoan');
  const amt = document.getElementById('txtCarLoanAmount');
  const rate = document.getElementById('txtCarFlatRate');
  const term = document.getElementById('txtCarLoanTerm');
  const box = document.getElementById('carLoanInputsContainer');
  if (chk) chk.checked = Boolean(state.carLoanEnabled);
  if (amt) amt.value = state.carLoanAmount ?? 600000;
  if (rate) rate.value = state.carFlatRate ?? 2.5;
  if (term) term.value = state.carLoanTerm ?? 48;
  if (box) box.style.display = state.carLoanEnabled ? 'block' : 'none';
}

const undoMgr = MoneyApp.createUndoManager({
  maxDepth: 15,
  enableShortcuts: true,
  onUndo: (previousState) => {
    state = JSON.parse(JSON.stringify(previousState));
    document.getElementById('txtExtraPayment').value = state.extraPayment;
    syncWindfallInputs();
    syncRefinanceInputs();
    syncPrepayInputs();
    syncCarLoanInputs();
    renderTable();
    setStrategy(state.strategy);
    computePrepay();
    computeCarLoan();
    saveState();
    updateUndoUI();
  },
});

function updateUndoUI() {
  const btnUndo = document.getElementById('btn-undo-debt');
  if (btnUndo) {
    btnUndo.style.display = undoMgr.canUndo() ? 'inline-flex' : 'none';
  }
}

function undoDebtChange() {
  undoMgr.undo();
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_e) {}
}

function loadState() {
  const parsed = MoneyApp.safeJsonParse(STORAGE_KEY, null);
  if (parsed && Array.isArray(parsed.debts)) {
    state = Object.assign({}, defaultState, parsed);
  }
}

function onToggleWindfall(checked) {
  state.windfallEnabled = checked;
  syncWindfallInputs();
  saveState();
  computePayoff();
}

function onWindfallChange() {
  const amt = Math.max(0, parseNum(document.getElementById('txtWindfallAmount').value));
  const m = Math.max(1, parseNum(document.getElementById('txtWindfallMonth').value));
  state.windfallAmount = amt;
  state.windfallMonth = m;
  saveState();
  computePayoff();
}

function onToggleRefinance(checked) {
  undoMgr.push(state);
  state.refinanceEnabled = checked;
  syncRefinanceInputs();
  saveState();
  computePayoff();
  updateUndoUI();
}

function onRefinanceChange() {
  const rate = Math.max(0, Math.min(36, parseNum(document.getElementById('txtRefinanceRate').value)));
  const term = Math.max(1, Math.min(120, parseNum(document.getElementById('txtRefinanceTerm').value)));
  state.refinanceRate = rate;
  state.refinanceTerm = term;
  saveState();
  computePayoff();
}

function setRefinanceTerm(term) {
  undoMgr.push(state);
  state.refinanceTerm = term;
  const input = document.getElementById('txtRefinanceTerm');
  if (input) input.value = term;
  saveState();
  computePayoff();
  updateUndoUI();
}

function setWindfallPreset(amount, month) {
  state.windfallAmount = amount;
  state.windfallMonth = month;
  syncWindfallInputs();
  saveState();
  computePayoff();
}

function setStrategy(strat) {
  state.strategy = strat;
  const btnAv = document.getElementById('btn-strat-avalanche');
  const btnSn = document.getElementById('btn-strat-snowball');
  if (btnAv) {
    btnAv.classList.toggle('active', strat === 'avalanche');
    btnAv.setAttribute('aria-selected', strat === 'avalanche' ? 'true' : 'false');
  }
  if (btnSn) {
    btnSn.classList.toggle('active', strat === 'snowball');
    btnSn.setAttribute('aria-selected', strat === 'snowball' ? 'true' : 'false');
  }
  const explEl = document.getElementById('strategy-explanation');
  const t = translations[LANG] || translations.th;
  explEl.innerHTML = strat === 'avalanche' ? t.avalancheExpl : t.snowballExpl;
  computePayoff();
  saveState();
}

function setDebtChartMode(mode) {
  const validModes = ['dual', 'avalanche', 'snowball'];
  const newMode = validModes.includes(mode) ? mode : 'dual';
  state.chartMode = newMode;
  saveState();

  const btnDual = document.getElementById('btnChartModeDual');
  const btnAv = document.getElementById('btnChartModeAvalanche');
  const btnSn = document.getElementById('btnChartModeSnowball');
  if (btnDual) btnDual.classList.toggle('active', newMode === 'dual');
  if (btnAv) btnAv.classList.toggle('active', newMode === 'avalanche');
  if (btnSn) btnSn.classList.toggle('active', newMode === 'snowball');

  computePayoff();
}

function toggleDebtChartMode(mode) {
  setDebtChartMode(state.chartMode === mode ? 'dual' : mode);
}
window.setDebtChartMode = setDebtChartMode;

function onExtraPaymentChange(val) {
  state.extraPayment = Math.max(0, parseNum(val));
  computePayoff();
  saveState();
}

function addDebtRow() {
  undoMgr.push(state);
  const newId = Date.now();
  state.debts.push({
    id: newId,
    name: (LANG === 'en' ? 'Debt Account ' : 'หนี้สิน ') + (state.debts.length + 1),
    balance: 30000,
    rate: 15,
    minPayment: 1500,
  });
  renderTable();
  computePayoff();
  saveState();
  updateUndoUI();
  const row = document.getElementById(`debt-row-${newId}`);
  if (row) {
    const nameInput = row.querySelector('.name-input');
    if (nameInput) {
      nameInput.focus();
      nameInput.select();
    }
  }
}

function removeDebtRow(id) {
  undoMgr.push(state);
  state.debts = state.debts.filter((d) => d.id !== id);
  renderTable();
  computePayoff();
  saveState();
  updateUndoUI();
}

function onDebtChange(id, field, value) {
  const debt = state.debts.find((d) => d.id === id);
  if (!debt) return;
  if (field === 'name') {
    debt.name = value;
  } else {
    debt[field] = parseNum(value);
  }
  computePayoff();
  saveState();
}

const SCHEDULE_WINDOW_SIZE = 24;
let showFullSchedule = false;

function renderTable() {
  const tbody = document.getElementById('debtTableBody');
  tbody.innerHTML = '';

  const t = translations[LANG] || translations.th;

  // Order calculation based on strategy
  const sorted = [...state.debts].sort((a, b) => {
    if (state.strategy === 'snowball') return a.balance - b.balance;
    return b.rate - a.rate;
  });

  state.debts.forEach((debt) => {
    const orderIndex = sorted.findIndex((s) => s.id === debt.id) + 1;

    const tr = document.createElement('div');
    tr.className = 'entry-row';
    tr.id = `debt-row-${debt.id}`;
    tr.innerHTML = `
                <div style="display:flex; width:100%; align-items:center; gap:8px;">
                    <span id="debt-badge-${debt.id}" style="font-size:10px; font-weight:700; color:#fff; padding:2px 6px; border-radius:10px; ${orderIndex === 1 ? 'background:var(--ok);' : 'background:var(--ink-faint);'}">#${orderIndex}</span>
                    <input type="text" value="${escapeHtml(debt.name)}" data-on-input="onDebtChange(${debt.id}, 'name', this.value)" class="name-input">
                    <button data-on-click="removeDebtRow(${debt.id})" class="remove-btn" title="${LANG === 'en' ? 'Delete' : 'ลบ'}">&times;</button>
                </div>
                <div class="val-group" style="flex-basis:100%;">
                    <label>${t.colBalance}</label>
                    <input type="number" value="${debt.balance}" step="1000" min="0" inputmode="decimal" data-on-input="onDebtChange(${debt.id}, 'balance', this.value)" class="value-input">
                </div>
                <div class="val-group">
                    <label>${t.colRate}</label>
                    <input type="number" value="${debt.rate}" step="0.1" min="0" inputmode="decimal" data-on-input="onDebtChange(${debt.id}, 'rate', this.value)" class="value-input" style="color:var(--warn);">
                </div>
                <div class="val-group">
                    <label>${t.colMin}</label>
                    <input type="number" value="${debt.minPayment}" step="100" min="0" inputmode="decimal" data-on-input="onDebtChange(${debt.id}, 'minPayment', this.value)" class="value-input" style="color:var(--blue);">
                </div>
            `;
    tbody.appendChild(tr);
  });
}

function updateOrderBadges() {
  const sorted = [...state.debts].sort((a, b) => {
    if (state.strategy === 'snowball') return a.balance - b.balance;
    return b.rate - a.rate;
  });

  state.debts.forEach((debt) => {
    const orderIndex = sorted.findIndex((s) => s.id === debt.id) + 1;
    const badge = document.getElementById(`debt-badge-${debt.id}`);
    if (badge) {
      badge.textContent = `#${orderIndex}`;
      badge.style.background = orderIndex === 1 ? 'var(--ok)' : 'var(--ink-faint)';
    }
  });
}

/**
 * Run simulation for a given debt list, extra monthly payment, and strategy
 */
function simulate(debtsList, extra, strategy, windfall = null) {
  let debts = debtsList
    .map((d) => ({
      id: d.id,
      name: d.name,
      balance: parseNum(d.balance),
      rate: parseNum(d.rate),
      minPayment: parseNum(d.minPayment),
      initialBalance: parseNum(d.balance),
      paidOffMonth: null,
    }))
    .filter((d) => d.balance > 0);

  if (debts.length === 0) {
    return { months: 0, totalInterest: 0, totalPaid: 0, schedule: [], payoffOrder: [], trajectory: [] };
  }

  let months = 0;
  let totalInterest = 0;
  let totalPaid = 0;
  const schedule = [];
  const payoffOrder = [];
  const initialTotal = debts.reduce((sum, d) => sum + d.initialBalance, 0);
  const trajectory = [{ month: 0, balance: initialTotal }];

  const wfAmount = windfall && typeof windfall.amount === 'number' && windfall.amount > 0 ? windfall.amount : 0;
  const wfMonth =
    windfall && typeof windfall.month === 'number' && windfall.month >= 1 ? Math.floor(windfall.month) : 1;

  const MAX_MONTHS = 360; // 30 years safety limit

  while (debts.some((d) => d.balance > 0.01) && months < MAX_MONTHS) {
    months++;
    let monthInterest = 0;
    let monthPayment = 0;
    let monthPrincipal = 0;

    // 1. Accrue interest
    debts.forEach((d) => {
      if (d.balance > 0) {
        const interest = d.balance * (d.rate / 100 / 12);
        d.balance += interest;
        monthInterest += interest;
        totalInterest += interest;
      }
    });

    // 2. Pay minimums
    let totalAvailableBudget = extra;
    if (wfAmount > 0 && months === wfMonth) {
      totalAvailableBudget += wfAmount;
    }

    debts.forEach((d) => {
      if (d.balance > 0) {
        const pay = Math.min(d.balance, d.minPayment);
        d.balance -= pay;
        monthPayment += pay;
        monthPrincipal += pay - (d.balance === 0 ? 0 : 0);
      } else {
        // Rollover minimum payment from already paid-off debt!
        totalAvailableBudget += d.minPayment;
      }
    });

    // 3. Allocate extra budget according to strategy
    let activeDebts = debts.filter((d) => d.balance > 0.01);
    activeDebts.sort((a, b) => {
      if (strategy === 'snowball') return a.balance - b.balance;
      return b.rate - a.rate;
    });

    for (let target of activeDebts) {
      if (totalAvailableBudget <= 0.01) break;
      const extraPay = Math.min(target.balance, totalAvailableBudget);
      target.balance -= extraPay;
      monthPayment += extraPay;
      totalAvailableBudget -= extraPay;

      if (target.balance <= 0.01 && target.paidOffMonth === null) {
        target.paidOffMonth = months;
        payoffOrder.push({ name: target.name, month: months });
      }
    }

    // Check if remaining active debts got paid off in step 2
    debts.forEach((d) => {
      if (d.balance <= 0.01 && d.paidOffMonth === null) {
        d.paidOffMonth = months;
        payoffOrder.push({ name: d.name, month: months });
      }
    });

    const remainingBalance = debts.reduce((sum, d) => sum + Math.max(0, d.balance), 0);
    totalPaid += monthPayment;
    trajectory.push({ month: months, balance: Math.max(0, remainingBalance) });

    if (months <= 60 || remainingBalance <= 0 || months % 6 === 0) {
      schedule.push({
        month: months,
        payment: monthPayment,
        interest: monthInterest,
        principal: monthPayment - monthInterest,
        remaining: remainingBalance,
      });
    }
  }

  return { months, totalInterest, totalPaid, schedule, payoffOrder, trajectory };
}

const MONTH_NAMES_TH = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];
const MONTH_NAMES_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function computePayoff() {
  const debts = state.debts;
  const totalDebt = debts.reduce((sum, d) => sum + parseNum(d.balance), 0);
  const totalMin = debts.reduce((sum, d) => sum + parseNum(d.minPayment), 0);
  const avgRate =
    totalDebt > 0 ? debts.reduce((sum, d) => sum + parseNum(d.balance) * parseNum(d.rate), 0) / totalDebt : 0;

  if (document.getElementById('footTotalBalance'))
    document.getElementById('footTotalBalance').textContent = `${formatMoney(totalDebt)} ${unit}`;
  if (document.getElementById('footTotalMin'))
    document.getElementById('footTotalMin').textContent = `${formatMoney(totalMin)} ${unit}`;
  if (document.getElementById('footAvgRate'))
    document.getElementById('footAvgRate').textContent = avgRate > 0 ? `${avgRate.toFixed(1)}%` : '-';

  if (document.getElementById('kpi-total-debt'))
    document.getElementById('kpi-total-debt').textContent = `${formatMoney(totalDebt)} ${unit}`;
  if (document.getElementById('kpi-debt-count'))
    document.getElementById('kpi-debt-count').textContent = debts.length + (LANG === 'en' ? ' accounts' : ' รายการ');

  const windfall =
    state.windfallEnabled && state.windfallAmount > 0
      ? { amount: state.windfallAmount, month: Math.max(1, state.windfallMonth) }
      : null;

  // Simulations
  const simCurrent = simulate(debts, state.extraPayment, state.strategy, windfall);
  const simBaseline = simulate(debts, state.extraPayment, state.strategy, null);
  const simAvalanche = simulate(debts, state.extraPayment, 'avalanche', windfall);
  const simSnowball = simulate(debts, state.extraPayment, 'snowball', windfall);
  const simMinOnly = simulate(debts, 0, 'avalanche', null);

  // Windfall Impact badge
  const wfImpact = document.getElementById('windfallImpactBadge');
  if (wfImpact) {
    if (windfall) {
      const monthsSavedWf = Math.max(0, simBaseline.months - simCurrent.months);
      const interestSavedWf = Math.max(0, simBaseline.totalInterest - simCurrent.totalInterest);
      wfImpact.innerHTML =
        LANG === 'en'
          ? `✨ <strong>Windfall Impact:</strong> Injecting <strong>${formatMoney(windfall.amount)} ${unit}</strong> in Month ${windfall.month} frees you <strong>${monthsSavedWf} months sooner</strong> and saves <strong>${formatMoney(interestSavedWf)} ${unit}</strong> in interest!`
          : `✨ <strong>ผลลัพธ์เงินก้อน:</strong> โปะ <strong>${formatMoney(windfall.amount)} ${unit}</strong> ในเดือนที่ ${windfall.month} ช่วยปลดหนี้เร็วขึ้น <strong>${monthsSavedWf} เดือน</strong> และประหยัดดอกเบี้ยได้ <strong>${formatMoney(interestSavedWf)} ${unit}</strong>!`;
      wfImpact.style.display = 'block';
    } else {
      wfImpact.style.display = 'none';
    }
  }

  // Current strategy outputs
  const now = new Date();
  const freeDate = new Date(now.getFullYear(), now.getMonth() + simCurrent.months, 1);
  const monthNamesTh = MONTH_NAMES_TH;
  const monthNamesEn = MONTH_NAMES_EN;
  const dateStr =
    totalDebt <= 0
      ? LANG === 'en'
        ? 'Zero Debt!'
        : 'ไม่มีหนี้สิน!'
      : LANG === 'en'
        ? `${monthNamesEn[freeDate.getMonth()]} ${freeDate.getFullYear()}`
        : `${monthNamesTh[freeDate.getMonth()]} ${freeDate.getFullYear() + 543}`;

  if (document.getElementById('kpi-debtfree-date')) document.getElementById('kpi-debtfree-date').textContent = dateStr;
  if (document.getElementById('kpi-months-to-free'))
    document.getElementById('kpi-months-to-free').textContent =
      totalDebt <= 0 ? '0' : `${simCurrent.months} ${LANG === 'en' ? 'months' : 'เดือน'}`;

  if (document.getElementById('kpi-total-interest'))
    document.getElementById('kpi-total-interest').textContent = `${formatMoney(simCurrent.totalInterest)} ${unit}`;
  if (document.getElementById('kpi-total-paid'))
    document.getElementById('kpi-total-paid').textContent =
      `${(LANG === 'en' ? 'Total paid: ' : 'รวมจ่ายทั้งหมด ') + formatMoney(simCurrent.totalPaid)} ${unit}`;

  const interestSaved = Math.max(0, simMinOnly.totalInterest - simCurrent.totalInterest);
  const monthsSaved = Math.max(0, simMinOnly.months - simCurrent.months);

  if (document.getElementById('kpi-interest-saved'))
    document.getElementById('kpi-interest-saved').textContent = `${formatMoney(interestSaved)} ${unit}`;
  if (document.getElementById('kpi-months-saved'))
    document.getElementById('kpi-months-saved').textContent =
      (LANG === 'en' ? 'Faster by ' : 'เร็วขึ้น ') + monthsSaved + (LANG === 'en' ? ' mos' : ' เดือน');

  // Comparison cards & First Win milestones
  const isEn = LANG === 'en';
  const avFirst = simAvalanche.payoffOrder[0];
  const snFirst = simSnowball.payoffOrder[0];

  if (document.getElementById('cmp-av-months'))
    document.getElementById('cmp-av-months').textContent = `${simAvalanche.months} ${isEn ? 'months' : 'เดือน'}`;
  if (document.getElementById('cmp-av-interest'))
    document.getElementById('cmp-av-interest').textContent = `${formatMoney(simAvalanche.totalInterest)} ${unit}`;
  if (document.getElementById('cmp-av-saved'))
    document.getElementById('cmp-av-saved').textContent =
      `+${formatMoney(Math.max(0, simMinOnly.totalInterest - simAvalanche.totalInterest))} ${unit}`;
  if (document.getElementById('cmp-av-firstwin'))
    document.getElementById('cmp-av-firstwin').textContent = avFirst
      ? `${avFirst.name} (${isEn ? 'Month ' : 'เดือนที่ '}${avFirst.month})`
      : '-';

  if (document.getElementById('cmp-sn-months'))
    document.getElementById('cmp-sn-months').textContent = `${simSnowball.months} ${isEn ? 'months' : 'เดือน'}`;
  if (document.getElementById('cmp-sn-interest'))
    document.getElementById('cmp-sn-interest').textContent = `${formatMoney(simSnowball.totalInterest)} ${unit}`;
  if (document.getElementById('cmp-sn-saved'))
    document.getElementById('cmp-sn-saved').textContent =
      `+${formatMoney(Math.max(0, simMinOnly.totalInterest - simSnowball.totalInterest))} ${unit}`;
  if (document.getElementById('cmp-sn-firstwin'))
    document.getElementById('cmp-sn-firstwin').textContent = snFirst
      ? `${snFirst.name} (${isEn ? 'Month ' : 'เดือนที่ '}${snFirst.month})`
      : '-';

  // Phase 75: Visual Velocity Comparator & Timeline Bars
  const velCmp =
    typeof MoneyApp !== 'undefined' && MoneyApp.compareDebtVelocity
      ? MoneyApp.compareDebtVelocity({
          debts,
          extraPayment: state.extraPayment,
          windfall,
        })
      : null;

  const maxTimelineMonths = Math.max(simMinOnly.months, simSnowball.months, simAvalanche.months, 1);

  const elVelBaseMonths = document.getElementById('valVelBaselineMonths');
  if (elVelBaseMonths) {
    elVelBaseMonths.textContent =
      totalDebt <= 0
        ? '0'
        : `${simMinOnly.months} ${isEn ? 'months' : 'เดือน'} (${formatMoney(simMinOnly.totalInterest)} ${unit})`;
  }
  const barVelBase = document.getElementById('barVelBaseline');
  if (barVelBase) barVelBase.style.width = totalDebt <= 0 ? '0%' : '100%';

  const elVelSnMonths = document.getElementById('valVelSnowballMonths');
  if (elVelSnMonths) {
    elVelSnMonths.textContent =
      totalDebt <= 0
        ? '0'
        : `${simSnowball.months} ${isEn ? 'months' : 'เดือน'} (${formatMoney(simSnowball.totalInterest)} ${unit})`;
  }
  const barVelSn = document.getElementById('barVelSnowball');
  if (barVelSn) {
    barVelSn.style.width =
      totalDebt <= 0 ? '0%' : `${Math.max(6, Math.min(100, (simSnowball.months / maxTimelineMonths) * 100))}%`;
  }
  const tagVelSnFirst = document.getElementById('tagVelSnowballFirst');
  if (tagVelSnFirst) {
    if (velCmp && velCmp.firstWinMonthDelta > 0 && snFirst) {
      tagVelSnFirst.textContent = isEn
        ? `🎉 1st Knockout: ${snFirst.name} (Mo ${snFirst.month}, ${velCmp.firstWinMonthDelta}m sooner)`
        : `🎉 ปิดก้อนแรก: ${snFirst.name} (ด.${snFirst.month}, เร็วกว่า ${velCmp.firstWinMonthDelta} ด.)`;
    } else if (snFirst) {
      tagVelSnFirst.textContent = `(1st: ${snFirst.name} ${isEn ? 'Mo' : 'ด.'} ${snFirst.month})`;
    } else {
      tagVelSnFirst.textContent = '';
    }
  }

  const elVelAvMonths = document.getElementById('valVelAvalancheMonths');
  if (elVelAvMonths) {
    elVelAvMonths.textContent =
      totalDebt <= 0
        ? '0'
        : `${simAvalanche.months} ${isEn ? 'months' : 'เดือน'} (${formatMoney(simAvalanche.totalInterest)} ${unit})`;
  }
  const barVelAv = document.getElementById('barVelAvalanche');
  if (barVelAv) {
    barVelAv.style.width =
      totalDebt <= 0 ? '0%' : `${Math.max(6, Math.min(100, (simAvalanche.months / maxTimelineMonths) * 100))}%`;
  }
  const tagVelAvSaved = document.getElementById('tagVelAvalancheSaved');
  if (tagVelAvSaved) {
    if (velCmp && velCmp.interestDelta > 0) {
      tagVelAvSaved.textContent = isEn
        ? `⚡ Saves +${formatMoney(velCmp.interestDelta)} ${unit} vs Snowball`
        : `⚡ ประหยัดกว่า Snowball +${formatMoney(velCmp.interestDelta)} ${unit}`;
    } else {
      tagVelAvSaved.textContent = '';
    }
  }

  const badgeVelAdv = document.getElementById('badgeVelocityAdvisor');
  if (badgeVelAdv && velCmp) {
    if (velCmp.recommended === 'avalanche') {
      badgeVelAdv.textContent = isEn ? '⚡ Avalanche Recommended' : '⚡ แนะนำ Avalanche';
      badgeVelAdv.style.background = 'var(--ok-dim)';
      badgeVelAdv.style.color = 'var(--ok)';
      badgeVelAdv.style.borderColor = 'var(--ok)';
    } else if (velCmp.recommended === 'snowball') {
      badgeVelAdv.textContent = isEn ? '⛄ Snowball Recommended' : '⛄ แนะนำ Snowball';
      badgeVelAdv.style.background = 'var(--blue-dim)';
      badgeVelAdv.style.color = 'var(--blue)';
      badgeVelAdv.style.borderColor = 'var(--blue)';
    } else {
      badgeVelAdv.textContent = isEn ? '⚖️ Equal Efficiency' : '⚖️ ให้ผลลัพธ์เท่ากัน';
      badgeVelAdv.style.background = 'var(--panel-2)';
      badgeVelAdv.style.color = 'var(--ink-dim)';
      badgeVelAdv.style.borderColor = 'var(--line)';
    }
  }

  const calloutVelAdvice = document.getElementById('calloutVelocityAdvice');
  if (calloutVelAdvice && velCmp) {
    calloutVelAdvice.innerHTML = `💡 <strong>${isEn ? 'Velocity Insight:' : 'ข้อแนะนำกลยุทธ์:'}</strong> ${isEn ? velCmp.reasonEn : velCmp.reasonTh}`;
  }

  // Milestones
  const milestonesEl = document.getElementById('payoffMilestones');
  if (simCurrent.payoffOrder.length > 0) {
    milestonesEl.innerHTML = simCurrent.payoffOrder
      .map((m) => {
        const pDate = new Date(now.getFullYear(), now.getMonth() + m.month, 1);
        const pDateStr =
          LANG === 'en'
            ? `${monthNamesEn[pDate.getMonth()]} ${pDate.getFullYear()}`
            : `${monthNamesTh[pDate.getMonth()]} ${pDate.getFullYear() + 543}`;
        return `<div class="p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 flex justify-between items-center">
                    <span>🎉 <strong>${m.name}</strong> ${LANG === 'en' ? 'paid off in month ' : 'ปลดหนี้สำเร็จในเดือนที่ '} <strong>${m.month}</strong></span>
                    <span class="font-bold text-emerald-700">${pDateStr}</span>
                </div>`;
      })
      .join('');
  } else {
    milestonesEl.innerHTML = '';
  }

  // Schedule table (windowed to first 24 rows by default for smooth mobile rendering)
  const schedBody = document.getElementById('scheduleTableBody');
  const fullSchedule = Array.isArray(simCurrent.schedule) ? simCurrent.schedule : [];
  const totalRows = fullSchedule.length;
  const visibleRows =
    !showFullSchedule && totalRows > SCHEDULE_WINDOW_SIZE ? fullSchedule.slice(0, SCHEDULE_WINDOW_SIZE) : fullSchedule;
  let schedHtml = visibleRows
    .map(
      (s) => `
            <tr>
                <td>${s.month}</td>
                <td>${formatMoney(s.payment)}</td>
                <td style="color:var(--ok);">${formatMoney(s.principal)}</td>
                <td style="color:var(--warn);">${formatMoney(s.interest)}</td>
                <td style="font-weight:600;">${formatMoney(s.remaining)}</td>
            </tr>
        `,
    )
    .join('');

  if (totalRows > SCHEDULE_WINDOW_SIZE) {
    const toggleLabel = showFullSchedule
      ? isEn
        ? `Show first ${SCHEDULE_WINDOW_SIZE} months ▲`
        : `ย่อเหลือ ${SCHEDULE_WINDOW_SIZE} เดือนแรก ▲`
      : isEn
        ? `Show all ${totalRows} months ▼`
        : `แสดงทั้งหมด ${totalRows} เดือน ▼`;
    schedHtml += `
            <tr class="schedule-toggle-row">
                <td colspan="5" style="text-align:center; padding:8px;">
                    <button type="button" id="btnToggleFullSchedule" data-on-click="toggleFullSchedule()" style="background:var(--panel-2); color:var(--core); border:1px solid var(--line); border-radius:999px; padding:6px 14px; font-size:12px; font-weight:700; cursor:pointer;">${toggleLabel}</button>
                </td>
            </tr>
        `;
  }
  schedBody.innerHTML = schedHtml;

  updateOrderBadges();
  renderPayoffChart(simCurrent, simMinOnly, totalDebt, simAvalanche, simSnowball, windfall, simBaseline);
  updateRefinanceVisual(totalDebt, totalMin, avgRate, simCurrent);
  renderDebtMilestoneRoad(simCurrent, simMinOnly, totalDebt, now);
}

function renderDebtMilestoneRoad(simCurrent, simMinOnly, totalDebt, now) {
  const container = document.getElementById('debtMilestoneRoadPanel');
  const checkList = document.getElementById('milestoneRoadCheckpoints');
  const velocityBox = document.getElementById('interestVelocityBox');
  const badgeDrop = document.getElementById('badge-velocity-drop');
  if (!container || !checkList) return;

  if (!simCurrent?.payoffOrder || simCurrent.payoffOrder.length === 0 || totalDebt <= 0) {
    container.style.display = 'none';
    return;
  }
  container.style.display = 'block';

  const isEn = LANG === 'en';
  const unit = isEn ? 'THB' : 'บาท';
  const initialMonthlyInterest =
    simCurrent.schedule && simCurrent.schedule.length > 0 ? simCurrent.schedule[0].interest : 0;
  let cumCleared = 0;

  let html = '';
  simCurrent.payoffOrder.forEach((m, idx) => {
    cumCleared += m.balance || 0;
    const clearedPct = totalDebt > 0 ? Math.min(100, Math.round((cumCleared / totalDebt) * 100 * 10) / 10) : 100;
    const pDate = new Date(now.getFullYear(), now.getMonth() + m.month, 1);
    const pDateStr = isEn
      ? `${MONTH_NAMES_EN[pDate.getMonth()]} ${pDate.getFullYear()}`
      : `${MONTH_NAMES_TH[pDate.getMonth()]} ${pDate.getFullYear() + 543}`;

    const schedItem = (simCurrent.schedule || []).find((s) => s.month === m.month) || { interest: 0 };
    const curInterest = schedItem.interest || 0;
    const dropPct =
      initialMonthlyInterest > 0
        ? Math.min(100, Math.round(((initialMonthlyInterest - curInterest) / initialMonthlyInterest) * 100))
        : 100;

    const isFinal = idx === simCurrent.payoffOrder.length - 1;
    const icon = isFinal ? '🏆' : idx === 0 ? '🚀' : '🎉';
    const borderColor = isFinal ? 'var(--ok, #10b981)' : 'var(--line)';
    const bg = isFinal ? 'rgba(16,185,129,0.08)' : 'var(--panel-2)';

    html += `
                <div style="background:${bg}; border:1px solid ${borderColor}; border-radius:10px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:16px;">${icon}</span>
                        <div>
                            <div style="font-weight:700; color:var(--ink); font-size:12px;">
                                ${m.name} ${isFinal ? (isEn ? '— 100% Debt Free!' : '— ปลดหนี้หมดสิ้น 100%!') : ''}
                            </div>
                            <div style="font-size:10px; color:var(--ink-dim); margin-top:2px;">
                                ${isEn ? 'Cleared:' : 'ปลดได้แล้ว:'} <strong>${clearedPct}%</strong> (${formatMoney(cumCleared)} ${unit}) • ${isEn ? 'Month' : 'เดือนที่'} ${m.month}
                            </div>
                        </div>
                    </div>
                    <div style="text-align:right;">
                        <div style="font-weight:700; color:${isFinal ? '#059669' : 'var(--ink)'}; font-size:12px;">${pDateStr}</div>
                        <div style="font-size:10px; color:#059669; font-weight:600; margin-top:2px;">
                            🔻 ${isEn ? 'Interest drop' : 'ดอกเบี้ยลดลง'} -${dropPct}%
                        </div>
                    </div>
                </div>
            `;
  });
  checkList.innerHTML = html;

  if (velocityBox) {
    const totalMonthsSaved = Math.max(0, (simMinOnly ? simMinOnly.months : 0) - simCurrent.months);
    const interestSaved = Math.max(0, (simMinOnly ? simMinOnly.totalInterest : 0) - simCurrent.totalInterest);

    if (badgeDrop) {
      badgeDrop.textContent = isEn ? `⚡ ${totalMonthsSaved} Months Faster` : `⚡ ปลดหนี้เร็วขึ้น ${totalMonthsSaved} เดือน`;
    }

    velocityBox.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <span style="font-weight:700; color:var(--ink);">📉 ${isEn ? 'Monthly Interest Velocity:' : 'อัตราการเผาผลาญดอกเบี้ยรายเดือน:'}</span>
                    <span style="color:#059669; font-weight:700;">${isEn ? 'Total Saved:' : 'ประหยัดดอกเบี้ยสะสม:'} ${formatMoney(interestSaved)} ${unit}</span>
                </div>
                <div style="display:flex; align-items:center; gap:8px; font-size:10.5px; color:var(--ink-dim);">
                    <span>${isEn ? 'Start:' : 'เดือนแรก:'} <b style="color:var(--danger);">${formatMoney(initialMonthlyInterest)} ${unit}${isEn ? '/mo' : '/ด.'}</b></span>
                    <span>→</span>
                    <span>${isEn ? 'Final Month:' : 'เดือนสุดท้าย:'} <b style="color:var(--ok);">0 ${unit} ${isEn ? '(Freedom 🎉)' : '(เสรีภาพ 🎉)'}</b></span>
                </div>
            `;
  }
}

/**
 * Debt Consolidation & Refinancing Calculation Engine
 */
function calculateDebtConsolidation({
  debts = [],
  currentTotalInterest = 0,
  currentTotalMinPayment = 0,
  refinanceRate = 9.9,
  refinanceTermMonths = 36,
} = {}) {
  const validDebts = (debts || [])
    .map((d) => ({
      balance: Math.max(0, parseNum(d.balance)),
      rate: Math.max(0, parseNum(d.rate)),
      minPayment: Math.max(0, parseNum(d.minPayment)),
    }))
    .filter((d) => d.balance > 0);

  const totalBalance = validDebts.reduce((sum, d) => sum + d.balance, 0);
  const totalMin =
    currentTotalMinPayment > 0 ? currentTotalMinPayment : validDebts.reduce((sum, d) => sum + d.minPayment, 0);

  if (totalBalance <= 0) {
    return {
      totalBalance: 0,
      weightedRate: 0,
      refinanceRate: Math.max(0, Number(refinanceRate) || 0),
      refinanceTermMonths: Math.max(1, Math.floor(Number(refinanceTermMonths) || 36)),
      newMonthlyPayment: 0,
      totalRefinanceInterest: 0,
      totalRefinancePaid: 0,
      interestSaved: 0,
      monthlyPaymentDiff: 0,
      verdict: 'no_debt',
    };
  }

  const weightedRate = validDebts.reduce((sum, d) => sum + d.balance * d.rate, 0) / totalBalance;
  const n = Math.max(1, Math.floor(Number(refinanceTermMonths) || 36));
  const annualR = Math.max(0, Number(refinanceRate) || 0);
  const monthlyR = annualR / 100 / 12;

  let pmt = 0;
  if (monthlyR > 0) {
    pmt = (totalBalance * monthlyR) / (1 - (1 + monthlyR) ** -n);
  } else {
    pmt = totalBalance / n;
  }

  const totalRefinancePaid = pmt * n;
  const totalRefinanceInterest = Math.max(0, totalRefinancePaid - totalBalance);
  const interestSaved = Math.round(currentTotalInterest - totalRefinanceInterest);
  const monthlyPaymentDiff = Math.round(totalMin - pmt);

  let verdict = 'optimal';
  if (interestSaved <= 0) {
    verdict = 'higher_interest';
  } else if (monthlyPaymentDiff < 0) {
    verdict = 'faster_payoff';
  }

  return {
    totalBalance: Math.round(totalBalance),
    weightedRate: parseFloat(weightedRate.toFixed(2)),
    refinanceRate: annualR,
    refinanceTermMonths: n,
    newMonthlyPayment: Math.round(pmt),
    totalRefinanceInterest: Math.round(totalRefinanceInterest),
    totalRefinancePaid: Math.round(totalRefinancePaid),
    interestSaved,
    monthlyPaymentDiff,
    verdict,
  };
}

function updateRefinanceVisual(_totalDebt, totalMin, avgRate, simCurrent) {
  if (!state.refinanceEnabled) return;
  const debts = state.debts;
  const curInterest = simCurrent ? simCurrent.totalInterest : 0;
  const rRate = state.refinanceRate ?? 9.9;
  const rTerm = state.refinanceTerm ?? 36;

  const res = calculateDebtConsolidation({
    debts,
    currentTotalInterest: curInterest,
    currentTotalMinPayment: totalMin,
    refinanceRate: rRate,
    refinanceTermMonths: rTerm,
  });

  const elW = document.getElementById('valCurrentWeightedRate');
  if (elW) elW.textContent = `${(avgRate || res.weightedRate || 0).toFixed(1)}%`;

  const elPmt = document.getElementById('valRefinancePmt');
  if (elPmt) elPmt.textContent = `${formatMoney(res.newMonthlyPayment)} ${unit}`;

  const elSaved = document.getElementById('valRefinanceInterestSaved');
  if (elSaved) {
    if (res.interestSaved >= 0) {
      elSaved.textContent = `+${formatMoney(res.interestSaved)} ${unit}`;
      elSaved.style.color = 'var(--ok)';
    } else {
      elSaved.textContent = `-${formatMoney(Math.abs(res.interestSaved))} ${unit}`;
      elSaved.style.color = 'var(--warn)';
    }
  }

  const elRelief = document.getElementById('valRefinanceCashflowRelief');
  if (elRelief) {
    if (res.monthlyPaymentDiff > 0) {
      elRelief.textContent = `-${formatMoney(res.monthlyPaymentDiff)}${LANG === 'en' ? ' /mo' : ' /ด.'}`;
      elRelief.style.color = 'var(--ok)';
      elRelief.title = LANG === 'en' ? 'Monthly payment decreases' : 'ผ่อนลดลงต่อเดือน';
    } else if (res.monthlyPaymentDiff < 0) {
      elRelief.textContent = `+${formatMoney(Math.abs(res.monthlyPaymentDiff))}${LANG === 'en' ? ' /mo' : ' /ด.'}`;
      elRelief.style.color = 'var(--ink)';
      elRelief.title = LANG === 'en' ? 'Monthly payment increases for faster payoff' : 'ต้องผ่อนเพิ่มต่อเดือนเพื่อให้หมดไว';
    } else {
      elRelief.textContent = `0 ${unit}`;
      elRelief.style.color = 'var(--ink)';
    }
  }

  const elBadge = document.getElementById('refinanceVerdictBadge');
  if (elBadge) {
    if (res.verdict === 'no_debt') {
      elBadge.style.display = 'none';
    } else if (res.verdict === 'optimal') {
      elBadge.style.display = 'block';
      elBadge.style.background = 'var(--ok-dim)';
      elBadge.style.border = '1px solid var(--ok)';
      elBadge.style.color = 'var(--ok)';
      elBadge.innerHTML =
        LANG === 'en'
          ? `🎉 <strong>High Value:</strong> Consolidating saves <strong>${formatMoney(res.interestSaved)} ${unit}</strong> in interest and lowers payments by <strong>${formatMoney(res.monthlyPaymentDiff)} ${unit}/mo</strong>!`
          : `🎉 <strong>คุ้มค่ามาก:</strong> รวมหนี้รีไฟแนนซ์ช่วยประหยัดดอกเบี้ย <strong>${formatMoney(res.interestSaved)} ${unit}</strong> และลดภาระผ่อนลง <strong>${formatMoney(res.monthlyPaymentDiff)} ${unit}/เดือน</strong>!`;
    } else if (res.verdict === 'faster_payoff') {
      elBadge.style.display = 'block';
      elBadge.style.background = 'rgba(59, 130, 246, 0.1)';
      elBadge.style.border = '1px solid rgba(59, 130, 246, 0.4)';
      elBadge.style.color = '#2563eb';
      elBadge.innerHTML =
        LANG === 'en'
          ? `⚡ <strong>Fast Debt Elimination:</strong> Saves <strong>${formatMoney(res.interestSaved)} ${unit}</strong> interest, requiring <strong>+${formatMoney(Math.abs(res.monthlyPaymentDiff))} ${unit}/mo</strong> higher payment.`
          : `⚡ <strong>ปลดหนี้ไว:</strong> ประหยัดดอกเบี้ย <strong>${formatMoney(res.interestSaved)} ${unit}</strong> แลกกับการผ่อนเพิ่ม <strong>+${formatMoney(Math.abs(res.monthlyPaymentDiff))} ${unit}/เดือน</strong> เพื่อให้จบใน ${res.refinanceTermMonths} เดือน`;
    } else {
      elBadge.style.display = 'block';
      elBadge.style.background = 'rgba(239, 68, 68, 0.1)';
      elBadge.style.border = '1px solid rgba(239, 68, 68, 0.4)';
      elBadge.style.color = '#dc2626';
      elBadge.innerHTML =
        LANG === 'en'
          ? `⚠️ <strong>Caution:</strong> Stretching the term to ${res.refinanceTermMonths} months costs <strong>${formatMoney(Math.abs(res.interestSaved))} ${unit} more</strong> in total interest despite a lower rate.`
          : `⚠️ <strong>ควรระวัง:</strong> การยืดเวลาผ่อนเป็น ${res.refinanceTermMonths} เดือน ทำให้เสียดอกเบี้ยรวมเพิ่มขึ้น <strong>${formatMoney(Math.abs(res.interestSaved))} ${unit}</strong> แม้ดอกเบี้ยจะต่ำลง`;
    }
  }

  lastRefinanceResult = res;

  const elBridgeContainer = document.getElementById('refinanceBridgeActionsContainer');
  const btnToBudget = document.getElementById('btnBridgeRefinanceToBudget');
  const btnToRebalance = document.getElementById('btnBridgeRefinanceToRebalance');
  const btnExpToBudget = document.getElementById('btnBridgeRefinanceExpenseToBudget');

  if (elBridgeContainer) {
    if (res.verdict === 'no_debt') {
      elBridgeContainer.style.display = 'none';
    } else {
      const t = translations[LANG] || translations.th;
      if (res.monthlyPaymentDiff > 0) {
        elBridgeContainer.style.display = 'block';
        if (btnToBudget) {
          btnToBudget.style.display = 'flex';
          const lbl = document.getElementById('lblBridgeRefinanceToBudget');
          if (lbl) {
            lbl.textContent = (t.btnBridgeRefinanceToBudget || '').replace(
              '{amount}',
              formatMoney(res.monthlyPaymentDiff),
            );
          }
        }
        if (btnToRebalance) {
          btnToRebalance.style.display = 'flex';
          const lbl = document.getElementById('lblBridgeRefinanceToRebalance');
          if (lbl) {
            lbl.textContent = (t.btnBridgeRefinanceToRebalance || '').replace(
              '{amount}',
              formatMoney(res.monthlyPaymentDiff),
            );
          }
        }
        if (btnExpToBudget) {
          btnExpToBudget.style.display = 'none';
        }
      } else if (res.monthlyPaymentDiff < 0) {
        elBridgeContainer.style.display = 'block';
        if (btnToBudget) btnToBudget.style.display = 'none';
        if (btnToRebalance) btnToRebalance.style.display = 'none';
        if (btnExpToBudget) {
          btnExpToBudget.style.display = 'flex';
          const lbl = document.getElementById('lblBridgeRefinanceExpenseToBudget');
          if (lbl) {
            lbl.textContent = (t.btnBridgeRefinanceExpenseToBudget || '').replace(
              '{amount}',
              formatMoney(Math.abs(res.monthlyPaymentDiff)),
            );
          }
        }
      } else {
        elBridgeContainer.style.display = 'none';
      }
    }
  }
}

let lastRefinanceResult = null;

function sendRefinanceSavingsToBudget() {
  if (!lastRefinanceResult || lastRefinanceResult.monthlyPaymentDiff <= 0) return;
  const amount = lastRefinanceResult.monthlyPaymentDiff;
  try {
    localStorage.setItem(
      'moneySuperapp.pendingRefinanceSavings',
      JSON.stringify({
        amount: amount,
        type: 'savings',
        timestamp: Date.now(),
      }),
    );
  } catch (_e) {}
  jumpToTab('remaining');
}

function sendRefinanceSavingsToRebalance() {
  if (!lastRefinanceResult || lastRefinanceResult.monthlyPaymentDiff <= 0) return;
  const amount = lastRefinanceResult.monthlyPaymentDiff;
  try {
    localStorage.setItem('moneySuperapp.pendingBudget', String(amount));
    localStorage.setItem('moneySuperapp.pendingRebalanceSource', 'refinance');
  } catch (_e) {}
  jumpToTab('rebalance');
}

function sendRefinanceExpenseToBudget() {
  if (!lastRefinanceResult || lastRefinanceResult.monthlyPaymentDiff >= 0) return;
  const amount = Math.abs(lastRefinanceResult.monthlyPaymentDiff);
  try {
    localStorage.setItem(
      'moneySuperapp.pendingRefinanceSavings',
      JSON.stringify({
        amount: amount,
        type: 'expense',
        timestamp: Date.now(),
      }),
    );
  } catch (_e) {}
  jumpToTab('remaining');
}

function jumpToTab(tabId) {
  if (window.parent && typeof window.parent.switchToTab === 'function') {
    window.parent.switchToTab(tabId);
  } else {
    const targetOrigin = window.location.origin && window.location.origin !== 'null' ? window.location.origin : '*';
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ action: 'switchToTab', target: tabId }, targetOrigin);
    } else {
      const fileMap = {
        remaining: 'remaining-money.html',
        debt: 'debt-calculator.html',
        rebalance: 'rebalance.html',
        dashboard: 'dashboard.html',
      };
      if (fileMap[tabId]) {
        window.location.href = fileMap[tabId];
      }
    }
  }
}

window.sendRefinanceSavingsToBudget = sendRefinanceSavingsToBudget;
window.sendRefinanceSavingsToRebalance = sendRefinanceSavingsToRebalance;
window.sendRefinanceExpenseToBudget = sendRefinanceExpenseToBudget;
window.jumpToTab = jumpToTab;

/**
 * Render SVG Debt Payoff Trajectory Chart offline without external libraries
 * Comparing Avalanche, Snowball, and Minimum Payments Only
 */
function renderPayoffChart(
  simCurrent,
  simMinOnly,
  totalDebt,
  simAvalanche,
  simSnowball,
  windfall = null,
  simBaseline = null,
) {
  const svg = document.getElementById('svgDebtChart');
  if (!svg) return;

  const deltaBadge = document.getElementById('debtStrategyDeltaBadge');
  const legWf = document.getElementById('leg-windfall');
  if (legWf) legWf.style.display = windfall ? 'inline-flex' : 'none';

  if (!totalDebt || totalDebt <= 0 || !simCurrent || simCurrent.months === 0) {
    window._debtChartContext = null;
    if (deltaBadge) deltaBadge.style.display = 'none';
    const emptyMsg =
      LANG === 'en' ? 'No debt balance to display — You are debt-free! 🎉' : 'ไม่มีภาระหนี้คงค้าง — ปลอดหนี้แล้ว! 🎉';
    svg.innerHTML = `<text x="300" y="110" text-anchor="middle" fill="#94a3b8" font-size="13" font-family="inherit">${emptyMsg}</text>`;
    return;
  }

  // 1. Strategy Delta Callout Badge
  if (deltaBadge && simAvalanche && simSnowball) {
    deltaBadge.style.display = 'block';
    const interestDiff = Math.max(0, simSnowball.totalInterest - simAvalanche.totalInterest);
    const monthsDiff = simSnowball.months - simAvalanche.months;
    const isAvActive = state.strategy === 'avalanche';

    if (interestDiff > 10 || monthsDiff !== 0) {
      if (isAvActive) {
        deltaBadge.style.background = 'var(--ok-dim)';
        deltaBadge.style.borderColor = 'var(--ok)';
        deltaBadge.innerHTML =
          LANG === 'en'
            ? `💡 <strong>Avalanche Method:</strong> Saves <strong>${formatMoney(interestDiff)} ${unit}</strong> more in total interest than Snowball${monthsDiff > 0 ? ` and finishes ${monthsDiff} mos sooner` : ''}.`
            : `💡 วิธี <strong>Avalanche:</strong> ช่วยประหยัดดอกเบี้ยได้มากกว่า Snowball <strong>${formatMoney(interestDiff)} ${unit}</strong>${monthsDiff > 0 ? ` และปลดหนี้เร็วกว่า ${monthsDiff} เดือน` : ''}`;
      } else {
        deltaBadge.style.background = 'var(--blue-dim)';
        deltaBadge.style.borderColor = 'var(--blue)';
        deltaBadge.innerHTML =
          LANG === 'en'
            ? `💡 <strong>Snowball Method:</strong> Maximizes early momentum and quick psychological wins (total interest is +${formatMoney(interestDiff)} ${unit} vs Avalanche).`
            : `💡 วิธี <strong>Snowball:</strong> เน้นสร้างกำลังใจปลดหนี้ก้อนแรกเร็วที่สุด (ดอกเบี้ยรวมมากกว่า Avalanche +${formatMoney(interestDiff)} ${unit})`;
      }
    } else {
      deltaBadge.style.background = 'var(--panel-2)';
      deltaBadge.style.borderColor = 'var(--line)';
      deltaBadge.innerHTML =
        LANG === 'en'
          ? '💡 Both Snowball and Avalanche produce identical timeline and interest savings for this debt structure.'
          : '💡 ทั้งวิธี Snowball และ Avalanche ให้ผลลัพธ์ระยะเวลาและดอกเบี้ยเท่ากันสำหรับรายการหนี้ชุดนี้';
    }
  }

  const width = 600;
  const height = 220;
  const padding = { top: 22, right: 30, bottom: 35, left: 65 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const maxMonths = Math.max(
    simCurrent.months,
    simMinOnly ? simMinOnly.months : 0,
    simAvalanche ? simAvalanche.months : 0,
    simSnowball ? simSnowball.months : 0,
    simBaseline ? simBaseline.months : 0,
    1,
  );
  const maxBalance = totalDebt > 0 ? totalDebt : 1;

  const mapX = (m) => padding.left + (m / maxMonths) * plotWidth;
  const mapY = (b) => padding.top + plotHeight - (Math.max(0, b) / maxBalance) * plotHeight;
  const xBaseY = padding.top + plotHeight;

  const chartMode = state.chartMode || 'dual';

  // Synchronize view mode buttons if present in DOM
  const btnDual = document.getElementById('btnChartModeDual');
  const btnAv = document.getElementById('btnChartModeAvalanche');
  const btnSn = document.getElementById('btnChartModeSnowball');
  if (btnDual) btnDual.classList.toggle('active', chartMode === 'dual');
  if (btnAv) btnAv.classList.toggle('active', chartMode === 'avalanche');
  if (btnSn) btnSn.classList.toggle('active', chartMode === 'snowball');

  const isSnowball = state.strategy === 'snowball';
  const primaryColor = isSnowball ? '#3b82f6' : '#10b981';

  let svgHtml = '';

  // Gradients
  svgHtml += `
    <defs>
      <linearGradient id="debtAvalancheGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10b981" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#10b981" stop-opacity="0.01" />
      </linearGradient>
      <linearGradient id="debtSnowballGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.22" />
        <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.01" />
      </linearGradient>
      <linearGradient id="debtCurrentGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${primaryColor}" stop-opacity="0.22" />
        <stop offset="100%" stop-color="${primaryColor}" stop-opacity="0.01" />
      </linearGradient>
    </defs>
  `;

  // Horizontal Grid Lines & Y-axis balance labels (4 steps: 0%, 33%, 66%, 100%)
  const ySteps = 3;
  for (let i = 0; i <= ySteps; i++) {
    const ratio = i / ySteps;
    const val = ratio * maxBalance;
    const y = padding.top + plotHeight - ratio * plotHeight;
    svgHtml += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="var(--line, rgba(148,163,184,0.25))" stroke-width="1" stroke-dasharray="3,3" />`;

    let labelText = '';
    if (val >= 1000000) {
      labelText = `${(val / 1000000).toFixed(1)}M`;
    } else if (val >= 1000) {
      labelText = `${Math.round(val / 1000)}k`;
    } else {
      labelText = Math.round(val);
    }
    svgHtml += `<text x="${padding.left - 10}" y="${y + 4}" fill="#94a3b8" font-size="11" text-anchor="end" font-family="inherit">${labelText}</text>`;
  }

  // X-axis baseline & labels
  svgHtml += `<line x1="${padding.left}" y1="${xBaseY}" x2="${width - padding.right}" y2="${xBaseY}" stroke="var(--line, rgba(148,163,184,0.4))" stroke-width="1.5" />`;

  const xTicksCount = Math.min(maxMonths, 5);
  const xInterval = Math.max(1, Math.round(maxMonths / xTicksCount));
  const xTicks = [0];
  for (let m = xInterval; m < maxMonths; m += xInterval) {
    xTicks.push(m);
  }
  if (!xTicks.includes(maxMonths)) xTicks.push(maxMonths);

  xTicks.forEach((m) => {
    const x = mapX(m);
    svgHtml += `<line x1="${x}" y1="${xBaseY}" x2="${x}" y2="${xBaseY + 4}" stroke="#94a3b8" stroke-width="1" />`;
    const lbl = m === 0 ? '0' : `${m}${LANG === 'en' ? 'm' : 'ด'}`;
    svgHtml += `<text x="${x}" y="${xBaseY + 18}" fill="#94a3b8" font-size="11" text-anchor="middle" font-family="inherit">${lbl}</text>`;
  });

  // 1. Plot Minimum-Only Trajectory (Benchmark dashed amber line)
  if (simMinOnly && Array.isArray(simMinOnly.trajectory) && simMinOnly.trajectory.length > 0) {
    const minPathD = simMinOnly.trajectory
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.month).toFixed(1)} ${mapY(p.balance).toFixed(1)}`)
      .join(' ');
    svgHtml += `<path d="${minPathD}" fill="none" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4,4" opacity="0.8">
      <title>${LANG === 'en' ? `Minimum Payments Only: ${simMinOnly.months} months` : `จ่ายขั้นต่ำเท่านั้น: ${simMinOnly.months} เดือน`}</title>
    </path>`;
  }

  // 1.5. Plot Baseline Trajectory (Dashed slate line when windfall is active)
  if (windfall && simBaseline && Array.isArray(simBaseline.trajectory) && simBaseline.trajectory.length > 0) {
    const baseLinePathD = simBaseline.trajectory
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.month).toFixed(1)} ${mapY(p.balance).toFixed(1)}`)
      .join(' ');
    svgHtml += `<path d="${baseLinePathD}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="3,3" opacity="0.75">
      <title>${LANG === 'en' ? `Baseline without windfall: ${simBaseline.months} months` : `เส้นทางปกติก่อนโปะเงินก้อน: ${simBaseline.months} เดือน`}</title>
    </path>`;
  }

  // 2. Plot Avalanche Strategy Trajectory
  if (simAvalanche && Array.isArray(simAvalanche.trajectory) && simAvalanche.trajectory.length > 0) {
    const trajAv = simAvalanche.trajectory;
    const avPathD = trajAv
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.month).toFixed(1)} ${mapY(p.balance).toFixed(1)}`)
      .join(' ');
    const isAvDimmed = chartMode === 'snowball';
    const isAvHighlighted = chartMode === 'avalanche' || (chartMode === 'dual' && state.strategy === 'avalanche');
    const avStrokeWidth = isAvDimmed ? 1.2 : isAvHighlighted ? 2.6 : 2.0;
    const avOpacity = isAvDimmed ? 0.15 : 1.0;

    if (isAvHighlighted && !isAvDimmed) {
      const firstX = mapX(trajAv[0].month).toFixed(1);
      const lastX = mapX(trajAv[trajAv.length - 1].month).toFixed(1);
      const areaPathD = `${avPathD} L ${lastX} ${xBaseY} L ${firstX} ${xBaseY} Z`;
      svgHtml += `<path d="${areaPathD}" fill="url(#debtAvalancheGrad)" />`;
    }

    svgHtml += `<path d="${avPathD}" fill="none" stroke="#10b981" stroke-width="${avStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" opacity="${avOpacity}">
      <title>${LANG === 'en' ? 'Avalanche' : 'Avalanche (ดอกสูงสุดก่อน)'}: ${simAvalanche.months} ${LANG === 'en' ? 'months' : 'เดือน'}</title>
    </path>`;

    // Avalanche milestone markers
    if (!isAvDimmed && Array.isArray(simAvalanche.payoffOrder)) {
      simAvalanche.payoffOrder.forEach((po) => {
        const pt = trajAv.find((p) => p.month === po.month) || { month: po.month, balance: 0 };
        const cx = mapX(pt.month);
        const cy = mapY(pt.balance);
        const tipText =
          LANG === 'en'
            ? `🎉 Avalanche: ${escapeHtml(po.name)} paid off in month ${po.month}!`
            : `🎉 Avalanche: ปลดหนี้ ${escapeHtml(po.name)} ในเดือนที่ ${po.month}!`;
        svgHtml += `<g class="milestone-marker">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="1.8" style="cursor:pointer;">
            <title>${tipText}</title>
          </circle>
        </g>`;
      });
    }
  }

  // 3. Plot Snowball Strategy Trajectory
  if (simSnowball && Array.isArray(simSnowball.trajectory) && simSnowball.trajectory.length > 0) {
    const trajSn = simSnowball.trajectory;
    const snPathD = trajSn
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(p.month).toFixed(1)} ${mapY(p.balance).toFixed(1)}`)
      .join(' ');
    const isSnDimmed = chartMode === 'avalanche';
    const isSnHighlighted = chartMode === 'snowball' || (chartMode === 'dual' && state.strategy === 'snowball');
    const snStrokeWidth = isSnDimmed ? 1.2 : isSnHighlighted ? 2.6 : 2.0;
    const snOpacity = isSnDimmed ? 0.15 : 1.0;

    if (isSnHighlighted && !isSnDimmed) {
      const firstX = mapX(trajSn[0].month).toFixed(1);
      const lastX = mapX(trajSn[trajSn.length - 1].month).toFixed(1);
      const areaPathD = `${snPathD} L ${lastX} ${xBaseY} L ${firstX} ${xBaseY} Z`;
      svgHtml += `<path d="${areaPathD}" fill="url(#debtSnowballGrad)" />`;
    }

    svgHtml += `<path d="${snPathD}" fill="none" stroke="#3b82f6" stroke-width="${snStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" opacity="${snOpacity}">
      <title>${LANG === 'en' ? 'Snowball' : 'Snowball (ยอดน้อยสุดก่อน)'}: ${simSnowball.months} ${LANG === 'en' ? 'months' : 'เดือน'}</title>
    </path>`;

    // Snowball milestone markers
    if (!isSnDimmed && Array.isArray(simSnowball.payoffOrder)) {
      simSnowball.payoffOrder.forEach((po) => {
        const pt = trajSn.find((p) => p.month === po.month) || { month: po.month, balance: 0 };
        const cx = mapX(pt.month);
        const cy = mapY(pt.balance);
        const tipText =
          LANG === 'en'
            ? `🎉 Snowball: ${escapeHtml(po.name)} paid off in month ${po.month}!`
            : `🎉 Snowball: ปลดหนี้ ${escapeHtml(po.name)} ในเดือนที่ ${po.month}!`;
        svgHtml += `<g class="milestone-marker">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.5" fill="#3b82f6" stroke="#ffffff" stroke-width="1.8" style="cursor:pointer;">
            <title>${tipText}</title>
          </circle>
        </g>`;
      });
    }
  }

  // 4. Windfall Injection Marker along the active trajectory
  if (windfall && simCurrent && Array.isArray(simCurrent.trajectory) && simCurrent.trajectory.length > 0) {
    const wfPt =
      simCurrent.trajectory.find((p) => p.month === windfall.month) ||
      simCurrent.trajectory.reduce(
        (prev, curr) => (Math.abs(curr.month - windfall.month) < Math.abs(prev.month - windfall.month) ? curr : prev),
        simCurrent.trajectory[0],
      );
    if (wfPt) {
      const cx = mapX(wfPt.month);
      const cy = mapY(wfPt.balance);
      const tipText =
        LANG === 'en'
          ? `🎁 Lump-sum windfall +${formatMoney(windfall.amount)} ${unit} injected in month ${windfall.month}`
          : `🎁 โปะเงินก้อน +${formatMoney(windfall.amount)} ${unit} ในเดือนที่ ${windfall.month}`;
      const labelY = cy - 10 < padding.top ? cy + 18 : cy - 10;
      svgHtml += `
        <g class="windfall-marker">
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="#8b5cf6" stroke="#ffffff" stroke-width="2.5" style="cursor:pointer;">
            <title>${tipText}</title>
          </circle>
          <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" fill="#8b5cf6" font-size="11" font-weight="bold" text-anchor="middle" font-family="inherit">🎁 +${formatMoney(windfall.amount)}</text>
        </g>
      `;
    }
  }

  // 5. Interactive SVG Crosshair & Indicator Dots
  svgHtml += `
    <line id="svgChartCrosshair" x1="0" y1="${padding.top}" x2="0" y2="${xBaseY}" stroke="var(--ink-dim, #94a3b8)" stroke-width="1.5" stroke-dasharray="2,2" style="display:none; pointer-events:none;" />
    <circle id="dotHoverAvalanche" r="4.5" fill="#10b981" stroke="#ffffff" stroke-width="2" style="display:none; pointer-events:none;" />
    <circle id="dotHoverSnowball" r="4.5" fill="#3b82f6" stroke="#ffffff" stroke-width="2" style="display:none; pointer-events:none;" />
  `;

  svg.innerHTML = svgHtml;

  // Save mapping context for pointer scrubbing
  window._debtChartContext = {
    mapX,
    mapY,
    plotWidth,
    plotHeight,
    padding,
    maxMonths,
    maxBalance,
    simAvalanche,
    simSnowball,
    simMinOnly,
    totalDebt,
    chartMode,
    simCurrent,
    windfall,
  };

  // Update milestone legend dot color to match active strategy
  const mDot = document.getElementById('milestoneLegendDot');
  if (mDot) mDot.style.background = chartMode === 'snowball' ? '#3b82f6' : '#10b981';
}

window.renderDebtChart = renderPayoffChart;
window.renderPayoffChart = renderPayoffChart;

let _debtChartInteractionsBound = false;
function setupDebtChartInteractions() {
  const wrapper = document.getElementById('debtChartWrapper');
  if (!wrapper || _debtChartInteractionsBound) return;
  _debtChartInteractionsBound = true;

  const handlePointer = (e) => {
    const ctx = window._debtChartContext;
    if (!ctx || ctx.maxMonths <= 0 || !ctx.totalDebt || ctx.totalDebt <= 0) return;
    const tooltip = document.getElementById('debtChartTooltip');
    const crosshair = document.getElementById('svgChartCrosshair');
    const dotAv = document.getElementById('dotHoverAvalanche');
    const dotSn = document.getElementById('dotHoverSnowball');
    if (!tooltip || !crosshair) return;

    const rect = wrapper.getBoundingClientRect();
    if (rect.width <= 0) return;
    const clientX = e.clientX;
    const relX = clientX - rect.left;
    if (relX < 0 || relX > rect.width) {
      crosshair.style.display = 'none';
      if (dotAv) dotAv.style.display = 'none';
      if (dotSn) dotSn.style.display = 'none';
      tooltip.style.display = 'none';
      return;
    }

    const scaleX = 600 / rect.width;
    const svgX = relX * scaleX;
    const clampedSvgX = Math.max(ctx.padding.left, Math.min(ctx.padding.left + ctx.plotWidth, svgX));
    const ratio = (clampedSvgX - ctx.padding.left) / ctx.plotWidth;
    const month = Math.round(Math.max(0, Math.min(ctx.maxMonths, ratio * ctx.maxMonths)));
    const snapSvgX = ctx.mapX(month);

    crosshair.setAttribute('x1', snapSvgX.toFixed(1));
    crosshair.setAttribute('x2', snapSvgX.toFixed(1));
    crosshair.setAttribute('y1', String(ctx.padding.top));
    crosshair.setAttribute('y2', String(ctx.padding.top + ctx.plotHeight));
    crosshair.style.display = 'block';

    const simAv = ctx.simAvalanche;
    const simSn = ctx.simSnowball;

    let ptAv = simAv?.trajectory?.find((p) => p.month === month);
    if (!ptAv && month >= (simAv?.months || 0)) ptAv = { month, balance: 0 };
    const balAv = ptAv ? ptAv.balance : 0;

    let ptSn = simSn?.trajectory?.find((p) => p.month === month);
    if (!ptSn && month >= (simSn?.months || 0)) ptSn = { month, balance: 0 };
    const balSn = ptSn ? ptSn.balance : 0;

    const showAv = ctx.chartMode === 'dual' || ctx.chartMode === 'avalanche';
    const showSn = ctx.chartMode === 'dual' || ctx.chartMode === 'snowball';

    if (dotAv && ptAv && showAv) {
      dotAv.setAttribute('cx', snapSvgX.toFixed(1));
      dotAv.setAttribute('cy', ctx.mapY(balAv).toFixed(1));
      dotAv.style.display = 'block';
    } else if (dotAv) {
      dotAv.style.display = 'none';
    }

    if (dotSn && ptSn && showSn) {
      dotSn.setAttribute('cx', snapSvgX.toFixed(1));
      dotSn.setAttribute('cy', ctx.mapY(balSn).toFixed(1));
      dotSn.style.display = 'block';
    } else if (dotSn) {
      dotSn.style.display = 'none';
    }

    const isEn = LANG === 'en';
    const now = new Date();
    const date = new Date(now.getFullYear(), now.getMonth() + month, 1);
    const dateStr = isEn
      ? `${MONTH_NAMES_EN[date.getMonth()]} ${date.getFullYear()}`
      : `${MONTH_NAMES_TH[date.getMonth()]} ${date.getFullYear() + 543}`;

    let tip = `<div style="font-weight:700; font-size:11px; margin-bottom:4px; border-bottom:1px solid var(--line); padding-bottom:3px; color:var(--ink);">${isEn ? 'Month ' : 'เดือนที่ '}${month} • ${dateStr}</div>`;

    if (showAv) {
      tip += `<div style="display:flex; justify-content:space-between; gap:12px; font-size:11px; line-height:1.4;">
        <span style="color:#10b981; font-weight:600;">⚡ Avalanche:</span>
        <span class="font-mono font-bold" style="color:var(--ink);">${formatMoney(balAv)} ${unit}</span>
      </div>`;
    }

    if (showSn) {
      tip += `<div style="display:flex; justify-content:space-between; gap:12px; font-size:11px; line-height:1.4;">
        <span style="color:#3b82f6; font-weight:600;">⛄ Snowball:</span>
        <span class="font-mono font-bold" style="color:var(--ink);">${formatMoney(balSn)} ${unit}</span>
      </div>`;
    }

    if (ctx.chartMode === 'dual' && Math.abs(balSn - balAv) > 1) {
      const diff = balSn - balAv;
      if (diff > 0) {
        tip += `<div style="font-size:10px; color:#10b981; margin-top:3px; font-weight:600;">⚡ Avalanche ${isEn ? 'ahead by' : 'ยอดหนี้น้อยกว่า'} -${formatMoney(diff)} ${unit}</div>`;
      } else {
        tip += `<div style="font-size:10px; color:#3b82f6; margin-top:3px; font-weight:600;">⛄ Snowball ${isEn ? 'ahead by' : 'ยอดหนี้น้อยกว่า'} -${formatMoney(Math.abs(diff))} ${unit}</div>`;
      }
    }

    const avPaid = simAv?.payoffOrder?.filter((p) => p.month === month) || [];
    const snPaid = simSn?.payoffOrder?.filter((p) => p.month === month) || [];

    if (avPaid.length > 0 && showAv) {
      avPaid.forEach((p) => {
        tip += `<div style="color:#10b981; font-size:10px; font-weight:700; margin-top:2px;">🎉 ${isEn ? `Avalanche paid off ${escapeHtml(p.name)}!` : `Avalanche ปลดหนี้ ${escapeHtml(p.name)}!`}</div>`;
      });
    }
    if (snPaid.length > 0 && showSn) {
      snPaid.forEach((p) => {
        tip += `<div style="color:#3b82f6; font-size:10px; font-weight:700; margin-top:2px;">🎉 ${isEn ? `Snowball paid off ${escapeHtml(p.name)}!` : `Snowball ปลดหนี้ ${escapeHtml(p.name)}!`}</div>`;
      });
    }

    tooltip.innerHTML = tip;
    tooltip.style.display = 'block';

    const tipWidth = tooltip.offsetWidth || 170;
    let tipLeft = relX + 12;
    if (tipLeft + tipWidth > rect.width - 8) {
      tipLeft = relX - tipWidth - 12;
    }
    if (tipLeft < 8) tipLeft = 8;
    tooltip.style.left = `${tipLeft}px`;
    tooltip.style.top = '10px';
  };

  const handleLeave = () => {
    const tooltip = document.getElementById('debtChartTooltip');
    const crosshair = document.getElementById('svgChartCrosshair');
    const dotAv = document.getElementById('dotHoverAvalanche');
    const dotSn = document.getElementById('dotHoverSnowball');
    if (crosshair) crosshair.style.display = 'none';
    if (dotAv) dotAv.style.display = 'none';
    if (dotSn) dotSn.style.display = 'none';
    if (tooltip) tooltip.style.display = 'none';
  };

  wrapper.addEventListener('pointermove', handlePointer);
  wrapper.addEventListener('pointerdown', handlePointer);
  wrapper.addEventListener('pointerleave', handleLeave);
}

window.setupDebtChartInteractions = setupDebtChartInteractions;

function importFromRemainingMoney() {
  try {
    const raw = localStorage.getItem('remainingMoneyCalculator.state.v1');
    if (!raw) {
      MoneyApp.toast(
        LANG === 'en' ? 'No data found in Remaining Money calculator.' : 'ไม่พบข้อมูลในเครื่องมือคำนวณเงินคงเหลือ',
        { type: 'warn' },
      );
      return;
    }
    const remState = JSON.parse(raw);
    let monthlySaving = 0;
    if (remState && Array.isArray(remState.savings)) {
      monthlySaving = remState.savings.reduce((sum, s) => sum + parseNum(s.value), 0);
    }
    if (monthlySaving <= 0) {
      // Check if remaining money itself has surplus
      const totalIncome = (remState.incomes || []).reduce((sum, i) => sum + parseNum(i.value), 0);
      const totalExpense = (remState.expenses || []).reduce((sum, e) => sum + parseNum(e.value), 0);
      monthlySaving = Math.max(0, totalIncome - totalExpense);
    }

    if (monthlySaving > 0) {
      undoMgr.push(state);
      state.extraPayment = monthlySaving;
      document.getElementById('txtExtraPayment').value = monthlySaving;
      computePayoff();
      saveState();
      updateUndoUI();
      if (window.MoneyApp?.showBridgeBanner) {
        window.MoneyApp.showBridgeBanner(
          LANG === 'en'
            ? `✓ Applied ${formatMoney(monthlySaving)} THB monthly savings from Remaining Money`
            : `✓ นำเข้าเงินออม ${formatMoney(monthlySaving)} บาท/เดือน จากหน้าคำนวณเงินคงเหลือแล้ว`,
          {
            anchorSelector: '#bridgeAlertBanner',
            onUndo: () => {
              undoDebtChange();
            },
          },
        );
      } else {
        const banner = document.getElementById('bridgeAlertBanner');
        if (document.getElementById('bridgeAlertText'))
          document.getElementById('bridgeAlertText').textContent =
            LANG === 'en'
              ? `✓ Successfully imported ${formatMoney(monthlySaving)} THB monthly savings from Remaining Money calculator!`
              : `✓ ดึงเงินออมจำนวน ${formatMoney(monthlySaving)} บาท/เดือน จากหน้าคำนวณเงินคงเหลือสำเร็จ!`;
        if (banner) {
          banner.style.display = 'flex';
          setTimeout(() => {
            banner.style.display = 'none';
          }, 4000);
        }
      }
    } else {
      MoneyApp.toast(
        LANG === 'en'
          ? 'No monthly savings amount available in Remaining Money calculator.'
          : 'ไม่มียอดเงินออมรายเดือนในหน้าคำนวณเงินคงเหลือ',
        { type: 'warn' },
      );
    }
  } catch (e) {
    MoneyApp.toast(LANG === 'en' ? 'Could not read data from Remaining Money.' : 'เกิดข้อผิดพลาดในการดึงข้อมูล', {
      type: 'error',
    });
  }
}

function copyPayoffPlan() {
  const total = document.getElementById('kpi-total-debt').textContent;
  const date = document.getElementById('kpi-debtfree-date').textContent;
  const saved = document.getElementById('kpi-interest-saved').textContent;
  const stratName = state.strategy === 'avalanche' ? 'Avalanche (Highest Interest)' : 'Snowball (Smallest Balance)';

  const text =
    LANG === 'en'
      ? `Debt Payoff Plan:\nStrategy: ${stratName}\nTotal Debt: ${total}\nDebt-Free Date: ${date}\nExtra Monthly Payment: ${formatMoney(state.extraPayment)} THB\nTotal Interest Saved: ${saved}`
      : `แผนการปลดหนี้ (Debt Payoff):\nกลยุทธ์: ${state.strategy === 'avalanche' ? 'Avalanche (ดอกเบี้ยสูงสุดก่อน)' : 'Snowball (หนี้น้อยสุดก่อน)'}\nยอดหนี้รวม: ${total}\nวันปลดหนี้สำเร็จ: ${date}\nเงินจ่ายเพิ่มต่อเดือน: ${formatMoney(state.extraPayment)} บาท\nประหยัดดอกเบี้ยได้: ${saved}`;

  navigator.clipboard
    .writeText(text)
    .then(() => {
      const btn = document.getElementById('lbl-copy-plan');
      const orig = btn.innerText;
      btn.innerText = LANG === 'en' ? '✓ Copied!' : '✓ คัดลอกแล้ว!';
      setTimeout(() => {
        btn.innerText = orig;
      }, 1800);
    })
    .catch(() => {});
}

async function resetDefaults() {
  const confirmMsg =
    LANG === 'en' ? 'Reset all debt accounts to default values?' : 'คุณต้องการรีเซ็ตรายการหนี้สินทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?';
  const confirmed = await MoneyApp.confirm({ message: confirmMsg, tone: 'danger' });
  if (!confirmed) return;
  undoMgr.push(state);
  state = JSON.parse(JSON.stringify(defaultState));
  document.getElementById('txtExtraPayment').value = state.extraPayment;
  syncWindfallInputs();
  syncRefinanceInputs();
  syncPrepayInputs();
  syncCarLoanInputs();
  renderTable();
  setStrategy(state.strategy);
  computePrepay();
  computeCarLoan();
  saveState();
  updateUndoUI();
}

function printDebtPlan() {
  const now = new Date();
  const tsEl = document.getElementById('print-debt-timestamp');
  if (tsEl) {
    const day = now.getDate();
    const enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const thMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    const m = LANG === 'en' ? enMonths[now.getMonth()] : thMonths[now.getMonth()];
    const y = LANG === 'en' ? now.getFullYear() : now.getFullYear() + 543;
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    tsEl.textContent = `${LANG === 'en' ? 'Generated: ' : 'สร้างเมื่อ: '}${day} ${m} ${y} ${hh}:${mm}`;
  }
  window.print();
}

function calculateStandardMonthlyPayment(principal, annualRatePct, termMonths) {
  if (principal <= 0 || termMonths <= 0) return 0;
  const r = (annualRatePct || 0) / 100 / 12;
  if (r <= 0) return principal / termMonths;
  const factor = (1 + r) ** termMonths;
  return (principal * r * factor) / (factor - 1);
}

function calculateLoanPrepayment({
  principal = 0,
  annualInterestRatePct = 5.0,
  termMonths = 360,
  extraMonthlyPayment = 0,
  lumpSumPrepayment = 0,
  lumpSumMonth = 1,
  strategy = 'reduce_term',
  taxBracketPct = 15,
}) {
  const p0 = Math.max(0, Number(principal) || 0);
  const rAnnual = Math.max(0, Number(annualInterestRatePct) || 0) / 100;
  const rMonthly = rAnnual / 12;
  const nMonths = Math.max(1, Math.round(Number(termMonths) || 360));
  const extraMonthly = Math.max(0, Number(extraMonthlyPayment) || 0);
  const lumpSum = Math.max(0, Number(lumpSumPrepayment) || 0);
  const lumpMonth = Math.max(1, Math.round(Number(lumpSumMonth) || 1));

  const baseMonthlyPayment = calculateStandardMonthlyPayment(p0, annualInterestRatePct, nMonths);
  let baseBalance = p0;
  let baseTotalInterest = 0;
  let baseFirstYearInterest = 0;

  for (let m = 1; m <= nMonths; m++) {
    if (baseBalance <= 0) break;
    const interest = rMonthly > 0 ? baseBalance * rMonthly : 0;
    const principalPaid = Math.min(baseBalance, baseMonthlyPayment - interest);
    baseTotalInterest += interest;
    if (m <= 12) baseFirstYearInterest += interest;
    baseBalance -= principalPaid;
  }

  let balance = p0;
  let totalInterest = 0;
  let firstYearInterest = 0;
  let monthsToPayoff = 0;
  let currentMonthlyPayment = baseMonthlyPayment;

  if (p0 <= 0) {
    return {
      baseMonthlyPayment: 0,
      newMonthlyPayment: 0,
      baseTotalInterest: 0,
      prepaymentTotalInterest: 0,
      interestSaved: 0,
      basePayoffMonths: 0,
      prepaymentPayoffMonths: 0,
      monthsSaved: 0,
      yearsSaved: 0,
      firstYearInterest: 0,
      firstYearTaxDeduction: 0,
      firstYearTaxSaved: 0,
      strategy,
    };
  }

  for (let m = 1; m <= 600; m++) {
    if (balance <= 0.01) break;
    monthsToPayoff = m;

    if (m === lumpMonth && lumpSum > 0) {
      balance = Math.max(0, balance - lumpSum);
      if (strategy === 'reduce_payment' && balance > 0) {
        const remainingTerm = Math.max(1, nMonths - m + 1);
        currentMonthlyPayment = calculateStandardMonthlyPayment(balance, annualInterestRatePct, remainingTerm);
      }
    }

    if (balance <= 0.01) break;

    const interest = rMonthly > 0 ? balance * rMonthly : 0;
    totalInterest += interest;
    if (m <= 12) firstYearInterest += interest;

    const scheduledPayment =
      strategy === 'reduce_term' ? baseMonthlyPayment + extraMonthly : currentMonthlyPayment + extraMonthly;

    if (balance + interest <= scheduledPayment) {
      balance = 0;
      break;
    } else {
      const principalPaid = scheduledPayment - interest;
      balance = Math.max(0, balance - principalPaid);
    }
  }

  const interestSaved = Math.max(0, Math.round((baseTotalInterest - totalInterest) * 100) / 100);
  const monthsSaved = Math.max(0, nMonths - monthsToPayoff);
  const firstYearTaxDeduction = Math.min(100000, Math.round(firstYearInterest * 100) / 100);
  const firstYearTaxSaved = Math.round(firstYearTaxDeduction * (taxBracketPct / 100) * 100) / 100;

  return {
    baseMonthlyPayment: Math.round(baseMonthlyPayment * 100) / 100,
    newMonthlyPayment:
      strategy === 'reduce_term'
        ? Math.round((baseMonthlyPayment + extraMonthly) * 100) / 100
        : Math.round(currentMonthlyPayment * 100) / 100,
    baseTotalInterest: Math.round(baseTotalInterest * 100) / 100,
    prepaymentTotalInterest: Math.round(totalInterest * 100) / 100,
    interestSaved,
    basePayoffMonths: nMonths,
    prepaymentPayoffMonths: monthsToPayoff,
    monthsSaved,
    yearsSaved: Math.round((monthsSaved / 12) * 10) / 10,
    firstYearInterest: Math.round(firstYearInterest * 100) / 100,
    firstYearTaxDeduction,
    firstYearTaxSaved,
    strategy,
  };
}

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

function toggleFullSchedule() {
  showFullSchedule = !showFullSchedule;
  if (typeof computePayoff === 'function') computePayoff();
}

// Window exports
window.toggleFullSchedule = toggleFullSchedule;
window.generateDebtAmortizationCSV = generateDebtAmortizationCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;

if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.initStickySummaryBar === 'function') {
  MoneyApp.initStickySummaryBar({
    id: 'debtStickySummary',
    targetSelector: '#kpi-total-debt',
    items: [
      {
        getLabel: () => (LANG === 'en' ? 'Debt-Free' : 'ปลดหนี้'),
        getValue: () => document.getElementById('kpi-debtfree-date')?.textContent?.trim() || '-',
      },
      {
        getLabel: () => (LANG === 'en' ? 'Saved' : 'ประหยัดดอกเบี้ย'),
        getValue: () => document.getElementById('kpi-interest-saved')?.textContent?.trim() || '0',
      },
    ],
  });
}
