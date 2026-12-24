const frame = document.getElementById('app');
const topNavButtons = document.querySelectorAll('.top-nav button');
const bottomNavButtons = document.querySelectorAll('.bottom-nav button');
const allNavButtons = document.querySelectorAll('button[data-tab]');
const langButtons = document.querySelectorAll('.lang-toggle button');
const themeButtons = document.querySelectorAll('.theme-toggle button');

const translations = {
  th: {
    skipLink: 'ข้ามไปยังเนื้อหาหลัก (Skip to content)',
    settingsBtn: 'ข้อมูล',
    privacyFooter: '🔒 100% Client-Side Privacy — ทุกการคำนวณและข้อมูลถูกเก็บไว้ในอุปกรณ์ของคุณเท่านั้น ไม่มีการส่งข้อมูลสู่เซิร์ฟเวอร์',
    modalTitle: 'จัดการข้อมูล & ความเป็นส่วนตัว',
    modalPrivacyTitle: '🔒 ความเป็นส่วนตัว 100% ปลอดภัยบนเครื่องของคุณ',
    modalPrivacyDesc:
      'ข้อมูลการเงินและผลการคำนวณทั้งหมดได้รับการบันทึกและประมวลผลภายในเบราว์เซอร์ของคุณเท่านั้น (Client-Side Storage) ไม่มีการส่งข้อมูลใดๆ ไปยังเซิร์ฟเวอร์ภายนอก',
    exportTitle: 'สำรองข้อมูลทั้งหมด (JSON / Vault)',
    exportDesc: 'ดาวน์โหลดไฟล์สำรองข้อมูล JSON หรือไฟล์เข้ารหัส (.vault)',
    btnExport: '📤 ส่งออก (JSON)',
    btnExportVault: '🔐 ส่งออก Vault',
    importTitle: 'กู้คืนข้อมูลจากไฟล์สำรอง',
    importDesc: 'นำเข้าไฟล์ JSON หรือไฟล์เข้ารหัส (.vault) เพื่อกู้คืนข้อมูล',
    btnImport: '📥 นำเข้า',
    resetTitle: 'ล้างข้อมูลทั้งหมด (Master Reset)',
    resetDesc: 'ลบข้อมูลในเครื่องมือทั้งหมดและคืนค่าเริ่มต้น',
    btnReset: '🗑️ ล้างทั้งหมด',
    gdriveTitle: 'Google Drive Cloud Sync',
    gdriveDesc: 'สำรองและกู้คืนข้อมูลผ่าน Google Drive ส่วนตัวของคุณ (AppData Folder)',
    gdriveNotConnected: 'ยังไม่ได้เชื่อมต่อบัญชี Google',
    btnGoogleSignin: 'เข้าสู่ระบบด้วย Google',
    btnGoogleSignout: 'ออกจากระบบ',
    btnGdriveUpload: '📤 สำรองขึ้น Drive',
    btnGdriveDownload: '📥 กู้คืนจาก Drive',
    btnGdriveSync: '🔄 ตรวจสอบ & ซิงค์ข้อมูล',
    gdriveConflictTitle: 'จัดการการซิงค์ข้อมูล Google Drive',
    gdriveConflictDesc: 'พบข้อมูลสำรองใน Google Drive แตกต่างจากข้อมูลในเครื่องนี้ กรุณาเลือกวิธีจัดการข้อมูลที่ต้องการ:',
    gdriveLocalTitle: 'ข้อมูลในเครื่อง',
    gdriveCloudTitle: 'Google Drive',
    gdriveTimeLabel: 'บันทึกล่าสุด:',
    gdriveKeysLabel: 'ชุดข้อมูล:',
    gdriveDiffTitle: 'รายการความเปลี่ยนแปลงที่ตรวจพบ:',
    btnGdriveResolveMerge: '🔀 ผสานข้อมูลทั้งสอง (Smart Merge - แนะนำ)',
    btnGdriveResolveCloud: '📥 กู้คืนจาก Cloud',
    btnGdriveResolveLocal: '📤 แทนที่ด้วยเครื่องนี้',
    btnCancel: 'ยกเลิก',
    gdriveSyncedMsg: '✓ ข้อมูลในเครื่องตรงกับ Google Drive เรียบร้อยแล้ว',
    gdriveMergeSuccess: '✓ ผสานข้อมูลกับ Google Drive สำเร็จแล้ว!',
    gdriveNeverSynced: 'สำรองล่าสุด: ยังไม่เคยสำรอง',
    gdriveLastSync: (t) => `สำรองล่าสุด: ${t}`,
    rollingBackupTitle: 'จุดสำรองข้อมูลประวัติอัตโนมัติ (Rolling Snapshots)',
    rollingBackupDesc: 'จัดเก็บจุดสำรองข้อมูลย้อนหลัง 5 จุดล่าสุดในเครื่องโดยอัตโนมัติ',
    btnCreateSnapshot: '➕ สร้างจุดสำรองทันที',
    noSnapshotsFound: 'ยังไม่มีจุดสำรองข้อมูลในเครื่อง',
    btnRestoreSnapshot: 'กู้คืน',
    btnDeleteSnapshot: 'ลบ',
    snapshotRestoredMsg: '✓ กู้คืนข้อมูลจากจุดสำรองเรียบร้อยแล้ว!',
    snapshotCreatedMsg: '✓ สร้างจุดสำรองข้อมูลประวัติเรียบร้อยแล้ว!',
    confirmRestoreSnapshot: (label) => `ต้องการกู้คืนข้อมูลจาก "${label}" หรือไม่? ข้อมูลปัจจุบันในเครื่องจะถูกแทนที่`,
    confirmDeleteSnapshot: 'ต้องการลบจุดสำรองข้อมูลนี้หรือไม่?',
    stabAll: 'ทั้งหมด',
    stabProfiles: 'โปรไฟล์',
    stabSync: 'ซิงค์ & สำรอง',
    stabSecurity: 'ความปลอดภัย',
    stabSystem: 'ระบบ',
    gdriveAdvanced: '⚙️ การตั้งค่าขั้นสูง (Client ID)',
    btnSaveClientId: 'บันทึก',
    gdriveClientIdNote: 'ค่าเริ่มต้น: ผูกกับ https://crossoverall.github.io',
    helpBtn: 'คู่มือการใช้งาน (Quick Tour)',
    onboardingTitle: 'เริ่มต้นใช้งาน Money Superapp',
    onboardingSubtitle: 'คู่มือ 5 ขั้นตอนจัดระเบียบการเงินแบบครบวงจร ปลอดภัย 100% บนเครื่องของคุณ',
    archetypeSelectorTitle: 'เลือกแนวทางการเงินเริ่มต้นของคุณ:',
    archetypeSalariedTitle: '💼 พนักงานประจำ',
    archetypeSalariedDesc: 'สลิปเงินเดือน & ภาษี',
    archetypeFreelanceTitle: '🚀 ฟรีแลนซ์ / ธุรกิจ',
    archetypeFreelanceDesc: 'เงินคงเหลือ & กระแสเงินสด',
    archetypeInvestorTitle: '📈 นักลงทุน / ปลดหนี้',
    archetypeInvestorDesc: 'ปรับพอร์ต & แผนปลดหนี้',
    btnStartWithArchetype: (name) => `🚀 เริ่มต้นด้วยเส้นทาง${name}`,
    step1Title: '1. 💵 สลิปเงินเดือน (Payslip)',
    step1Desc: 'จำลองรายได้สุทธิ, ภาษีหัก ณ ที่จ่าย, ปกส., และเงินสะสมกองทุนสำรองเลี้ยงชีพ (PVD)',
    step2Title: '2. 💰 เงินคงเหลือ (Remaining Money)',
    step2Desc: 'วางแผนงบรายจ่าย จัดสรรเงินออมฉุกเฉิน และส่งเงินส่วนเกินไปลงทุน',
    step3Title: '3. ⚖️ ปรับพอร์ต (Rebalance)',
    step3Desc: 'จัดสรรเงินลงทุนตามสัดส่วนเป้าหมาย คำนวณ DCA ขั้นต่ำแบบ Zero-Drift',
    step4Title: '4. 📉 วางแผนปลดหนี้ (Debt Payoff)',
    step4Desc: 'เปรียบเทียบวิธี Snowball และ Avalanche พร้อมกราฟ Timeline ปลดหนี้',
    step5Title: '5. 📊 ภาพรวม & แดชบอร์ด (Dashboard)',
    step5Desc: 'บันทึกประวัติความมั่งคั่งสุทธิ (Net Worth) และติดตามเป้าหมายการเงินระยะยาว',
    btnTryStep: 'เปิดใช้',
    btnGetStarted: '🚀 เริ่มต้นใช้งานเลย',
    onboardingFooterNote: '💡 สามารถกดเปิดคู่มือนี้ได้ตลอดเวลาจากปุ่ม ❓ บนแถบเมนูด้านบน',
    settingsGuideTitle: '📖 คู่มือเริ่มต้นใช้งาน (Quick Tour)',
    settingsGuideDesc: 'ดูภาพรวมขั้นตอนการทำงานของเครื่องมือทั้งหมด',
    btnOpenGuide: 'เปิดคู่มือ',
    storageHealthTitle: 'สุขภาพข้อมูล & พื้นที่จัดเก็บ (Storage Health)',
    storageHealthDesc: 'ตรวจสอบความสมบูรณ์และขนาดของข้อมูลในเครื่อง (Client-Side)',
    btnDiagnose: '🔍 ตรวจเช็ค',
    storageUsageText: 'พื้นที่ที่ใช้งาน:',
    storageDetailsSummary: '📋 ดูรายละเอียดข้อมูลแต่ละส่วน (Key Inventory)',
    btnRepairStorage: '🛠️ ซ่อมแซมข้อมูลที่เสียหาย',
    qrSyncTitle: '📲 ซิงค์ข้ามเครื่องออฟไลน์ (Offline QR P2P Sync)',
    qrSyncDesc: 'ส่ง-รับข้อมูลข้ามเครื่องด้วย QR Code แบบเข้ารหัส ไม่ต้องต่อเน็ต',
    btnOpenQrExport: '📲 ส่งออก QR',
    btnOpenQrImport: '📷 สแกน QR',
    qrExportModalTitle: 'ส่งออกข้อมูลผ่าน QR Code (Offline P2P)',
    qrExportModalDesc: 'ข้อมูลถูกเข้ารหัส AES-GCM แล้วแปลงเป็น Animated QR Code ให้สแกนรับทีละชิ้น',
    qrBtnPrev: '◀ ก่อนหน้า',
    qrBtnNext: 'ถัดไป ▶',
    qrBtnAutoPlay: '▶ เล่นวนอัตโนมัติ',
    qrBtnPause: '⏸ พักการวน',
    qrBtnCopyChunk: '📋 คัดลอกชิ้นส่วน',
    qrImportModalTitle: 'สแกน / นำเข้า QR Code (Offline P2P)',
    qrImportModalDesc: 'สแกน QR Code จากเครื่องต้นทาง หรือวางโค้ดชิ้นส่วนเพื่อประกอบข้อมูลและถอดรหัส',
    qrBtnProcessChunk: '📥 บันทึกชิ้นส่วนนี้',
    appLockTitle: 'การล็อกแอป & ความเป็นส่วนตัว (App Lock)',
    appLockDesc: 'ล็อกหน้าจอด้วยรหัส PIN หรือสแกนลายนิ้วมือ / ใบหน้า (Biometrics)',
    autoLockTimeout: 'ระยะเวลาล็อกอัตโนมัติ:',
    btnChangePin: '🔑 เปลี่ยนรหัส PIN',
    btnLockNow: '🔒 ล็อกเดี๋ยวนี้',
    biometricToggle: 'สแกนใบหน้า / ลายนิ้วมือ (Biometrics):',
    btnBiometricStatusOn: 'เปิดใช้งานอยู่',
    btnBiometricStatusOff: 'เปิดใช้งาน',
    lockScreenTitle: 'Money Superapp',
    lockScreenSubtitle: 'กรุณากรอกรหัส PIN 6 หลักเพื่อปลดล็อก',
    btnBiometricUnlock: 'ปลดล็อกด้วย Face ID / Touch ID',
    pwaUpdateText: 'มีเวอร์ชันใหม่พร้อมใช้งาน',
    pwaUpdateBtn: 'อัปเดตเลย ➔',
    pwaInstallBtn: 'ติดตั้งแอป',
    pwaInstallTitle: 'ติดตั้ง Money Superapp ลงในอุปกรณ์',
    pwaOfflineReady: 'พร้อมใช้งานออฟไลน์',
    pwaOfflineMode: 'โหมดออฟไลน์',
    gdriveWorking: '⏳ กำลังทำงาน...',
    autoLockOpt0: 'ล็อกทันทีเมื่อสลับหน้าต่าง',
    autoLockOpt1: '1 นาที',
    autoLockOpt5: '5 นาที (แนะนำ)',
    autoLockOpt15: '15 นาที',
    autoLockOptNever: 'ไม่ล็อกอัตโนมัติ',
    badgeOnboardSafe: '🔒 ปลอดภัย 100% บนเครื่อง',
    badgeOnboardDrive: '☁️ ซิงค์ Google Drive ได้',
    badgeOnboardKeys: '⌨️ คีย์ลัด Alt+1..7',
    qrCameraFallback: '📷 กล้องไม่พร้อมใช้งาน หรือเบราว์เซอร์ไม่รองรับ BarcodeDetector คุณสามารถวางโค้ด JSON ชิ้นส่วนด้านล่าง',
    qrBtnSwitchCamera: '🔄 สลับกล้อง',
    qrBtnTorch: '💡 ไฟฉาย',
    qrBtnPickImage: '🖼️ เลือกรูปภาพ QR',
    qrImageDecodeError: '⚠️ ไม่พบ QR Code ในรูปภาพที่เลือก กรุณาลองใหม่อีกครั้ง',
    cacheQuotaTitle: 'โควต้าพื้นที่และแคชออฟไลน์ (Storage & Cache Quota)',
    cacheQuotaDesc: 'ตรวจสอบขนาดพื้นที่จัดเก็บในอุปกรณ์และสถานะแคชออฟไลน์ของระบบ',
    cacheVersionLabel: 'เวอร์ชันแคชที่ใช้งาน:',
    cacheUsageLabel: 'พื้นที่ใช้งาน / โควต้าทั้งหมด:',
    btnRefreshCache: '🔄 อัปเดตแคช',
    btnPurgeStale: '🧹 ล้างแคชเก่า',
    cacheStatusReady: 'พร้อมใช้งานออฟไลน์สมบูรณ์',
    cacheRefreshing: 'กำลังอัปเดตไฟล์แคช...',
    cacheRefreshed: 'อัปเดตแคชออฟไลน์เรียบร้อยแล้ว',
    cachePurged: 'ล้างแคชเก่าที่ตกค้างเรียบร้อยแล้ว',
    pullToRefreshText: '🔄 เลื่อนลงเพื่อซิงค์ข้อมูล (Pull to refresh)',
    pullToRefreshRelease: '🔄 ปล่อยเพื่อซิงค์ข้อมูล (Release to refresh)',
    pullToRefreshSyncing: '🔄 กำลังซิงค์ข้อมูล... (Syncing...)',
    profileMgrTitle: 'โปรไฟล์การเงิน & แยกข้อมูล',
    profileMgrDesc: 'แยกข้อมูลการเงินอย่างสมบูรณ์ระหว่าง ส่วนตัว, ครอบครัว, และธุรกิจฟรีแลนซ์',
    btnAddProfile: 'เพิ่มโปรไฟล์',
    createProfileHeader: 'สร้างโปรไฟล์ใหม่',
    btnCancelProfile: 'ยกเลิก',
    btnSaveProfile: 'บันทึก',
    profileSwitchSuccess: 'สลับไปยังโปรไฟล์ {name} เรียบร้อยแล้ว',
    profileClonedSuccess: 'คัดลอกโปรไฟล์ {name} เรียบร้อยแล้ว',
    profileDeletedSuccess: 'ลบโปรไฟล์เรียบร้อยแล้ว',
    profileDeleteConfirm: 'คุณแน่ใจหรือไม่ว่าต้องการลบโปรไฟล์ {name} และข้อมูลทั้งหมดในโปรไฟล์นี้?',
    profileDefaultBadge: 'ค่าเริ่มต้น',
    profileActiveBadge: 'ใช้งานอยู่',
    btnProfileSwitch: 'สลับใช้',
    btnProfileClone: 'คัดลอก',
    btnProfileDelete: 'ลบ',
    btnProfileExport: 'ส่งออก',
    profileItemKeys: 'รายการข้อมูล',
    profileManageBtn: '⚙️ จัดการโปรไฟล์',
    profileSwitcherTitle: 'โปรไฟล์การเงิน (Profile Switcher)',
  },
  en: {
    skipLink: 'Skip to main content',
    settingsBtn: 'Data',
    privacyFooter:
      '🔒 100% Client-Side Privacy — All calculations and data are stored locally on your device only. No data is sent to any server.',
    modalTitle: 'Data & Privacy Management',
    modalPrivacyTitle: '🔒 100% Privacy — Secure on Your Device',
    modalPrivacyDesc:
      'All financial data and calculation results are saved and processed entirely within your browser (Client-Side Storage). No data is sent to external servers.',
    exportTitle: 'Backup All Data (JSON / Vault)',
    exportDesc: 'Download backup JSON or AES-GCM encrypted vault (.vault)',
    btnExport: '📤 Export (JSON)',
    btnExportVault: '🔐 Export Vault',
    importTitle: 'Restore Data from Backup',
    importDesc: 'Import JSON file or encrypted (.vault) to restore data',
    btnImport: '📥 Import',
    resetTitle: 'Master Reset (Clear All Data)',
    resetDesc: 'Delete data across all tools and reset to defaults',
    btnReset: '🗑️ Reset All',
    gdriveTitle: 'Google Drive Cloud Sync',
    gdriveDesc: 'Backup and restore data via your private Google Drive (AppData Folder)',
    gdriveNotConnected: 'Google Account not connected',
    btnGoogleSignin: 'Sign in with Google',
    btnGoogleSignout: 'Sign out',
    btnGdriveUpload: '📤 Save to Drive',
    btnGdriveDownload: '📥 Restore from Drive',
    btnGdriveSync: '🔄 Check & Sync',
    gdriveConflictTitle: 'Google Drive Cloud Sync Resolution',
    gdriveConflictDesc:
      'Found differences between your Google Drive cloud backup and local device. Please choose how to proceed:',
    gdriveLocalTitle: 'Local Device',
    gdriveCloudTitle: 'Google Drive',
    gdriveTimeLabel: 'Last modified:',
    gdriveKeysLabel: 'Data sets:',
    gdriveDiffTitle: 'Detected Differences:',
    btnGdriveResolveMerge: '🔀 Merge Both (Smart Merge - Recommended)',
    btnGdriveResolveCloud: '📥 Use Cloud Backup',
    btnGdriveResolveLocal: '📤 Keep Local Data',
    btnCancel: 'Cancel',
    gdriveSyncedMsg: '✓ Local data is already in sync with Google Drive.',
    gdriveMergeSuccess: '✓ Successfully merged data with Google Drive!',
    gdriveNeverSynced: 'Last backup: Never',
    gdriveLastSync: (t) => `Last backup: ${t}`,
    rollingBackupTitle: 'Automated Rolling Snapshots',
    rollingBackupDesc: 'Automatically keeps last 5 dated snapshots locally on this device',
    btnCreateSnapshot: '➕ Snapshot Now',
    noSnapshotsFound: 'No snapshots recorded yet',
    btnRestoreSnapshot: 'Restore',
    btnDeleteSnapshot: 'Delete',
    snapshotRestoredMsg: '✓ Successfully restored snapshot data!',
    snapshotCreatedMsg: '✓ Snapshot created successfully!',
    confirmRestoreSnapshot: (label) => `Restore snapshot from "${label}"? Current calculator data will be replaced.`,
    confirmDeleteSnapshot: 'Are you sure you want to delete this snapshot?',
    stabAll: 'All',
    stabProfiles: 'Profiles',
    stabSync: 'Sync & Backup',
    stabSecurity: 'Security',
    stabSystem: 'System',
    gdriveAdvanced: '⚙️ Advanced Settings (Client ID)',
    btnSaveClientId: 'Save',
    gdriveClientIdNote: 'Default: Configured for https://crossoverall.github.io',
    helpBtn: 'Quick Tour & Guide',
    onboardingTitle: 'Welcome to Money Superapp',
    onboardingSubtitle: '5 Steps to Financial Freedom with 100% Client-Side Privacy',
    archetypeSelectorTitle: 'Choose your primary financial focus:',
    archetypeSalariedTitle: '💼 Salaried Employee',
    archetypeSalariedDesc: 'Payslips & Tax',
    archetypeFreelanceTitle: '🚀 Freelancer / Creator',
    archetypeFreelanceDesc: 'Cash Flow & Runway',
    archetypeInvestorTitle: '📈 Investor / Debt-Free',
    archetypeInvestorDesc: 'Rebalance & Debt',
    btnStartWithArchetype: (name) => `🚀 Start with ${name}`,
    step1Title: '1. 💵 Payslip Simulator',
    step1Desc: 'Calculate net income, withholding tax, SSO, and Provident Fund (PVD) contributions.',
    step2Title: '2. 💰 Remaining Money',
    step2Desc: 'Budget monthly expenses, build emergency reserves, and calculate investable surplus.',
    step3Title: '3. ⚖️ Rebalance & DCA',
    step3Desc: 'Target asset allocation and zero-drift DCA minimum budget projections.',
    step4Title: '4. 📉 Debt Payoff',
    step4Desc: 'Snowball vs Avalanche comparison with interactive amortization payoff curve.',
    step5Title: '5. 📊 Financial Dashboard',
    step5Desc: 'Save monthly net worth snapshots and monitor long-term financial health.',
    btnTryStep: 'Open',
    btnGetStarted: '🚀 Get Started',
    onboardingFooterNote: '💡 You can reopen this tour anytime by clicking the ❓ button in the top bar.',
    settingsGuideTitle: '📖 Quick Tour & Guide',
    settingsGuideDesc: 'Explore the interconnected financial workflow',
    btnOpenGuide: 'Open Guide',
    storageHealthTitle: 'Storage Health & Usage Inspector',
    storageHealthDesc: 'Check local data integrity and storage consumption',
    btnDiagnose: '🔍 Diagnose',
    storageUsageText: 'Storage used:',
    storageDetailsSummary: '📋 View Data Key Inventory',
    btnRepairStorage: '🛠️ Repair Corrupted Data',
    qrSyncTitle: '📲 Offline QR P2P Sync',
    qrSyncDesc: 'Transfer encrypted data between devices via QR codes completely offline.',
    btnOpenQrExport: '📲 Export QR',
    btnOpenQrImport: '📷 Scan QR',
    qrExportModalTitle: 'Export Data via QR Code (Offline P2P)',
    qrExportModalDesc: 'Data is AES-GCM encrypted and transformed into animated QR code slices.',
    qrBtnPrev: '◀ Previous',
    qrBtnNext: 'Next ▶',
    qrBtnAutoPlay: '▶ Auto Play',
    qrBtnPause: '⏸ Pause',
    qrBtnCopyChunk: '📋 Copy Slice',
    qrImportModalTitle: 'Scan / Import QR Code (Offline P2P)',
    qrImportModalDesc: 'Scan QR codes from source device or paste slices manually to assemble and decrypt.',
    qrBtnProcessChunk: '📥 Process Slice',
    appLockTitle: 'App Lock & Privacy Guard',
    appLockDesc: 'Lock screen with 6-digit PIN or biometrics (Face ID / Touch ID).',
    autoLockTimeout: 'Auto-Lock Inactivity Timeout:',
    btnChangePin: '🔑 Change PIN',
    btnLockNow: '🔒 Lock Now',
    biometricToggle: 'Face ID / Fingerprint (Biometrics):',
    btnBiometricStatusOn: 'Enabled',
    btnBiometricStatusOff: 'Enable',
    lockScreenTitle: 'Money Superapp',
    lockScreenSubtitle: 'Enter 6-digit PIN to unlock',
    btnBiometricUnlock: 'Unlock with Face ID / Touch ID',
    pwaUpdateText: 'New version available',
    pwaUpdateBtn: 'Update Now ➔',
    pwaInstallBtn: 'Install App',
    pwaInstallTitle: 'Install Money Superapp to your device',
    pwaOfflineReady: 'Offline Ready',
    pwaOfflineMode: 'Offline Mode',
    gdriveWorking: '⏳ Working...',
    autoLockOpt0: 'Lock immediately on blur',
    autoLockOpt1: '1 minute',
    autoLockOpt5: '5 minutes (Recommended)',
    autoLockOpt15: '15 minutes',
    autoLockOptNever: 'Never lock automatically',
    badgeOnboardSafe: '🔒 100% On-device Safe',
    badgeOnboardDrive: '☁️ Optional Google Drive Sync',
    badgeOnboardKeys: '⌨️ Shortcuts Alt+1..7',
    qrCameraFallback: '📷 Camera unavailable or BarcodeDetector not supported. You can paste slice JSON below.',
    qrBtnSwitchCamera: '🔄 Flip Camera',
    qrBtnTorch: '💡 Flashlight',
    qrBtnPickImage: '🖼️ Pick QR Image',
    qrImageDecodeError: '⚠️ No valid QR code detected in the selected image. Please try again.',
    cacheQuotaTitle: 'Storage Quota & Offline Cache',
    cacheQuotaDesc: 'Monitor device storage quota usage and offline cache health',
    cacheVersionLabel: 'Active Cache Version:',
    cacheUsageLabel: 'Used Storage / Total Quota:',
    btnRefreshCache: '🔄 Refresh Cache',
    btnPurgeStale: '🧹 Purge Stale Caches',
    cacheStatusReady: 'Offline cache ready',
    cacheRefreshing: 'Refreshing cache assets...',
    cacheRefreshed: 'Offline cache refreshed successfully',
    cachePurged: 'Stale caches purged successfully',
    pullToRefreshText: '🔄 Pull down to sync data',
    pullToRefreshRelease: '🔄 Release to refresh',
    pullToRefreshSyncing: '🔄 Syncing data...',
    profileMgrTitle: 'Multi-Profile & Data Partitioning',
    profileMgrDesc: 'Complete financial data isolation across Personal, Family, and Business domains',
    btnAddProfile: 'Add Profile',
    createProfileHeader: 'Create New Profile',
    btnCancelProfile: 'Cancel',
    btnSaveProfile: 'Save',
    profileSwitchSuccess: 'Switched to {name} profile successfully',
    profileClonedSuccess: 'Cloned profile {name} successfully',
    profileDeletedSuccess: 'Profile deleted successfully',
    profileDeleteConfirm: 'Are you sure you want to delete profile {name} and all its data?',
    profileDefaultBadge: 'Default',
    profileActiveBadge: 'Active',
    btnProfileSwitch: 'Switch',
    btnProfileClone: 'Clone',
    btnProfileDelete: 'Delete',
    btnProfileExport: 'Export',
    profileItemKeys: 'records',
    profileManageBtn: '⚙️ Manage Profiles',
    profileSwitcherTitle: 'Financial Profile Switcher',
  },
};

if (typeof window !== 'undefined' && window.MoneyApp?.I18n) {
  window.MoneyApp.I18n.register('th', translations.th);
  window.MoneyApp.I18n.register('en', translations.en);
}

let currentAppBadgeCount = 0;

function applyDocumentTitleWithBadge(baseTitle) {
  if (typeof document === 'undefined') return;
  const cleanTitle = (baseTitle || document.title || 'Money Superapp').replace(/^\(\d+\)\s*/, '');
  if (currentAppBadgeCount > 0) {
    document.title = `(${currentAppBadgeCount}) ${cleanTitle}`;
  } else {
    document.title = cleanTitle;
  }
}

function getLang() {
  try {
    return localStorage.getItem('moneySuperapp.lang') || 'th';
  } catch (e) {
    return 'th';
  }
}
function getTheme() {
  try {
    return localStorage.getItem('moneySuperapp.theme') || 'light';
  } catch (e) {
    return 'light';
  }
}
function applyLang(lang) {
  langButtons.forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });
  topNavButtons.forEach((b) => {
    if (b.dataset[lang]) b.textContent = b.dataset[lang];
  });
  bottomNavButtons.forEach((b) => {
    const label = b.querySelector('.b-label');
    if (label && b.dataset[lang]) label.textContent = b.dataset[lang];
  });
  themeButtons.forEach((b) => {
    b.title =
      b.dataset.themeBtn === 'light'
        ? lang === 'en'
          ? '☀ Light Theme'
          : '☀ ธีมสว่าง'
        : lang === 'en'
          ? '☾ Dark Theme'
          : '☾ ธีมมืด';
  });
  document.documentElement.lang = lang;
  const activeBtn =
    document.querySelector('.top-nav button.active') || document.querySelector('.bottom-nav button.active');
  if (activeBtn) {
    const desktopBtn = document.querySelector(`.top-nav button[data-tab="${activeBtn.dataset.tab}"]`);
    const titleText = desktopBtn?.dataset[lang] || activeBtn.dataset[lang] || activeBtn.textContent;
    applyDocumentTitleWithBadge(`Money Superapp — ${titleText}`);
  }
  const t = translations[lang] || translations.th;
  if (typeof window !== 'undefined' && window.MoneyApp?.I18n) {
    window.MoneyApp.I18n.setLanguage(lang);
    window.MoneyApp.I18n.applyLocalization(document, lang);
  }
  if (document.getElementById('skipLink') && t.skipLink) document.getElementById('skipLink').textContent = t.skipLink;
  if (document.getElementById('btn-settings-modal')) {
    document.getElementById('btn-settings-modal').title =
      lang === 'en' ? 'Data & Backup Management' : 'จัดการข้อมูล & ความเป็นส่วนตัว';
  }
  if (document.getElementById('lbl-privacy-footer'))
    document.getElementById('lbl-privacy-footer').textContent = t.privacyFooter;
  if (document.getElementById('pullToRefreshText') && t.pullToRefreshText) {
    document.getElementById('pullToRefreshText').textContent = t.pullToRefreshText;
  }
  if (document.getElementById('lbl-modal-title')) document.getElementById('lbl-modal-title').textContent = t.modalTitle;
  const qrInput = document.getElementById('qrManualChunkInput');
  if (qrInput) {
    qrInput.placeholder =
      lang === 'en'
        ? 'Paste JSON slice chunk here (e.g. {"c":1,"t":3,"d":"..."})'
        : 'วางข้อมูลชิ้นส่วน JSON ที่นี่ (เช่น {"c":1,"t":3,"d":"..."})';
  }
  if (document.getElementById('lbl-modal-privacy-title'))
    document.getElementById('lbl-modal-privacy-title').textContent = t.modalPrivacyTitle;
  if (document.getElementById('lbl-modal-privacy-desc'))
    document.getElementById('lbl-modal-privacy-desc').textContent = t.modalPrivacyDesc;
  if (document.getElementById('lbl-export-title'))
    document.getElementById('lbl-export-title').textContent = t.exportTitle;
  if (document.getElementById('lbl-export-desc')) document.getElementById('lbl-export-desc').textContent = t.exportDesc;
  if (document.getElementById('lbl-btn-export')) document.getElementById('lbl-btn-export').textContent = t.btnExport;
  if (document.getElementById('lbl-btn-export-vault'))
    document.getElementById('lbl-btn-export-vault').textContent = t.btnExportVault;
  if (document.getElementById('lbl-import-title'))
    document.getElementById('lbl-import-title').textContent = t.importTitle;
  if (document.getElementById('lbl-import-desc')) document.getElementById('lbl-import-desc').textContent = t.importDesc;
  if (document.getElementById('lbl-btn-import')) document.getElementById('lbl-btn-import').textContent = t.btnImport;
  if (document.getElementById('lbl-reset-title')) document.getElementById('lbl-reset-title').textContent = t.resetTitle;
  if (document.getElementById('lbl-reset-desc')) document.getElementById('lbl-reset-desc').textContent = t.resetDesc;
  if (document.getElementById('lbl-btn-reset')) document.getElementById('lbl-btn-reset').textContent = t.btnReset;

  if (document.getElementById('lbl-storage-health-title'))
    document.getElementById('lbl-storage-health-title').textContent = t.storageHealthTitle;
  if (document.getElementById('lbl-storage-health-desc'))
    document.getElementById('lbl-storage-health-desc').textContent = t.storageHealthDesc;
  if (document.getElementById('lbl-btn-diagnose'))
    document.getElementById('lbl-btn-diagnose').textContent = t.btnDiagnose;
  if (document.getElementById('lbl-storage-usage-text'))
    document.getElementById('lbl-storage-usage-text').textContent = t.storageUsageText;
  if (document.getElementById('lbl-storage-details-summary'))
    document.getElementById('lbl-storage-details-summary').textContent = t.storageDetailsSummary;
  if (document.getElementById('lbl-btn-repair-storage'))
    document.getElementById('lbl-btn-repair-storage').textContent = t.btnRepairStorage;

  if (document.getElementById('lbl-cache-quota-title'))
    document.getElementById('lbl-cache-quota-title').textContent = t.cacheQuotaTitle;
  if (document.getElementById('lbl-cache-quota-desc'))
    document.getElementById('lbl-cache-quota-desc').textContent = t.cacheQuotaDesc;
  if (document.getElementById('lbl-btn-refresh-cache'))
    document.getElementById('lbl-btn-refresh-cache').textContent = t.btnRefreshCache;
  if (document.getElementById('lbl-btn-purge-stale'))
    document.getElementById('lbl-btn-purge-stale').textContent = t.btnPurgeStale;
  if (document.getElementById('lbl-cache-version-label'))
    document.getElementById('lbl-cache-version-label').textContent = t.cacheVersionLabel;
  if (document.getElementById('lbl-cache-usage-label'))
    document.getElementById('lbl-cache-usage-label').textContent = t.cacheUsageLabel;
  if (document.getElementById('lbl-cache-status-text') && !cacheOperationInProgress) {
    document.getElementById('lbl-cache-status-text').textContent = t.cacheStatusReady;
  }

  if (document.getElementById('lbl-gdrive-title'))
    document.getElementById('lbl-gdrive-title').textContent = t.gdriveTitle;
  if (document.getElementById('lbl-gdrive-desc')) document.getElementById('lbl-gdrive-desc').textContent = t.gdriveDesc;
  if (document.getElementById('lbl-gdrive-not-connected'))
    document.getElementById('lbl-gdrive-not-connected').textContent = t.gdriveNotConnected;
  if (document.getElementById('lbl-btn-google-signin'))
    document.getElementById('lbl-btn-google-signin').textContent = t.btnGoogleSignin;
  if (document.getElementById('lbl-btn-google-signout'))
    document.getElementById('lbl-btn-google-signout').textContent = t.btnGoogleSignout;
  if (document.getElementById('lbl-btn-gdrive-upload'))
    document.getElementById('lbl-btn-gdrive-upload').textContent = t.btnGdriveUpload;
  if (document.getElementById('lbl-btn-gdrive-download'))
    document.getElementById('lbl-btn-gdrive-download').textContent = t.btnGdriveDownload;
  if (document.getElementById('lbl-btn-gdrive-sync'))
    document.getElementById('lbl-btn-gdrive-sync').textContent = t.btnGdriveSync;
  if (document.getElementById('lbl-btn-gdrive-resolve-merge'))
    document.getElementById('lbl-btn-gdrive-resolve-merge').textContent = t.btnGdriveResolveMerge;
  if (document.getElementById('lbl-btn-gdrive-resolve-cloud'))
    document.getElementById('lbl-btn-gdrive-resolve-cloud').textContent = t.btnGdriveResolveCloud;
  if (document.getElementById('lbl-btn-gdrive-resolve-local'))
    document.getElementById('lbl-btn-gdrive-resolve-local').textContent = t.btnGdriveResolveLocal;
  if (document.getElementById('lbl-btn-gdrive-resolve-cancel'))
    document.getElementById('lbl-btn-gdrive-resolve-cancel').textContent = t.btnCancel;
  if (document.getElementById('lbl-gdrive-local-title'))
    document.getElementById('lbl-gdrive-local-title').textContent = t.gdriveLocalTitle;
  if (document.getElementById('lbl-gdrive-cloud-title'))
    document.getElementById('lbl-gdrive-cloud-title').textContent = t.gdriveCloudTitle;
  if (document.getElementById('lbl-gdrive-diff-title'))
    document.getElementById('lbl-gdrive-diff-title').textContent = t.gdriveDiffTitle;
  if (document.getElementById('lbl-gdrive-advanced'))
    document.getElementById('lbl-gdrive-advanced').textContent = t.gdriveAdvanced;
  if (document.getElementById('lbl-btn-save-client-id'))
    document.getElementById('lbl-btn-save-client-id').textContent = t.btnSaveClientId;
  if (document.getElementById('lbl-gdrive-client-id-note'))
    document.getElementById('lbl-gdrive-client-id-note').textContent = t.gdriveClientIdNote;
  if (document.getElementById('lbl-rolling-backup-title'))
    document.getElementById('lbl-rolling-backup-title').textContent = t.rollingBackupTitle;
  if (document.getElementById('lbl-rolling-backup-desc'))
    document.getElementById('lbl-rolling-backup-desc').textContent = t.rollingBackupDesc;
  if (document.getElementById('lbl-btn-create-snapshot'))
    document.getElementById('lbl-btn-create-snapshot').textContent = t.btnCreateSnapshot;
  if (document.getElementById('lbl-stab-all')) document.getElementById('lbl-stab-all').textContent = t.stabAll;
  if (document.getElementById('lbl-stab-profiles'))
    document.getElementById('lbl-stab-profiles').textContent = t.stabProfiles;
  if (document.getElementById('lbl-stab-sync')) document.getElementById('lbl-stab-sync').textContent = t.stabSync;
  if (document.getElementById('lbl-stab-security'))
    document.getElementById('lbl-stab-security').textContent = t.stabSecurity;
  if (document.getElementById('lbl-stab-system')) document.getElementById('lbl-stab-system').textContent = t.stabSystem;

  if (document.getElementById('btn-help-modal')) {
    document.getElementById('btn-help-modal').title = t.helpBtn;
  }
  if (document.getElementById('lbl-onboarding-title'))
    document.getElementById('lbl-onboarding-title').textContent = t.onboardingTitle;
  if (document.getElementById('lbl-onboarding-subtitle'))
    document.getElementById('lbl-onboarding-subtitle').textContent = t.onboardingSubtitle;
  if (document.getElementById('lbl-archetype-selector-title'))
    document.getElementById('lbl-archetype-selector-title').textContent = t.archetypeSelectorTitle;
  if (document.getElementById('lbl-archetype-salaried-title'))
    document.getElementById('lbl-archetype-salaried-title').textContent = t.archetypeSalariedTitle;
  if (document.getElementById('lbl-archetype-salaried-desc'))
    document.getElementById('lbl-archetype-salaried-desc').textContent = t.archetypeSalariedDesc;
  if (document.getElementById('lbl-archetype-freelance-title'))
    document.getElementById('lbl-archetype-freelance-title').textContent = t.archetypeFreelanceTitle;
  if (document.getElementById('lbl-archetype-freelance-desc'))
    document.getElementById('lbl-archetype-freelance-desc').textContent = t.archetypeFreelanceDesc;
  if (document.getElementById('lbl-archetype-investor-title'))
    document.getElementById('lbl-archetype-investor-title').textContent = t.archetypeInvestorTitle;
  if (document.getElementById('lbl-archetype-investor-desc'))
    document.getElementById('lbl-archetype-investor-desc').textContent = t.archetypeInvestorDesc;
  if (document.getElementById('lbl-step1-title')) document.getElementById('lbl-step1-title').textContent = t.step1Title;
  if (document.getElementById('lbl-step1-desc')) document.getElementById('lbl-step1-desc').textContent = t.step1Desc;
  if (document.getElementById('lbl-step2-title')) document.getElementById('lbl-step2-title').textContent = t.step2Title;
  if (document.getElementById('lbl-step2-desc')) document.getElementById('lbl-step2-desc').textContent = t.step2Desc;
  if (document.getElementById('lbl-step3-title')) document.getElementById('lbl-step3-title').textContent = t.step3Title;
  if (document.getElementById('lbl-step3-desc')) document.getElementById('lbl-step3-desc').textContent = t.step3Desc;
  if (document.getElementById('lbl-step4-title')) document.getElementById('lbl-step4-title').textContent = t.step4Title;
  if (document.getElementById('lbl-step4-desc')) document.getElementById('lbl-step4-desc').textContent = t.step4Desc;
  if (document.getElementById('lbl-step5-title')) document.getElementById('lbl-step5-title').textContent = t.step5Title;
  if (document.getElementById('lbl-step5-desc')) document.getElementById('lbl-step5-desc').textContent = t.step5Desc;
  document.querySelectorAll('.lbl-btn-try-step').forEach((el) => {
    el.textContent = t.btnTryStep;
  });
  if (typeof updateOnboardingCtaLabel === 'function') {
    updateOnboardingCtaLabel();
  } else if (document.getElementById('lbl-btn-get-started')) {
    document.getElementById('lbl-btn-get-started').textContent = t.btnGetStarted;
  }
  if (document.getElementById('lbl-onboarding-footer-note'))
    document.getElementById('lbl-onboarding-footer-note').textContent = t.onboardingFooterNote;
  if (document.getElementById('lbl-settings-guide-title'))
    document.getElementById('lbl-settings-guide-title').textContent = t.settingsGuideTitle;
  if (document.getElementById('lbl-settings-guide-desc'))
    document.getElementById('lbl-settings-guide-desc').textContent = t.settingsGuideDesc;
  if (document.getElementById('lbl-btn-open-guide'))
    document.getElementById('lbl-btn-open-guide').textContent = t.btnOpenGuide;

  const cmdInput = document.getElementById('cmdPaletteInput');
  if (cmdInput) {
    cmdInput.placeholder =
      lang === 'en'
        ? 'Type a command, tool, or feature... (e.g. tax, rmf, fire)'
        : 'พิมพ์ค้นหาเครื่องมือ คำสั่ง หรือฟีเจอร์... (เช่น ภาษี, rmf, เกษียณ, หนี้)';
  }
  const btnCmd = document.getElementById('btn-cmd-palette');
  if (btnCmd) {
    btnCmd.title = lang === 'en' ? 'Command Palette & Omnisearch (Ctrl+K)' : 'ค้นหาด่วน & คำสั่งระบบ (Ctrl+K)';
  }

  if (document.getElementById('lbl-qr-sync-title'))
    document.getElementById('lbl-qr-sync-title').textContent = t.qrSyncTitle;
  if (document.getElementById('lbl-qr-sync-desc'))
    document.getElementById('lbl-qr-sync-desc').textContent = t.qrSyncDesc;
  if (document.getElementById('lbl-btn-open-qr-export'))
    document.getElementById('lbl-btn-open-qr-export').textContent = t.btnOpenQrExport;
  if (document.getElementById('lbl-btn-open-qr-import'))
    document.getElementById('lbl-btn-open-qr-import').textContent = t.btnOpenQrImport;
  if (document.getElementById('lbl-qr-export-title'))
    document.getElementById('lbl-qr-export-title').textContent = t.qrExportModalTitle;
  if (document.getElementById('lbl-qr-export-desc'))
    document.getElementById('lbl-qr-export-desc').textContent = t.qrExportModalDesc;
  if (document.getElementById('lbl-qr-counter-text'))
    document.getElementById('lbl-qr-counter-text').textContent = lang === 'en' ? 'Slice' : 'ชิ้นส่วน';
  if (document.getElementById('lbl-qr-btn-prev')) document.getElementById('lbl-qr-btn-prev').textContent = t.qrBtnPrev;
  if (document.getElementById('lbl-qr-btn-autoplay'))
    document.getElementById('lbl-qr-btn-autoplay').textContent = qrAutoPlayTimer ? t.qrBtnPause : t.qrBtnAutoPlay;
  if (document.getElementById('lbl-qr-btn-next')) document.getElementById('lbl-qr-btn-next').textContent = t.qrBtnNext;
  if (document.getElementById('lbl-qr-btn-copy-chunk'))
    document.getElementById('lbl-qr-btn-copy-chunk').textContent = t.qrBtnCopyChunk;
  if (document.getElementById('lbl-qr-import-title'))
    document.getElementById('lbl-qr-import-title').textContent = t.qrImportModalTitle;
  if (document.getElementById('lbl-qr-import-desc'))
    document.getElementById('lbl-qr-import-desc').textContent = t.qrImportModalDesc;
  if (document.getElementById('lbl-qr-import-status'))
    document.getElementById('lbl-qr-import-status').textContent =
      lang === 'en' ? 'Data Reception Progress:' : 'ความคืบหน้าการรับข้อมูล:';
  if (document.getElementById('lbl-qr-manual-summary'))
    document.getElementById('lbl-qr-manual-summary').textContent =
      lang === 'en' ? '⌨️ Paste Slices Manually (Fallback)' : '⌨️ วางโค้ดชิ้นส่วนด้วยตนเอง (Manual Fallback)';
  if (document.getElementById('lbl-btn-process-qr-chunk'))
    document.getElementById('lbl-btn-process-qr-chunk').textContent = t.qrBtnProcessChunk;

  if (document.getElementById('lbl-app-lock-title'))
    document.getElementById('lbl-app-lock-title').textContent = t.appLockTitle;
  if (document.getElementById('lbl-app-lock-desc'))
    document.getElementById('lbl-app-lock-desc').textContent = t.appLockDesc;
  if (document.getElementById('lbl-autolock-timeout'))
    document.getElementById('lbl-autolock-timeout').textContent = t.autoLockTimeout;
  if (document.getElementById('lbl-btn-change-pin'))
    document.getElementById('lbl-btn-change-pin').textContent = t.btnChangePin;
  if (document.getElementById('lbl-btn-lock-now'))
    document.getElementById('lbl-btn-lock-now').textContent = t.btnLockNow;
  if (document.getElementById('lbl-biometric-toggle'))
    document.getElementById('lbl-biometric-toggle').textContent = t.biometricToggle;
  if (document.getElementById('lbl-lock-screen-title'))
    document.getElementById('lbl-lock-screen-title').textContent = t.lockScreenTitle;
  if (document.getElementById('lbl-lock-screen-subtitle'))
    document.getElementById('lbl-lock-screen-subtitle').textContent = t.lockScreenSubtitle;
  if (document.getElementById('lbl-btn-biometric-unlock'))
    document.getElementById('lbl-btn-biometric-unlock').textContent = t.btnBiometricUnlock;

  if (document.getElementById('lbl-pwa-update-text'))
    document.getElementById('lbl-pwa-update-text').textContent = t.pwaUpdateText;
  if (document.getElementById('lbl-pwa-update-btn'))
    document.getElementById('lbl-pwa-update-btn').textContent = t.pwaUpdateBtn;

  if (document.getElementById('gdrive-sync-spinner'))
    document.getElementById('gdrive-sync-spinner').textContent = t.gdriveWorking;

  const selAutoLock = document.getElementById('selAutoLockTimeout');
  if (selAutoLock?.options && selAutoLock.options.length >= 5) {
    selAutoLock.options[0].text = t.autoLockOpt0;
    selAutoLock.options[1].text = t.autoLockOpt1;
    selAutoLock.options[2].text = t.autoLockOpt5;
    selAutoLock.options[3].text = t.autoLockOpt15;
    selAutoLock.options[4].text = t.autoLockOptNever;
  }

  if (document.getElementById('badge-onboard-safe'))
    document.getElementById('badge-onboard-safe').textContent = t.badgeOnboardSafe;
  if (document.getElementById('badge-onboard-drive'))
    document.getElementById('badge-onboard-drive').textContent = t.badgeOnboardDrive;
  if (document.getElementById('badge-onboard-keys'))
    document.getElementById('badge-onboard-keys').textContent = t.badgeOnboardKeys;
  if (document.getElementById('qrCameraFallbackNotice'))
    document.getElementById('qrCameraFallbackNotice').textContent = t.qrCameraFallback;
  if (document.getElementById('lbl-btn-qr-switch-camera'))
    document.getElementById('lbl-btn-qr-switch-camera').textContent = t.qrBtnSwitchCamera;
  if (document.getElementById('lbl-btn-qr-torch'))
    document.getElementById('lbl-btn-qr-torch').textContent = t.qrBtnTorch;
  if (document.getElementById('lbl-btn-qr-pick-image'))
    document.getElementById('lbl-btn-qr-pick-image').textContent = t.qrBtnPickImage;

  if (document.getElementById('lbl-pwa-install'))
    document.getElementById('lbl-pwa-install').textContent = t.pwaInstallBtn;
  if (document.getElementById('btn-pwa-install')) {
    document.getElementById('btn-pwa-install').title = t.pwaInstallTitle;
    document.getElementById('btn-pwa-install').setAttribute('aria-label', t.pwaInstallTitle);
  }
  if (typeof updateNetworkStatus === 'function') {
    updateNetworkStatus();
  }

  if (typeof updateQrImportUI === 'function') {
    updateQrImportUI();
  }
  if (typeof runStorageHealthCheck === 'function') {
    runStorageHealthCheck(false);
  }
  if (typeof updateProfileUI === 'function') {
    updateProfileUI(lang);
  }

  updateGoogleUI();
  try {
    if (frame?.contentDocument?.documentElement) {
      frame.contentDocument.documentElement.lang = lang;
    }
  } catch (_e) {}
  if (window.MoneyApp?.EventBus) {
    window.MoneyApp.EventBus.postToFrame(frame, { type: 'LANG_CHANGE', lang: lang });
  } else {
    try {
      if (frame?.contentWindow) {
        frame.contentWindow.postMessage({ type: 'LANG_CHANGE', lang: lang }, window.location.origin);
      }
    } catch (_e) {}
  }
}

// Extracted to js/ui/shell-gdrive-sync.js

// --- Storage Health & Diagnostic Subsystem lives in js/ui/shell-storage-health.js ---

// Phase 112: Advanced Service Worker Cache Lifecycle & Storage Quota Management
let cacheOperationInProgress = false;

async function updateStorageQuotaDisplay() {
  const lang = typeof getLang === 'function' ? getLang() : 'th';
  const t = translations[lang] || translations.th;

  let usage = 0;
  let quota = 0;
  let percent = 0;

  // 1. Storage quota estimation via StorageManager API
  if (typeof navigator !== 'undefined' && navigator.storage && typeof navigator.storage.estimate === 'function') {
    try {
      const estimate = await navigator.storage.estimate();
      usage = typeof estimate.usage === 'number' ? estimate.usage : 0;
      quota = typeof estimate.quota === 'number' ? estimate.quota : 0;
      if (quota > 0) {
        percent = Math.min(100, Math.max(0, (usage / quota) * 100));
      }
    } catch (_err) {
      // Fallback
    }
  }

  // Update DOM readouts for quota
  const readoutEl = document.getElementById('lbl-cache-quota-readout');
  if (readoutEl) {
    const formattedUsage = formatStorageBytes(usage);
    const formattedQuota = formatStorageBytes(quota);
    const pctStr = percent.toFixed(1);
    readoutEl.textContent = `${formattedUsage} / ${formattedQuota} (${pctStr}%)`;
  }
  const barEl = document.getElementById('cache-quota-bar');
  if (barEl) {
    barEl.style.width = `${percent.toFixed(1)}%`;
  }

  // 2. Query Service Worker for active cache status & stale cache count
  let cacheStatus = null;
  if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller) {
    try {
      cacheStatus = await new Promise((resolve) => {
        const channel = new MessageChannel();
        const timer = setTimeout(() => resolve(null), 1500);
        channel.port1.onmessage = (event) => {
          clearTimeout(timer);
          resolve(event.data);
        };
        navigator.serviceWorker.controller.postMessage({ type: 'GET_CACHE_STATUS' }, [channel.port2]);
      });
    } catch (_err) {}
  }

  // Fallback to direct caches API if no SW controller response
  if (!cacheStatus && typeof window !== 'undefined' && window.caches && typeof window.caches.keys === 'function') {
    try {
      const metaVer = document.querySelector?.('meta[name="version"]')?.content;
      const defaultActive = metaVer ? `money-superapp-v${metaVer}` : 'money-superapp-v2.5.55';
      const keys = await window.caches.keys();
      const activeName = keys.find((k) => k.startsWith('money-superapp-v')) || defaultActive;
      const versionMatch = activeName.match(/v(\d+\.\d+\.\d+)/);
      const stale = keys.filter((k) => k !== activeName && k !== 'money-superapp-shared-payload');
      cacheStatus = {
        cacheName: activeName,
        version: versionMatch ? versionMatch[1] : metaVer || activeName,
        allCaches: keys,
        staleCaches: stale,
      };
    } catch (_err) {}
  }

  const versionBadge = document.getElementById('cache-version-badge');
  if (versionBadge && cacheStatus) {
    const metaVer = document.querySelector?.('meta[name="version"]')?.content;
    const defaultVer = metaVer ? `v${metaVer}` : 'v2.5.55';
    const vStr = cacheStatus.version
      ? cacheStatus.version.startsWith('v')
        ? cacheStatus.version
        : `v${cacheStatus.version}`
      : defaultVer;
    versionBadge.textContent = vStr;
  }

  const staleBadge = document.getElementById('cache-stale-badge');
  const staleCount = cacheStatus?.staleCaches?.length || 0;
  if (staleBadge) {
    if (staleCount > 0) {
      staleBadge.style.display = 'inline-block';
      staleBadge.textContent = `${staleCount} Stale`;
    } else {
      staleBadge.style.display = 'none';
    }
  }

  const statusText = document.getElementById('lbl-cache-status-text');
  if (statusText && !cacheOperationInProgress) {
    statusText.textContent = t.cacheStatusReady;
  }

  return {
    usage,
    quota,
    percent,
    version: cacheStatus?.version || '2.5.54',
    staleCount,
  };
}

async function refreshAppCache() {
  const lang = typeof getLang === 'function' ? getLang() : 'th';
  const t = translations[lang] || translations.th;
  const statusEl = document.getElementById('lbl-cache-status-text');
  const btn = document.getElementById('btn-refresh-cache');

  cacheOperationInProgress = true;
  if (statusEl) statusEl.textContent = t.cacheRefreshing;
  if (btn) btn.disabled = true;

  try {
    // 1. SW message contract
    if (typeof navigator !== 'undefined' && navigator.serviceWorker?.controller) {
      try {
        await new Promise((resolve) => {
          const channel = new MessageChannel();
          const timer = setTimeout(() => resolve(null), 3000);
          channel.port1.onmessage = (event) => {
            clearTimeout(timer);
            resolve(event.data);
          };
          navigator.serviceWorker.controller.postMessage({ type: 'REFRESH_CACHE' }, [channel.port2]);
        });
      } catch (_e) {}
    }

    // 2. SW registration update
    if (typeof navigator !== 'undefined' && navigator.serviceWorker?.getRegistration) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update();
      }
    }

    await updateStorageQuotaDisplay();
    if (statusEl) statusEl.textContent = t.cacheRefreshed;
    setTimeout(() => {
      cacheOperationInProgress = false;
      if (statusEl) statusEl.textContent = t.cacheStatusReady;
    }, 2500);

    return { success: true };
  } catch (err) {
    cacheOperationInProgress = false;
    if (statusEl) statusEl.textContent = t.cacheStatusReady;
    return { success: false, error: err.message };
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function purgeStaleCaches() {
  const lang = typeof getLang === 'function' ? getLang() : 'th';
  const t = translations[lang] || translations.th;
  const statusEl = document.getElementById('lbl-cache-status-text');
  const btn = document.getElementById('btn-purge-stale');

  cacheOperationInProgress = true;
  if (btn) btn.disabled = true;

  try {
    let purgedCount = 0;
    // 1. Send PURGE_STALE_CACHES to SW controller
    if (typeof navigator !== 'undefined' && navigator.serviceWorker?.controller) {
      try {
        const result = await new Promise((resolve) => {
          const channel = new MessageChannel();
          const timer = setTimeout(() => resolve(null), 3000);
          channel.port1.onmessage = (event) => {
            clearTimeout(timer);
            resolve(event.data);
          };
          navigator.serviceWorker.controller.postMessage({ type: 'PURGE_STALE_CACHES' }, [channel.port2]);
        });
        if (result?.purgedCaches) {
          purgedCount = result.purgedCaches.length;
        }
      } catch (_e) {}
    } else if (typeof window !== 'undefined' && window.caches && typeof window.caches.keys === 'function') {
      // Direct caches API fallback
      const keys = await window.caches.keys();
      const activeName = keys.find((k) => k.startsWith('money-superapp-v')) || '';
      for (const key of keys) {
        if (key !== activeName && key !== 'money-superapp-shared-payload') {
          try {
            const deleted = await window.caches.delete(key);
            if (deleted) purgedCount++;
          } catch (_e) {}
        }
      }
    }

    await updateStorageQuotaDisplay();
    if (statusEl) statusEl.textContent = t.cachePurged;
    setTimeout(() => {
      cacheOperationInProgress = false;
      if (statusEl) statusEl.textContent = t.cacheStatusReady;
    }, 2500);

    return { success: true, purgedCount };
  } catch (err) {
    cacheOperationInProgress = false;
    if (statusEl) statusEl.textContent = t.cacheStatusReady;
    return { success: false, error: err.message };
  } finally {
    if (btn) btn.disabled = false;
  }
}

if (typeof window !== 'undefined') {
  window.formatStorageBytes = formatStorageBytes;
  window.updateStorageQuotaDisplay = updateStorageQuotaDisplay;
  window.refreshAppCache = refreshAppCache;
  window.purgeStaleCaches = purgeStaleCaches;

  window.saveToGoogleDrive = saveToGoogleDrive;
  window.restoreFromGoogleDrive = restoreFromGoogleDrive;
  window.syncWithGoogleDrive = syncWithGoogleDrive;
  window.openGdriveConflictModal = openGdriveConflictModal;
  window.closeGdriveConflictModal = closeGdriveConflictModal;
  window.resolveGdriveConflict = resolveGdriveConflict;

  window.MoneyApp = window.MoneyApp || {};
  window.MoneyApp.formatStorageBytes = formatStorageBytes;
  window.MoneyApp.updateStorageQuotaDisplay = updateStorageQuotaDisplay;
  window.MoneyApp.refreshAppCache = refreshAppCache;
  window.MoneyApp.purgeStaleCaches = purgeStaleCaches;

  window.MoneyApp.GoogleDrive = window.MoneyApp.GoogleDrive || {};
  window.MoneyApp.GoogleDrive.save = saveToGoogleDrive;
  window.MoneyApp.GoogleDrive.restore = restoreFromGoogleDrive;
  window.MoneyApp.GoogleDrive.sync = syncWithGoogleDrive;
  window.MoneyApp.GoogleDrive.openConflictModal = openGdriveConflictModal;
  window.MoneyApp.GoogleDrive.closeConflictModal = closeGdriveConflictModal;
  window.MoneyApp.GoogleDrive.resolveConflict = resolveGdriveConflict;
}

// Extracted to js/ui/shell-profiles-snapshots.js

function selectSettingsTab(category) {
  const valid = ['all', 'profiles', 'sync', 'security', 'system'].includes(category) ? category : 'all';
  const modal = document.getElementById('settingsModal');
  if (!modal) return;
  modal.querySelectorAll('[data-settings-tab]').forEach((btn) => {
    const active = btn.dataset.settingsTab === valid;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  modal.querySelectorAll('[data-settings-cat]').forEach((card) => {
    const show = valid === 'all' || card.dataset.settingsCat === valid;
    card.classList.toggle('ms-view-hidden', !show);
  });
  const dialog = modal.querySelector('.ms-modal-dialog');
  if (dialog) dialog.scrollTop = 0;
}
window.selectSettingsTab = selectSettingsTab;

function _safeRunSettingsTask(fn) {
  try {
    if (typeof fn === 'function') fn();
  } catch (err) {
    console.warn('[Settings] Sub-panel refresh failed:', err);
  }
}

function openSettingsModal() {
  const modal = document.getElementById('settingsModal');
  if (modal) modal.style.display = 'flex';
  _safeRunSettingsTask(() => selectSettingsTab('all'));
  _safeRunSettingsTask(() => typeof updateGoogleUI === 'function' && updateGoogleUI());
  _safeRunSettingsTask(() => typeof updateAppLockSettingsUI === 'function' && updateAppLockSettingsUI());
  _safeRunSettingsTask(() => typeof updateProfileSettingsUI === 'function' && updateProfileSettingsUI());
  _safeRunSettingsTask(() => typeof renderRollingSnapshotsUI === 'function' && renderRollingSnapshotsUI());
  _safeRunSettingsTask(() => typeof runStorageHealthCheck === 'function' && runStorageHealthCheck(false));
  _safeRunSettingsTask(() => typeof updateStorageQuotaDisplay === 'function' && updateStorageQuotaDisplay());
}
function closeSettingsModal() {
  const modal = document.getElementById('settingsModal');
  if (modal) modal.style.display = 'none';
}
window.openSettingsModal = openSettingsModal;
window.closeSettingsModal = closeSettingsModal;

// Resilient direct click fallbacks for critical shell buttons (protects against stale SW script cache transitions)
const _btnSettingsFallback = document.getElementById('btn-settings-modal');
if (_btnSettingsFallback) {
  _btnSettingsFallback.addEventListener('click', (e) => {
    if (!e._msDeclarativeHandled) openSettingsModal();
  });
}
const _btnHelpFallback = document.getElementById('btn-help-modal');
if (_btnHelpFallback) {
  _btnHelpFallback.addEventListener('click', (e) => {
    if (!e._msDeclarativeHandled && typeof openOnboardingModal === 'function') openOnboardingModal();
  });
}
const _btnCmdFallback = document.getElementById('btn-cmd-palette');
if (_btnCmdFallback) {
  _btnCmdFallback.addEventListener('click', (e) => {
    if (!e._msDeclarativeHandled && typeof openCommandPalette === 'function') openCommandPalette();
  });
}

let currentOnboardingArchetype = 'salaried';
let currentOnboardingTargetTab = 'months-slips';

const ARCHETYPE_CONFIG = {
  salaried: {
    btnId: 'btn-archetype-salaried',
    titleId: 'lbl-archetype-salaried-title',
    stepId: 'onboarding-step-1',
    targetTab: 'months-slips',
    names: { th: 'พนักงานประจำ', en: 'Salaried Employee' },
  },
  freelance: {
    btnId: 'btn-archetype-freelance',
    titleId: 'lbl-archetype-freelance-title',
    stepId: 'onboarding-step-2',
    targetTab: 'remaining-money',
    names: { th: 'ฟรีแลนซ์ / ธุรกิจ', en: 'Freelancer / Creator' },
  },
  investor: {
    btnId: 'btn-archetype-investor',
    titleId: 'lbl-archetype-investor-title',
    stepId: 'onboarding-step-3',
    targetTab: 'rebalance',
    names: { th: 'นักลงทุน / ปลดหนี้', en: 'Investor / Debt-Free' },
  },
};

function updateOnboardingCtaLabel() {
  const ctaLabel = document.getElementById('lbl-btn-get-started');
  if (!ctaLabel) return;
  const cfg = ARCHETYPE_CONFIG[currentOnboardingArchetype] || ARCHETYPE_CONFIG.salaried;
  const lang = typeof getLang === 'function' ? getLang() : typeof currentLang !== 'undefined' ? currentLang : 'th';
  const t = typeof translations !== 'undefined' ? translations[lang] : null;
  const archName = cfg.names?.[lang] || cfg.names.th;
  if (t && typeof t.btnStartWithArchetype === 'function') {
    ctaLabel.textContent = t.btnStartWithArchetype(archName);
  } else {
    ctaLabel.textContent = lang === 'en' ? `🚀 Start with ${archName}` : `🚀 เริ่มต้นด้วยเส้นทาง${archName}`;
  }
}

function selectOnboardingArchetype(type, announce = true) {
  const archetype = ARCHETYPE_CONFIG[type] ? type : 'salaried';
  currentOnboardingArchetype = archetype;
  const activeCfg = ARCHETYPE_CONFIG[archetype];
  currentOnboardingTargetTab = activeCfg.targetTab;

  // 1. Update button styling & aria-selected
  Object.keys(ARCHETYPE_CONFIG).forEach((k) => {
    const cfg = ARCHETYPE_CONFIG[k];
    const btn = document.getElementById(cfg.btnId);
    const titleEl = document.getElementById(cfg.titleId);
    if (!btn) return;
    const isSelected = k === archetype;
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    if (isSelected) {
      btn.style.background = 'var(--core-dim)';
      btn.style.borderColor = 'var(--core)';
      if (titleEl) titleEl.style.color = 'var(--ok)';
    } else {
      btn.style.background = 'var(--panel-2)';
      btn.style.borderColor = 'var(--line)';
      if (titleEl) titleEl.style.color = 'var(--ink)';
    }
  });

  // 2. Highlight recommended step card in workflow list
  const stepIds = [
    'onboarding-step-1',
    'onboarding-step-2',
    'onboarding-step-3',
    'onboarding-step-4',
    'onboarding-step-5',
  ];
  stepIds.forEach((id) => {
    const card = document.getElementById(id);
    if (!card) return;
    if (id === activeCfg.stepId) {
      card.style.background = 'var(--core-dim)';
      card.style.borderColor = 'var(--core)';
    } else {
      card.style.background = 'var(--panel-2)';
      card.style.borderColor = 'var(--line)';
    }
  });

  // 3. Update primary CTA button text
  updateOnboardingCtaLabel();

  // 4. Announce via MoneyApp.announce
  if (announce) {
    const lang = typeof getLang === 'function' ? getLang() : typeof currentLang !== 'undefined' ? currentLang : 'th';
    const archName = activeCfg.names?.[lang] || activeCfg.names.th;
    const announceMsg = lang === 'en' ? `Selected focus: ${archName}` : `เลือกแนวทางการเงิน: ${archName}`;
    const announcer =
      typeof MoneyApp !== 'undefined' && typeof MoneyApp.announce === 'function'
        ? MoneyApp.announce
        : typeof window !== 'undefined' && window.MoneyApp && typeof window.MoneyApp.announce === 'function'
          ? window.MoneyApp.announce
          : null;
    if (announcer) {
      announcer(announceMsg);
    }
  }
}

function startOnboardingWithArchetype() {
  const targetTab = currentOnboardingTargetTab || 'months-slips';
  closeOnboardingModal();
  if (typeof activateTab === 'function') {
    activateTab(targetTab);
  }
}

function openOnboardingModal() {
  const modal = document.getElementById('onboardingModal');
  if (modal) modal.style.display = 'flex';
  selectOnboardingArchetype(currentOnboardingArchetype || 'salaried', false);
}
function closeOnboardingModal() {
  const modal = document.getElementById('onboardingModal');
  if (modal) modal.style.display = 'none';
  try {
    localStorage.setItem('moneySuperapp.hasSeenOnboarding', 'true');
    localStorage.setItem('moneySuperapp.onboardingComplete', 'true');
  } catch (_e) {}
}
function confirmOnboardingStart() {
  if (typeof startOnboardingWithArchetype === 'function') {
    startOnboardingWithArchetype();
  } else {
    closeOnboardingModal();
  }
}
window.openOnboardingModal = openOnboardingModal;
window.closeOnboardingModal = closeOnboardingModal;
window.confirmOnboardingStart = confirmOnboardingStart;
window.selectOnboardingArchetype = selectOnboardingArchetype;
window.startOnboardingWithArchetype = startOnboardingWithArchetype;
window.updateOnboardingCtaLabel = updateOnboardingCtaLabel;

async function shareOrDownloadFile(blob, fileName, title, text) {
  if (typeof navigator !== 'undefined' && typeof File !== 'undefined' && typeof navigator.canShare === 'function') {
    try {
      const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: title || fileName,
          text: text || '',
          files: [file],
        });
        return true;
      }
    } catch (shareErr) {
      if (shareErr.name === 'AbortError') return true;
    }
  }

  // Fallback to classic anchor click download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return false;
}

async function exportBackupData() {
  const backup = {
    version: '1.0.0',
    appName: 'Money Superapp',
    exportedAt: new Date().toISOString(),
    data: {},
  };
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (
      key &&
      (key.startsWith('moneySuperapp.') ||
        key.startsWith('remainingMoneyCalculator.') ||
        key.startsWith('rebalanceCalculator.'))
    ) {
      backup.data[key] = localStorage.getItem(key);
    }
  }
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
  const d = new Date().toISOString().slice(0, 10);
  const fileName = `money-superapp-backup-${d}.json`;
  await shareOrDownloadFile(blob, fileName, 'Money Superapp Backup', 'Money Superapp Offline JSON Backup');
  return backup;
}

async function exportEncryptedVault() {
  const isEn = getLang() === 'en';
  const promptMsg = isEn
    ? 'Enter a secure passphrase to encrypt your backup vault (.vault):'
    : 'กรุณากำหนดรหัสผ่านเพื่อเข้ารหัสไฟล์สำรองข้อมูล (.vault):';
  const passphrase = await MoneyApp.prompt({ message: promptMsg, inputType: 'password' });
  if (!passphrase || passphrase.trim() === '') {
    if (passphrase !== null) {
      MoneyApp.toast(isEn ? 'Passphrase cannot be empty.' : 'รหัสผ่านต้องไม่เว้นว่าง', { type: 'warn' });
    }
    return;
  }

  const backup = {
    version: '1.0.0',
    appName: 'Money Superapp',
    exportedAt: new Date().toISOString(),
    data: {},
  };
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (
      key &&
      (key.startsWith('moneySuperapp.') ||
        key.startsWith('remainingMoneyCalculator.') ||
        key.startsWith('rebalanceCalculator.'))
    ) {
      backup.data[key] = localStorage.getItem(key);
    }
  }

  try {
    const plainJson = JSON.stringify(backup, null, 2);
    const encryptFn = (typeof MoneyApp !== 'undefined' && MoneyApp.encryptVaultData) || window.encryptVaultData;
    if (!encryptFn) throw new Error('Encryption module not loaded');
    const encryptedVaultJson = await encryptFn(plainJson, passphrase);
    const blob = new Blob([encryptedVaultJson], { type: 'application/octet-stream' });
    const d = new Date().toISOString().slice(0, 10);
    const fileName = `money-superapp-${d}.superapp.vault`;
    await shareOrDownloadFile(blob, fileName, 'Money Superapp Vault', 'Money Superapp Encrypted Backup Vault');
    MoneyApp.toast(isEn ? '✓ Encrypted vault exported successfully!' : '✓ ส่งออกไฟล์เข้ารหัส (.vault) สำเร็จ!', {
      type: 'success',
    });
  } catch (err) {
    MoneyApp.toast((isEn ? 'Encryption failed: ' : 'การเข้ารหัสผิดพลาด: ') + err.message, { type: 'error' });
  }
}

function handleImportFile(input) {
  if (!input.files?.[0]) return;
  const file = input.files[0];
  const reader = new FileReader();
  const isEn = getLang() === 'en';
  reader.onload = async (e) => {
    try {
      let contentStr = e.target.result;
      let isVault = file.name.endsWith('.vault');

      try {
        const preliminary = JSON.parse(contentStr);
        if (preliminary && preliminary.format === 'money-superapp-vault-v1') {
          isVault = true;
        }
      } catch (_ignore) {}

      if (isVault) {
        const pass = await MoneyApp.prompt({
          message: isEn ? 'Enter vault passphrase to decrypt:' : 'กรุณากรอกรหัสผ่านเพื่อถอดรหัสไฟล์ Vault:',
          inputType: 'password',
        });
        if (!pass) {
          input.value = '';
          return;
        }
        try {
          const decryptFn = (typeof MoneyApp !== 'undefined' && MoneyApp.decryptVaultData) || window.decryptVaultData;
          if (!decryptFn) throw new Error('Decryption module not loaded');
          contentStr = await decryptFn(contentStr, pass);
        } catch (_decryptErr) {
          MoneyApp.toast(
            isEn
              ? '❌ Decryption failed: Incorrect passphrase or corrupted vault file.'
              : '❌ ถอดรหัสไม่สำเร็จ: รหัสผ่านไม่ถูกต้อง หรือไฟล์เสียหาย',
            { type: 'error' },
          );
          input.value = '';
          return;
        }
      }

      const backup = JSON.parse(contentStr);
      if (!backup || typeof backup !== 'object' || !backup.data) {
        MoneyApp.toast(isEn ? 'Invalid backup file format' : 'รูปแบบไฟล์สำรองข้อมูลไม่ถูกต้อง', { type: 'error' });
        input.value = '';
        return;
      }
      const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];
      Object.keys(backup.data).forEach((key) => {
        if (allowedPrefixes.some((p) => key.startsWith(p)) && typeof backup.data[key] === 'string') {
          localStorage.setItem(key, backup.data[key]);
        }
      });
      MoneyApp.toast(isEn ? '✓ Backup restored successfully!' : '✓ นำเข้าข้อมูลสำรองเรียบร้อยแล้ว!', { type: 'success' });
      reloadFrame();
      closeSettingsModal();
    } catch (err) {
      MoneyApp.toast(
        isEn ? `Error reading backup file: ${err.message}` : `เกิดข้อผิดพลาดในการอ่านไฟล์สำรอง: ${err.message}`,
        { type: 'error' },
      );
    }
  };
  reader.readAsText(file);
  input.value = '';
}

// Extracted to js/ui/shell-qr-applock.js

async function resetAllData() {
  const msg =
    getLang() === 'en'
      ? 'Are you sure you want to reset ALL data across all calculators? This action cannot be undone.'
      : 'คุณแน่ใจหรือไม่ว่าต้องการล้างข้อมูลทั้งหมดในทุกเครื่องมือคำนวณ? การกระทำนี้ไม่สามารถยกเลิกได้';
  const confirmed = await MoneyApp.confirm({ message: msg, tone: 'danger' });
  if (!confirmed) return;
  const keysToRemove = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (
      key &&
      (key.startsWith('moneySuperapp.') ||
        key.startsWith('remainingMoneyCalculator.') ||
        key.startsWith('rebalanceCalculator.'))
    ) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((k) => {
    localStorage.removeItem(k);
  });
  MoneyApp.toast(getLang() === 'en' ? '✓ All data has been reset to defaults.' : '✓ ล้างข้อมูลทั้งหมดเรียบร้อยแล้ว', {
    type: 'success',
  });
  reloadFrame();
  closeSettingsModal();
}
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButtons.forEach((b) => {
    b.classList.toggle('active', b.dataset.themeBtn === theme);
  });
  try {
    if (frame?.contentDocument?.documentElement) {
      frame.contentDocument.documentElement.dataset.theme = theme;
    }
  } catch (_e) {}
  if (window.MoneyApp?.EventBus) {
    window.MoneyApp.EventBus.postToFrame(frame, { type: 'THEME_CHANGE', theme: theme });
  } else {
    try {
      if (frame?.contentWindow) {
        frame.contentWindow.postMessage({ type: 'THEME_CHANGE', theme: theme }, window.location.origin);
      }
    } catch (_e) {}
  }
}
function reloadFrame() {
  try {
    frame.contentWindow.location.reload();
  } catch (_e) {
    const cur = frame.getAttribute('src');
    frame.setAttribute('src', cur);
  }
}

let skeletonTimer = null;
const frameSkeleton = document.getElementById('frameSkeleton');

function showSkeleton() {
  if (!frameSkeleton) return;
  if (skeletonTimer) clearTimeout(skeletonTimer);
  frameSkeleton.classList.remove('fade-out');
  frameSkeleton.style.display = 'flex';
}

function hideSkeleton() {
  if (!frameSkeleton) return;
  frameSkeleton.classList.add('fade-out');
  skeletonTimer = setTimeout(() => {
    frameSkeleton.style.display = 'none';
    frameSkeleton.classList.remove('fade-out');
  }, 200);
}

function triggerHaptic(ms = 10) {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(ms);
    }
  } catch (_e) {}
}

if (frame) {
  frame.addEventListener('load', () => {
    hideSkeleton();
    try {
      const curTheme = getTheme();
      const curLang = getLang();
      if (frame.contentDocument?.documentElement) {
        frame.contentDocument.documentElement.dataset.theme = curTheme;
        frame.contentDocument.documentElement.lang = curLang;
      }
      if (window.MoneyApp?.EventBus) {
        window.MoneyApp.EventBus.postToFrame(frame, { type: 'THEME_CHANGE', theme: curTheme });
        window.MoneyApp.EventBus.postToFrame(frame, { type: 'LANG_CHANGE', lang: curLang });
      } else if (frame.contentWindow) {
        frame.contentWindow.postMessage({ type: 'THEME_CHANGE', theme: curTheme }, window.location.origin);
        frame.contentWindow.postMessage({ type: 'LANG_CHANGE', lang: curLang }, window.location.origin);
      }
    } catch (_e) {}
  });
}

function activateTab(tabIdOrSrc, updateHash = true) {
  const target =
    Array.from(allNavButtons).find((b) => b.dataset.tab === tabIdOrSrc || b.dataset.src === tabIdOrSrc) ||
    allNavButtons[0];
  const activeTab = target.dataset.tab;
  const targetSrc = target.dataset.src;

  allNavButtons.forEach((b) => {
    const isActive = b.dataset.tab === activeTab;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });

  const versionMeta = document.querySelector('meta[name="version"]')?.content || '';
  const versionQuery = versionMeta ? `?v=${encodeURIComponent(versionMeta)}` : '';
  const fullTargetSrc = targetSrc + versionQuery;

  if (frame.getAttribute('src') !== fullTargetSrc) {
    showSkeleton();
    frame.src = fullTargetSrc;
  }

  triggerHaptic(10);

  const lang = getLang();
  const desktopBtn = document.querySelector(`.top-nav button[data-tab="${activeTab}"]`);
  const titleText = desktopBtn?.dataset[lang] || target.dataset[lang] || activeTab;
  applyDocumentTitleWithBadge(`Money Superapp — ${titleText}`);

  try {
    localStorage.setItem('moneySuperapp.activeTab', activeTab);
  } catch (_e) {}
  if (updateHash && window.location.hash !== `#${activeTab}`) {
    history.replaceState(null, '', `#${activeTab}`);
  }
}

const TAB_ORDER = [
  'dashboard',
  'rebalance',
  'months-slips',
  'tax-calculator-base',
  'tax-calculator',
  'remaining-money',
  'debt-calculator',
];

function handleSwipeTab(direction) {
  const active =
    document.querySelector('.bottom-nav button.active') || document.querySelector('.top-nav button.active');
  const currentTab = active
    ? active.dataset.tab
    : (() => {
        try {
          return localStorage.getItem('moneySuperapp.activeTab') || 'dashboard';
        } catch (_e) {
          return 'dashboard';
        }
      })();
  const currentIndex = TAB_ORDER.indexOf(currentTab);
  if (currentIndex === -1) return;

  let targetIndex = currentIndex;
  if (direction === 'next') {
    targetIndex = currentIndex + 1;
  } else if (direction === 'prev') {
    targetIndex = currentIndex - 1;
  }

  if (targetIndex >= 0 && targetIndex < TAB_ORDER.length && targetIndex !== currentIndex) {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(10);
      } catch (_e) {}
    }
    activateTab(TAB_ORDER[targetIndex], true);
  }
}

window.switchToTab = (target) => {
  activateTab(target, true);
};

window.addEventListener('message', (e) => {
  if (window.MoneyApp?.EventBus && !window.MoneyApp.EventBus.isTrustedOrigin(e?.origin)) return;
  if (e.source !== frame.contentWindow) return;
  if (e.data && e.data.action === 'switchToTab') {
    if (e.data.target) {
      activateTab(e.data.target, true);
    } else if (e.data.key) {
      const tabIndex = parseInt(e.data.key, 10) - 1;
      const btn = topNavButtons[tabIndex];
      if (btn) activateTab(btn.dataset.tab, true);
    }
  }
  if (e.data && e.data.action === 'shortcutKey') {
    const tabIndex = parseInt(e.data.key, 10) - 1;
    const btn = topNavButtons[tabIndex];
    if (btn) activateTab(btn.dataset.tab, true);
  }
  if (e.data && e.data.action === 'swipeTab' && e.data.direction) {
    handleSwipeTab(e.data.direction);
  }
  if (e.data && e.data.action === 'updateBadge') {
    if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.updateAppBadge === 'function') {
      MoneyApp.updateAppBadge(e.data.count);
    } else if (typeof updateAppBadge === 'function') {
      updateAppBadge(e.data.count);
    }
  }
  if (e.data && e.data.action === 'clearBadge') {
    if (typeof MoneyApp !== 'undefined' && typeof MoneyApp.clearAppBadge === 'function') {
      MoneyApp.clearAppBadge();
    } else if (typeof clearAppBadge === 'function') {
      clearAppBadge();
    }
  }
});

// Mobile touch swipe listener on parent shell
(function initShellSwipe() {
  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let isIgnored = false;

  window.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches?.length !== 1) {
        isIgnored = true;
        return;
      }
      const target = e.target;
      if (target?.closest?.('#settingsModal, #onboardingModal, input, select, textarea')) {
        isIgnored = true;
        return;
      }
      isIgnored = false;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
    },
    { passive: true },
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (isIgnored || !e.changedTouches?.length) return;
      const touch = e.changedTouches[0];
      const deltaX = touch.clientX - startX;
      const deltaY = touch.clientY - startY;
      const duration = Date.now() - startTime;
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);

      if (duration <= 550 && absX >= 60 && absY <= 50 && absX / (absY + 1) >= 1.7) {
        handleSwipeTab(deltaX < 0 ? 'next' : 'prev');
      }
    },
    { passive: true },
  );
})();

// --- Command Palette & Omnisearch Engine ---
// Extracted to js/ui/shell-command-palette.js
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    const modal = document.getElementById('cmdPaletteModal');
    if (modal && modal.style.display === 'flex') {
      closeCommandPalette();
    } else {
      openCommandPalette();
    }
    return;
  }
  if (e.key === 'Escape') {
    const modal = document.getElementById('cmdPaletteModal');
    if (modal && modal.style.display === 'flex') {
      e.preventDefault();
      closeCommandPalette();
      return;
    }
  }
  if (e.altKey && e.key >= '1' && e.key <= '7') {
    e.preventDefault();
    const tabIndex = parseInt(e.key, 10) - 1;
    const btn = topNavButtons[tabIndex];
    if (btn) activateTab(btn.dataset.tab, true);
  }
});

// Phase 109: Speculative Navigation Prefetching
const prefetchedUrls = new Set();
function prefetchTabUrl(src) {
  if (!src || prefetchedUrls.has(src)) return;
  prefetchedUrls.add(src);
  try {
    if (typeof document !== 'undefined' && document.createElement && document.head) {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = src;
      document.head.appendChild(link);
    }
  } catch (_e) {}
}

if (typeof window !== 'undefined') {
  window.MoneyApp = window.MoneyApp || {};
  window.MoneyApp.prefetchTabUrl = prefetchTabUrl;
}

allNavButtons.forEach((btn) => {
  btn.addEventListener(
    'pointerenter',
    () => {
      if (btn.dataset.src) prefetchTabUrl(btn.dataset.src);
    },
    { passive: true },
  );
  btn.addEventListener(
    'touchstart',
    () => {
      if (btn.dataset.src) prefetchTabUrl(btn.dataset.src);
    },
    { passive: true },
  );
  btn.addEventListener('click', () => {
    activateTab(btn.dataset.tab, true);
  });
});

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    try {
      localStorage.setItem('moneySuperapp.lang', lang);
    } catch (_e) {}
    applyLang(lang);
    reloadFrame();
  });
});

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.themeBtn;
    try {
      localStorage.setItem('moneySuperapp.theme', theme);
    } catch (_e) {}
    applyTheme(theme);
    reloadFrame();
  });
});

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash) activateTab(hash, false);
});

applyLang(getLang());
applyTheme(getTheme());

// Restore initial tab from URL hash or localStorage
const initialHash = window.location.hash.replace(/^#/, '');
const savedTab = (() => {
  try {
    return localStorage.getItem('moneySuperapp.activeTab');
  } catch (e) {
    return null;
  }
})();
activateTab(initialHash || savedTab || 'dashboard', false);

// Initialize App Lock and Session Privacy Guard
if (typeof initAppLockGuard === 'function') {
  initAppLockGuard();
}

// Check for first-time user onboarding
try {
  if (!localStorage.getItem('moneySuperapp.hasSeenOnboarding')) {
    setTimeout(openOnboardingModal, 350);
  }
} catch (_e) {}

// Phase 73: PWA Cache Update Toast Controls
let waitingServiceWorker = null;

function showPwaUpdateToast(worker) {
  waitingServiceWorker = worker;
  const toast = document.getElementById('pwaUpdateToast');
  if (toast) {
    toast.style.display = 'flex';
  }
}

function dismissPwaUpdateToast() {
  const toast = document.getElementById('pwaUpdateToast');
  if (toast) {
    toast.style.display = 'none';
  }
}

function applyPwaUpdate() {
  if (waitingServiceWorker) {
    try {
      waitingServiceWorker.postMessage({ type: 'SKIP_WAITING' });
    } catch (_e) {}
  }
  setTimeout(() => {
    window.location.reload();
  }, 400);
}

window.showPwaUpdateToast = showPwaUpdateToast;
window.dismissPwaUpdateToast = dismissPwaUpdateToast;
window.applyPwaUpdate = applyPwaUpdate;

// --- Phase 80: PWA Web Share Target Inbound Consumer ---
async function checkIncomingShareTarget() {
  if (typeof window === 'undefined') return;
  const urlParams = new URLSearchParams(window.location.search);
  const isIncoming = urlParams.get('incoming_share') === '1';
  if (!isIncoming) return;

  try {
    const cleanUrl = window.location.pathname + window.location.hash;
    window.history.replaceState({}, document.title, cleanUrl);
  } catch (_e) {}

  if (typeof caches === 'undefined') return;

  try {
    const cache = await caches.open('money-superapp-shared-payload');
    const cachedResp = await cache.match('./api/shared-target-payload');
    if (!cachedResp) return;

    const payload = await cachedResp.json();
    await cache.delete('./api/shared-target-payload');

    if (!payload?.content) return;

    const fileName = payload.name || 'shared_statement.csv';
    const content = payload.content;
    const isEn = getLang() === 'en';

    const validator =
      (typeof MoneyApp !== 'undefined' && MoneyApp.validateShareTargetPayload) || window.validateShareTargetPayload;
    const validation = validator
      ? validator(payload)
      : { isValid: true, kind: fileName.endsWith('.vault') ? 'vault' : 'statement' };

    if (validation.kind === 'vault' || validation.kind === 'backup') {
      const confirmMsg = isEn
        ? `📥 Received shared backup file: "${fileName}". Do you want to restore it now?`
        : `📥 ตรวจพบไฟล์สำรองข้อมูลที่แชร์เข้ามา: "${fileName}" ต้องการนำเข้าข้อมูลตอนนี้หรือไม่?`;
      if (await MoneyApp.confirm({ message: confirmMsg, tone: 'primary' })) {
        if (validation.kind === 'vault') {
          const pass = await MoneyApp.prompt({
            message: isEn ? 'Enter vault passphrase to decrypt:' : 'กรุณากรอกรหัสผ่านเพื่อถอดรหัสไฟล์ Vault:',
            inputType: 'password',
          });
          if (pass) {
            try {
              const decryptFn =
                (typeof MoneyApp !== 'undefined' && MoneyApp.decryptVaultData) || window.decryptVaultData;
              if (!decryptFn) throw new Error('Decryption module not loaded');
              const decryptedStr = await decryptFn(content, pass);
              const backupObj = JSON.parse(decryptedStr);
              if (backupObj?.data) {
                const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];
                Object.keys(backupObj.data).forEach((k) => {
                  if (allowedPrefixes.some((p) => k.startsWith(p)) && typeof backupObj.data[k] === 'string') {
                    localStorage.setItem(k, backupObj.data[k]);
                  }
                });
                MoneyApp.toast(isEn ? '✓ Vault restored successfully!' : '✓ กู้คืนข้อมูลจาก Vault สำเร็จ!', {
                  type: 'success',
                });
                if (typeof reloadFrame === 'function') reloadFrame();
                return;
              }
            } catch (err) {
              MoneyApp.toast((isEn ? '❌ Decryption failed: ' : '❌ ถอดรหัสไม่สำเร็จ: ') + err.message, {
                type: 'error',
              });
              return;
            }
          }
        } else {
          try {
            const backupObj = JSON.parse(content);
            if (backupObj?.data) {
              const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];
              Object.keys(backupObj.data).forEach((k) => {
                if (allowedPrefixes.some((p) => k.startsWith(p)) && typeof backupObj.data[k] === 'string') {
                  localStorage.setItem(k, backupObj.data[k]);
                }
              });
              MoneyApp.toast(isEn ? '✓ Backup restored successfully!' : '✓ นำเข้าข้อมูลสำรองเรียบร้อยแล้ว!', {
                type: 'success',
              });
              if (typeof reloadFrame === 'function') reloadFrame();
              return;
            }
          } catch (err) {
            MoneyApp.toast((isEn ? 'Invalid backup: ' : 'ข้อมูลสำรองไม่ถูกต้อง: ') + err.message, { type: 'error' });
            return;
          }
        }
      }
      return;
    }

    // Statement / CSV / TXT
    try {
      localStorage.setItem(
        'moneySuperapp.pendingBankStatement',
        JSON.stringify({
          fileName: fileName,
          csvText: content,
          timestamp: Date.now(),
        }),
      );
    } catch (_storageErr) {}

    // Navigate to remaining-money tool
    const navRemainingBtn = document.querySelector('[data-page="remaining-money"]');
    if (navRemainingBtn && typeof navigateTo === 'function') {
      navigateTo('remaining-money');
    } else {
      window.location.hash = 'remaining-money';
      const frame = document.getElementById('app');
      if (frame) frame.src = 'remaining-money.html';
    }
  } catch (err) {
    console.warn('Error processing incoming share target:', err);
  }
}

window.checkIncomingShareTarget = checkIncomingShareTarget;
checkIncomingShareTarget();

// Register Service Worker for PWA and offline access
if ('serviceWorker' in navigator) {
  let refreshing = false;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then((reg) => {
        // 1. Check if there is already an installed worker waiting
        if (reg.waiting) {
          showPwaUpdateToast(reg.waiting);
        }

        // 2. Listen for future updates
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              showPwaUpdateToast(newWorker);
            }
          });
        });

        reg.update();
        console.log('PWA ServiceWorker registered with scope: ', reg.scope);
        if (typeof updateNetworkStatus === 'function') {
          updateNetworkStatus();
        }
      })
      .catch((err) => {
        console.warn('PWA ServiceWorker registration failed: ', err);
      });
  });
}

// Phase 110: PWA Installation Handling & Offline Status Monitor
let deferredInstallPrompt = null;

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent browser default mini-infobar
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById('btn-pwa-install');
    if (btn) {
      btn.style.display = 'inline-flex';
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    const btn = document.getElementById('btn-pwa-install');
    if (btn) {
      btn.style.display = 'none';
    }
    console.log('Money Superapp PWA was installed successfully');
  });

  window.addEventListener('online', () => {
    updateNetworkStatus();
  });

  window.addEventListener('offline', () => {
    updateNetworkStatus();
  });
}

async function installPwa() {
  if (!deferredInstallPrompt) return;
  try {
    deferredInstallPrompt.prompt();
    const choiceResult = await deferredInstallPrompt.userChoice;
    if (choiceResult && choiceResult.outcome === 'accepted') {
      console.log('User accepted PWA installation');
    }
  } catch (err) {
    console.warn('PWA install prompt error:', err);
  }
  deferredInstallPrompt = null;
  const btn = document.getElementById('btn-pwa-install');
  if (btn) {
    btn.style.display = 'none';
  }
}

function updateNetworkStatus() {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine !== false : true;
  const badge = document.getElementById('pwaOfflineBadge');
  const dot = document.getElementById('pwaStatusDot');
  const label = document.getElementById('lbl-pwa-offline-badge');
  const lang = typeof getLang === 'function' ? getLang() : 'th';
  const t = translations[lang] || translations.th;

  if (dot) {
    dot.className = `pwa-status-dot ${isOnline ? 'online' : 'offline'}`;
  }
  if (label) {
    label.textContent = isOnline ? t.pwaOfflineReady : t.pwaOfflineMode;
  }
  if (badge) {
    badge.title = isOnline
      ? lang === 'en'
        ? 'PWA Ready & Cached Offline'
        : 'ระบบแคชออฟไลน์พร้อมใช้งาน 100%'
      : lang === 'en'
        ? 'Currently Offline — Operating from Cache'
        : 'กำลังใช้งานออฟไลน์ — ข้อมูลและระบบทำงานจากแคช';
  }
}

// --- Phase 128: Mobile Pull-to-Refresh Gesture & Web App Badging API ---

/**
 * Computes ambient financial notification badge count:
 * 1. Days remaining in annual tax filing deadline (if in Jan–Apr and <= 30 days until April 8)
 * 2. Budget deficit warning (if remaining budget < 0)
 * @returns {number}
 */
function computeBadgeCount() {
  let badgeCount = 0;

  // 1. Annual tax filing deadline (April 8th e-Filing)
  try {
    const now = new Date();
    const month = now.getMonth(); // 0 = Jan, 1 = Feb, 2 = Mar, 3 = Apr
    if (month >= 0 && month <= 3) {
      const year = now.getFullYear();
      const deadline = new Date(year, 3, 8, 23, 59, 59, 999);
      const diffMs = deadline.getTime() - now.getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      if (diffDays >= 0 && diffDays <= 30) {
        badgeCount++;
      }
    }
  } catch (_e) {}

  // 2. Budget deficit warning from localStorage
  try {
    if (typeof localStorage !== 'undefined') {
      const directRemaining = localStorage.getItem('moneySuperapp.remaining');
      if (directRemaining !== null && Number.parseFloat(directRemaining) < 0) {
        badgeCount++;
      } else {
        const rawState = localStorage.getItem('remainingMoneyCalculator.state.v1');
        if (rawState) {
          const parsed = JSON.parse(rawState);
          if (typeof parsed?.remaining === 'number' && parsed.remaining < 0) {
            badgeCount++;
          } else if (Array.isArray(parsed?.incomes) && Array.isArray(parsed?.expenses)) {
            const inc = parsed.incomes.reduce((s, i) => s + (Number(i.amount) || 0), 0);
            const exp = parsed.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
            if (inc > 0 && inc - exp < 0) {
              badgeCount++;
            }
          }
        }
      }
    }
  } catch (_e) {}

  return badgeCount;
}

/**
 * Sets Web App Badge via Badging API with title fallback and status dot indicator.
 * @param {number} [count] - Optional specific badge count
 * @returns {number} Active badge count
 */
function updateAppBadge(count) {
  let badgeCount;
  if (count === undefined || count === null) {
    badgeCount = computeBadgeCount();
  } else {
    const parsed = Number.parseInt(count, 10);
    badgeCount = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
  }

  currentAppBadgeCount = badgeCount;

  if (typeof navigator !== 'undefined') {
    if (badgeCount > 0 && typeof navigator.setAppBadge === 'function') {
      navigator.setAppBadge(badgeCount).catch(() => {});
    } else if (badgeCount === 0 && typeof navigator.clearAppBadge === 'function') {
      navigator.clearAppBadge().catch(() => {});
    }
  }

  // Fallback: document.title and #pwaStatusDot
  if (typeof document !== 'undefined') {
    applyDocumentTitleWithBadge(document.title);
    const dot = document.getElementById('pwaStatusDot');
    if (dot) {
      dot.classList.toggle('has-badge', badgeCount > 0);
    }
  }

  return badgeCount;
}

/**
 * Clears Web App Badge via Badging API and resets fallback indicators.
 * @returns {number} 0
 */
function clearAppBadge() {
  currentAppBadgeCount = 0;
  if (typeof navigator !== 'undefined' && typeof navigator.clearAppBadge === 'function') {
    navigator.clearAppBadge().catch(() => {});
  }
  if (typeof document !== 'undefined') {
    applyDocumentTitleWithBadge(document.title);
    const dot = document.getElementById('pwaStatusDot');
    if (dot) {
      dot.classList.remove('has-badge');
    }
  }
  return 0;
}

/**
 * Mobile Pull-to-Refresh Gesture Controller.
 * Expands #pullToRefreshBar dynamically on top pull and triggers cross-frame sync.
 */
function initPullToRefresh() {
  if (typeof document === 'undefined') return;
  const bar = document.getElementById('pullToRefreshBar');
  const text = document.getElementById('pullToRefreshText');
  if (!bar || !text) return;

  let startX = 0;
  let startY = 0;
  let isTracking = false;
  let isRefreshing = false;

  const resetBar = (delay = 0) => {
    setTimeout(() => {
      bar.style.height = '0px';
      bar.style.opacity = '0';
      setTimeout(() => {
        if (!isRefreshing) {
          bar.style.display = 'none';
          const lang = typeof getLang === 'function' ? getLang() : 'th';
          const t = translations[lang] || translations.th;
          text.textContent = t.pullToRefreshText || '🔄 เลื่อนลงเพื่อซิงค์ข้อมูล (Pull to refresh)';
        }
      }, 200);
      isRefreshing = false;
    }, delay);
  };

  window.addEventListener(
    'touchstart',
    (e) => {
      if (isRefreshing) return;
      if (e.touches?.length !== 1) {
        isTracking = false;
        return;
      }
      const target = e.target;
      if (target?.closest?.('#settingsModal, #onboardingModal, input, select, textarea')) {
        isTracking = false;
        return;
      }
      const scrollY = window.scrollY || document.documentElement?.scrollTop || 0;
      const touchY = e.touches[0].clientY;
      if (scrollY <= 0 || touchY <= 80) {
        isTracking = true;
        startX = e.touches[0].clientX;
        startY = touchY;
      } else {
        isTracking = false;
      }
    },
    { passive: true },
  );

  window.addEventListener(
    'touchmove',
    (e) => {
      if (!isTracking || isRefreshing || !e.touches?.length) return;
      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      const deltaX = currentX - startX;
      const deltaY = currentY - startY;

      if (deltaY > 15 && Math.abs(deltaX) < 40) {
        bar.style.display = 'block';
        bar.style.opacity = '1';
        const height = Math.min(42, Math.round(deltaY * 0.5));
        bar.style.height = `${height}px`;

        const lang = typeof getLang === 'function' ? getLang() : 'th';
        const t = translations[lang] || translations.th;
        if (deltaY > 65) {
          text.textContent = t.pullToRefreshRelease || '🔄 ปล่อยเพื่อซิงค์ข้อมูล (Release to refresh)';
        } else {
          text.textContent = t.pullToRefreshText || '🔄 เลื่อนลงเพื่อซิงค์ข้อมูล (Pull to refresh)';
        }
      }
    },
    { passive: true },
  );

  window.addEventListener(
    'touchend',
    (e) => {
      if (!isTracking || isRefreshing) return;
      isTracking = false;

      const touch = e.changedTouches?.[0];
      if (!touch) {
        resetBar(0);
        return;
      }
      const deltaY = touch.clientY - startY;

      if (deltaY > 65) {
        isRefreshing = true;
        bar.style.height = '42px';
        const lang = typeof getLang === 'function' ? getLang() : 'th';
        const t = translations[lang] || translations.th;
        text.textContent = t.pullToRefreshSyncing || '🔄 กำลังซิงค์ข้อมูล... (Syncing...)';
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try {
            navigator.vibrate(15);
          } catch (_e) {}
        }

        if (window.MoneyApp?.EventBus) {
          window.MoneyApp.EventBus.postToFrame(frame, { action: 'pullToRefreshSync' });
        } else {
          try {
            if (frame?.contentWindow) {
              frame.contentWindow.postMessage({ action: 'pullToRefreshSync' }, window.location.origin);
            }
          } catch (_e) {}
        }

        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('moneySuperapp:refresh'));
        }

        updateAppBadge();
        resetBar(600);
      } else {
        resetBar(0);
      }
    },
    { passive: true },
  );
}

const shellGlobal = typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : global;
shellGlobal.MoneyApp = shellGlobal.MoneyApp || {};
shellGlobal.MoneyApp.computeBadgeCount = computeBadgeCount;
shellGlobal.MoneyApp.updateAppBadge = updateAppBadge;
shellGlobal.MoneyApp.clearAppBadge = clearAppBadge;
shellGlobal.MoneyApp.initPullToRefresh = initPullToRefresh;
shellGlobal.MoneyApp.selectOnboardingArchetype = selectOnboardingArchetype;
shellGlobal.MoneyApp.startOnboardingWithArchetype = startOnboardingWithArchetype;
shellGlobal.MoneyApp.openOnboardingModal = openOnboardingModal;
shellGlobal.MoneyApp.closeOnboardingModal = closeOnboardingModal;

if (typeof window !== 'undefined') {
  window.installPwa = installPwa;
  window.updateNetworkStatus = updateNetworkStatus;
  window.computeBadgeCount = computeBadgeCount;
  window.updateAppBadge = updateAppBadge;
  window.clearAppBadge = clearAppBadge;
  window.initPullToRefresh = initPullToRefresh;
  window.selectOnboardingArchetype = selectOnboardingArchetype;
  window.startOnboardingWithArchetype = startOnboardingWithArchetype;
  window.renderRollingSnapshotsUI = renderRollingSnapshotsUI;
  window.createManualRollingSnapshot = createManualRollingSnapshot;
  window.restoreRollingSnapshot = restoreRollingSnapshot;
  window.deleteRollingSnapshot = deleteRollingSnapshot;

  const initShellPwaAndBadges = () => {
    updateNetworkStatus();
    initPullToRefresh();
    updateAppBadge();

    try {
      if (typeof window !== 'undefined' && window.MoneyApp?.SchemaMigration) {
        window.MoneyApp.SchemaMigration.migrate(localStorage);
      }
      if (typeof window !== 'undefined' && window.MoneyApp?.RollingBackup) {
        window.MoneyApp.RollingBackup.checkAndTriggerAutoBackup(localStorage);
      }
    } catch (_e) {}
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShellPwaAndBadges);
  } else {
    initShellPwaAndBadges();
  }
}
