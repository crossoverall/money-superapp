const translations = {
  th: {
    title: 'ภาพรวมการเงิน',
    subtitle: 'สรุปความมั่งคั่งและประวัติการเติบโต',
    refreshTitle: 'รีเฟรชข้อมูล',
    resetLayout: 'จัดลำดับเดิม',
    kpisTitle: '📊 สรุปภาพรวมทางการเงิน (Key Financial Indicators)',
    kpiNetworth: 'ความมั่งคั่งสุทธิ (Net Worth)',
    networthSub: 'สินทรัพย์ - หนี้สิน',
    kpiSavings: 'เงินออมต่อเดือน (Cash Flow)',
    kpiRunway: 'สายป่าน (Runway)',
    runwaySub: 'ฉุกเฉินอยู่รอด',
    kpiDebt: 'ยอดหนี้รวม (Debt)',
    taxBracket: 'ฐานภาษีปัจจุบัน',
    taxPayLabel: 'ประมาณการภาษีที่ต้องจ่าย',
    chartTitle: 'แนวโน้มการเติบโต (Trends)',
    btnSnapshot: '+ บันทึกเดือนนี้',
    btnChartNw: '💰 Net Worth',
    btnChartSav: '📈 อัตราการออม',
    btnChartEmg: '🛡️ เงินสำรอง',
    btnChartDebt: '📉 หนี้คงค้าง',
    lblTrajectoryGrowth: 'เติบโตทั้งหมด:',
    lblTrajectoryMom: 'MoM:',
    lblTrajectoryVsStart: '(เทียบจุดเริ่มต้น)',
    historyTitle: 'ประวัติที่บันทึกไว้ (History)',
    btnClearHistory: 'ลบประวัติทั้งหมด',
    emptyHistory: 'ยังไม่มีประวัติที่บันทึกไว้',
    btnRecordFirstSnapshot: '➕ บันทึกจุดแรกเลย',
    quickLinksTitle: 'ไปหน้าเครื่องมือ (Tools)',
    qcRemTitle: '💰 คำนวณเงินคงเหลือ (Remaining)',
    qcRebalTitle: '📊 Rebalance พอร์ต',
    qcSlipTitle: '📄 จำลองสลิปเงินเดือน',
    qcTaxTitle: '🧾 คำนวณภาษีประจำปี',
    qcPvdTitle: '📈 ตารางบันทึก PVD',
    qcDebtTitle: '📉 วางแผนปลดหนี้ (Debt)',
    savedSuccess: '✓ บันทึกสำเร็จ',
    statusHealthy: 'สุขภาพการเงินดี',
    statusCaution: 'ต้องระวัง',
    deleteTitle: 'ลบ',
    eyebrow: 'ภาพรวม (DASHBOARD)',
    goalsTitle: '🎯 เป้าหมายทางการเงิน (Goals & Milestones)',
    btnEditGoals: '⚙️ ตั้งค่าเป้าหมาย',
    goalEmergencyTitle: '🛡️ เงินสำรองฉุกเฉิน (Emergency Fund)',
    goalNetWorthTitle: '💎 ความมั่งคั่งสุทธิ (Net Worth Milestone)',
    goalDebtTitle: '🚀 เป้าหมายปลดหนี้สิน (Debt-Free Goal)',
    lblGoalsModalTitle: '🎯 กำหนดเป้าหมายทางการเงิน',
    lblModalEmergency: '🛡️ เป้าหมายเงินสำรองฉุกเฉิน (เดือนของค่าใช้จ่าย)',
    lblModalNetWorth: '💎 เป้าหมายความมั่งคั่งสุทธิ (บาท)',
    lblGoalEmergencyHorizon: 'ความเร็วการสะสม:',
    lblGoalScenario: 'ผลตอบแทน:',
    lblModalReturnRate: '📈 ผลตอบแทนคาดหวังต่อปีสำหรับเป้าหมายความมั่งคั่ง (%)',
    btnResetGoalsText: 'รีเซ็ตค่าเริ่มต้น',
    btnCloseGoalsModal: 'ยกเลิก',
    btnSaveGoalsText: 'บันทึก',
    monthsUnit: 'เดือน',
    btnPrint: 'พิมพ์',
    btnRefresh: 'รีเฟรช',
    dviewOverview: 'ภาพรวม',
    dviewGoals: 'เป้าหมาย & ประกัน',
    dviewSimulators: 'จำลองอนาคต',
    dviewHistory: 'ประวัติ',
    dviewAll: 'ทั้งหมด (12)',
    printTitle: 'พิมพ์รายงานภาพรวมการเงิน',
    printDocTitle: 'Money Superapp — Financial Overview Report',
    printDocSub: 'รายงานสรุปภาพรวมสถานะการเงินและความมั่งคั่งสุทธิ',
    lblArchiveSnapshots: 'ย้ายข้อมูลเก่าไปคลัง (>1 ปี)',
    lblRestoreArchive: 'กู้คืนคลัง',
    archiveSuccess: (n) => `✓ ย้ายข้อมูลประวัติเก่า ${n} รายการไปจัดเก็บในคลัง IndexedDB สำเร็จ`,
    restoreSuccess: (n) => `✓ กู้คืนประวัติจากคลัง ${n} รายการเรียบร้อยแล้ว`,
    archiveEmpty: 'ไม่มีประวัติที่เก่ากว่า 1 ปีให้จัดเก็บ',
    compTitle: '⚖️ โครงสร้างความมั่งคั่งและสินทรัพย์ (Net Worth Composition)',
    compCash: 'เงินสด & สำรองฉุกเฉิน',
    compInvest: 'พอร์ตการลงทุน',
    compGold: 'ทองคำ & สินทรัพย์จริง (Gold & Physical)',
    compDebt: 'ภาระหนี้สินรวม',
    solvencyTitle: 'อัตราส่วนความมั่งคั่งสุทธิ (Solvency Ratio)',
    solvencyHealthy: 'มั่นคงสูง',
    solvencyModerate: 'ปานกลาง',
    solvencyCaution: 'หนี้สินสูง',
    solvencyDebtFree: 'ปลอดหนี้ 100% 🎉',
    grossAssetsLabel: 'สินทรัพย์รวม: ',
    debtRatioLabel: 'หนี้สินต่อสินทรัพย์ (D/A): ',
    donutCenterNetWorth: 'Net Worth',
    goalFireTitle: '🔥 อิสรภาพทางการเงิน (FIRE Number)',
    lblFireSwrPillsTitle: 'อัตราถอน (SWR):',
    lblFirePassiveIncome: '🛡️ Passive Income ปลอดภัย:',
    lblMcTitle: '🎲 จำลองโอกาสรอดพ้นความยากจน (Monte Carlo Ruin Probability)',
    lblMcP10Title: '📉 กรณีวิกฤต (10th %)',
    lblMcP50Title: '📊 ค่ามัธยฐาน (50th %)',
    lblMcP90Title: '📈 กรณีตลาดดี (90th %)',
    lblMcExpl:
      '💡 <strong>ลำดับผลตอบแทน (Sequence of Returns):</strong> จำลองผลตอบแทนแบบสุ่ม 500 สถานการณ์อิงความผันผวนตลาดจริง (SD 10%) โดยปรับอัตราการถอนตามเงินเฟ้อ 2.5%/ปี เพื่อทดสอบว่าเงินจะหมดก่อนครบ 30 ปีหรือไม่',
    lblModalAnnualExpenses: '🔥 ค่าใช้จ่ายรายปีสำหรับคำนวณ FIRE (บาท/ปี, 0 = ดึงอัตโนมัติ)',
    btnAutoExpenses: 'ดึงอัตโนมัติ (Auto)',
    deflatorTitle: '📉 ปรับลดเงินเฟ้อ &amp; อำนาจซื้อที่แท้จริง (Inflation Deflator &amp; Real Purchasing Power)',
    deflatorRateLabel: 'อัตราเงินเฟ้อเฉลี่ยต่อปี (Inflation Rate):',
    deflatorHorizonLabel: 'ระยะเวลาคาดการณ์ (Horizon Years):',
    cardNominalNW: 'ความมั่งคั่งสุทธิปัจจุบัน (Nominal)',
    cardRealPower: 'อำนาจซื้อที่แท้จริงในอนาคต (Real Power)',
    cardRequiredNominal: 'ยอดเงินที่ต้องมีเพื่อรักษาอำนาจซื้อ',
    deflatorTableTitle: '📊 ตารางเปรียบเทียบอำนาจซื้อลดทอนตามเวลา (Inflation Discount Schedule)',
    healthScoreTitle: '🎯 สุขภาพทางการเงินรอบด้าน 360° (Financial Health Score)',
    pillarRunway: '🛡️ สำรองฉุกเฉิน (Emergency Runway)',
    subPillarRunway: 'เป้าหมาย 6 เดือนขึ้นไป',
    pillarSavings: '💰 วินัยการออม (Savings Discipline)',
    subPillarSavings: 'อัตราการออมต่อรายรับ',
    pillarDebt: '📉 ภาระหนี้ & ความปลอดภัย (Debt Health)',
    subPillarDebt: 'สัดส่วนหนี้ต่อสินทรัพย์ (D/A)',
    pillarWealth: '💎 ความมั่งคั่ง & เกษียณ (FIRE Readiness)',
    subPillarWealth: 'ความก้าวหน้าสู่เป้าหมายเกษียณ',
    pillarTax: '🧾 ประสิทธิภาพการลดหย่อนภาษี (Tax Efficiency)',
    subPillarTax: 'การใช้สิทธิประโยชน์ทางภาษี',
    nextMovesTitle: '⚡ แผนปฏิบัติการแนะนำถัดไป (Next Best Moves)',
    nextMovesSubtitle: 'อิงจากคะแนนสุขภาพ 5 เสาหลัก',
    insPanelTitle: '🛡️ ความคุ้มครองและการประกันชีวิต (Life Insurance Adequacy)',
    insProfileTitle: '📋 สมมติฐานความต้องการความคุ้มครอง (Capital Needs Assumptions)',
    insSyncBtn: 'ดึงข้อมูลอัตโนมัติ',
    insDebtLabel: 'ภาระหนี้สินที่ต้องปิด (Debt):',
    insDebtSub: 'บ้าน/รถ/บัตร',
    insExpensesLabel: 'ค่าใช้จ่ายครอบครัวต่อปี (Expenses/yr):',
    insExpensesSub: 'รายเดือน x 12',
    insSupportYearsLabel: 'ระยะเวลาส่งเสียเลี้ยงดู (Support Years):',
    insChildLabel: 'กองทุนการศึกษาบุตร (Child Fund):',
    insChildSub: 'ค่าเล่าเรียน/เป้าหมาย',
    insEmergencyLabel: 'เงินสำรองฉุกเฉิน/จัดการศพ (Final Expenses):',
    insEmergencySub: 'ค่าใช้จ่ายช่วงเปลี่ยนผ่าน',
    insLiquidLabel: 'สินทรัพย์สภาพคล่องที่มี (Liquid Assets):',
    insLiquidSub: 'เงินสด + พอร์ต',
    insExistingLabel: 'ทุนประกันชีวิตเดิมที่มี (Existing Coverage):',
    insExistingSub: 'กรมธรรม์เดิมรวม',
    insMeterTitle: 'อัตราความคุ้มครองที่ครอบคลุม (Protection Adequacy):',
    cardInsNeeds: 'ทุนประกันที่จำเป็น',
    cardInsResources: 'ทรัพยากรที่มีอยู่เดิม',
    cardInsGap: 'ช่องว่างความคุ้มครอง',
    subInsNeeds: 'หนี้สิน + ค่าครองชีพ',
    subInsResources: 'สินทรัพย์ + ประกันเดิม',
    subInsAdequate: 'ครอบคลุมเพียงพอ',
    subInsShortfall: 'ขาดความคุ้มครอง',
    subInsSurplus: 'มีส่วนเกินความคุ้มครอง',
    insHlvTitle: 'มุมมองมูลค่าชีวิตมนุษย์ (Human Life Value - HLV):',
    insTaxTitle: '🧾 สิทธิประโยชน์ลดหย่อนภาษี (PIT Deduction)',
    insGotoTaxBtn: 'วางแผนภาษี ➔',
    insBridgeTitle: '🛡️ แผนปิดช่องว่างความคุ้มครองด้วยประกันชีวิตแบบชั่วระยะเวลา (Term Life)',
    insBridgeDesc:
      'ประมาณการเบี้ยประกันชีวิตแบบชั่วระยะเวลา (Term Life) คุ้มครองความเสี่ยง 10-20 ปี เน้นทุนประกันสูงเพื่อปิดภาระหนี้และคุ้มครองครอบครัวด้วยเบี้ยที่ประหยัดที่สุด:',
    insTileGap: 'ช่องว่างที่ต้องปิด',
    insTileMonthly: 'ประมาณการเบี้ย/เดือน',
    insTileAnnual: 'เบี้ยต่อปี (ประหยัดภาษี)',
    insBtnBridge: '🛡️ บันทึกเบี้ยประกันลงงบรายจ่าย (Remaining Money) ➔',
    threeBucketTitle: '📦 กลยุทธ์ 3 ถังเกษียณสุข & บำนาญประกันสังคม (Retirement 3-Bucket Strategy)',
    threeBucketAssumptions: '📋 สมมติฐานกระแสเงินสดวัยเกษียณ (Cash Flow Assumptions)',
    threeBucketSyncBtn: 'ดึงข้อมูลอัตโนมัติ',
    threeBucketExpenseLabel: 'ค่าใช้จ่ายยังชีพต่อปี (Living Expense/yr):',
    threeBucketExpenseSub: 'รายเดือน x 12',
    threeBucketSsoLabel: 'บำนาญประกันสังคมต่อเดือน (SSO Pension):',
    threeBucketSsoSub: 'ม.33/39',
    threeBucketElderlyLabel: 'เบี้ยผู้สูงอายุต่อเดือน (Elderly Allowance):',
    threeBucketElderlySub: '600–1,000 บ.',
    threeBucketAssetsLabel: 'มูลค่าพอร์ตเกษียณรวม (Total Assets):',
    threeBucketAssetsSub: 'สินทรัพย์ทั้งหมด',
    threeBucketB1YearsLabel: 'ถังที่ 1: เงินสดครอบคลุม (Cash Years):',
    threeBucketB2YearsLabel: 'ถังที่ 2: ตราสารหนี้ครอบคลุม (Bonds Years):',
    threeBucketBarTitle: 'สัดส่วนพอร์ต 3 ถังเกษียณสุข (Bucket Allocation Breakdown):',
    cardB1: 'ถัง 1: เงินสดสภาพคล่อง',
    cardB2: 'ถัง 2: ตราสารหนี้ & SSO',
    cardB3: 'ถัง 3: หุ้นเติบโตระยะยาว',
    cardBYield: 'ปันผล/ดอกเบี้ยต่อปี',
    subCardB1: 'คุ้มครอง 1-2 ปีแรก',
    subCardB2: 'คุ้มครองปีที่ 3-7',
    subCardB3: 'ลงทุนยาว 8+ ปี',
    dossierTitle: '📋 แฟ้มสรุปการเงินฉบับผู้บริหาร (Executive Financial Dossier)',
    btnMaskAmounts: 'ซ่อนตัวเลข',
    btnUnmaskAmounts: 'แสดงตัวเลข',
    btnPrintDossier: 'พิมพ์แฟ้มสรุป',
    btnShareDossier: 'แชร์แฟ้มสรุป',
    btnShareDossierTitle: 'แชร์แฟ้มสรุปฉบับผู้บริหาร (Web Share / คัดลอก)',
    dossierShareCopied: '✓ คัดลอกแฟ้มสรุปฉบับผู้บริหารลง Clipboard แล้ว!',
    dossierCol1Title: '💰 1. ความมั่งคั่งสุทธิ & หนี้สิน',
    dossierCol2Title: '🛡️ 2. สายป่านฉุกเฉิน & การออม',
    dossierCol3Title: '📈 3. พอร์ตลงทุน & Glidepath',
    dossierCol4Title: '🚀 4. แผนปลดหนี้สิน',
    dossierCol5Title: '🛡️ 5. ความคุ้มครองประกันชีวิต',
    dossierCol6Title: '🧾 6. ภาษีเงินได้ & ขอคืน 50 ทวิ',
    dossierTaxRefund: 'ขอคืน',
    dossierTaxPayable: 'จ่ายเพิ่ม',
    dossierDebtFree: 'ปลอดหนี้แล้ว 🎉',
    dossierAdequate: 'เพียงพอ',
    dossierUnderinsured: 'ยังขาดความคุ้มครอง',
    dossierTimestampNote: 'สร้างขึ้นอัตโนมัติจากข้อมูลจำลองในเครื่องผู้ใช้ 100% Client-Side Private',
    dossierPrivacyNote: '🔒 ความเป็นส่วนตัวสมบูรณ์ ไม่มีการส่งข้อมูลออกนอกอุปกรณ์',
    eduTitle: '🎓 กองทุนการศึกษาบุตร & มหาวิทยาลัย (Child Education & Higher Learning Sinking Fund)',
    eduBadgeDca: 'DCA แนะนำ',
    eduChildAge: 'อายุปัจจุบันของบุตร (ปี)',
    eduTargetAge: 'อายุเมื่อเริ่มเข้ามหาวิทยาลัย (ปี)',
    eduTrack: 'เส้นทางการศึกษา (Education Track)',
    eduExisting: 'เงินที่เตรียมไว้แล้วปัจจุบัน (บาท)',
    eduInflation: 'อัตราเงินเฟ้อค่าเล่าเรียน (% ต่อปี)',
    eduReturn: 'ผลตอบแทนลงทุนคาดหวัง (% ต่อปี)',
    eduTileTotal: 'เงินกองทุนการศึกษาในอนาคต (4 ปี)',
    eduTileShortfall: 'เป้าหมายที่ต้องสะสมเพิ่ม (หลังหักเงินเดิม)',
    eduTileDca: 'ยอด DCA ลงทุนต่อเดือนที่แนะนำ',
    eduBtnBridge: 'ส่งยอด DCA ไปยังงบประมาณ',
    dossierSubAssets: 'สินทรัพย์:',
    dossierSubDebt: 'หนี้สิน:',
    dossierSubSav: 'เงินออม/เดือน:',
    dossierSubSavRate: 'อัตราการออม:',
    dossierSubDca: 'DCA/เดือน:',
    dossierSubGold: 'ทองคำ & อื่นๆ:',
    dossierSubTerm: 'ระยะเวลา:',
    dossierSubPmt: 'ผ่อนต่อเดือน:',
    dossierSubInsNeed: 'ทุนประกันควรมี:',
    dossierSubInsGap: 'ส่วนต่าง:',
    dossierSubTaxAnn: 'ภาษีทั้งปี:',
    dossierSubTaxWith: 'หักแล้ว:',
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
    savingsGoalsTitle: '🎯 แผนเป้าหมายการออมระยะสั้น-กลาง (Savings Goals Planner)',
    savingsGoalsSubtitle: 'คำนวณเงินออมต่อเดือนและจำลองการจัดสรรเงินคงเหลือสุทธิ',
    btnAddGoal: '+ เพิ่มเป้าหมาย',
    goalsSimTitle: '⚡ จำลองการจัดสรรเงินคงเหลือรายเดือน (Surplus Allocation Simulator)',
    goalsSurplusInp: 'เงินคงเหลือรายเดือนที่นำมาจัดสรร (บาท):',
    goalsStrategyTitle: 'กลยุทธ์การจัดสรร (Strategy):',
    stratPriority: 'ความสำคัญ (Priority)',
    stratProportional: 'ตามสัดส่วน (Proportional)',
    stratBalanced: 'เท่ากัน (Balanced)',
    btnSimulateGoals: '🚀 จำลองการจัดสรร',
    lblGoalEditorTitleAdd: 'เพิ่มเป้าหมายการออมใหม่',
    lblGoalEditorTitleEdit: 'แก้ไขเป้าหมายการออม',
    lblModalGoalName: 'ชื่อเป้าหมาย (Goal Name)',
    lblModalGoalTarget: 'เป้าหมาย (บาท)',
    lblModalGoalCurrent: 'สะสมแล้ว (บาท)',
    lblModalGoalMonths: 'ระยะเวลา (เดือน)',
    lblModalGoalRate: 'ผลตอบแทนคาดหวัง (%/ปี)',
    lblModalGoalPriority: 'ลำดับความสำคัญ (Priority)',
    lblModalGoalCategory: 'หมวดหมู่ (Category)',
    btnDeleteGoal: 'ลบเป้าหมาย',
    btnSaveGoal: 'บันทึก',
    btnCloseGoalEditor: 'ยกเลิก',
    emptySavingsGoals: 'ยังไม่มีเป้าหมายการออม — กดปุ่ม + เพื่อเริ่มต้นสร้างเป้าหมาย',
    btnAddFirstGoal: '➕ เพิ่มเป้าหมายแรก',
    goalItemCurrent: 'สะสมแล้ว: ',
    goalItemTarget: 'เป้าหมาย: ',
    goalItemMonths: 'ระยะเวลา: ',
    goalItemReqMonthly: 'ต้องออม: ',
    goalItemReqPerMonth: 'บาท/เดือน',
    goalAllocatedTotal: 'จัดสรรแล้ว: ',
    goalAllocatedRemaining: 'เงินคงเหลือที่ไม่ได้จัดสรร: ',
    goalStatusAchieved: '🎉 สำเร็จแล้ว',
    goalAlertMissingName: 'กรุณาระบุชื่อเป้าหมายและยอดเป้าหมายให้ถูกต้อง',
    goalConfirmDelete: 'คุณแน่ใจหรือไม่ว่าต้องการลบเป้าหมายนี้?',
  },
  en: {
    title: 'Financial Dashboard',
    subtitle: 'Overview of Net Worth and Historical Growth',
    refreshTitle: 'Refresh Data',
    resetLayout: 'Reset Layout',
    kpisTitle: '📊 Key Financial Indicators',
    kpiNetworth: 'Net Worth',
    networthSub: 'Assets - Liabilities',
    kpiSavings: 'Monthly Cash Flow',
    kpiRunway: 'Emergency Runway',
    runwaySub: 'Liquid Survival',
    kpiDebt: 'Total Debt Balance',
    taxBracket: 'Current Tax Bracket',
    taxPayLabel: 'Estimated Tax Payable',
    chartTitle: 'Growth Trends',
    btnSnapshot: '+ Save Snapshot',
    btnChartNw: '💰 Net Worth',
    btnChartSav: '📈 Savings Rate',
    btnChartEmg: '🛡️ Emergency Reserve',
    btnChartDebt: '📉 Debt Balance',
    lblTrajectoryGrowth: 'Total Growth:',
    lblTrajectoryMom: 'MoM:',
    lblTrajectoryVsStart: '(vs start)',
    historyTitle: 'Saved History',
    btnClearHistory: 'Clear All History',
    emptyHistory: 'No snapshot history found',
    btnRecordFirstSnapshot: '➕ Record First Snapshot',
    quickLinksTitle: 'Tools & Calculators',
    qcRemTitle: '💰 Remaining Money & Budget',
    qcRebalTitle: '📊 Rebalance Portfolio',
    qcSlipTitle: '📄 Payslip Simulator',
    qcTaxTitle: '🧾 Income Tax Estimation',
    qcPvdTitle: '📈 PVD & Severance Tax',
    qcDebtTitle: '📉 Debt Payoff Calculator',
    savedSuccess: '✓ Saved successfully',
    statusHealthy: 'Financially Healthy',
    statusCaution: 'Caution',
    deleteTitle: 'Delete',
    eyebrow: 'FINANCIAL DASHBOARD',
    goalsTitle: '🎯 Financial Goals & Milestones',
    btnEditGoals: '⚙️ Configure Goals',
    goalEmergencyTitle: '🛡️ Emergency Runway Goal',
    goalNetWorthTitle: '💎 Net Worth Milestone',
    goalDebtTitle: '🚀 Debt-Free Goal',
    lblGoalsModalTitle: '🎯 Configure Financial Goals',
    lblModalEmergency: '🛡️ Emergency Runway Target (months of expenses)',
    lblModalNetWorth: '💎 Net Worth Milestone Target (THB)',
    lblGoalEmergencyHorizon: 'Accumulation Velocity:',
    lblGoalScenario: 'Return Rate:',
    lblModalReturnRate: '📈 Expected Annual Return for Net Worth Goal (%)',
    btnResetGoalsText: 'Reset Defaults',
    btnCloseGoalsModal: 'Cancel',
    btnSaveGoalsText: 'Save Goals',
    monthsUnit: 'mos',
    btnPrint: 'Print',
    btnRefresh: 'Refresh',
    dviewOverview: 'Overview',
    dviewGoals: 'Goals & Protection',
    dviewSimulators: 'Simulators',
    dviewHistory: 'History',
    dviewAll: 'All (12)',
    printTitle: 'Print Financial Summary Report',
    printDocTitle: 'Money Superapp — Financial Overview Report',
    printDocSub: 'Comprehensive Financial Health & Net Worth Summary',
    lblArchiveSnapshots: 'Archive Older Data (>1 yr)',
    lblRestoreArchive: 'Restore Archive',
    archiveSuccess: (n) => `✓ Archived ${n} historical snapshots to IndexedDB storage`,
    restoreSuccess: (n) => `✓ Restored ${n} snapshots from archive`,
    archiveEmpty: 'No snapshots older than 12 months to archive',
    compTitle: '⚖️ Net Worth & Asset Composition',
    compCash: 'Cash & Emergency Fund',
    compInvest: 'Investment Portfolio',
    compGold: 'Gold & Physical Assets',
    compDebt: 'Total Liabilities & Debt',
    solvencyTitle: 'Solvency Ratio (Net Worth / Assets)',
    solvencyHealthy: 'Highly Solvent',
    solvencyModerate: 'Moderate Leverage',
    solvencyCaution: 'High Leverage',
    solvencyDebtFree: '100% Debt-Free 🎉',
    grossAssetsLabel: 'Gross Assets: ',
    debtRatioLabel: 'Debt-to-Asset (D/A): ',
    donutCenterNetWorth: 'Net Worth',
    goalFireTitle: '🔥 Financial Independence (FIRE Number)',
    lblFireSwrPillsTitle: 'Safe Withdrawal (SWR):',
    lblFirePassiveIncome: '🛡️ Safe Annual Passive Income:',
    lblMcTitle: '🎲 Monte Carlo Retirement Ruin Probability',
    lblMcP10Title: '📉 Bear Market (10th %)',
    lblMcP50Title: '📊 Median Path (50th %)',
    lblMcP90Title: '📈 Bull Market (90th %)',
    lblMcExpl:
      '💡 <strong>Sequence of Returns:</strong> Simulates 500 stochastic market scenarios (SD 10%) with 2.5% inflation-adjusted withdrawals over 30 years to quantify depletion risk.',
    lblModalAnnualExpenses: '🔥 Annual Expenses for FIRE (THB/yr, 0 = Auto)',
    btnAutoExpenses: 'Auto Sync',
    deflatorTitle: '📉 Inflation Deflator &amp; Real Purchasing Power',
    deflatorRateLabel: 'Annual Inflation Rate:',
    deflatorHorizonLabel: 'Projection Horizon:',
    cardNominalNW: 'Current Net Worth (Nominal)',
    cardRealPower: 'Future Real Purchasing Power',
    cardRequiredNominal: 'Target Needed to Preserve Real Wealth',
    deflatorTableTitle: '📊 Multi-Year Purchasing Power Discount Schedule',
    healthScoreTitle: '🎯 360° Financial Health Scorecard',
    pillarRunway: '🛡️ Emergency Runway',
    subPillarRunway: 'Benchmark: 6+ months of expenses',
    pillarSavings: '💰 Savings Discipline',
    subPillarSavings: 'Savings rate of total income',
    pillarDebt: '📉 Debt Health & Solvency',
    subPillarDebt: 'Debt-to-Asset ratio (D/A)',
    pillarWealth: '💎 Wealth & FIRE Readiness',
    subPillarWealth: 'Progress toward retirement target',
    pillarTax: '🧾 Tax Deduction Efficiency',
    subPillarTax: 'Utilization of tax optimization allowances',
    nextMovesTitle: '⚡ Priority Next Best Moves (1-Click Action)',
    nextMovesSubtitle: 'Tailored to your 5-pillar health score',
    insPanelTitle: '🛡️ Life Insurance Adequacy & Protection Gap',
    insProfileTitle: '📋 Capital Needs Analysis Assumptions',
    insSyncBtn: 'Auto Sync Data',
    insDebtLabel: 'Outstanding Debt Clearance (Debt):',
    insDebtSub: 'Mortgage/Auto/Cards',
    insExpensesLabel: 'Annual Living Expenses (Expenses/yr):',
    insExpensesSub: 'Monthly exp x 12',
    insSupportYearsLabel: 'Support Duration (Support Years):',
    insChildLabel: 'Children Education Fund (Child Fund):',
    insChildSub: 'College / milestones',
    insEmergencyLabel: 'Emergency & Final Expenses:',
    insEmergencySub: 'Transition cushion',
    insLiquidLabel: 'Current Liquid Assets (Liquid Assets):',
    insLiquidSub: 'Cash + Portfolio',
    insExistingLabel: 'Existing Life Coverage (Existing Coverage):',
    insExistingSub: 'Current sum assured',
    insMeterTitle: 'Protection Adequacy Ratio:',
    cardInsNeeds: 'Total Capital Needed',
    cardInsResources: 'Existing Resources',
    cardInsGap: 'Protection Gap',
    subInsNeeds: 'Debt + living expenses',
    subInsResources: 'Liquid assets + insurance',
    subInsAdequate: 'Adequately Covered',
    subInsShortfall: 'Coverage Shortfall',
    subInsSurplus: 'Coverage Surplus',
    insHlvTitle: 'Human Life Value (HLV) Perspective:',
    insTaxTitle: '🧾 Tax Deduction Opportunity (PIT)',
    insGotoTaxBtn: 'Tax Planning ➔',
    insBridgeTitle: '🛡️ Term Life Insurance Protection Gap Elimination Plan',
    insBridgeDesc:
      'Estimated pure term life insurance premium (10-20 yrs) to eliminate debt liabilities and protect dependents at the most cost-effective rate:',
    insTileGap: 'Protection Gap',
    insTileMonthly: 'Est. Monthly Premium',
    insTileAnnual: 'Annual Premium (Tax Savings)',
    insBtnBridge: '🛡️ Bridge Term Life Premium to Budget (Remaining Money) ➔',
    threeBucketTitle: '📦 Retirement 3-Bucket Strategy & SSO Drawdown',
    threeBucketAssumptions: '📋 Retirement Cash Flow Assumptions',
    threeBucketSyncBtn: 'Auto-Sync Data',
    threeBucketExpenseLabel: 'Annual Living Expenses (Living Expense/yr):',
    threeBucketExpenseSub: 'Monthly x 12',
    threeBucketSsoLabel: 'Monthly Social Security Pension (SSO):',
    threeBucketSsoSub: 'Sec 33/39',
    threeBucketElderlyLabel: 'Monthly Senior Allowance (Elderly Allowance):',
    threeBucketElderlySub: '600–1,000 THB',
    threeBucketAssetsLabel: 'Total Accumulated Retirement Assets:',
    threeBucketAssetsSub: 'Total Portfolio',
    threeBucketB1YearsLabel: 'Bucket 1: Cash Horizon (Cash Years):',
    threeBucketB2YearsLabel: 'Bucket 2: Bonds Horizon (Bonds Years):',
    threeBucketBarTitle: '3-Bucket Portfolio Allocation Breakdown:',
    cardB1: 'Bucket 1: Cash Cushion',
    cardB2: 'Bucket 2: Bonds & SSO',
    cardB3: 'Bucket 3: Growth Equities',
    cardBYield: 'Annual Yield/Dividends',
    subCardB1: 'First 1-2 Years Buffer',
    subCardB2: 'Years 3-7 Income Engine',
    subCardB3: 'Long-term 8+ Years Growth',
    dossierTitle: '📋 Executive Financial Dossier',
    btnMaskAmounts: 'Mask Amounts',
    btnUnmaskAmounts: 'Show Amounts',
    btnPrintDossier: 'Print Dossier',
    btnShareDossier: 'Share Dossier',
    btnShareDossierTitle: 'Share Executive Financial Dossier (Native Share / Clipboard)',
    dossierShareCopied: '✓ Executive Dossier summary copied to clipboard!',
    dossierCol1Title: '💰 1. Net Worth & Liabilities',
    dossierCol2Title: '🛡️ 2. Emergency Runway & Savings',
    dossierCol3Title: '📈 3. Investment & Glidepath',
    dossierCol4Title: '🚀 4. Debt Elimination Plan',
    dossierCol5Title: '🛡️ 5. Life Insurance Protection',
    dossierCol6Title: '🧾 6. PIT Tax & 50 Tawi Refund',
    dossierTaxRefund: 'Refund',
    dossierTaxPayable: 'Payable',
    dossierDebtFree: 'Debt-Free 🎉',
    dossierAdequate: 'Adequate',
    dossierUnderinsured: 'Coverage Gap',
    dossierTimestampNote: 'Synthesized automatically from local device state (100% Client-Side Private)',
    dossierPrivacyNote: '🔒 Zero Telemetry: Completely private, no data leaves your device',
    eduTitle: '🎓 Child Education & Higher Learning Sinking Fund Planner',
    eduBadgeDca: 'Recommended DCA',
    eduChildAge: "Child's Current Age (Years)",
    eduTargetAge: 'Target College Entry Age (Years)',
    eduTrack: 'Education Track',
    eduExisting: 'Existing Dedicated Savings (THB)',
    eduInflation: 'Tuition Inflation Rate (% p.a.)',
    eduReturn: 'Expected Investment Return (% p.a.)',
    eduTileTotal: 'Future University Fund Needed (4 Yrs)',
    eduTileShortfall: 'Net Sinking Fund Shortfall',
    eduTileDca: 'Recommended Monthly DCA Target',
    eduBtnBridge: 'Bridge Monthly DCA to Budget',
    dossierSubAssets: 'Assets:',
    dossierSubDebt: 'Liabilities:',
    dossierSubSav: 'Savings/Mo:',
    dossierSubSavRate: 'Savings Rate:',
    dossierSubDca: 'DCA/Mo:',
    dossierSubGold: 'Gold & Others:',
    dossierSubTerm: 'Payoff Horizon:',
    dossierSubPmt: 'Payment/Mo:',
    dossierSubInsNeed: 'Required Coverage:',
    dossierSubInsGap: 'Coverage Gap:',
    dossierSubTaxAnn: 'Annual Tax:',
    dossierSubTaxWith: 'Tax Withheld:',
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
    savingsGoalsTitle: '🎯 Short & Medium-Term Savings Goals Planner',
    savingsGoalsSubtitle: 'Compute monthly required savings and simulate surplus distribution',
    btnAddGoal: '+ Add Goal',
    goalsSimTitle: '⚡ Monthly Surplus Allocation Simulator',
    goalsSurplusInp: 'Monthly Surplus Budget (THB):',
    goalsStrategyTitle: 'Allocation Strategy:',
    stratPriority: 'Priority',
    stratProportional: 'Proportional',
    stratBalanced: 'Balanced',
    btnSimulateGoals: '🚀 Simulate Allocation',
    lblGoalEditorTitleAdd: 'Add New Savings Goal',
    lblGoalEditorTitleEdit: 'Edit Savings Goal',
    lblModalGoalName: 'Goal Name',
    lblModalGoalTarget: 'Target Amount (THB)',
    lblModalGoalCurrent: 'Current Amount (THB)',
    lblModalGoalMonths: 'Horizon (Months)',
    lblModalGoalRate: 'Expected Return (%/yr)',
    lblModalGoalPriority: 'Priority Level',
    lblModalGoalCategory: 'Category',
    btnDeleteGoal: 'Delete Goal',
    btnSaveGoal: 'Save Goal',
    btnCloseGoalEditor: 'Cancel',
    emptySavingsGoals: 'No savings goals configured — click + to create one',
    btnAddFirstGoal: '➕ Add First Goal',
    goalItemCurrent: 'Current: ',
    goalItemTarget: 'Target: ',
    goalItemMonths: 'Horizon: ',
    goalItemReqMonthly: 'Required: ',
    goalItemReqPerMonth: 'THB/mo',
    goalAllocatedTotal: 'Total Allocated: ',
    goalAllocatedRemaining: 'Unallocated Surplus: ',
    goalStatusAchieved: '🎉 Achieved',
    goalAlertMissingName: 'Please enter a valid goal name and target amount',
    goalConfirmDelete: 'Are you sure you want to delete this goal?',
  },
};

if (typeof window !== 'undefined' && window.MoneyApp?.I18n) {
  window.MoneyApp.I18n.register('th', translations.th);
  window.MoneyApp.I18n.register('en', translations.en);
}

let deflatorState = {
  inflationRate: 2.5,
  horizonYears: 10,
  currentNetWorth: 0,
};

function applyLocalization() {
  document.title = LANG === 'en' ? 'Financial Dashboard — Money Superapp' : 'ภาพรวมการเงิน — Money Superapp';
  if (typeof window !== 'undefined' && window.MoneyApp?.I18n) {
    window.MoneyApp.I18n.setLanguage(LANG);
    window.MoneyApp.I18n.applyLocalization(document, LANG);
  }
  const t = translations[LANG] || translations.th;

  const textMapping = {
    'lbl-eyebrow': t.eyebrow,
    'txt-title': t.title,
    'lbl-subtitle': t.subtitle,
    lblResetDashboardLayout: t.resetLayout,
    'lbl-kpis-title': t.kpisTitle,
    'lbl-kpi-networth': t.kpiNetworth,
    'lbl-kpi-nw-sub': t.networthSub,
    'lbl-kpi-savings': t.kpiSavings,
    'lbl-kpi-runway': t.kpiRunway,
    'lbl-kpi-rw-sub': t.runwaySub,
    'lbl-kpi-debt': t.kpiDebt,
    'lbl-tax-bracket': t.taxBracket,
    'lbl-tax-pay-label': t.taxPayLabel,
    'lbl-chart-title-txt': t.chartTitle,
    'lbl-btn-snapshot': t.btnSnapshot,
    'btn-chart-nw': t.btnChartNw,
    'btn-chart-sav': t.btnChartSav,
    'btn-chart-emg': t.btnChartEmg,
    'btn-chart-debt': t.btnChartDebt,
    'lbl-trajectory-growth-txt': t.lblTrajectoryGrowth,
    'lbl-trajectory-mom-txt': t.lblTrajectoryMom,
    'lbl-trajectory-vs-start': t.lblTrajectoryVsStart,
    'lbl-history-title': t.historyTitle,
    'btn-clear-history': t.btnClearHistory,
    'lbl-quick-links': t.quickLinksTitle,
    'qc-rem-title': t.qcRemTitle,
    'qc-rebal-title': t.qcRebalTitle,
    'qc-slip-title': t.qcSlipTitle,
    'qc-tax-title': t.qcTaxTitle,
    'qc-pvd-title': t.qcPvdTitle,
    'qc-debt-title': t.qcDebtTitle,
    'lbl-goals-title': t.goalsTitle,
    'lbl-btn-edit-goals': t.btnEditGoals,
    'lbl-goal-emergency-title': t.goalEmergencyTitle,
    'lbl-goal-networth-title': t.goalNetWorthTitle,
    'lbl-goal-debt-title': t.goalDebtTitle,
    'lbl-goal-fire-title': t.goalFireTitle,
    'lbl-fire-swr-pills-title': t.lblFireSwrPillsTitle,
    'lbl-fire-passive-income': t.lblFirePassiveIncome,
    lblGoalsModalTitle: t.lblGoalsModalTitle,
    lblModalEmergency: t.lblModalEmergency,
    lblModalNetWorth: t.lblModalNetWorth,
    lblModalAnnualExpenses: t.lblModalAnnualExpenses,
    btnAutoExpenses: t.btnAutoExpenses,
    'lbl-goal-emergency-horizon-title': t.lblGoalEmergencyHorizon,
    'lbl-scenario-title': t.lblGoalScenario,
    lblModalReturnRate: t.lblModalReturnRate,
    btnResetGoalsText: t.btnResetGoalsText,
    btnCloseGoalsModal: t.btnCloseGoalsModal,
    btnSaveGoalsText: t.btnSaveGoalsText,
    'lbl-btn-print': t.btnPrint,
    'lbl-btn-refresh': t.btnRefresh,
    'lbl-dview-overview': t.dviewOverview,
    'lbl-dview-goals': t.dviewGoals,
    'lbl-dview-simulators': t.dviewSimulators,
    'lbl-dview-history': t.dviewHistory,
    'lbl-dview-all': t.dviewAll,
    'lbl-print-doc-title': t.printDocTitle,
    'lbl-print-doc-sub': t.printDocSub,
    lblArchiveSnapshots: t.lblArchiveSnapshots,
    lblRestoreArchive: t.lblRestoreArchive,
    'lbl-composition-title': t.compTitle,
    'lbl-comp-cash': t.compCash,
    'lbl-comp-invest': t.compInvest,
    'lbl-comp-gold': t.compGold,
    'lbl-comp-debt': t.compDebt,
    'lbl-solvency-title': t.solvencyTitle,
    'lbl-donut-center-title': t.donutCenterNetWorth,
    'lbl-deflator-title': t.deflatorTitle,
    'lbl-deflator-rate': t.deflatorRateLabel,
    'lbl-deflator-horizon': t.deflatorHorizonLabel,
    'lbl-card-nominal-nw': t.cardNominalNW,
    'lbl-card-real-power': t.cardRealPower,
    'lbl-card-required-nominal': t.cardRequiredNominal,
    'lbl-deflator-table-title': t.deflatorTableTitle,
    'lbl-health-score-title': t.healthScoreTitle,
    'lbl-pillar-runway': t.pillarRunway,
    'sub-pillar-runway': t.subPillarRunway,
    'lbl-pillar-savings': t.pillarSavings,
    'sub-pillar-savings': t.subPillarSavings,
    'lbl-pillar-debt': t.pillarDebt,
    'sub-pillar-debt': t.subPillarDebt,
    'lbl-pillar-wealth': t.pillarWealth,
    'sub-pillar-wealth': t.subPillarWealth,
    'lbl-pillar-tax': t.pillarTax,
    'sub-pillar-tax': t.subPillarTax,
    'lbl-next-moves-title': t.nextMovesTitle,
    'lbl-next-moves-subtitle': t.nextMovesSubtitle,
    'lbl-mc-title': t.lblMcTitle,
    'lbl-mc-p10-title': t.lblMcP10Title,
    'lbl-mc-p50-title': t.lblMcP50Title,
    'lbl-mc-p90-title': t.lblMcP90Title,
    'lbl-ins-title': t.insPanelTitle,
    'lbl-ins-profile-title': t.insProfileTitle,
    lblSyncInsurance: t.insSyncBtn,
    'lbl-ins-debt': t.insDebtLabel,
    'lbl-ins-debt-sub': t.insDebtSub,
    'lbl-ins-expenses': t.insExpensesLabel,
    'lbl-ins-expenses-sub': t.insExpensesSub,
    'lbl-ins-support-years': t.insSupportYearsLabel,
    'lbl-ins-child': t.insChildLabel,
    'lbl-ins-child-sub': t.insChildSub,
    'lbl-ins-emergency': t.insEmergencyLabel,
    'lbl-ins-emergency-sub': t.insEmergencySub,
    'lbl-ins-liquid': t.insLiquidLabel,
    'lbl-ins-liquid-sub': t.insLiquidSub,
    'lbl-ins-existing': t.insExistingLabel,
    'lbl-ins-existing-sub': t.insExistingSub,
    'lbl-ins-meter-title': t.insMeterTitle,
    'lbl-card-ins-needs': t.cardInsNeeds,
    'lbl-card-ins-resources': t.cardInsResources,
    'lbl-card-ins-gap': t.cardInsGap,
    'sub-ins-needs-breakdown': t.subInsNeeds,
    'sub-ins-resources-breakdown': t.subInsResources,
    'lbl-ins-hlv-title': t.insHlvTitle,
    'lbl-ins-tax-title': t.insTaxTitle,
    'btn-ins-goto-tax': t.insGotoTaxBtn,
    'lbl-ins-bridge-title': t.insBridgeTitle,
    'lbl-ins-bridge-desc': t.insBridgeDesc,
    'lbl-ins-tile-gap': t.insTileGap,
    'lbl-ins-tile-monthly': t.insTileMonthly,
    'lbl-ins-tile-annual': t.insTileAnnual,
    'lbl-btn-bridge-ins': t.insBtnBridge,
    'lbl-three-bucket-title': t.threeBucketTitle,
    'lbl-bucket-assumptions-title': t.threeBucketAssumptions,
    lblSyncThreeBuckets: t.threeBucketSyncBtn,
    'lbl-bucket-expense': t.threeBucketExpenseLabel,
    'lbl-bucket-expense-sub': t.threeBucketExpenseSub,
    'lbl-bucket-sso': t.threeBucketSsoLabel,
    'lbl-bucket-sso-sub': t.threeBucketSsoSub,
    'lbl-bucket-elderly': t.threeBucketElderlyLabel,
    'lbl-bucket-elderly-sub': t.threeBucketElderlySub,
    'lbl-bucket-assets': t.threeBucketAssetsLabel,
    'lbl-bucket-assets-sub': t.threeBucketAssetsSub,
    'lbl-bucket-b1-years': t.threeBucketB1YearsLabel,
    'lbl-bucket-b2-years': t.threeBucketB2YearsLabel,
    'lbl-bucket-bar-title': t.threeBucketBarTitle,
    'lbl-card-b1': t.cardB1,
    'lbl-card-b2': t.cardB2,
    'lbl-card-b3': t.cardB3,
    'lbl-card-b-yield': t.cardBYield,
    'sub-card-b1': t.subCardB1,
    'sub-card-b2': t.subCardB2,
    'sub-card-b3': t.subCardB3,
    'lbl-dossier-title': t.dossierTitle,
    lblBtnPrintDossier: t.btnPrintDossier,
    lblBtnShareDossier: t.btnShareDossier,
    'lbl-dossier-col1-title': t.dossierCol1Title,
    'lbl-dossier-col2-title': t.dossierCol2Title,
    'lbl-dossier-col3-title': t.dossierCol3Title,
    'lbl-dossier-col4-title': t.dossierCol4Title,
    'lbl-dossier-col5-title': t.dossierCol5Title,
    'lbl-dossier-col6-title': t.dossierCol6Title,
    'dossier-timestamp-note': t.dossierTimestampNote,
    'dossier-privacy-indicator': t.dossierPrivacyNote,
    'lbl-edu-title': t.eduTitle,
    'badge-edu-dca': t.eduBadgeDca,
    'lbl-edu-child-age': t.eduChildAge,
    'lbl-edu-target-age': t.eduTargetAge,
    'lbl-edu-track': t.eduTrack,
    'lbl-edu-existing': t.eduExisting,
    'lbl-edu-inflation': t.eduInflation,
    'lbl-edu-return': t.eduReturn,
    'lbl-tile-edu-total': t.eduTileTotal,
    'lbl-tile-edu-shortfall': t.eduTileShortfall,
    'lbl-tile-edu-dca': t.eduTileDca,
    'lbl-btn-bridge-edu': t.eduBtnBridge,
    'lbl-dossier-sub-assets': t.dossierSubAssets,
    'lbl-dossier-sub-debt': t.dossierSubDebt,
    'lbl-dossier-sub-sav': t.dossierSubSav,
    'lbl-dossier-sub-savrate': t.dossierSubSavRate,
    'lbl-dossier-sub-dca': t.dossierSubDca,
    'lbl-dossier-sub-gold': t.dossierSubGold,
    'lbl-dossier-sub-term': t.dossierSubTerm,
    'lbl-dossier-sub-pmt': t.dossierSubPmt,
    'lbl-dossier-sub-insneed': t.dossierSubInsNeed,
    'lbl-dossier-sub-insgap': t.dossierSubInsGap,
    'lbl-dossier-sub-taxann': t.dossierSubTaxAnn,
    'lbl-dossier-sub-taxwith': t.dossierSubTaxWith,
    'lbl-savings-goals-title': t.savingsGoalsTitle,
    'lbl-savings-goals-subtitle': t.savingsGoalsSubtitle,
    'lbl-btn-add-goal': t.btnAddGoal,
    'lbl-goals-sim-title': t.goalsSimTitle,
    'lbl-goals-surplus-inp': t.goalsSurplusInp,
    'lbl-goals-strategy-title': t.goalsStrategyTitle,
    'lbl-strat-priority': t.stratPriority,
    'lbl-strat-proportional': t.stratProportional,
    'lbl-strat-balanced': t.stratBalanced,
    'lbl-btn-simulate-goals': t.btnSimulateGoals,
    lblModalGoalName: t.lblModalGoalName,
    lblModalGoalTarget: t.lblModalGoalTarget,
    lblModalGoalCurrent: t.lblModalGoalCurrent,
    lblModalGoalMonths: t.lblModalGoalMonths,
    lblModalGoalRate: t.lblModalGoalRate,
    lblModalGoalPriority: t.lblModalGoalPriority,
    lblModalGoalCategory: t.lblModalGoalCategory,
    btnDeleteGoalEditor: t.btnDeleteGoal,
    btnSaveGoalEditor: t.btnSaveGoal,
    btnCloseGoalEditor: t.btnCloseGoalEditor,
    lblGoalEditorTitle: t.lblGoalEditorTitleAdd,
  };

  const selEdu = document.getElementById('selEduTrack');
  if (selEdu?.options && selEdu.options.length >= 5) {
    if (LANG === 'en') {
      selEdu.options[0].text = 'Thai Public University (~60,000 THB/yr)';
      selEdu.options[1].text = 'Bilingual / English Program (~200,000 THB/yr)';
      selEdu.options[2].text = 'Thai Private University (~120,000 THB/yr)';
      selEdu.options[3].text = 'International University in Thailand (~650,000 THB/yr)';
      selEdu.options[4].text = 'Overseas University Degree (~1,800,000 THB/yr)';
    } else {
      selEdu.options[0].text = 'มหาวิทยาลัยรัฐบาลไทย (~60,000 บ./ปี)';
      selEdu.options[1].text = 'หลักสูตรสองภาษา / EP (~200,000 บ./ปี)';
      selEdu.options[2].text = 'มหาวิทยาลัยเอกชน (~120,000 บ./ปี)';
      selEdu.options[3].text = 'มหาวิทยาลัยนานาชาติในไทย (~650,000 บ./ปี)';
      selEdu.options[4].text = 'มหาวิทยาลัยต่างประเทศ (~1,800,000 บ./ปี)';
    }
  }

  const selPrio = document.getElementById('inpGoalEditPriority');
  if (selPrio?.options && selPrio.options.length >= 3) {
    if (LANG === 'en') {
      selPrio.options[0].text = '1 - High Priority';
      selPrio.options[1].text = '2 - Medium Priority';
      selPrio.options[2].text = '3 - Low Priority';
    } else {
      selPrio.options[0].text = '1 - สำคัญสูงสุด (High)';
      selPrio.options[1].text = '2 - สำคัญปานกลาง (Medium)';
      selPrio.options[2].text = '3 - สำคัญทั่วไป (Low)';
    }
  }

  const selCat = document.getElementById('inpGoalEditCategory');
  if (selCat?.options && selCat.options.length >= 5) {
    if (LANG === 'en') {
      selCat.options[0].text = '🛡️ Emergency Reserve';
      selCat.options[1].text = '✈️ Travel & Vacation';
      selCat.options[2].text = '🏠 Housing & Property';
      selCat.options[3].text = '🎓 Education';
      selCat.options[4].text = '🎯 Other';
    } else {
      selCat.options[0].text = '🛡️ สำรองฉุกเฉิน (Emergency)';
      selCat.options[1].text = '✈️ ท่องเที่ยว (Travel)';
      selCat.options[2].text = '🏠 ที่อยู่อาศัย (Housing)';
      selCat.options[3].text = '🎓 การศึกษา (Education)';
      selCat.options[4].text = '🎯 อื่นๆ (Other)';
    }
  }

  const inpGoalName = document.getElementById('inpGoalEditName');
  if (inpGoalName) {
    inpGoalName.placeholder = LANG === 'en' ? 'e.g. House Down Payment, Japan Vacation' : 'เช่น เงินดาวน์บ้าน, ท่องเที่ยวญี่ปุ่น';
  }

  const mcExplEl = document.getElementById('lbl-mc-expl');
  if (mcExplEl) mcExplEl.innerHTML = t.lblMcExpl;

  Object.keys(textMapping).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = textMapping[id];
  });

  document.querySelectorAll('.lbl-months-unit').forEach((el) => {
    el.textContent = t.monthsUnit;
  });

  const btnRefresh = document.getElementById('btn-refresh');
  if (btnRefresh) btnRefresh.title = t.refreshTitle;

  const btnPrint = document.getElementById('btn-print');
  if (btnPrint) btnPrint.title = t.printTitle;

  const btnShareDossier = document.getElementById('btnShareDossier');
  if (btnShareDossier) btnShareDossier.title = t.btnShareDossierTitle;

  const btnHor5 = document.getElementById('btnHorPreset5');
  if (btnHor5) btnHor5.textContent = LANG === 'en' ? '5 Yrs' : '5 ปี';
  const btnHor10 = document.getElementById('btnHorPreset10');
  if (btnHor10) btnHor10.textContent = LANG === 'en' ? '10 Yrs' : '10 ปี';
  const btnHor20 = document.getElementById('btnHorPreset20');
  if (btnHor20) btnHor20.textContent = LANG === 'en' ? '20 Yrs' : '20 ปี';
  const btnHor30 = document.getElementById('btnHorPreset30');
  if (btnHor30) btnHor30.textContent = LANG === 'en' ? '30 Yrs' : '30 ปี';

  const btnIns3 = document.getElementById('btnInsYear3');
  if (btnIns3) btnIns3.textContent = LANG === 'en' ? '3 Yrs' : '3 ปี';
  const btnIns5 = document.getElementById('btnInsYear5');
  if (btnIns5) btnIns5.textContent = LANG === 'en' ? '5 Yrs' : '5 ปี';
  const btnIns10 = document.getElementById('btnInsYear10');
  if (btnIns10) btnIns10.textContent = LANG === 'en' ? '10 Yrs' : '10 ปี';
  const btnIns15 = document.getElementById('btnInsYear15');
  if (btnIns15) btnIns15.textContent = LANG === 'en' ? '15 Yrs' : '15 ปี';
  const btnIns20 = document.getElementById('btnInsYear20');
  if (btnIns20) btnIns20.textContent = LANG === 'en' ? '20 Yrs' : '20 ปี';

  const btnMc = document.getElementById('btn-toggle-mc');
  if (btnMc) {
    btnMc.textContent = LANG === 'en' ? '📊 View 1,000 Trials Analysis' : '📊 ดูผลวิเคราะห์ 1,000 การทดลอง';
  }
  const horiDisplay = document.getElementById('valInflationHorizonDisplay');
  if (horiDisplay) {
    horiDisplay.textContent = `${deflatorState.horizonYears || 10} ${LANG === 'en' ? 'yrs' : 'ปี'}`;
  }
  const goalButtons = document.querySelectorAll('#goalsModal button[onclick^="setGoalAnnualExpensesPreset"]');
  goalButtons.forEach((btn) => {
    const fn = btn.getAttribute('onclick') || '';
    if (fn.includes('360000')) btn.textContent = LANG === 'en' ? '360K (30k/mo)' : '360K (30k/ด.)';
    else if (fn.includes('600000')) btn.textContent = LANG === 'en' ? '600K (50k/mo)' : '600K (50k/ด.)';
    else if (fn.includes('1200000')) btn.textContent = LANG === 'en' ? '1.2M (100k/mo)' : '1.2M (100k/ด.)';
  });
}

applyLocalization();

const SNAPSHOT_KEY = 'moneySuperapp.historicalSnapshots.v1';
let chartMode = 'networth';

/**
 * Read cross-calculator live state from localStorage
 */
function gatherFinancialProfile() {
  // 1. Rebalance
  let portfolioVal = 0;
  try {
    const raw = localStorage.getItem('rebalanceCalculator.state.v1');
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.buckets)) {
        portfolioVal = s.buckets.reduce(
          (bSum, b) => bSum + (b.assets || []).reduce((aSum, a) => aSum + parseNum(a.value), 0),
          0,
        );
      }
    }
  } catch (_e) {}

  // 1.1 Thai Gold & Physical Assets (Roadmap Phase 72)
  let goldVal = 0;
  let goldWeightBaht = 0;
  try {
    const rawGold = localStorage.getItem('moneySuperapp.thaiGold.state.v1');
    if (rawGold) {
      const gs = JSON.parse(rawGold);
      if (gs && typeof gs === 'object') {
        const goldType = gs.goldType || 'bar';
        const weightUnit = gs.weightUnit || 'baht';
        const weight = parseNum(gs.weight);
        const costPerBaht = parseNum(gs.costPerBaht);
        const blockFee = parseNum(gs.blockFee);
        const marketPrice = parseNum(gs.marketPrice);
        const lots = Array.isArray(gs.lots) ? gs.lots : [];

        if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.calculateThaiGoldMetrics === 'function') {
          const params = {
            goldType,
            weightUnit,
            weight,
            costPerBaht,
            blockFee,
            currentMarketPrice: marketPrice,
          };
          if (lots.length > 0) {
            params.tranches = lots.map((lot) => ({
              goldType: lot.goldType || goldType,
              weightUnit: lot.weightUnit || 'baht',
              weight: parseNum(lot.weight),
              costPerBaht: parseNum(lot.costPerBaht),
              blockFee: parseNum(lot.blockFee),
            }));
          }
          const m = MoneyApp.calculateThaiGoldMetrics(params);
          goldVal = m.marketValue || 0;
          goldWeightBaht = m.activeWeightBaht || 0;
        } else {
          let totalBaht = 0;
          if (lots.length > 0) {
            totalBaht = lots.reduce((sum, l) => sum + parseNum(l.weight), 0);
          } else {
            totalBaht = weight;
          }
          goldVal = totalBaht * marketPrice;
          goldWeightBaht = totalBaht;
        }
      }
    }
  } catch (_e) {}

  // 2. Remaining Money & Cash Flow
  let monthlyIncome = 0;
  let monthlyExpense = 0;
  let monthlySavings = 0;
  let monthlyInvest = 0;
  let emergencyReserve = 0;
  let runwayMonths = 0;
  try {
    const raw = localStorage.getItem('remainingMoneyCalculator.state.v1');
    if (raw) {
      const s = JSON.parse(raw);
      if (s) {
        monthlyIncome = (s.incomes || []).reduce((sum, i) => sum + parseNum(i.value), 0);
        monthlyExpense = (s.expenses || []).reduce((sum, e) => sum + parseNum(e.value), 0);
        monthlySavings = (s.savings || []).reduce((sum, sa) => sum + parseNum(sa.value), 0);
        monthlyInvest = Math.max(0, monthlyIncome - monthlyExpense - monthlySavings);
        emergencyReserve = parseNum(s.currentEmergencyReserve);
        if (monthlyExpense > 0 && emergencyReserve > 0) {
          runwayMonths = emergencyReserve / monthlyExpense;
        }
      }
    }
  } catch (_e) {}

  // 3. Tax
  let estimatedTax = 0;
  let topMarginalRate = 0;
  try {
    const raw = localStorage.getItem('moneySuperapp.taxBase');
    if (raw) {
      const s = JSON.parse(raw);
      let pvd = 0;
      let sso = 0;
      let totalInc = 0;
      if (s?.incomeMode === 'yearly') {
        const yInc = parseNum(s?.yearlyIncome);
        const yBonus = parseNum(s?.yearlyBonus || s?.bonus);
        totalInc = yInc + yBonus;
        pvd =
          s?.yearlyPvd !== undefined && s?.yearlyPvd !== '' ? parseNum(s?.yearlyPvd) : yInc * (parseNum(s?.pvd) / 100);
        sso = s?.yearlySso !== undefined && s?.yearlySso !== '' ? parseNum(s?.yearlySso) : 0;
      } else {
        const salary = Math.max(0, parseNum(s?.salary));
        const bonus = Math.max(0, parseNum(s?.bonus));
        totalInc = salary * 12 + bonus;
        pvd = salary * 12 * (parseNum(s?.pvd) / 100);
        const ssoCapVal = parseNum(s?.ssoCap !== undefined ? s?.ssoCap : 875);
        sso = ssoCapVal > 0 ? Math.min(salary * 0.05, ssoCapVal) * 12 : 0;
      }
      if (totalInc > 0) {
        const expense = Math.min(totalInc * 0.5, 100000);
        const net = Math.max(
          0,
          totalInc - expense - 60000 - pvd - sso - parseNum(s?.fundDeduct) - parseNum(s?.thaiEsgDeduct),
        );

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
        let rem = net;
        for (const b of brackets) {
          if (rem <= 0) break;
          const taxable = Math.min(rem, b.limit);
          estimatedTax += taxable * b.rate;
          rem -= taxable;
        }

        if (net <= 150000) topMarginalRate = 0;
        else if (net <= 300000) topMarginalRate = 5;
        else if (net <= 500000) topMarginalRate = 10;
        else if (net <= 750000) topMarginalRate = 15;
        else if (net <= 1000000) topMarginalRate = 20;
        else if (net <= 2000000) topMarginalRate = 25;
        else if (net <= 5000000) topMarginalRate = 30;
        else topMarginalRate = 35;
      }
    }
  } catch (_e) {}

  // 4. Debt
  let totalDebt = 0;
  let debtFreeText = LANG === 'en' ? 'Debt Free 🎉' : 'ไม่มีหนี้สิน 🎉';
  try {
    const raw = localStorage.getItem('moneySuperapp.debtCalculator.state.v1');
    if (raw) {
      const s = JSON.parse(raw);
      if (s && Array.isArray(s.debts) && s.debts.length > 0) {
        totalDebt = s.debts.reduce((sum, d) => sum + parseNum(d.balance), 0);
        if (totalDebt > 0) {
          const totalMin = s.debts.reduce((sum, d) => sum + parseNum(d.minPayment), 0) + parseNum(s.extraPayment);
          if (totalMin > 0) {
            const approxMonths = Math.ceil(totalDebt / totalMin);
            const now = new Date();
            const targetDate = new Date(now.getFullYear(), now.getMonth() + approxMonths, 1);
            const mEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
            const mTh = [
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
            const mName = LANG === 'en' ? mEn[targetDate.getMonth()] : mTh[targetDate.getMonth()];
            const yName = LANG === 'en' ? targetDate.getFullYear() : targetDate.getFullYear() + 543;
            debtFreeText = `${LANG === 'en' ? 'Target: ' : 'เป้าหมาย: '}${mName} ${yName}`;
          } else {
            debtFreeText = (LANG === 'en' ? 'Debts: ' : 'รายการ: ') + s.debts.length;
          }
        }
      }
    }
  } catch (_e) {}

  // Computed totals
  const grossAssets = portfolioVal + emergencyReserve + goldVal;
  const netWorth = grossAssets - totalDebt;
  const totalSavedAndInvested = monthlySavings + monthlyInvest;
  const savingsRate = monthlyIncome > 0 ? (totalSavedAndInvested / monthlyIncome) * 100 : 0;

  return {
    portfolioVal,
    goldVal,
    goldWeightBaht,
    monthlyIncome,
    monthlyExpense,
    monthlySavings,
    monthlyInvest,
    emergencyReserve,
    runwayMonths,
    totalDebt,
    grossAssets,
    netWorth,
    savingsRate,
    topMarginalRate,
    estimatedTax,
    debtFreeText,
    annualIncome: monthlyIncome * 12,
  };
}

function renderDashboardKPIs() {
  const p = gatherFinancialProfile();
  const t = translations[LANG] || translations.th;

  if (document.getElementById('kpi-networth-val'))
    document.getElementById('kpi-networth-val').textContent = `${formatMoney(p.netWorth)} ${unit}`;
  if (document.getElementById('kpi-savings-rate-val'))
    document.getElementById('kpi-savings-rate-val').textContent =
      `${(LANG === 'en' ? 'Savings Rate: ' : 'อัตราการออม: ') + p.savingsRate.toFixed(1)}%`;
  if (document.getElementById('kpi-monthly-savings-val'))
    document.getElementById('kpi-monthly-savings-val').textContent =
      `${formatMoney(p.monthlySavings + p.monthlyInvest)} ${unit}`;
  if (document.getElementById('kpi-runway-months'))
    document.getElementById('kpi-runway-months').textContent =
      p.runwayMonths > 0 ? `${p.runwayMonths.toFixed(1)} ${LANG === 'en' ? 'mos' : 'เดือน'}` : '-';
  if (document.getElementById('kpi-debt-val'))
    document.getElementById('kpi-debt-val').textContent = `${formatMoney(p.totalDebt)} ${unit}`;
  if (document.getElementById('kpi-debtfree-date'))
    document.getElementById('kpi-debtfree-date').textContent = p.debtFreeText;
  if (document.getElementById('kpi-tax-bracket-val'))
    document.getElementById('kpi-tax-bracket-val').textContent = `${p.topMarginalRate}%`;
  if (document.getElementById('kpi-tax-amount'))
    document.getElementById('kpi-tax-amount').textContent = `${formatMoney(p.estimatedTax)} ${unit}`;

  const deadlineEl = document.getElementById('kpi-tax-deadline-text');
  if (deadlineEl && typeof MoneyApp.calculateThaiTaxDeadlines === 'function') {
    const deadlines = MoneyApp.calculateThaiTaxDeadlines();
    if (deadlines?.nextDeadline) {
      const next = deadlines.nextDeadline;
      const isEn = LANG === 'en';
      const days = next.daysRemaining;
      deadlineEl.textContent = isEn
        ? `${next.badgeEn}: ${days === 0 ? 'Today' : `${days}d left`}`
        : `${next.badgeTh}: ${days === 0 ? 'วันนี้' : `อีก ${days} วัน`}`;
    }
  }

  if (document.getElementById('kpi-networth-badge'))
    document.getElementById('kpi-networth-badge').textContent = p.netWorth >= 0 ? t.statusHealthy : t.statusCaution;

  // Subtitles in quick cards
  if (document.getElementById('qc-rebal-sub')) {
    const goldNote = p.goldVal > 0 ? ` + ${LANG === 'en' ? 'Gold: ' : 'ทอง: '}${formatMoney(p.goldVal)}` : '';
    document.getElementById('qc-rebal-sub').textContent =
      `${LANG === 'en' ? 'Portfolio: ' : 'พอร์ต: '}${formatMoney(p.portfolioVal)} ${unit}${goldNote}`;
  }
  if (document.getElementById('qc-rem-sub'))
    document.getElementById('qc-rem-sub').textContent =
      `${LANG === 'en' ? 'Investable: ' : 'คงเหลือลงทุน: '}${formatMoney(p.monthlyInvest)} ${unit}`;
  if (document.getElementById('qc-debt-sub'))
    document.getElementById('qc-debt-sub').textContent =
      `${LANG === 'en' ? 'Debt: ' : 'ยอดหนี้: '}${formatMoney(p.totalDebt)} ${unit}`;

  renderNetWorthComposition(p, t);
  renderInflationDeflator(p.netWorth);
  renderFinancialHealthScorecard(p, t);
}

function calculateFinancialHealthScore(opts) {
  return (
    window.MoneyApp?.FinancialHealth?.calculateFinancialHealthScore?.(opts) ?? {
      compositeScore: 50,
      tier: 'moderate',
      pillars: { runway: 50, savings: 50, debt: 50, wealth: 50, tax: 75 },
    }
  );
}

function renderFinancialHealthScorecard(p, _t) {
  const goals = getFinancialGoals();
  const grossAssets =
    p.grossAssets !== undefined ? p.grossAssets : (p.emergencyReserve || 0) + (p.portfolioVal || 0) + (p.goldVal || 0);
  const annualExp = (p.monthlyExpense || 0) * 12;

  const health = calculateFinancialHealthScore({
    runwayMonths: p.runwayMonths,
    savingsRatePct: p.savingsRate,
    debt: p.totalDebt,
    assets: grossAssets,
    netWorth: p.netWorth,
    fireTarget: 0,
    targetNetWorth: goals.netWorthTarget,
    annualExpenses: annualExp,
    taxDeductionsUtilizedPct: p.topMarginalRate === 0 && p.estimatedTax === 0 ? 100 : 75,
  });

  const badgeEl = document.getElementById('badge-health-score');
  const scoreRunwayEl = document.getElementById('score-pillar-runway');
  const scoreSavingsEl = document.getElementById('score-pillar-savings');
  const scoreDebtEl = document.getElementById('score-pillar-debt');
  const scoreWealthEl = document.getElementById('score-pillar-wealth');
  const scoreTaxEl = document.getElementById('score-pillar-tax');
  const calloutEl = document.getElementById('healthScoreVerdictCallout');

  if (scoreRunwayEl) scoreRunwayEl.textContent = `${health.pillars.runway}/100`;
  if (scoreSavingsEl) scoreSavingsEl.textContent = `${health.pillars.savings}/100`;
  if (scoreDebtEl) scoreDebtEl.textContent = `${health.pillars.debt}/100`;
  if (scoreWealthEl) scoreWealthEl.textContent = `${health.pillars.wealth}/100`;
  if (scoreTaxEl) scoreTaxEl.textContent = `${health.pillars.tax}/100`;

  const isEn = LANG === 'en';
  let tierLabel = isEn ? 'Solid & Balanced' : 'มั่นคงสมดุล';
  let tierColor = 'var(--core)';
  let tierBg = 'var(--ok-dim)';
  let tierBorder = 'var(--core)';

  if (health.tier === 'excellent') {
    tierLabel = isEn ? '🌟 Excellent Resilience' : '🌟 สุขภาพยอดเยี่ยม';
    tierColor = '#059669';
    tierBg = 'rgba(16,185,129,0.12)';
    tierBorder = '#059669';
  } else if (health.tier === 'solid') {
    tierLabel = isEn ? '🛡️ Solid & Well-Balanced' : '🛡️ มั่นคงสมดุล';
    tierColor = '#0284c7';
    tierBg = 'rgba(2,132,199,0.12)';
    tierBorder = '#0284c7';
  } else if (health.tier === 'moderate') {
    tierLabel = isEn ? '⚠️ Moderate Vulnerability' : '⚠️ พอใช้ — ควรระวัง';
    tierColor = '#d97706';
    tierBg = 'rgba(217,119,6,0.12)';
    tierBorder = '#d97706';
  } else {
    tierLabel = isEn ? '🚨 Critical Action Needed' : '🚨 ปรับปรุงเร่งด่วน';
    tierColor = 'var(--danger)';
    tierBg = 'var(--danger-dim)';
    tierBorder = 'var(--danger)';
  }

  if (badgeEl) {
    badgeEl.textContent = `${health.compositeScore}/100 (${tierLabel})`;
    badgeEl.style.color = tierColor;
    badgeEl.style.background = tierBg;
    badgeEl.style.borderColor = tierBorder;
  }

  if (calloutEl) {
    let advice = '';
    if (health.pillars.runway < 60) {
      advice = isEn
        ? 'Priority: Increase your emergency reserve to 6 months of living expenses.'
        : 'ข้อแนะนำเร่งด่วน: เติมเงินสำรองฉุกเฉินให้ครอบคลุมรายจ่ายอย่างน้อย 6 เดือน เพื่อความปลอดภัย';
    } else if (health.pillars.debt < 70) {
      advice = isEn
        ? 'Priority: Accelerate debt payoff using the Avalanche method to reduce interest drag.'
        : 'ข้อแนะนำเร่งด่วน: ทยอยโปะหนี้ดอกเบี้ยสูงเพื่อลดภาระดอกเบี้ยสะสมและเพิ่มความคล่องตัวทางการเงิน';
    } else if (health.pillars.savings < 60) {
      advice = isEn
        ? 'Good progress! Look for opportunities to boost your monthly savings rate above 20%.'
        : 'การเงินอยู่ในเกณฑ์ดี! มองหาโอกาสประหยัดรายจ่ายผันแปรเพื่อเพิ่มอัตราการออมให้เกิน 20%';
    } else {
      advice = isEn
        ? 'Outstanding! Your 5 financial pillars are exceptionally resilient and well-balanced.'
        : 'ยอดเยี่ยมมาก! เสาหลักทางการเงินทั้ง 5 ด้านของคุณแข็งแกร่งและสมดุลพร้อมรองรับเป้าหมายระยะยาว';
    }
    calloutEl.innerHTML = `💡 <strong>${isEn ? 'Advisor Insight:' : 'สรุปคำแนะนำการเงิน:'}</strong> ${advice}`;
  }

  renderRadarChartSVG(health.pillars);
  renderNextBestMoveCards(p, health);
}

function generateNextBestMoves(profile = {}, health = null, lang = 'th') {
  const isEn = lang === 'en';
  return window.MoneyApp?.FinancialHealth?.generateNextBestMoves?.(profile, health, isEn, formatMoney) ?? [];
}

function renderNextBestMoveCards(profile, health) {
  const container = document.getElementById('healthActionCardsContainer');
  if (!container) return;

  const moves = generateNextBestMoves(profile, health, LANG);
  if (!moves || moves.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = moves
    .map((m) => {
      let badgeBg = 'var(--panel)';
      let badgeColor = 'var(--ink)';
      let badgeBorder = 'var(--line)';

      if (m.priority === 1) {
        badgeBg = 'var(--danger-dim)';
        badgeColor = 'var(--danger)';
        badgeBorder = 'var(--danger)';
      } else if (m.priority === 2) {
        badgeBg = 'rgba(2, 132, 199, 0.12)';
        badgeColor = '#0284c7';
        badgeBorder = '#0284c7';
      } else {
        badgeBg = 'rgba(5, 150, 105, 0.12)';
        badgeColor = 'var(--core)';
        badgeBorder = 'var(--core)';
      }

      return `
        <div class="health-move-card" data-move-id="${m.id}" style="background:var(--panel-2); border:1px solid var(--line); border-radius:12px; padding:12px 14px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:4px;">
              <span style="font-size:10px; font-weight:700; padding:2px 8px; border-radius:999px; background:${badgeBg}; color:${badgeColor}; border:1px solid ${badgeBorder};">${m.badge}</span>
              <span style="font-size:10px; font-weight:600; color:var(--ink-faint);">${m.impact}</span>
            </div>
            <div style="font-size:12px; font-weight:700; color:var(--ink); margin-bottom:4px;">${m.title}</div>
            <div style="font-size:11px; color:var(--ink-dim); line-height:1.45;">${m.description}</div>
          </div>
          <div style="margin-top:2px;">
            <button type="button" class="action-btn next-move-btn" onclick="jumpToTab('${m.targetTab}')" style="width:100%; display:flex; justify-content:center; align-items:center; padding:7px 12px; font-size:11.5px; font-weight:700; background:var(--panel); border:1px solid ${badgeBorder}; color:${badgeColor}; border-radius:8px; cursor:pointer;" aria-label="${m.actionLabel}">
              ${m.actionLabel}
            </button>
          </div>
        </div>
      `;
    })
    .join('');
}

window.generateNextBestMoves = generateNextBestMoves;
window.renderNextBestMoveCards = renderNextBestMoveCards;

function renderRadarChartSVG(pillars) {
  const elements = {
    gridGroup: document.getElementById('radarGridGroup'),
    spokesGroup: document.getElementById('radarSpokesGroup'),
    polyEl: document.getElementById('radarDataPolygon'),
    pointsGroup: document.getElementById('radarPointsGroup'),
    labelsGroup: document.getElementById('radarLabelsGroup'),
  };
  if (
    !elements.gridGroup ||
    !elements.spokesGroup ||
    !elements.polyEl ||
    !elements.pointsGroup ||
    !elements.labelsGroup
  )
    return;

  window.MoneyApp?.FinancialHealth?.renderRadarChartSVG?.(elements, pillars, { isEn: LANG === 'en' });
}

function renderNetWorthComposition(p, t) {
  const c = Math.max(0, p.emergencyReserve || 0);
  const inv = Math.max(0, p.portfolioVal || 0);
  const gold = Math.max(0, p.goldVal || 0);
  const d = Math.max(0, p.totalDebt || 0);
  const nw = p.netWorth;

  const comp = window.MoneyApp?.FinancialHealth?.calculateNetWorthComposition?.(p) ?? {
    grossAssets: c + inv + gold,
    cashPct: 0,
    investPct: 0,
    goldPct: 0,
    debtRatio: 0,
    solvencyRatio: 100,
  };
  const { grossAssets, cashPct, investPct, goldPct, debtRatio, solvencyRatio } = comp;

  // DOM elements
  const donutCash = document.getElementById('donutSegCash');
  const donutInvest = document.getElementById('donutSegInvest');
  const donutGold = document.getElementById('donutSegGold');
  const donutCenter = document.getElementById('donutCenterNetWorth');
  const badgeSolvency = document.getElementById('badge-solvency-status');
  const valCash = document.getElementById('val-comp-cash');
  const pctCash = document.getElementById('pct-comp-cash');
  const valInvest = document.getElementById('val-comp-invest');
  const pctInvest = document.getElementById('pct-comp-invest');
  const rowGold = document.getElementById('row-comp-gold');
  const valGold = document.getElementById('val-comp-gold');
  const pctGold = document.getElementById('pct-comp-gold');
  const valDebt = document.getElementById('val-comp-debt');
  const pctDebt = document.getElementById('pct-comp-debt');
  const txtSolvency = document.getElementById('txt-solvency-pct');
  const barSolvency = document.getElementById('bar-solvency');
  const txtGross = document.getElementById('txt-gross-assets');
  const txtDebtRatio = document.getElementById('txt-debt-ratio');

  if (donutCenter) donutCenter.textContent = `${formatMoney(nw)} ${unit}`;
  if (valCash) valCash.textContent = `${formatMoney(c)} ${unit}`;
  if (pctCash) pctCash.textContent = `(${cashPct.toFixed(1)}%)`;
  if (valInvest) valInvest.textContent = `${formatMoney(inv)} ${unit}`;
  if (pctInvest) pctInvest.textContent = `(${investPct.toFixed(1)}%)`;

  if (rowGold) {
    rowGold.style.display = gold > 0 ? 'flex' : 'none';
  }
  if (valGold) valGold.textContent = `${formatMoney(gold)} ${unit}`;
  if (pctGold) pctGold.textContent = `(${goldPct.toFixed(1)}%)`;

  if (valDebt) valDebt.textContent = `${formatMoney(d)} ${unit}`;
  if (pctDebt)
    pctDebt.textContent =
      grossAssets > 0 ? `(${debtRatio.toFixed(1)}% ${LANG === 'en' ? 'of assets' : 'ของสินทรัพย์'})` : '';

  // SVG Donut calculation (r=60, C=2*PI*60 ≈ 376.99)
  if (donutCash && donutInvest) {
    const viz = window.MoneyApp?.DashboardViz;
    const segs = viz?.calculateDonutSegments
      ? viz.calculateDonutSegments(
          grossAssets > 0 ? cashPct : 0,
          grossAssets > 0 ? investPct : 0,
          grossAssets > 0 ? goldPct : 0,
          60,
        )
      : null;

    if (segs) {
      donutCash.setAttribute('stroke-dasharray', segs.cash.dasharray);
      donutCash.setAttribute('stroke-dashoffset', segs.cash.dashoffset);
      donutInvest.setAttribute('stroke-dasharray', segs.invest.dasharray);
      donutInvest.setAttribute('stroke-dashoffset', segs.invest.dashoffset);
      if (donutGold) {
        donutGold.setAttribute('stroke-dasharray', segs.gold.dasharray);
        donutGold.setAttribute('stroke-dashoffset', segs.gold.dashoffset);
      }
    }
  }

  // Solvency health status badge & progress bar
  const clampedSolvency = Math.max(0, Math.min(100, solvencyRatio));
  if (barSolvency) barSolvency.style.width = `${clampedSolvency.toFixed(1)}%`;
  if (txtSolvency) txtSolvency.textContent = `${solvencyRatio.toFixed(1)}%`;
  if (txtGross) txtGross.textContent = `${(t.grossAssetsLabel || 'สินทรัพย์รวม: ') + formatMoney(grossAssets)} ${unit}`;
  if (txtDebtRatio) {
    txtDebtRatio.textContent =
      d <= 0
        ? LANG === 'en'
          ? 'Debt-to-Asset (D/A): 0% (Debt-Free)'
          : 'หนี้สินต่อสินทรัพย์ (D/A): 0% (ปลอดหนี้)'
        : `${t.debtRatioLabel || 'หนี้สินต่อสินทรัพย์ (D/A): '}${debtRatio.toFixed(1)}%`;
  }

  if (badgeSolvency) {
    if (d <= 0) {
      badgeSolvency.style.background = 'var(--ok-dim)';
      badgeSolvency.style.color = 'var(--ok)';
      badgeSolvency.style.borderColor = 'var(--ok)';
      badgeSolvency.textContent = t.solvencyDebtFree || 'ปลอดหนี้ 100% 🎉';
    } else if (solvencyRatio >= 80) {
      badgeSolvency.style.background = 'var(--ok-dim)';
      badgeSolvency.style.color = 'var(--ok)';
      badgeSolvency.style.borderColor = 'var(--ok)';
      badgeSolvency.textContent = t.solvencyHealthy || 'มั่นคงสูง';
    } else if (solvencyRatio >= 50) {
      badgeSolvency.style.background = 'var(--blue-dim)';
      badgeSolvency.style.color = 'var(--blue)';
      badgeSolvency.style.borderColor = 'var(--blue)';
      badgeSolvency.textContent = t.solvencyModerate || 'ปานกลาง';
    } else {
      badgeSolvency.style.background = 'var(--danger-dim)';
      badgeSolvency.style.color = 'var(--danger)';
      badgeSolvency.style.borderColor = 'var(--danger)';
      badgeSolvency.textContent = t.solvencyCaution || 'หนี้สินสูง';
    }
  }
}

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

  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ action: 'switchToTab', target: 'remaining-money' }, '*');
  } else {
    window.location.href = 'remaining-money.html';
  }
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
window.initThreeBucketsCalculator = initThreeBucketsCalculator;

// --- Inflation Deflator & Purchasing Power Engine ---
function setInflationRate(rate) {
  deflatorState.inflationRate = rate;
  const inp = document.getElementById('inpInflationRate');
  if (inp) inp.value = rate;
  const pills = [
    { id: 'btnInfPreset20', rate: 2.0 },
    { id: 'btnInfPreset25', rate: 2.5 },
    { id: 'btnInfPreset35', rate: 3.5 },
  ];
  pills.forEach((p) => {
    const btn = document.getElementById(p.id);
    if (btn) btn.classList.toggle('active', Math.abs(p.rate - rate) < 0.05);
  });
  updateInflationDeflator();
}

function setInflationHorizon(years) {
  deflatorState.horizonYears = years;
  const inp = document.getElementById('inpInflationHorizon');
  if (inp) inp.value = years;
  const pills = [
    { id: 'btnHorPreset5', years: 5 },
    { id: 'btnHorPreset10', years: 10 },
    { id: 'btnHorPreset20', years: 20 },
    { id: 'btnHorPreset30', years: 30 },
  ];
  pills.forEach((p) => {
    const btn = document.getElementById(p.id);
    if (btn) btn.classList.toggle('active', p.years === years);
  });
  updateInflationDeflator();
}

function updateInflationDeflator() {
  const inpRate = document.getElementById('inpInflationRate');
  const inpHori = document.getElementById('inpInflationHorizon');
  if (inpRate) deflatorState.inflationRate = parseFloat(inpRate.value) || 2.5;
  if (inpHori) deflatorState.horizonYears = parseInt(inpHori.value, 10) || 10;

  const rateDisplay = document.getElementById('valInflationRateDisplay');
  const horiDisplay = document.getElementById('valInflationHorizonDisplay');
  if (rateDisplay) rateDisplay.textContent = `${deflatorState.inflationRate.toFixed(1)}%`;
  if (horiDisplay) horiDisplay.textContent = `${deflatorState.horizonYears} ${LANG === 'en' ? 'yrs' : 'ปี'}`;

  renderInflationDeflator(deflatorState.currentNetWorth);
}

function calculateInflationMetrics({ nominalAmount = 0, inflationRatePct = 2.5, years = 10 } = {}) {
  const nominal = Math.max(0, Number(nominalAmount) || 0);
  const rate = Math.max(0, Number(inflationRatePct) || 0) / 100;
  const t = Math.max(0, Number(years) || 0);

  const growthFactor = (1 + rate) ** t;
  const deflatorMultiplier = growthFactor > 0 ? 1 / growthFactor : 1;
  const realValue = Math.round(nominal * deflatorMultiplier * 100) / 100;
  const purchasingPowerErosionPct = Math.round((1 - deflatorMultiplier) * 10000) / 100;
  const requiredNominalForTargetReal = Math.round(nominal * growthFactor * 100) / 100;

  return {
    nominalAmount: nominal,
    inflationRatePct: rate * 100,
    years: t,
    deflatorMultiplier: Math.round(deflatorMultiplier * 10000) / 10000,
    realValue,
    purchasingPowerErosionPct,
    requiredNominalForTargetReal,
  };
}

function renderInflationDeflator(netWorth) {
  deflatorState.currentNetWorth = Math.max(0, netWorth || 0);
  const metrics = calculateInflationMetrics({
    nominalAmount: deflatorState.currentNetWorth,
    inflationRatePct: deflatorState.inflationRate,
    years: deflatorState.horizonYears,
  });

  const isEn = LANG === 'en';
  const curUnit = isEn ? 'THB' : 'บาท';

  const badgeLoss = document.getElementById('badge-deflator-loss');
  if (badgeLoss) {
    badgeLoss.textContent = isEn
      ? `Purchasing Power: -${metrics.purchasingPowerErosionPct.toFixed(1)}%`
      : `อำนาจซื้อลดลง -${metrics.purchasingPowerErosionPct.toFixed(1)}%`;
    badgeLoss.style.background =
      metrics.purchasingPowerErosionPct > 35 ? 'var(--danger-dim, #fee2e2)' : 'var(--warn-dim, #fef3c7)';
    badgeLoss.style.color = metrics.purchasingPowerErosionPct > 35 ? 'var(--danger, #dc2626)' : 'var(--warn, #d97706)';
    badgeLoss.style.borderColor =
      metrics.purchasingPowerErosionPct > 35 ? 'var(--danger, #dc2626)' : 'var(--warn, #d97706)';
  }

  const txtNominal = document.getElementById('txtDeflatorNominalNW');
  const txtReal = document.getElementById('txtDeflatorRealPower');
  const txtReq = document.getElementById('txtDeflatorRequiredNominal');

  if (txtNominal) txtNominal.textContent = `${formatMoney(metrics.nominalAmount)} ${curUnit}`;
  if (txtReal) txtReal.textContent = `${formatMoney(metrics.realValue)} ${curUnit}`;
  if (txtReq) txtReq.textContent = `${formatMoney(metrics.requiredNominalForTargetReal)} ${curUnit}`;

  // Render Discount Schedule
  const schedContainer = document.getElementById('deflatorScheduleContainer');
  if (schedContainer) {
    const horizons = [1, 5, 10, 15, 20, 25, 30];
    schedContainer.innerHTML = horizons
      .map((h) => {
        const item = calculateInflationMetrics({
          nominalAmount: deflatorState.currentNetWorth,
          inflationRatePct: deflatorState.inflationRate,
          years: h,
        });
        const isSelected = h === deflatorState.horizonYears;
        return `
                    <div style="background:${isSelected ? 'rgba(37,99,235,0.08)' : 'var(--panel)'}; border:1px solid ${isSelected ? 'var(--blue, #2563eb)' : 'var(--line)'}; border-radius:8px; padding:8px 6px; text-align:center; transition:all 0.2s ease;">
                        <div style="font-weight:700; font-size:11px; color:${isSelected ? 'var(--blue, #2563eb)' : 'var(--ink)'};">${h} ${isEn ? 'Yrs' : 'ปี'}</div>
                        <div style="font-size:10px; font-weight:800; color:var(--warn, #d97706); margin-top:2px;">${formatMoney(item.realValue)}</div>
                        <div style="font-size:9.5px; color:var(--ink-faint); margin-top:1px;">-${item.purchasingPowerErosionPct.toFixed(0)}% ${isEn ? 'loss' : 'อำนาจซื้อ'}</div>
                    </div>
                `;
      })
      .join('');
  }
}

// --- Financial Goals & Milestones ---
const GOALS_KEY = 'moneySuperapp.financialGoals.v1';
const DEFAULT_GOALS = {
  emergencyMonths: 6,
  netWorthTarget: 1000000,
  expectedReturnRate: 0.06,
  fireSwrRate: 0.04,
  customAnnualExpenses: 0,
};

function getFinancialGoals() {
  const saved = safeJsonParse(GOALS_KEY, DEFAULT_GOALS);
  return {
    emergencyMonths: typeof saved.emergencyMonths === 'number' ? saved.emergencyMonths : DEFAULT_GOALS.emergencyMonths,
    netWorthTarget: typeof saved.netWorthTarget === 'number' ? saved.netWorthTarget : DEFAULT_GOALS.netWorthTarget,
    expectedReturnRate:
      typeof saved.expectedReturnRate === 'number' ? saved.expectedReturnRate : DEFAULT_GOALS.expectedReturnRate,
    fireSwrRate:
      typeof saved.fireSwrRate === 'number' && saved.fireSwrRate > 0 ? saved.fireSwrRate : DEFAULT_GOALS.fireSwrRate,
    customAnnualExpenses:
      typeof saved.customAnnualExpenses === 'number' ? saved.customAnnualExpenses : DEFAULT_GOALS.customAnnualExpenses,
  };
}

function saveFinancialGoals(goals) {
  try {
    localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
  } catch (_e) {}
}

/**
 * Financial Independence & Early Retirement (FIRE) Engine
 */
function calculateFIREMetrics({
  netWorth = 0,
  annualExpenses = 0,
  swrRate = 0.04,
  monthlyContribution = 0,
  expectedReturnRate = 0.06,
} = {}) {
  const nw = Math.max(0, Number(netWorth) || 0);
  const exp = Math.max(0, Number(annualExpenses) || 0);
  const swr = swrRate > 0 ? swrRate : 0.04;
  const pmt = Math.max(0, Number(monthlyContribution) || 0);
  const rAnnual = Math.max(0, Number(expectedReturnRate) || 0.06);

  const fireNumber = exp > 0 ? Math.round(exp / swr) : 0;
  const leanFireNumber = Math.round(fireNumber * 0.75);
  const fatFireNumber = Math.round(fireNumber * 1.25);

  const firePct = fireNumber > 0 ? Math.min(100, Math.round((nw / fireNumber) * 100)) : nw > 0 ? 100 : 0;
  const rawPct = fireNumber > 0 ? parseFloat(((nw / fireNumber) * 100).toFixed(1)) : nw > 0 ? 100 : 0;

  const currentSafePassiveIncome = Math.round(nw * swr);
  const expenseCoveragePct =
    exp > 0 ? Math.min(100, Math.round((currentSafePassiveIncome / exp) * 100)) : nw > 0 ? 100 : 0;

  let tier = 'accumulating';
  if (fireNumber > 0) {
    if (nw >= fatFireNumber) tier = 'fat_fire';
    else if (nw >= fireNumber) tier = 'standard_fire';
    else if (nw >= leanFireNumber) tier = 'lean_fire';
    else if (nw >= fireNumber * 0.5) tier = 'halfway_fire';
  } else if (nw > 0) {
    tier = 'standard_fire';
  }

  let monthsToFire = 0;
  if (nw < fireNumber) {
    monthsToFire = calculateGoalHorizonMonths(nw, fireNumber, pmt, rAnnual);
  }

  return {
    netWorth: nw,
    annualExpenses: exp,
    swrRate: swr,
    fireNumber,
    leanFireNumber,
    fatFireNumber,
    firePct,
    rawPct,
    currentSafePassiveIncome,
    expenseCoveragePct,
    tier,
    monthsToFire: Number.isFinite(monthsToFire) ? monthsToFire : Infinity,
  };
}

function calculateGoalHorizonMonths(currentVal, targetVal, monthlyPmt, annualRate) {
  const cur = typeof currentVal === 'number' ? currentVal : 0;
  const tgt = typeof targetVal === 'number' ? targetVal : 0;
  const pmt = typeof monthlyPmt === 'number' ? monthlyPmt : 0;
  const rate = typeof annualRate === 'number' ? annualRate : 0;

  if (cur >= tgt) return 0;

  const r = rate / 12;

  if (Math.abs(r) < 1e-9) {
    if (pmt <= 0) return Infinity;
    const months = Math.ceil((tgt - cur) / pmt);
    return months > 600 ? Infinity : Math.max(0, months);
  }

  const num = tgt * r + pmt;
  const den = cur * r + pmt;

  if (den <= 0 || num <= 0) return Infinity;

  const ratio = num / den;
  if (ratio <= 1) return 0;

  const months = Math.ceil(Math.log(ratio) / Math.log(1 + r));
  return months > 600 ? Infinity : Math.max(0, months);
}

function getProjectedDateString(months, refDate = new Date(), lang = 'th') {
  const isEn = lang === 'en';
  if (!Number.isFinite(months) || months > 600) {
    return isEn ? '> 50 years' : '> 50 ปี';
  }
  if (months <= 0) {
    return isEn ? 'Achieved' : 'บรรลุแล้ว';
  }

  const d = refDate instanceof Date && !Number.isNaN(refDate.getTime()) ? new Date(refDate) : new Date(refDate);
  const targetMonth = d.getMonth() + months;
  const targetYear = d.getFullYear() + Math.floor(targetMonth / 12);
  const finalMonth = ((targetMonth % 12) + 12) % 12;

  const mEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mTh = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

  const mName = isEn ? mEn[finalMonth] : mTh[finalMonth];
  const yName = isEn ? targetYear : targetYear + 543;
  const monthUnit = isEn ? 'mos' : 'เดือน';

  return `${mName} ${yName} (~${months} ${monthUnit})`;
}

function computeGoalProgress(curNW, targetNW, curRunway, targetRunway, totalDebt, monthlyExpense, _emergencyReserve) {
  const safeTargetNW = Math.max(1, targetNW || 1000000);
  const safeTargetRunway = Math.max(0.1, targetRunway || 6);

  // Net worth progress (clamped between 0% and 100%)
  const nwPct = Math.max(0, Math.min(100, Math.round(((curNW || 0) / safeTargetNW) * 100)));
  const nwAchieved = (curNW || 0) >= safeTargetNW && (curNW || 0) > 0;

  // Emergency runway progress (clamped between 0% and 100%)
  const runwayPct = Math.max(0, Math.min(100, Math.round(((curRunway || 0) / safeTargetRunway) * 100)));
  const runwayAchieved = (curRunway || 0) >= safeTargetRunway && (curRunway || 0) > 0;
  const targetBufferAmt = safeTargetRunway * (monthlyExpense || 0);

  // Debt freedom status
  const isDebtFree = (totalDebt || 0) <= 0;

  return {
    nwPct,
    nwAchieved,
    runwayPct,
    runwayAchieved,
    targetBufferAmt,
    isDebtFree,
  };
}

function renderFinancialGoals() {
  const p = gatherFinancialProfile();
  const g = getFinancialGoals();
  const isEn = LANG === 'en';
  const progress = computeGoalProgress(
    p.netWorth,
    g.netWorthTarget,
    p.runwayMonths,
    g.emergencyMonths,
    p.totalDebt,
    p.monthlyExpense,
    p.emergencyReserve,
  );

  const monthlySav = Math.max(0, p.monthlySavings);
  const totalMonthlyContrib = Math.max(0, p.monthlySavings + p.monthlyInvest);
  const returnRate = typeof g.expectedReturnRate === 'number' ? g.expectedReturnRate : 0.06;

  // 1. Emergency runway goal
  const emergBar = document.getElementById('goal-emergency-bar');
  const emergBadge = document.getElementById('goal-emergency-badge');
  const emergCurTxt = document.getElementById('goal-emergency-cur-txt');
  const emergTargetTxt = document.getElementById('goal-emergency-target-txt');
  const emergHorizonEl = document.getElementById('goal-emergency-horizon');

  if (emergBar) {
    emergBar.style.width = `${progress.runwayPct}%`;
    emergBar.style.background = progress.runwayAchieved ? 'var(--ok)' : 'var(--purple)';
  }
  if (emergBadge) {
    if (progress.runwayAchieved) {
      emergBadge.textContent = isEn ? '🎉 Goal Achieved!' : '🎉 บรรลุเป้าหมาย!';
      emergBadge.style.color = 'var(--ok)';
      emergBadge.style.borderColor = 'var(--ok)';
    } else {
      emergBadge.textContent = `${p.runwayMonths.toFixed(1)} / ${g.emergencyMonths} ${isEn ? 'mos' : 'เดือน'} (${progress.runwayPct}%)`;
      emergBadge.style.color = 'var(--ink)';
      emergBadge.style.borderColor = 'var(--line)';
    }
  }
  if (emergCurTxt)
    emergCurTxt.textContent = `${isEn ? 'Current: ' : 'ปัจจุบัน: '}${formatMoney(p.emergencyReserve)} ${unit}`;
  if (emergTargetTxt) {
    emergTargetTxt.textContent = `${isEn ? 'Target (' : 'เป้าหมาย ('}${g.emergencyMonths}${isEn ? ' mos): ' : ' เดือน): '}${formatMoney(progress.targetBufferAmt)} ${unit}`;
  }
  if (emergHorizonEl) {
    if (progress.runwayAchieved) {
      emergHorizonEl.textContent = isEn ? '🎉 Target Reached' : '🎉 ถึงเป้าหมายแล้ว';
      emergHorizonEl.style.color = 'var(--ok)';
    } else {
      const emergPmt = monthlySav > 0 ? monthlySav : totalMonthlyContrib;
      const emergMonths = calculateGoalHorizonMonths(p.emergencyReserve, progress.targetBufferAmt, emergPmt, 0);
      if (Number.isFinite(emergMonths)) {
        emergHorizonEl.textContent = `🎯 ${isEn ? 'ETA: ' : 'ประมาณการ: '}${getProjectedDateString(emergMonths, new Date(), LANG)}`;
        emergHorizonEl.style.color = 'var(--purple)';
      } else {
        emergHorizonEl.textContent = isEn ? '⚠️ Need Monthly Savings' : '⚠️ ต้องเพิ่มเงินออมต่อเดือน';
        emergHorizonEl.style.color = 'var(--warn)';
      }
    }
  }

  // 2. Net worth milestone
  const nwBar = document.getElementById('goal-networth-bar');
  const nwBadge = document.getElementById('goal-networth-badge');
  const nwCurTxt = document.getElementById('goal-networth-cur-txt');
  const nwTargetTxt = document.getElementById('goal-networth-target-txt');
  const nwHorizonEl = document.getElementById('goal-networth-horizon');

  if (nwBar) {
    nwBar.style.width = `${progress.nwPct}%`;
    nwBar.style.background = progress.nwAchieved ? 'var(--ok)' : 'var(--blue)';
  }
  if (nwBadge) {
    if (progress.nwAchieved) {
      nwBadge.textContent = isEn ? '🏆 Milestone Reached!' : '🏆 บรรลุเป้าหมาย!';
      nwBadge.style.color = 'var(--ok)';
      nwBadge.style.borderColor = 'var(--ok)';
    } else {
      nwBadge.textContent = `${progress.nwPct}%`;
      nwBadge.style.color = 'var(--blue)';
      nwBadge.style.borderColor = 'var(--line)';
    }
  }
  if (nwCurTxt) nwCurTxt.textContent = `${isEn ? 'Current: ' : 'ปัจจุบัน: '}${formatMoney(p.netWorth)} ${unit}`;
  if (nwTargetTxt)
    nwTargetTxt.textContent = `${isEn ? 'Target: ' : 'เป้าหมาย: '}${formatMoney(g.netWorthTarget)} ${unit}`;
  if (nwHorizonEl) {
    if (progress.nwAchieved) {
      nwHorizonEl.textContent = isEn ? '🏆 Milestone Reached' : '🏆 บรรลุเป้าหมายแล้ว';
      nwHorizonEl.style.color = 'var(--ok)';
    } else {
      const nwMonths = calculateGoalHorizonMonths(p.netWorth, g.netWorthTarget, totalMonthlyContrib, returnRate);
      if (Number.isFinite(nwMonths)) {
        nwHorizonEl.textContent = `🎯 ${isEn ? 'ETA: ' : 'ประมาณการ: '}${getProjectedDateString(nwMonths, new Date(), LANG)}`;
        nwHorizonEl.style.color = 'var(--blue)';
      } else {
        nwHorizonEl.textContent = isEn ? '⚠️ Need Growth/Contributions' : '⚠️ ต้องเพิ่มเงินลงทุน/ออม';
        nwHorizonEl.style.color = 'var(--warn)';
      }
    }
  }

  // 3. Debt-free goal
  const debtBar = document.getElementById('goal-debt-bar');
  const debtBadge = document.getElementById('goal-debt-badge');
  const debtCurTxt = document.getElementById('goal-debt-cur-txt');
  const debtTargetTxt = document.getElementById('goal-debt-target-txt');

  if (progress.isDebtFree) {
    if (debtBar) {
      debtBar.style.width = '100%';
      debtBar.style.background = 'var(--ok)';
    }
    if (debtBadge) {
      debtBadge.textContent = isEn ? '🎉 100% Debt Free!' : '🎉 ปลอดหนี้สิน 100%!';
      debtBadge.style.color = 'var(--ok)';
      debtBadge.style.borderColor = 'var(--ok)';
    }
    if (debtCurTxt) debtCurTxt.textContent = isEn ? 'No Outstanding Debt' : 'ไม่มีภาระหนี้คงค้าง';
    if (debtTargetTxt) debtTargetTxt.textContent = `0 ${unit}`;
  } else {
    if (debtBar) {
      debtBar.style.width = '50%';
      debtBar.style.background = 'var(--warn)';
    }
    if (debtBadge) {
      debtBadge.textContent = p.debtFreeText || (isEn ? 'In Progress' : 'กำลังดำเนินการ');
      debtBadge.style.color = 'var(--warn)';
      debtBadge.style.borderColor = 'var(--warn)';
    }
    if (debtCurTxt)
      debtCurTxt.textContent = `${isEn ? 'Remaining: ' : 'หนี้คงเหลือ: '}${formatMoney(p.totalDebt)} ${unit}`;
    if (debtTargetTxt) debtTargetTxt.textContent = `${isEn ? 'Goal: ' : 'เป้าหมาย: '}0 ${unit}`;
  }

  // 4. FIRE (Financial Independence, Retire Early) Milestone
  const fireSwr = typeof g.fireSwrRate === 'number' && g.fireSwrRate > 0 ? g.fireSwrRate : 0.04;
  const annualExp = g.customAnnualExpenses > 0 ? g.customAnnualExpenses : p.monthlyExpense * 12;
  const fireMetrics = calculateFIREMetrics({
    netWorth: p.netWorth,
    annualExpenses: annualExp,
    swrRate: fireSwr,
    monthlyContribution: totalMonthlyContrib,
    expectedReturnRate: returnRate,
  });

  const fireBar = document.getElementById('goal-fire-bar');
  const fireBadge = document.getElementById('goal-fire-badge');
  const fireCurTxt = document.getElementById('goal-fire-cur-txt');
  const fireTargetTxt = document.getElementById('goal-fire-target-txt');
  const fireHorizonEl = document.getElementById('goal-fire-horizon');
  const fireSwrTag = document.getElementById('lbl-fire-swr-tag');
  const firePassiveVal = document.getElementById('val-fire-passive-income');

  if (fireSwrTag) {
    fireSwrTag.textContent = `(SWR ${(fireSwr * 100).toFixed(1)}%)`;
  }

  if (fireBar) {
    fireBar.style.width = `${fireMetrics.firePct}%`;
    if (fireMetrics.tier === 'fat_fire' || fireMetrics.tier === 'standard_fire') {
      fireBar.style.background = 'var(--ok)';
    } else if (fireMetrics.tier === 'lean_fire') {
      fireBar.style.background = 'var(--purple)';
    } else {
      fireBar.style.background = 'linear-gradient(90deg, #f59e0b, #10b981)';
    }
  }

  if (fireBadge) {
    if (fireMetrics.tier === 'fat_fire') {
      fireBadge.textContent = isEn ? '👑 Fat FIRE Reached!' : '👑 บรรลุ Fat FIRE!';
      fireBadge.style.color = '#8b5cf6';
      fireBadge.style.borderColor = '#8b5cf6';
    } else if (fireMetrics.tier === 'standard_fire') {
      fireBadge.textContent = isEn ? '🎉 100% FIRE Achieved!' : '🎉 อิสรภาพทางการเงิน 100%!';
      fireBadge.style.color = 'var(--ok)';
      fireBadge.style.borderColor = 'var(--ok)';
    } else if (fireMetrics.tier === 'lean_fire') {
      fireBadge.textContent = isEn
        ? `🌱 Lean FIRE (${fireMetrics.firePct}%)`
        : `🌱 Lean FIRE (${fireMetrics.firePct}%)`;
      fireBadge.style.color = '#059669';
      fireBadge.style.borderColor = 'var(--line)';
    } else {
      fireBadge.textContent = `${fireMetrics.firePct}%`;
      fireBadge.style.color = 'var(--ink)';
      fireBadge.style.borderColor = 'var(--line)';
    }
  }

  if (fireCurTxt) {
    fireCurTxt.textContent = `${isEn ? 'Current: ' : 'ปัจจุบัน: '}${formatMoney(p.netWorth)} ${unit}`;
  }
  if (fireTargetTxt) {
    const mult = Math.round(1 / fireSwr);
    fireTargetTxt.textContent = `${isEn ? 'Target (' : 'เป้าหมาย ('}${mult}x): ${formatMoney(fireMetrics.fireNumber)} ${unit}`;
  }

  if (fireHorizonEl) {
    if (p.netWorth >= fireMetrics.fireNumber && fireMetrics.fireNumber > 0) {
      fireHorizonEl.textContent = isEn ? '🎉 Financial Freedom Reached' : '🎉 บรรลุอิสรภาพทางการเงินแล้ว';
      fireHorizonEl.style.color = 'var(--ok)';
    } else {
      if (Number.isFinite(fireMetrics.monthsToFire) && fireMetrics.monthsToFire > 0) {
        fireHorizonEl.textContent = `🎯 ${isEn ? 'ETA: ' : 'ประมาณการ: '}${getProjectedDateString(fireMetrics.monthsToFire, new Date(), LANG)}`;
        fireHorizonEl.style.color = '#059669';
      } else {
        fireHorizonEl.textContent = isEn ? '⚠️ Need Growth/Contributions' : '⚠️ ต้องเพิ่มเงินลงทุน/ออม';
        fireHorizonEl.style.color = 'var(--warn)';
      }
    }
  }

  if (firePassiveVal) {
    firePassiveVal.textContent = `${formatMoney(fireMetrics.currentSafePassiveIncome)} ${unit}/${isEn ? 'yr' : 'ปี'} (${isEn ? 'covers ' : 'ครอบคลุม '}${fireMetrics.expenseCoveragePct}%)`;
  }

  // Update active SWR pill
  document.querySelectorAll('.swr-pill').forEach((pill) => {
    const rate = parseFloat(pill.dataset.swr);
    const isActive = Math.abs(rate - fireSwr) < 0.001;
    pill.classList.toggle('active', isActive);
    pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  // Update scenario pills
  document.querySelectorAll('.scenario-pill').forEach((pill) => {
    const rate = parseFloat(pill.dataset.rate);
    const isActive = Math.abs(rate - returnRate) < 0.001;
    pill.classList.toggle('active', isActive);
    pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  // 5. Monte Carlo Retirement Longevity Simulation
  const currentNetWorth = Math.max(0, p.netWorth);
  const withdrawalAmt = Math.max(0, annualExp);
  renderMonteCarloSection({
    initialPortfolio: currentNetWorth > 0 ? currentNetWorth : fireMetrics.fireNumber,
    annualWithdrawal: withdrawalAmt,
    years: 30,
    meanReturn: returnRate,
    volatility: 0.1,
    inflation: 0.025,
    trials: 500,
    seed: 42,
  });
}

let _latestSimulationSeq = 0;
let _simulationWorker = null;
let _workerFailed = false;
let _workerMsgId = 0;
const _pendingWorkerRequests = new Map();

function getSimulationWorker() {
  if (_workerFailed) return null;
  if (_simulationWorker) return _simulationWorker;

  if (typeof Worker === 'undefined') {
    _workerFailed = true;
    return null;
  }

  try {
    if (typeof location !== 'undefined' && location.protocol === 'file:') {
      _workerFailed = true;
      return null;
    }
  } catch (_e) {}

  try {
    _simulationWorker = new Worker('js/workers/simulation-worker.js');
    _simulationWorker.onmessage = (e) => {
      const data = e.data || {};
      const { id, type, success, payload, result, error } = data;
      if (!id || !_pendingWorkerRequests.has(id)) return;

      const req = _pendingWorkerRequests.get(id);
      _pendingWorkerRequests.delete(id);
      if (req.timer) clearTimeout(req.timer);

      if (success || type === 'SIMULATE_MONTE_CARLO_SUCCESS') {
        req.resolve(payload !== undefined ? payload : result);
      } else {
        try {
          const syncEngine =
            (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
            simulateMonteCarloRetirement;
          req.resolve(syncEngine(req.params));
        } catch (syncErr) {
          req.reject(new Error(error || syncErr?.message));
        }
      }
    };

    _simulationWorker.onerror = (err) => {
      console.warn('[SimulationWorker] Worker error encountered, falling back to main thread engine:', err);
      _workerFailed = true;
      try {
        _simulationWorker.terminate();
      } catch (_te) {}
      _simulationWorker = null;

      _pendingWorkerRequests.forEach((req) => {
        if (req.timer) clearTimeout(req.timer);
        try {
          const syncEngine =
            (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
            simulateMonteCarloRetirement;
          req.resolve(syncEngine(req.params));
        } catch (syncErr) {
          req.reject(syncErr);
        }
      });
      _pendingWorkerRequests.clear();
    };

    return _simulationWorker;
  } catch (err) {
    console.warn('[SimulationWorker] Failed to create Worker (e.g. SecurityError):', err);
    _workerFailed = true;
    _simulationWorker = null;
    return null;
  }
}

function terminateSimulationWorker() {
  if (_simulationWorker) {
    try {
      _simulationWorker.terminate();
    } catch (_) {}
    _simulationWorker = null;
  }
  _workerFailed = false;
  _pendingWorkerRequests.forEach((req) => {
    if (req.timer) clearTimeout(req.timer);
  });
  _pendingWorkerRequests.clear();
}

function simulateMonteCarloAsync(params) {
  return new Promise((resolve, reject) => {
    const worker = getSimulationWorker();
    if (!worker) {
      try {
        const syncEngine =
          (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
          simulateMonteCarloRetirement;
        resolve(syncEngine(params));
      } catch (err) {
        reject(err);
      }
      return;
    }

    const id = ++_workerMsgId;
    const timer = setTimeout(() => {
      if (_pendingWorkerRequests.has(id)) {
        const req = _pendingWorkerRequests.get(id);
        _pendingWorkerRequests.delete(id);
        console.warn(`[SimulationWorker] Request ${id} timed out after 5000ms, running synchronous fallback.`);
        try {
          const syncEngine =
            (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
            simulateMonteCarloRetirement;
          req.resolve(syncEngine(req.params));
        } catch (syncErr) {
          req.reject(syncErr);
        }
      }
    }, 5000);

    _pendingWorkerRequests.set(id, {
      resolve,
      reject,
      timer,
      params,
    });

    try {
      worker.postMessage({
        id,
        type: 'SIMULATE_MONTE_CARLO',
        payload: params,
      });
    } catch (_postErr) {
      if (_pendingWorkerRequests.has(id)) {
        _pendingWorkerRequests.delete(id);
        clearTimeout(timer);
      }
      try {
        const syncEngine =
          (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
          simulateMonteCarloRetirement;
        resolve(syncEngine(params));
      } catch (syncErr) {
        reject(syncErr);
      }
    }
  });
}

function updateMonteCarloUI(mcRes) {
  if (!mcRes) return;
  const isEn = typeof LANG !== 'undefined' && LANG === 'en';
  const currentUnit = typeof unit !== 'undefined' ? unit : 'THB';
  const formatMoneyFn =
    (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.formatMoney) ||
    (typeof formatMoney === 'function' ? formatMoney : (n) => String(n));

  const mcBadge = document.getElementById('badge-mc-survival');
  if (mcBadge) {
    mcBadge.textContent = `${isEn ? 'Survival: ' : 'โอกาสรอด: '}${mcRes.survivalProbability}%`;
    if (mcRes.survivalProbability >= 85) {
      mcBadge.style.color = 'var(--ok, #059669)';
      mcBadge.style.background = 'var(--ok-dim, #d1fae5)';
      mcBadge.style.borderColor = 'var(--ok, #059669)';
    } else if (mcRes.survivalProbability >= 65) {
      mcBadge.style.color = 'var(--warn, #d97706)';
      mcBadge.style.background = 'var(--warn-dim, #fef3c7)';
      mcBadge.style.borderColor = 'var(--warn, #d97706)';
    } else {
      mcBadge.style.color = 'var(--danger, #dc2626)';
      mcBadge.style.background = 'rgba(239, 68, 68, 0.12)';
      mcBadge.style.borderColor = 'var(--danger, #dc2626)';
    }
  }

  const p10El = document.getElementById('val-mc-p10');
  const p50El = document.getElementById('val-mc-p50');
  const p90El = document.getElementById('val-mc-p90');
  if (p10El) p10El.textContent = `${formatMoneyFn(mcRes.finalP10)} ${currentUnit}`;
  if (p50El) p50El.textContent = `${formatMoneyFn(mcRes.finalP50)} ${currentUnit}`;
  if (p90El) p90El.textContent = `${formatMoneyFn(mcRes.finalP90)} ${currentUnit}`;

  renderMonteCarloFanChart(mcRes.trajectoryPercentiles);
}

function renderMonteCarloSection(params) {
  if (!params) {
    const p =
      typeof gatherFinancialProfile === 'function' ? gatherFinancialProfile() : { netWorth: 0, monthlyExpense: 0 };
    const g =
      typeof getFinancialGoals === 'function'
        ? getFinancialGoals()
        : { customAnnualExpenses: 0, expectedReturnRate: 0.06 };
    const annualExp = g.customAnnualExpenses > 0 ? g.customAnnualExpenses : (p.monthlyExpense || 0) * 12;
    const currentNetWorth = Math.max(0, p.netWorth || 0);
    params = {
      initialPortfolio: currentNetWorth > 0 ? currentNetWorth : 10000000,
      annualWithdrawal: Math.max(0, annualExp),
      years: 30,
      meanReturn: typeof g.expectedReturnRate === 'number' ? g.expectedReturnRate : 0.06,
      volatility: 0.1,
      inflation: 0.025,
      trials: 500,
      seed: 42,
    };
  }

  const seq = ++_latestSimulationSeq;
  const asyncSim =
    (typeof window !== 'undefined' &&
      window.MoneyApp &&
      typeof window.MoneyApp.simulateMonteCarloAsync === 'function' &&
      window.MoneyApp.simulateMonteCarloAsync) ||
    simulateMonteCarloAsync;

  return asyncSim(params)
    .then((mcRes) => {
      if (seq === _latestSimulationSeq) {
        updateMonteCarloUI(mcRes);
      }
      return mcRes;
    })
    .catch((err) => {
      console.warn('[MonteCarlo] Simulation failed, running synchronous fallback:', err);
      if (seq === _latestSimulationSeq) {
        const fallbackRes = simulateMonteCarloRetirement(params);
        updateMonteCarloUI(fallbackRes);
        return fallbackRes;
      }
    });
}

function simulateMonteCarloRetirement(params = {}) {
  if (
    typeof window !== 'undefined' &&
    window.MoneyApp &&
    typeof window.MoneyApp.simulateMonteCarloRetirement === 'function'
  ) {
    return window.MoneyApp.simulateMonteCarloRetirement(params);
  }

  const {
    initialPortfolio = 10000000,
    annualWithdrawal = 400000,
    years = 30,
    meanReturn = 0.07,
    volatility = 0.1,
    inflation = 0.025,
    trials = 500,
    seed = 42,
  } = params;

  let s = seed || 12345;
  function rand() {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  }

  function randomNormal() {
    let u1 = rand();
    const u2 = rand();
    while (u1 <= 1e-15) u1 = rand();
    return Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  }

  const safeYears = Math.max(1, Math.min(50, years || 30));
  const safeInitPort = Math.max(0, initialPortfolio || 0);
  const safeInitWithdrawal = Math.max(0, annualWithdrawal || 0);
  const safeTrials = Math.max(10, Math.min(2000, trials || 500));

  let successfulTrials = 0;
  const yearlyPortfolios = Array.from({ length: safeYears + 1 }, () => []);

  for (let t = 0; t < safeTrials; t++) {
    let portfolio = safeInitPort;
    let withdrawal = safeInitWithdrawal;
    let ruined = false;

    yearlyPortfolios[0].push(portfolio);

    for (let yr = 1; yr <= safeYears; yr++) {
      if (!ruined) {
        portfolio -= withdrawal;
        if (portfolio <= 0) {
          portfolio = 0;
          ruined = true;
        } else {
          const z = randomNormal();
          const annualRate = meanReturn + volatility * z;
          portfolio = Math.max(0, portfolio * (1 + annualRate));
        }
        withdrawal *= 1 + inflation;
      }
      yearlyPortfolios[yr].push(portfolio);
    }

    if (!ruined && portfolio > 0) {
      successfulTrials++;
    }
  }

  const survivalProbability = Math.round((successfulTrials / safeTrials) * 1000) / 10;

  const trajectoryPercentiles = [];
  for (let yr = 0; yr <= safeYears; yr++) {
    const sorted = [...yearlyPortfolios[yr]].sort((a, b) => a - b);
    const idx10 = Math.floor(safeTrials * 0.1);
    const idx50 = Math.floor(safeTrials * 0.5);
    const idx90 = Math.floor(safeTrials * 0.9);
    trajectoryPercentiles.push({
      year: yr,
      p10: Math.round(sorted[idx10]),
      p50: Math.round(sorted[idx50]),
      p90: Math.round(sorted[idx90]),
    });
  }

  let tier = 'safe';
  if (survivalProbability < 50) tier = 'critical';
  else if (survivalProbability < 75) tier = 'fragile';
  else if (survivalProbability < 90) tier = 'moderate';

  return {
    survivalProbability,
    tier,
    finalP10: trajectoryPercentiles[safeYears].p10,
    finalP50: trajectoryPercentiles[safeYears].p50,
    finalP90: trajectoryPercentiles[safeYears].p90,
    trajectoryPercentiles,
  };
}

if (typeof window !== 'undefined') {
  window.MoneyApp = window.MoneyApp || {};
  window.MoneyApp.simulateMonteCarloAsync = simulateMonteCarloAsync;
  window.MoneyApp.getSimulationWorker = getSimulationWorker;
  window.MoneyApp.terminateSimulationWorker = terminateSimulationWorker;
  window.MoneyApp.renderMonteCarloSection = renderMonteCarloSection;
  window.MoneyApp.updateMonteCarloUI = updateMonteCarloUI;
  if (typeof window.simulateMonteCarloAsync === 'undefined') {
    window.simulateMonteCarloAsync = simulateMonteCarloAsync;
  }
  if (typeof window.renderMonteCarloSection === 'undefined') {
    window.renderMonteCarloSection = renderMonteCarloSection;
  }
}

function renderMonteCarloFanChart(trajectoryPercentiles) {
  const svg = document.getElementById('mc-fan-chart');
  if (window.MoneyApp?.DashboardViz?.renderMonteCarloFanChart) {
    window.MoneyApp.DashboardViz.renderMonteCarloFanChart(svg, trajectoryPercentiles);
  }
}

function toggleMonteCarloDetails() {
  const panel = document.getElementById('mc-details-panel');
  if (!panel) return;
  const isHidden = panel.style.display === 'none';
  panel.style.display = isHidden ? 'block' : 'none';
  const btn = document.getElementById('btn-toggle-mc');
  if (btn) {
    btn.textContent = isHidden
      ? LANG === 'en'
        ? '▲ Hide Analysis'
        : '▲ ซ่อนผลวิเคราะห์'
      : LANG === 'en'
        ? '📊 View 1,000 Trials Analysis'
        : '📊 ดูผลวิเคราะห์ 1,000 การทดลอง';
  }
}

function openGoalsModal() {
  const goals = getFinancialGoals();
  const inpEmerg = document.getElementById('inpGoalEmergencyMonths');
  const inpNW = document.getElementById('inpGoalNetWorth');
  const inpRate = document.getElementById('inpGoalReturnRate');
  const inpExp = document.getElementById('inpGoalAnnualExpenses');
  if (inpEmerg) inpEmerg.value = goals.emergencyMonths;
  if (inpNW) inpNW.value = goals.netWorthTarget;
  if (inpRate) inpRate.value = ((goals.expectedReturnRate ?? 0.06) * 100).toFixed(1);
  if (inpExp) inpExp.value = goals.customAnnualExpenses ?? 0;
  const modal = document.getElementById('goalsModal');
  if (modal) modal.style.display = 'flex';
}

function closeGoalsModal() {
  const modal = document.getElementById('goalsModal');
  if (modal) modal.style.display = 'none';
}

function setGoalEmergencyPreset(val) {
  const inp = document.getElementById('inpGoalEmergencyMonths');
  if (inp) inp.value = val;
}

function setGoalNetWorthPreset(val) {
  const inp = document.getElementById('inpGoalNetWorth');
  if (inp) inp.value = val;
}

function setGoalReturnRatePreset(val) {
  const inp = document.getElementById('inpGoalReturnRate');
  if (inp) inp.value = val;
}

function setGoalAnnualExpensesPreset(val) {
  const inp = document.getElementById('inpGoalAnnualExpenses');
  if (inp) inp.value = val;
}

function setGoalScenarioRate(rate) {
  const goals = getFinancialGoals();
  goals.expectedReturnRate = rate;
  saveFinancialGoals(goals);
  renderFinancialGoals();
}

function setFireSwrRate(rate) {
  const goals = getFinancialGoals();
  goals.fireSwrRate = rate;
  saveFinancialGoals(goals);
  renderFinancialGoals();
}

function resetGoalsToDefault() {
  const inpEmerg = document.getElementById('inpGoalEmergencyMonths');
  const inpNW = document.getElementById('inpGoalNetWorth');
  const inpRate = document.getElementById('inpGoalReturnRate');
  const inpExp = document.getElementById('inpGoalAnnualExpenses');
  if (inpEmerg) inpEmerg.value = DEFAULT_GOALS.emergencyMonths;
  if (inpNW) inpNW.value = DEFAULT_GOALS.netWorthTarget;
  if (inpRate) inpRate.value = (DEFAULT_GOALS.expectedReturnRate * 100).toFixed(1);
  if (inpExp) inpExp.value = DEFAULT_GOALS.customAnnualExpenses;
}

function saveGoalsFromModal() {
  const goals = getFinancialGoals();
  const inpEmerg = document.getElementById('inpGoalEmergencyMonths');
  const inpNW = document.getElementById('inpGoalNetWorth');
  const inpRate = document.getElementById('inpGoalReturnRate');
  const inpExp = document.getElementById('inpGoalAnnualExpenses');
  const emerg = Math.max(1, parseNum(inpEmerg ? inpEmerg.value : DEFAULT_GOALS.emergencyMonths));
  const nw = Math.max(1000, parseNum(inpNW ? inpNW.value : DEFAULT_GOALS.netWorthTarget));
  const rate =
    Math.max(0, Math.min(25, parseNum(inpRate ? inpRate.value : DEFAULT_GOALS.expectedReturnRate * 100))) / 100;
  const customExp = Math.max(0, parseNum(inpExp ? inpExp.value : 0));
  saveFinancialGoals({
    ...goals,
    emergencyMonths: emerg,
    netWorthTarget: nw,
    expectedReturnRate: rate,
    customAnnualExpenses: customExp,
  });
  closeGoalsModal();
  renderFinancialGoals();
}

// --- Phase 145: Savings Goals Planner & Surplus Allocation ---
let currentGoalStrategy = 'priority';

const formatMoneyFn = (n) => {
  if (typeof formatMoney === 'function') return formatMoney(n);
  if (typeof window !== 'undefined' && typeof window.formatMoney === 'function') return window.formatMoney(n);
  return Number(n || 0).toLocaleString();
};

function formatGoalDisplayName(name, isEn) {
  if (!name) return '';
  if (!isEn) return name;
  const match = name.match(/\(([^)]+)\)$/);
  if (match?.[1] && !/[\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59]/.test(match[1])) {
    return match[1].trim();
  }
  return name;
}

function selectGoalStrategy(strategy) {
  currentGoalStrategy = strategy || 'priority';
  const stratButtons = [
    { id: 'btnGoalStratPriority', strat: 'priority' },
    { id: 'btnGoalStratProportional', strat: 'proportional' },
    { id: 'btnGoalStratBalanced', strat: 'balanced' },
  ];
  stratButtons.forEach((b) => {
    const el = document.getElementById(b.id);
    if (!el) return;
    if (b.strat === currentGoalStrategy) {
      el.classList.add('active');
      el.style.background = 'var(--primary)';
      el.style.color = '#fff';
    } else {
      el.classList.remove('active');
      el.style.background = 'var(--panel)';
      el.style.color = 'var(--ink)';
    }
  });

  const surplusInp = document.getElementById('inpGoalsSurplus');
  const val = parseNum(surplusInp?.value || 0);
  if (val > 0) {
    simulateGoalAllocation();
  }
}

function getGoalCategoryIcon(category) {
  const cat = String(category || '').toLowerCase();
  switch (cat) {
    case 'emergency':
      return '🛡️';
    case 'travel':
      return '✈️';
    case 'house':
      return '🏠';
    case 'education':
      return '🎓';
    default:
      return '🎯';
  }
}

function getGoalPriorityLabel(priority, isEn) {
  const p = Number(priority) || 1;
  if (isEn) {
    if (p === 1) return 'High';
    if (p === 2) return 'Med';
    return 'Low';
  }
  if (p === 1) return 'สำคัญสูง';
  if (p === 2) return 'ปานกลาง';
  return 'ทั่วไป';
}

function renderSavingsGoals() {
  const listEl = document.getElementById('savingsGoalsList');
  if (!listEl) return;
  const isEn = LANG === 'en';
  const t = translations[LANG] || translations.th;
  const safeEscape =
    typeof escapeHtml === 'function'
      ? escapeHtml
      : typeof window !== 'undefined' && typeof window.escapeHtml === 'function'
        ? window.escapeHtml
        : (s) =>
            String(s ?? '')
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');

  const SG = window.MoneyApp?.SavingsGoals;
  const goals = SG?.loadGoals ? SG.loadGoals() : [];

  if (!goals || goals.length === 0) {
    listEl.innerHTML = `
      <div class="ms-empty-state">
        <div class="ms-empty-icon" aria-hidden="true">🎯</div>
        <div class="ms-empty-text">${safeEscape(t.emptySavingsGoals || 'No savings goals')}</div>
        <button type="button" class="ms-empty-cta" onclick="openGoalEditorModal()">${safeEscape(t.btnAddFirstGoal || '➕ Add First Goal')}</button>
      </div>
    `;
    return;
  }

  const itemsHtml = goals
    .map((g) => {
      const reqMonthly = SG?.computeRequiredMonthlyContribution
        ? SG.computeRequiredMonthlyContribution(g)
        : g.requiredMonthly || 0;

      const target = Math.max(0, Number(g.targetAmount) || 0);
      const current = Math.max(0, Number(g.currentAmount) || 0);
      const pct = target > 0 ? Math.min(100, Math.round((current / target) * 1000) / 10) : 0;
      const isCompleted = target > 0 && current >= target;
      const icon = getGoalCategoryIcon(g.category);
      const prioText = getGoalPriorityLabel(g.priority, isEn);

      const statusBadge = isCompleted
        ? `<span style="font-size:10px; font-weight:700; padding:2px 8px; border-radius:999px; background:var(--ok-dim, rgba(16,185,129,0.15)); color:var(--ok, #10b981); border:1px solid var(--ok, #10b981);">${t.goalStatusAchieved || '🎉 Achieved'}</span>`
        : `<span style="font-size:10px; font-weight:700; padding:2px 6px; border-radius:6px; background:var(--panel); border:1px solid var(--line); color:var(--ink-dim);">P${g.priority} (${prioText})</span>`;

      return `
        <div class="savings-goal-item" data-goal-id="${safeEscape(g.id)}" style="background:var(--panel-2); border:1px solid var(--line); border-radius:12px; padding:12px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:4px;">
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:14px;">${icon}</span>
              <span style="font-size:12px; font-weight:700; color:var(--ink);">${safeEscape(formatGoalDisplayName(g.name, isEn))}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              ${statusBadge}
              <button type="button" class="action-btn" onclick="openGoalEditorModal('${safeEscape(g.id)}')" style="padding:2px 6px; font-size:10px;" title="${isEn ? 'Edit' : 'แก้ไข'}">✏️</button>
              <button type="button" class="action-btn" onclick="deleteGoal('${safeEscape(g.id)}')" style="padding:2px 6px; font-size:10px; color:var(--danger);" title="${isEn ? 'Delete' : 'ลบ'}">🗑️</button>
            </div>
          </div>

          <div style="height:8px; background:var(--panel); border-radius:999px; overflow:hidden; border:1px solid var(--line); margin-bottom:6px;">
            <div style="height:100%; width:${pct}%; background:${isCompleted ? 'var(--ok, #10b981)' : 'var(--accent, #3b82f6)'}; border-radius:999px; transition:width 0.4s ease;"></div>
          </div>

          <div style="display:flex; justify-content:space-between; font-size:11px; color:var(--ink-faint); margin-bottom:4px; flex-wrap:wrap; gap:4px;">
            <span>${t.goalItemCurrent || 'Current: '}<strong style="color:var(--ink);">${formatMoneyFn(current)}</strong></span>
            <span>${t.goalItemTarget || 'Target: '}<strong style="color:var(--ink);">${formatMoneyFn(target)}</strong> (${pct}%)</span>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; font-size:10.5px; border-top:1px dashed var(--line); padding-top:6px; margin-top:6px; flex-wrap:wrap; gap:4px;">
            <span style="color:var(--ink-faint);">${t.goalItemMonths || 'Horizon: '}<strong>${g.targetMonths} ${t.monthsUnit}</strong></span>
            <span style="font-weight:700; color:var(--primary); background:var(--panel); padding:2px 8px; border-radius:6px; border:1px solid var(--line);">
              ${t.goalItemReqMonthly || 'Required: '} ${formatMoneyFn(reqMonthly)} ${t.goalItemReqPerMonth || 'THB/mo'}
            </span>
          </div>
        </div>
      `;
    })
    .join('');

  listEl.innerHTML = itemsHtml;
}

function simulateGoalAllocation() {
  const surplusInp = document.getElementById('inpGoalsSurplus');
  const resultsEl = document.getElementById('goalAllocationResults');
  if (!resultsEl) return;

  const surplus = Math.max(0, parseNum(surplusInp?.value || 0));
  const t = translations[LANG] || translations.th;
  const isEn = LANG === 'en';
  const safeEscape =
    typeof escapeHtml === 'function'
      ? escapeHtml
      : typeof window !== 'undefined' && typeof window.escapeHtml === 'function'
        ? window.escapeHtml
        : (s) =>
            String(s ?? '')
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');

  const SG = window.MoneyApp?.SavingsGoals;
  if (!SG?.loadGoals || !SG?.allocateMonthlySurplus) return;

  const goals = SG.loadGoals();
  if (!goals || goals.length === 0) return;

  const allocations = SG.allocateMonthlySurplus(goals, surplus, currentGoalStrategy);

  resultsEl.style.display = 'block';

  const breakdownRows = allocations
    .map((item) => {
      const isCompleted = item.isCompleted;
      const allocBadge =
        item.allocated > 0
          ? `<strong style="color:var(--ok, #10b981);">+${formatMoneyFn(item.allocated)}</strong>`
          : `<span style="color:var(--ink-dim);">-</span>`;

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; border-bottom:1px solid var(--line); font-size:10.5px;">
          <div>
            <strong style="color:var(--ink);">${safeEscape(formatGoalDisplayName(item.name, isEn))}</strong>
            <span style="font-size:9.5px; color:var(--ink-faint); margin-left:4px;">(${formatMoneyFn(item.currentAmount)} ➔ ${formatMoneyFn(item.newCurrentAmount)})</span>
          </div>
          <div style="display:flex; align-items:center; gap:8px;">
            ${allocBadge}
            <span style="font-size:10px; font-weight:600; padding:1px 6px; border-radius:4px; background:var(--panel); border:1px solid var(--line);">
              ${item.progressPct}% ${isCompleted ? '🎉' : ''}
            </span>
          </div>
        </div>
      `;
    })
    .join('');

  resultsEl.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; font-weight:700;">
      <span style="color:var(--ok, #10b981);">${t.goalAllocatedTotal || 'Total Allocated: '} ${formatMoneyFn(allocations.totalAllocated)} ${isEn ? 'THB' : 'บาท'}</span>
      <span style="color:var(--ink-dim);">${t.goalAllocatedRemaining || 'Unallocated: '} ${formatMoneyFn(allocations.unallocated)} ${isEn ? 'THB' : 'บาท'}</span>
    </div>
    <div style="display:grid; gap:2px;">
      ${breakdownRows}
    </div>
  `;
}

function openGoalEditorModal(goalId) {
  const modal = document.getElementById('goalEditorModal');
  const titleEl = document.getElementById('lblGoalEditorTitle');
  const btnDelete = document.getElementById('btnDeleteGoalEditor');
  const inpId = document.getElementById('inpGoalEditId');
  const inpName = document.getElementById('inpGoalEditName');
  const inpTarget = document.getElementById('inpGoalEditTarget');
  const inpCurrent = document.getElementById('inpGoalEditCurrent');
  const inpMonths = document.getElementById('inpGoalEditMonths');
  const inpRate = document.getElementById('inpGoalEditRate');
  const inpPriority = document.getElementById('inpGoalEditPriority');
  const inpCategory = document.getElementById('inpGoalEditCategory');

  const t = translations[LANG] || translations.th;
  const SG = window.MoneyApp?.SavingsGoals;

  if (goalId) {
    const goals = SG?.loadGoals ? SG.loadGoals() : [];
    const goal = goals.find((g) => g.id === goalId);
    if (goal) {
      if (inpId) inpId.value = goal.id;
      if (inpName) inpName.value = goal.name;
      if (inpTarget) inpTarget.value = goal.targetAmount;
      if (inpCurrent) inpCurrent.value = goal.currentAmount;
      if (inpMonths) inpMonths.value = goal.targetMonths;
      if (inpRate) inpRate.value = goal.annualRatePct ?? 1.5;
      if (inpPriority) inpPriority.value = goal.priority ?? 1;
      if (inpCategory) inpCategory.value = goal.category ?? 'other';

      if (titleEl) titleEl.textContent = t.lblGoalEditorTitleEdit || 'Edit Goal';
      if (btnDelete) btnDelete.style.display = 'block';
    }
  } else {
    if (inpId) inpId.value = '';
    if (inpName) inpName.value = '';
    if (inpTarget) inpTarget.value = '';
    if (inpCurrent) inpCurrent.value = '0';
    if (inpMonths) inpMonths.value = '12';
    if (inpRate) inpRate.value = '1.5';
    if (inpPriority) inpPriority.value = '1';
    if (inpCategory) inpCategory.value = 'other';

    if (titleEl) titleEl.textContent = t.lblGoalEditorTitleAdd || 'Add Goal';
    if (btnDelete) btnDelete.style.display = 'none';
  }

  if (modal) modal.style.display = 'flex';
}

function closeGoalEditorModal() {
  const modal = document.getElementById('goalEditorModal');
  if (modal) modal.style.display = 'none';
}

function saveGoalFromEditor() {
  const inpId = document.getElementById('inpGoalEditId');
  const inpName = document.getElementById('inpGoalEditName');
  const inpTarget = document.getElementById('inpGoalEditTarget');
  const inpCurrent = document.getElementById('inpGoalEditCurrent');
  const inpMonths = document.getElementById('inpGoalEditMonths');
  const inpRate = document.getElementById('inpGoalEditRate');
  const inpPriority = document.getElementById('inpGoalEditPriority');
  const inpCategory = document.getElementById('inpGoalEditCategory');

  const t = translations[LANG] || translations.th;
  const name = inpName ? inpName.value.trim() : '';
  const target = Math.max(0, parseNum(inpTarget?.value || 0));
  if (!name || target <= 0) {
    MoneyApp.toast(t.goalAlertMissingName || 'Please enter valid goal name and target amount', { type: 'warn' });
    return;
  }

  const current = Math.max(0, parseNum(inpCurrent?.value || 0));
  const months = Math.max(1, Math.round(parseNum(inpMonths?.value || 12)));
  const rate = Math.max(0, parseNum(inpRate?.value || 1.5));
  const priority = Math.max(1, Math.round(parseNum(inpPriority?.value || 1)));
  const category = inpCategory ? inpCategory.value : 'other';

  const SG = window.MoneyApp?.SavingsGoals;
  if (!SG) return;

  const goals = SG.loadGoals ? SG.loadGoals() : [];
  const id = inpId ? inpId.value.trim() : '';

  if (id) {
    const idx = goals.findIndex((g) => g.id === id);
    if (idx !== -1) {
      goals[idx] = SG.createGoal({
        ...goals[idx],
        name,
        targetAmount: target,
        currentAmount: current,
        targetMonths: months,
        annualRatePct: rate,
        priority,
        category,
        updatedAt: new Date().toISOString(),
      });
    }
  } else {
    const newGoal = SG.createGoal({
      name,
      targetAmount: target,
      currentAmount: current,
      targetMonths: months,
      annualRatePct: rate,
      priority,
      category,
    });
    goals.push(newGoal);
  }

  SG.saveGoals(null, goals);
  renderSavingsGoals();
  closeGoalEditorModal();
}

async function deleteGoal(goalId) {
  if (!goalId) return false;
  const t = translations[LANG] || translations.th;
  const confirmed = await MoneyApp.confirm({
    message: t.goalConfirmDelete || 'Are you sure you want to delete this goal?',
    tone: 'danger',
  });
  if (!confirmed) {
    return false;
  }
  const SG = window.MoneyApp?.SavingsGoals;
  if (!SG) return false;

  const goals = SG.loadGoals ? SG.loadGoals() : [];
  const deletedIdx = goals.findIndex((g) => g.id === goalId);
  const deletedGoal = deletedIdx !== -1 ? goals[deletedIdx] : null;
  const remaining = goals.filter((g) => g.id !== goalId);
  SG.saveGoals(null, remaining);
  renderSavingsGoals();

  if (deletedGoal) {
    MoneyApp.toast(LANG === 'en' ? `Deleted goal "${deletedGoal.name}"` : `ลบเป้าหมาย "${deletedGoal.name}" แล้ว`, {
      type: 'info',
      duration: 5500,
      actionLabel: LANG === 'en' ? 'Undo' : 'เลิกทำ',
      onAction: () => {
        const cur = SG.loadGoals ? SG.loadGoals() : [];
        if (!cur.some((g) => g.id === deletedGoal.id)) {
          cur.splice(Math.min(deletedIdx, cur.length), 0, deletedGoal);
          SG.saveGoals(null, cur);
          renderSavingsGoals();
        }
      },
    });
  }
  return true;
}

async function deleteGoalFromEditor() {
  const inpId = document.getElementById('inpGoalEditId');
  const id = inpId ? inpId.value.trim() : '';
  if (id) {
    const deleted = await deleteGoal(id);
    if (deleted) closeGoalEditorModal();
  }
}

function initSavingsGoalsBridge() {
  const handleBudget = (val) => {
    let amount = 0;
    if (typeof val === 'number') {
      amount = val;
    } else if (typeof val === 'string') {
      amount = parseFloat(val) || 0;
    } else if (typeof val === 'object' && val !== null) {
      amount = Number(val.amount || val.budget || val.surplus) || 0;
    }
    if (amount > 0) {
      if (typeof setDashboardView === 'function') {
        setDashboardView('goals', false);
      }
      const inp = document.getElementById('inpGoalsSurplus');
      if (inp) {
        const prevVal = inp.value;
        inp.value = amount;
        simulateGoalAllocation();
        if (window.MoneyApp?.showBridgeBanner) {
          const isEn = LANG === 'en';
          window.MoneyApp.showBridgeBanner(
            isEn
              ? `✓ Applied ${formatMoney(amount)} THB monthly surplus from Remaining Money`
              : `✓ นำเข้าเงินออมส่วนเกิน ${formatMoney(amount)} บาท/เดือน จากหน้าเงินคงเหลือแล้ว`,
            {
              anchorSelector: '#savingsGoalsSection',
              onUndo: () => {
                inp.value = prevVal;
                simulateGoalAllocation();
              },
            },
          );
        }
      }
    }
  };

  let consumed = false;
  if (window.MoneyApp?.Bridge?.receive) {
    consumed = window.MoneyApp.Bridge.receive('savings_goals_budget', handleBudget);
  }
  if (!consumed) {
    try {
      const raw = localStorage.getItem('moneySuperapp.pendingGoalsBudget');
      if (raw !== null) {
        localStorage.removeItem('moneySuperapp.pendingGoalsBudget');
        handleBudget(raw);
      }
    } catch (_e) {}
  }

  // Cross-tab real-time listener
  if (window.MoneyApp?.Bridge?.on) {
    try {
      window.MoneyApp.Bridge.on('savings_goals_budget', (envelope) => {
        if (envelope?.payload) {
          handleBudget(envelope.payload);
        }
      });
    } catch (_e) {}
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === 'moneySuperapp.pendingGoalsBudget' && e.newValue) {
        try {
          const val = e.newValue;
          localStorage.removeItem('moneySuperapp.pendingGoalsBudget');
          handleBudget(val);
        } catch (_err) {}
      }
    });
  }
}

function jumpToTab(tabId) {
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ action: 'switchToTab', target: tabId }, '*');
    } else if (typeof window.switchToTab === 'function') {
      window.switchToTab(tabId);
    } else {
      window.location.href = `${tabId}.html`;
    }
  } catch (_e) {
    try {
      window.parent.postMessage({ action: 'switchToTab', target: tabId }, '*');
    } catch (_err) {}
  }
}
window.jumpToTab = jumpToTab;

// --- Historical Snapshots & SVG Charting (Task 1) ---

function getSnapshots() {
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY);
    if (raw !== null) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch (_e) {}

  // If no snapshots, seed realistic past 3 months based on current profile
  const cur = gatherFinancialProfile();
  const now = new Date();
  const seed = [];
  for (let i = 2; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 28);
    const factor = 1 - i * 0.05; // growth
    seed.push({
      id: d.getTime(),
      date: d.toISOString().slice(0, 10),
      netWorth: Math.round(cur.netWorth * factor),
      portfolioVal: Math.round(cur.portfolioVal * factor),
      emergencyReserve: Math.round(cur.emergencyReserve * factor),
      totalDebt: Math.round(cur.totalDebt * (1 + i * 0.04)),
      savingsRate: Math.max(10, Math.round(cur.savingsRate + i * 2)),
      savings: Math.round(cur.monthlySavings + cur.monthlyInvest),
      runwayMonths: parseFloat((cur.runwayMonths * factor).toFixed(1)),
    });
  }
  try {
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(seed));
  } catch (_e) {}
  return seed;
}

const ARCHIVE_KEY = 'moneySuperapp.archivedSnapshots.v1';

function saveSnapshots(snapshots) {
  try {
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshots));
  } catch (_e) {}
  if (typeof MoneyApp !== 'undefined' && MoneyApp.idbStorage) {
    MoneyApp.idbStorage.set(SNAPSHOT_KEY, snapshots).catch(() => {});
  }
}

async function updateStorageQuotaDisplay() {
  const badgeEl = document.getElementById('badgeStorageStatus');
  const txtEl = document.getElementById('txtStorageQuota');
  const btnArchive = document.getElementById('btnArchiveSnapshots');
  const btnRestore = document.getElementById('btnRestoreArchive');

  if (!badgeEl || !txtEl) return;

  let isIDB = false;
  let quotaInfo = null;

  if (typeof MoneyApp !== 'undefined' && MoneyApp.idbStorage) {
    isIDB = MoneyApp.idbStorage.isSupported;
    try {
      quotaInfo = await MoneyApp.idbStorage.estimate();
    } catch (_e) {}
  }

  if (isIDB) {
    badgeEl.textContent = '💾 IndexedDB';
    badgeEl.style.background = 'var(--ok-dim)';
    badgeEl.style.color = 'var(--ok)';
  } else {
    badgeEl.textContent = '💾 LocalStorage';
    badgeEl.style.background = 'rgba(217, 119, 6, 0.15)';
    badgeEl.style.color = 'var(--warn)';
  }

  if (quotaInfo) {
    txtEl.textContent = `${LANG === 'en' ? 'Usage' : 'ความจุ'}: ${quotaInfo.formattedUsage} / ${quotaInfo.formattedQuota}`;
  }

  const snapshots = getSnapshots();
  if (typeof MoneyApp !== 'undefined' && MoneyApp.partitionSnapshots) {
    const part = MoneyApp.partitionSnapshots(snapshots, 12);
    if (btnArchive) {
      if (part.toArchive.length > 0) {
        btnArchive.style.display = 'inline-block';
        btnArchive.title = `${LANG === 'en' ? 'Archive' : 'ย้ายไปคลัง'} ${part.toArchive.length} ${LANG === 'en' ? 'older records' : 'รายการเก่า'}`;
      } else {
        btnArchive.style.display = 'none';
      }
    }
  }

  if (btnRestore) {
    let archived = [];
    if (typeof MoneyApp !== 'undefined' && MoneyApp.idbStorage) {
      try {
        archived = await MoneyApp.idbStorage.get(ARCHIVE_KEY);
      } catch (_e) {}
    }
    if (!archived?.length) {
      try {
        const raw = localStorage.getItem(ARCHIVE_KEY);
        if (raw) archived = JSON.parse(raw);
      } catch (_e) {}
    }
    if (Array.isArray(archived) && archived.length > 0) {
      btnRestore.style.display = 'inline-block';
      btnRestore.innerHTML = `📂 <span id="lblRestoreArchive">${LANG === 'en' ? 'Restore Archive' : 'กู้คืนคลัง'}</span> (${archived.length})`;
    } else {
      btnRestore.style.display = 'none';
    }
  }
}

async function archiveOldSnapshots() {
  const snapshots = getSnapshots();
  if (typeof MoneyApp === 'undefined' || !MoneyApp.partitionSnapshots) return;
  const part = MoneyApp.partitionSnapshots(snapshots, 12);
  if (part.toArchive.length === 0) {
    MoneyApp.toast(translations[LANG].archiveEmpty, { type: 'warn' });
    return;
  }

  let existingArchive = [];
  if (MoneyApp.idbStorage) {
    try {
      existingArchive = (await MoneyApp.idbStorage.get(ARCHIVE_KEY)) || [];
    } catch (_e) {}
  }
  if (!existingArchive?.length) {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      if (raw) existingArchive = JSON.parse(raw) || [];
    } catch (_e) {}
  }

  const archiveMap = new Map();
  existingArchive.forEach((s) => {
    archiveMap.set(s.date || s.id, s);
  });
  part.toArchive.forEach((s) => {
    archiveMap.set(s.date || s.id, s);
  });
  const mergedArchive = Array.from(archiveMap.values()).sort((a, b) => new Date(a.date) - new Date(b.date));

  if (MoneyApp.idbStorage) {
    await MoneyApp.idbStorage.set(ARCHIVE_KEY, mergedArchive);
  }
  try {
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(mergedArchive));
  } catch (_e) {}

  saveSnapshots(part.active);
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();

  MoneyApp.toast(translations[LANG].archiveSuccess(part.toArchive.length), { type: 'success' });
}

async function restoreArchivedSnapshots() {
  let archived = [];
  if (typeof MoneyApp !== 'undefined' && MoneyApp.idbStorage) {
    try {
      archived = await MoneyApp.idbStorage.get(ARCHIVE_KEY);
    } catch (_e) {}
  }
  if (!archived?.length) {
    try {
      const raw = localStorage.getItem(ARCHIVE_KEY);
      if (raw) archived = JSON.parse(raw);
    } catch (_e) {}
  }
  if (!Array.isArray(archived) || archived.length === 0) return;

  const current = getSnapshots();
  const map = new Map();
  archived.forEach((s) => {
    map.set(s.date || s.id, s);
  });
  current.forEach((s) => {
    map.set(s.date || s.id, s);
  });
  const restored = Array.from(map.values()).sort((a, b) => new Date(a.date) - new Date(b.date));

  saveSnapshots(restored);

  if (typeof MoneyApp !== 'undefined' && MoneyApp.idbStorage) {
    await MoneyApp.idbStorage.delete(ARCHIVE_KEY);
  }
  try {
    localStorage.removeItem(ARCHIVE_KEY);
  } catch (_e) {}

  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();

  MoneyApp.toast(translations[LANG].restoreSuccess(archived.length), { type: 'success' });
}

function takeSnapshot() {
  const cur = gatherFinancialProfile();
  const snapshots = getSnapshots();
  const todayStr = new Date().toISOString().slice(0, 10);

  // Check if snapshot exists for today; if so, update it
  const existingIdx = snapshots.findIndex((s) => s.date === todayStr);
  const newSnap = {
    id: Date.now(),
    date: todayStr,
    netWorth: cur.netWorth,
    portfolioVal: cur.portfolioVal,
    emergencyReserve: cur.emergencyReserve,
    totalDebt: cur.totalDebt,
    savingsRate: parseFloat(cur.savingsRate.toFixed(1)),
    savings: Math.round(cur.monthlySavings + cur.monthlyInvest),
    runwayMonths: parseFloat(cur.runwayMonths.toFixed(1)),
  };

  if (existingIdx >= 0) {
    snapshots[existingIdx] = newSnap;
  } else {
    snapshots.push(newSnap);
  }

  snapshots.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveSnapshots(snapshots);

  renderDashboardKPIs();
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();

  const banner = document.getElementById('snapshotAlertBanner');
  if (document.getElementById('snapshotAlertText'))
    document.getElementById('snapshotAlertText').textContent =
      LANG === 'en' ? translations.en.savedSuccess : translations.th.savedSuccess;
  if (banner) banner.style.display = 'flex';
  setTimeout(() => {
    if (banner) banner.style.display = 'none';
  }, 3500);
}

function deleteSnapshot(id) {
  let snapshots = getSnapshots();
  snapshots = snapshots.filter((s) => String(s.id) !== String(id));
  saveSnapshots(snapshots);
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();
}

async function clearAllSnapshots() {
  const msg = LANG === 'en' ? 'Clear all historical snapshot data?' : 'ต้องการล้างประวัติสแนปช็อตทั้งหมดหรือไม่?';
  const confirmed = await MoneyApp.confirm({ message: msg, tone: 'danger' });
  if (!confirmed) return;
  const previousSnapshots = getSnapshots().slice();
  saveSnapshots([]);
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();

  if (previousSnapshots.length > 0) {
    MoneyApp.toast(
      LANG === 'en'
        ? `Cleared ${previousSnapshots.length} snapshot(s)`
        : `ล้างประวัติสแนปช็อต ${previousSnapshots.length} รายการแล้ว`,
      {
        type: 'info',
        duration: 5500,
        actionLabel: LANG === 'en' ? 'Undo' : 'เลิกทำ',
        onAction: () => {
          saveSnapshots(previousSnapshots);
          renderSnapshotsTable();
          renderChart();
          updateStorageQuotaDisplay();
        },
      },
    );
  }
}

function setChartMode(mode) {
  chartMode = mode;
  const modes = ['nw', 'sav', 'emg', 'debt'];
  const modeMap = {
    networth: 'nw',
    savings: 'sav',
    emergency: 'emg',
    debt: 'debt',
  };
  modes.forEach((m) => {
    const btn = document.getElementById(`btn-chart-${m}`);
    if (btn) {
      const isActive = modeMap[mode] === m;
      btn.className = `chart-mode-pill ${isActive ? `active mode-${m}` : ''}`;
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    }
  });
  renderChart();
}

function renderSnapshotsTable() {
  const snapshots = getSnapshots();
  const tbody = document.getElementById('historyListContainer');
  if (!tbody) return;
  tbody.innerHTML = '';
  if (document.getElementById('lbl-snapshot-count')) {
    const count = snapshots.length;
    document.getElementById('lbl-snapshot-count').textContent =
      LANG === 'en' ? `${count} ${count === 1 ? 'snapshot' : 'snapshots'}` : `${count} บันทึก`;
  }

  const t = translations[LANG] || translations.th;

  if (snapshots.length === 0) {
    tbody.innerHTML = `
      <div class="ms-empty-state">
        <div class="ms-empty-icon" aria-hidden="true">📈</div>
        <div class="ms-empty-text">${t.emptyHistory || (LANG === 'en' ? 'No snapshot history found' : 'ยังไม่มีประวัติที่บันทึกไว้')}</div>
        <button type="button" class="ms-empty-cta" onclick="takeSnapshot()">${t.btnRecordFirstSnapshot || (LANG === 'en' ? '➕ Record First Snapshot' : '➕ บันทึกจุดแรกเลย')}</button>
      </div>`;
    return;
  }

  [...snapshots].reverse().forEach((s) => {
    const tr = document.createElement('div');
    tr.className = 'history-row';
    tr.innerHTML = `
                <div class="date-badge"></div>
                <div class="h-stats">
                    <span style="color:var(--ok);">NW: ${formatMoney(s.netWorth)}</span>
                    <span style="color:var(--blue);">Port: ${formatMoney(s.portfolioVal)}</span>
                    <span style="color:var(--purple);">Res: ${formatMoney(s.emergencyReserve)}</span>
                    <span style="color:var(--warn);">Debt: ${formatMoney(s.totalDebt)}</span>
                </div>
                <div class="h-side">
                    <span style="font-size:14px; font-weight:700; color:var(--ink);">${parseFloat(s.savingsRate) || 0}%</span>
                    <span style="font-size:10px; color:var(--ink-dim); font-weight:400;">${formatMoney(s.savings || 0)}/${LANG === 'en' ? 'mo' : 'ด'}</span>
                    <button class="h-del" title="${t.deleteTitle}">&times;</button>
                </div>
            `;
    const dateBadge = tr.querySelector('.date-badge');
    if (dateBadge) dateBadge.textContent = String(s.date || '');
    const delBtn = tr.querySelector('.h-del');
    if (delBtn) {
      delBtn.addEventListener('click', () => deleteSnapshot(s.id));
    }
    tbody.appendChild(tr);
  });
}

// Expose aliases to avoid runtime reference errors
window.takeSnapshot = takeSnapshot;
window.saveSnapshot = takeSnapshot;
window.clearAllSnapshots = clearAllSnapshots;
window.clearHistory = clearAllSnapshots;

/**
 * Mathematical Coordinate & Growth Metrics Engine
 */
function calculateGrowthMetrics(snapshots, mode = 'networth') {
  if (window.MoneyApp?.DashboardViz?.calculateGrowthMetrics) {
    return window.MoneyApp.DashboardViz.calculateGrowthMetrics(snapshots, mode);
  }
  return { firstVal: 0, lastVal: 0, totalDelta: 0, totalPct: 0, momDelta: 0, momPct: 0, count: 0 };
}

function buildSmoothSvgPath(points) {
  if (window.MoneyApp?.DashboardViz?.buildSmoothSvgPath) {
    return window.MoneyApp.DashboardViz.buildSmoothSvgPath(points);
  }
  return '';
}

function updateTrajectoryUI(metrics, mode, isCurrency) {
  const banner = document.getElementById('chartTrajectoryBanner');
  const totalEl = document.getElementById('txt-trajectory-total');
  const momEl = document.getElementById('txt-trajectory-mom');
  if (!banner || !totalEl || !momEl) return;

  if (!metrics || metrics.count === 0) {
    banner.style.display = 'none';
    return;
  }

  banner.style.display = 'flex';
  const isDebt = mode === 'debt';
  const isGoodTotal = isDebt ? metrics.totalDelta <= 0 : metrics.totalDelta >= 0;
  const totalColor = isGoodTotal ? 'var(--ok)' : 'var(--danger)';
  const totalSign = metrics.totalDelta > 0 ? '+' : '';

  const totalAmtStr = isCurrency
    ? `${totalSign}${formatMoney(metrics.totalDelta)} ${unit}`
    : `${totalSign}${metrics.totalDelta.toFixed(1)}%`;
  const totalPctStr = `${metrics.totalPct > 0 ? '+' : ''}${metrics.totalPct.toFixed(1)}%`;
  totalEl.textContent = `${totalAmtStr} (${totalPctStr})`;
  totalEl.style.color = totalColor;

  const isGoodMoM = isDebt ? metrics.momDelta <= 0 : metrics.momDelta >= 0;
  const momColor = isGoodMoM ? 'var(--ok)' : 'var(--danger)';
  const momSign = metrics.momDelta > 0 ? '+' : '';
  const momAmtStr = isCurrency
    ? `${momSign}${formatMoney(metrics.momDelta)} ${unit}`
    : `${momSign}${metrics.momDelta.toFixed(1)}%`;
  momEl.textContent = `${momAmtStr} (${metrics.momPct > 0 ? '+' : ''}${metrics.momPct.toFixed(1)}%)`;
  momEl.style.color = momColor;
}

/**
 * Render SVG chart offline without any external library
 */
function renderChart() {
  const svg = document.getElementById('svgChart');
  const legend = document.getElementById('chartLegend');
  const snapshots = getSnapshots();

  if (window.MoneyApp?.DashboardViz?.renderHistoricalSvgChart) {
    const escapeFn =
      typeof window !== 'undefined' && typeof window.escapeHtml === 'function'
        ? window.escapeHtml
        : typeof escapeHtml === 'function'
          ? escapeHtml
          : (s) => String(s ?? '');

    window.MoneyApp.DashboardViz.renderHistoricalSvgChart({
      svg,
      legend,
      snapshots,
      chartMode,
      unit,
      isEn: LANG === 'en',
      formatMoney,
      escapeHtml: escapeFn,
      showTooltip: showChartTooltip,
      hideTooltip: hideChartTooltip,
      updateTrajectoryUI,
    });
  }
}

function showChartTooltip(e, date, valStr) {
  const tip = document.getElementById('chartTooltip');
  if (!tip) return;
  const chartContainer = tip.parentElement;
  const rect = chartContainer.getBoundingClientRect();
  const escapeFn =
    typeof window !== 'undefined' && typeof window.escapeHtml === 'function'
      ? window.escapeHtml
      : typeof escapeHtml === 'function'
        ? escapeHtml
        : (s) => String(s ?? '');
  tip.innerHTML = `<strong>${escapeFn(date)}</strong><br>${escapeFn(valStr)}`;
  tip.style.opacity = '1';
  tip.style.left = `${e.clientX - rect.left + 10}px`;
  tip.style.top = `${e.clientY - rect.top - 30}px`;
}

function hideChartTooltip() {
  const tip = document.getElementById('chartTooltip');
  tip.style.opacity = '0';
}

// Initialize
renderDashboardKPIs();
renderFinancialGoals();
renderSavingsGoals();
initSavingsGoalsBridge();
initInsuranceAdequacy();
initThreeBucketsCalculator();
initChildEducationPlanner();
updateChildEducationPlanner();
renderExecutiveDossier();
renderSnapshotsTable();
renderChart();
updateStorageQuotaDisplay();
let dashboardLayoutManager = null;
initDashboardLayout();

const DASHBOARD_VIEW_KEY = 'moneySuperapp.dashboardView';
const DASHBOARD_VIEWS = {
  overview: [
    'panelExecutiveDossier',
    'panelKPIs',
    'panelFinancialHealthScore',
    'panelComposition',
    'panelGrowthTrends',
    'panelQuickLinks',
  ],
  goals: ['panelGoals', 'panelInsuranceAdequacy', 'panelChildEducationPlanner'],
  simulators: ['panelRetirementThreeBuckets', 'panelInflationDeflator'],
  history: ['panelGrowthTrends', 'panelHistory'],
  all: null,
};

function setDashboardView(view, persist = true) {
  const validView = Object.hasOwn(DASHBOARD_VIEWS, view) ? view : 'overview';
  const panelList = DASHBOARD_VIEWS[validView];
  const allowedSet = Array.isArray(panelList) ? new Set(panelList) : null;

  document.querySelectorAll('#dashboardViewTabs [data-dash-view]').forEach((btn) => {
    const active = btn.dataset.dashView === validView;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  document.querySelectorAll('.panel.reorder-card').forEach((card) => {
    const visible = allowedSet === null || allowedSet.has(card.id);
    card.classList.toggle('ms-view-hidden', !visible);
  });

  if (persist) {
    try {
      localStorage.setItem(DASHBOARD_VIEW_KEY, validView);
    } catch (_e) {}
  }

  if (typeof renderChart === 'function' && (!allowedSet || allowedSet.has('panelGrowthTrends'))) {
    renderChart();
  }
}
window.setDashboardView = setDashboardView;

try {
  setDashboardView(localStorage.getItem(DASHBOARD_VIEW_KEY) || 'overview', false);
} catch (_e) {
  setDashboardView('overview', false);
}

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

  const isMasked = isPrivacyMaskActive();
  applyPrivacyMaskUI(isMasked);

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

function refreshDashboard() {
  applyLocalization();
  renderDashboardKPIs();
  renderFinancialGoals();
  renderSavingsGoals();
  updateInsuranceAdequacy();
  updateThreeBucketsCalculator();
  updateChildEducationPlanner();
  renderExecutiveDossier();
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();
}

function printDashboardReport() {
  const now = new Date();
  const tsEl = document.getElementById('print-timestamp');
  if (tsEl) {
    const formatted = formatReportDate(now, LANG);
    tsEl.textContent = `${LANG === 'en' ? 'Generated: ' : 'สร้างเมื่อ: '}${formatted}`;
  }
  window.print();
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

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeGoalsModal();
    closeDriveModal();
    closeGoalEditorModal();
  }
});

// Window exports
window.generateDashboardDossierCSV = generateDashboardDossierCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;
window.openGoalEditorModal = openGoalEditorModal;
window.closeGoalEditorModal = closeGoalEditorModal;
window.saveGoalFromEditor = saveGoalFromEditor;
window.deleteGoal = deleteGoal;
window.deleteGoalFromEditor = deleteGoalFromEditor;
window.selectGoalStrategy = selectGoalStrategy;
window.simulateGoalAllocation = simulateGoalAllocation;
window.renderSavingsGoals = renderSavingsGoals;
window.initSavingsGoalsBridge = initSavingsGoalsBridge;
