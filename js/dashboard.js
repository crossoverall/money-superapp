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
    fireTitle: '🔥 คำนวณอิสรภาพทางการเงิน (FIRE)',
    fireRealTerms: 'คำนวณมูลค่าปัจจุบัน (หักเงินเฟ้อ)',
    fireExpenses: 'รายจ่ายต่อเดือน',
    fireSave: 'เงินออมต่อเดือน',
    fireReturn: 'ผลตอบแทน/ปี (%)',
    fireInflation: 'เงินเฟ้อ/ปี (%)',
    fireSwr: 'อัตราถอน SWR (%)',
    fireTarget: 'เป้าหมาย FIRE',
    fireYears: 'ระยะเวลาถึง FIRE',
    fireProgress: 'ความคืบหน้า',
    fireLean: 'Lean / Fat FIRE',
    fireReached: 'ถึงเป้าแล้ว!',
    fireUnreachable: '> 100 ปี',
    fireYearsUnit: 'ปี',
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
    fireTitle: '🔥 FIRE & Financial Freedom Calculator',
    fireRealTerms: 'Real terms (inflation-adjusted)',
    fireExpenses: 'Monthly Expenses',
    fireSave: 'Monthly Savings',
    fireReturn: 'Expected Return (%/yr)',
    fireInflation: 'Inflation (%/yr)',
    fireSwr: 'Safe Withdrawal Rate (%)',
    fireTarget: 'FIRE Number',
    fireYears: 'Years to FIRE',
    fireProgress: 'Progress',
    fireLean: 'Lean / Fat FIRE',
    fireReached: 'Reached!',
    fireUnreachable: '> 100 yrs',
    fireYearsUnit: 'yrs',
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
    'lbl-fire-title': t.fireTitle,
    'lbl-fire-real-terms': t.fireRealTerms,
    'lbl-fire-expenses': t.fireExpenses,
    'lbl-fire-save': t.fireSave,
    'lbl-fire-return': t.fireReturn,
    'lbl-fire-inflation': t.fireInflation,
    'lbl-fire-swr': t.fireSwr,
    'lbl-fire-target': t.fireTarget,
    'lbl-fire-years': t.fireYears,
    'lbl-fire-progress': t.fireProgress,
    'lbl-fire-lean': t.fireLean,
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
  const goalButtons = document.querySelectorAll('#goalsModal button[data-on-click^="setGoalAnnualExpensesPreset"]');
  goalButtons.forEach((btn) => {
    const fn = btn.getAttribute('data-on-click') || '';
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
            <button type="button" class="action-btn next-move-btn" data-on-click="jumpToTab('${m.targetTab}')" style="width:100%; display:flex; justify-content:center; align-items:center; padding:7px 12px; font-size:11.5px; font-weight:700; background:var(--panel); border:1px solid ${badgeBorder}; color:${badgeColor}; border-radius:8px; cursor:pointer;" aria-label="${m.actionLabel}">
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

// Extracted to js/ui/dashboard-simulators.js
if (typeof initThreeBucketsCalculator === 'function') window.initThreeBucketsCalculator = initThreeBucketsCalculator;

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

function getSimulationWorker() {
  if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.getSimulationWorker === 'function') {
    return MoneyApp.getSimulationWorker();
  }
  return null;
}

function terminateSimulationWorker() {
  if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.terminateSimulationWorker === 'function') {
    MoneyApp.terminateSimulationWorker();
  }
}

function simulateMonteCarloAsync(params) {
  const syncFallback = (p) => {
    const syncEngine =
      (typeof window !== 'undefined' && window.MoneyApp && window.MoneyApp.simulateMonteCarloRetirement) ||
      simulateMonteCarloRetirement;
    return syncEngine(p);
  };
  if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.runSimulationAsync === 'function') {
    return MoneyApp.runSimulationAsync('SIMULATE_MONTE_CARLO', params, syncFallback);
  }
  try {
    return Promise.resolve(syncFallback(params));
  } catch (err) {
    return Promise.reject(err);
  }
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

// Extracted to js/ui/dashboard-goals.js

// Extracted to js/ui/dashboard-snapshots.js

// Initialize (guarded so standalone Node VM tests can evaluate js/dashboard.js independently)
renderDashboardKPIs();
renderFinancialGoals();
if (typeof renderSavingsGoals === 'function') renderSavingsGoals();
if (typeof initSavingsGoalsBridge === 'function') initSavingsGoalsBridge();
if (typeof initInsuranceAdequacy === 'function') initInsuranceAdequacy();
if (typeof initThreeBucketsCalculator === 'function') initThreeBucketsCalculator();
if (typeof initChildEducationPlanner === 'function') initChildEducationPlanner();
if (typeof updateChildEducationPlanner === 'function') updateChildEducationPlanner();
if (typeof renderExecutiveDossier === 'function') renderExecutiveDossier();
if (typeof renderSnapshotsTable === 'function') renderSnapshotsTable();
if (typeof renderChart === 'function') renderChart();
if (typeof updateStorageQuotaDisplay === 'function') updateStorageQuotaDisplay();
let dashboardLayoutManager = null;
if (typeof initDashboardLayout === 'function') initDashboardLayout();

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
  simulators: ['panelRetirementThreeBuckets', 'panelInflationDeflator', 'panelFireCalculator'],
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

  // Track 3 (v2.10.2): Lazy-load secondary view engines on demand via MoneyApp.loadEngine()
  if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.loadEngine === 'function') {
    if (!allowedSet || allowedSet.has('panelInsuranceAdequacy')) {
      MoneyApp.loadEngine('insurance')
        .then((ok) => {
          if (ok && typeof updateInsuranceAdequacy === 'function') updateInsuranceAdequacy();
        })
        .catch(() => {});
    }
    if (!allowedSet || allowedSet.has('panelChildEducationPlanner')) {
      MoneyApp.loadEngine('stress-test')
        .then((ok) => {
          if (ok && typeof updateChildEducationPlanner === 'function') updateChildEducationPlanner();
        })
        .catch(() => {});
    }
    if (!allowedSet || allowedSet.has('panelRetirementThreeBuckets')) {
      MoneyApp.loadEngine('retirement-buckets')
        .then((ok) => {
          if (ok && typeof updateThreeBuckets === 'function') updateThreeBuckets();
        })
        .catch(() => {});
    }
  }
}
window.setDashboardView = setDashboardView;

try {
  setDashboardView(localStorage.getItem(DASHBOARD_VIEW_KEY) || 'overview', false);
} catch (_e) {
  setDashboardView('overview', false);
}

// Privacy mask, report printing, dossier sharing & Drive export live in js/ui/dashboard-export.js

// Extracted to js/ui/dashboard-dossier-fire.js

try {
  hydrateFireInputs();
} catch (_e) {}

function refreshDashboard() {
  applyLocalization();
  renderDashboardKPIs();
  renderFinancialGoals();
  renderSavingsGoals();
  updateInsuranceAdequacy();
  updateThreeBucketsCalculator();
  updateChildEducationPlanner();
  updateFirePlanner();
  renderExecutiveDossier();
  renderSnapshotsTable();
  renderChart();
  updateStorageQuotaDisplay();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeGoalsModal();
    closeDriveModal();
    closeGoalEditorModal();
  }
});

// Window exports (guarded for standalone VM evaluation)
if (typeof openGoalEditorModal === 'function') window.openGoalEditorModal = openGoalEditorModal;
if (typeof closeGoalEditorModal === 'function') window.closeGoalEditorModal = closeGoalEditorModal;
if (typeof saveGoalFromEditor === 'function') window.saveGoalFromEditor = saveGoalFromEditor;
if (typeof deleteGoal === 'function') window.deleteGoal = deleteGoal;
if (typeof deleteGoalFromEditor === 'function') window.deleteGoalFromEditor = deleteGoalFromEditor;
if (typeof selectGoalStrategy === 'function') window.selectGoalStrategy = selectGoalStrategy;
if (typeof simulateGoalAllocation === 'function') window.simulateGoalAllocation = simulateGoalAllocation;
if (typeof renderSavingsGoals === 'function') window.renderSavingsGoals = renderSavingsGoals;
if (typeof initSavingsGoalsBridge === 'function') window.initSavingsGoalsBridge = initSavingsGoalsBridge;
