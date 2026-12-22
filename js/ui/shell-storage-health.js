/**
 * Money Superapp — Shell Storage Health & Diagnostic Subsystem
 * Extracted from js/app-shell.js (Track 2 — v2.8.1).
 * Loaded immediately before js/app-shell.js; preserves all window.* globals.
 */

const CANONICAL_STORAGE_SCHEMAS = {
  'rebalanceCalculator.state.v1': { label: 'พอร์ต Rebalance', isJson: true, defaultVal: '{}' },
  'remainingMoneyCalculator.state.v1': { label: 'งบประมาณรายเดือน', isJson: true, defaultVal: '{}' },
  'moneySuperapp.debtCalculator.state.v1': { label: 'แผนปลดหนี้', isJson: true, defaultVal: '{}' },
  'moneySuperapp.monthsSlips': { label: 'ประวัติสลิปเงินเดือน', isJson: true, defaultVal: '[]' },
  'moneySuperapp.taxBase': { label: 'คำนวณภาษีเงินได้', isJson: true, defaultVal: '{}' },
  'moneySuperapp.financialGoals.v1': { label: 'เป้าหมายการเงิน (Goals)', isJson: true, defaultVal: '{}' },
  'moneySuperapp.budgetTemplates.v1': { label: 'แม่แบบงบประมาณ (Templates)', isJson: true, defaultVal: '[]' },
  'moneySuperapp.dashboardSnapshots.v1': { label: 'ภาพรวม Dashboard (Snapshots)', isJson: true, defaultVal: '[]' },
  'moneySuperapp.apiSettings': { label: 'ตั้งค่า API Key', isJson: true, defaultVal: '{}' },
  'moneySuperapp.lang': { label: 'ภาษา (Language)', isJson: false, defaultVal: 'th' },
  'moneySuperapp.theme': { label: 'ธีม (Theme)', isJson: false, defaultVal: 'light' },
  'moneySuperapp.hasSeenOnboarding': { label: 'สถานะคู่มือ (Onboarding)', isJson: false, defaultVal: 'true' },
  'moneySuperapp.onboardingComplete': { label: 'สถานะจบคู่มือ (Onboarding Complete)', isJson: false, defaultVal: 'true' },
  'moneySuperapp.googleUser': { label: 'ข้อมูลผู้ใช้ Google', isJson: true, defaultVal: '{}' },
  'moneySuperapp.lastGoogleSync': { label: 'ประวัติ Sync Drive', isJson: false, defaultVal: '' },
  'moneySuperapp.pendingBudget': { label: 'งบประมาณข้ามเครื่องมือ', isJson: false, defaultVal: '0' },
  'moneySuperapp.appLock.v1': { label: 'ระบบล็อกแอป (App Lock)', isJson: true, defaultVal: '{}' },
  'moneySuperapp.rollingSnapshots.v1': { label: 'จุดสำรองประวัติ (Rolling Snapshots)', isJson: true, defaultVal: '[]' },
  'moneySuperapp.fire.v1': { label: 'แผนอิสรภาพทางการเงิน (FIRE Planner)', isJson: true, defaultVal: '{}' },
  'moneySuperapp.schemaVersion': { label: 'เวอร์ชันโครงสร้างข้อมูล (Schema Version)', isJson: false, defaultVal: '4' },
};

function inspectStorageHealth(storageMap, schemas) {
  let totalBytes = 0;
  let appBytes = 0;
  let corruptedCount = 0;
  const items = [];
  const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];

  const keys = Object.keys(storageMap);
  for (const k of keys) {
    const rawVal = storageMap[k] != null ? String(storageMap[k]) : '';
    const keySize = k.length + rawVal.length;
    totalBytes += keySize;

    const isAppKey = allowedPrefixes.some((p) => k.startsWith(p));
    if (isAppKey) {
      appBytes += keySize;
      const schema = schemas?.[k];
      const shouldBeJson = schema ? schema.isJson : rawVal.trim().startsWith('{') || rawVal.trim().startsWith('[');
      let isCorrupted = false;

      if (shouldBeJson) {
        try {
          JSON.parse(rawVal);
        } catch (e) {
          isCorrupted = true;
          corruptedCount++;
        }
      }

      items.push({
        key: k,
        label: schema ? schema.label : k,
        sizeBytes: keySize,
        isCorrupted,
      });
    }
  }

  items.sort((a, b) => {
    if (a.isCorrupted !== b.isCorrupted) return a.isCorrupted ? -1 : 1;
    return b.sizeBytes - a.sizeBytes;
  });

  return {
    totalBytes,
    appBytes,
    appKb: parseFloat((appBytes / 1024).toFixed(2)),
    percentUsed: parseFloat(Math.min(100, (appBytes / (5 * 1024 * 1024)) * 100).toFixed(2)),
    corruptedCount,
    items,
  };
}

function runStorageHealthCheck(shouldNotify = false) {
  const isEN = getLang() === 'en';
  const storageMap = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k) storageMap[k] = localStorage.getItem(k);
  }

  const report = inspectStorageHealth(storageMap, CANONICAL_STORAGE_SCHEMAS);

  const badgeEl = document.getElementById('storage-usage-badge');
  const barEl = document.getElementById('storage-usage-bar');
  const statusTextEl = document.getElementById('lbl-storage-integrity-status');
  const pillEl = document.getElementById('storage-health-pill');
  const listEl = document.getElementById('storage-keys-list');
  const repairBoxEl = document.getElementById('storage-repair-container');

  if (badgeEl) badgeEl.textContent = `${report.appKb} KB / ~5,120 KB (${report.percentUsed}%)`;
  if (barEl) barEl.style.width = `${Math.max(1, Math.min(100, report.percentUsed * 10))}%`;

  if (report.corruptedCount === 0) {
    if (statusTextEl)
      statusTextEl.textContent = isEN ? 'Data Status: 100% Healthy (0 issues)' : 'สถานะข้อมูล: สมบูรณ์ปกติ (ไม่พบข้อผิดพลาด)';
    if (pillEl) {
      pillEl.textContent = isEN ? '✓ Healthy' : '✓ ปกติ';
      pillEl.style.background = 'rgba(47,139,118,0.2)';
      pillEl.style.color = '#4FA894';
    }
    if (repairBoxEl) repairBoxEl.style.display = 'none';
    if (shouldNotify)
      MoneyApp.toast(
        isEN
          ? `✓ Storage health check passed! All ${report.items.length} items are healthy.`
          : `✓ ตรวจเช็คเรียบร้อย! ข้อมูลทั้งหมด ${report.items.length} รายการสมบูรณ์ปกติ`,
        { type: 'success' },
      );
  } else {
    if (statusTextEl)
      statusTextEl.textContent = isEN
        ? `⚠️ ${report.corruptedCount} corrupted item(s) detected`
        : `⚠️ พบข้อมูลเสียหาย ${report.corruptedCount} รายการ`;
    if (pillEl) {
      pillEl.textContent = isEN ? '⚠️ Corrupted' : '⚠️ เสียหาย';
      pillEl.style.background = 'rgba(201,125,90,0.2)';
      pillEl.style.color = '#C97D5A';
    }
    if (repairBoxEl) repairBoxEl.style.display = 'block';
    const detailsEl = document.getElementById('storage-details-accordion');
    if (detailsEl) detailsEl.open = true;
    if (shouldNotify)
      MoneyApp.toast(
        isEN
          ? `⚠️ Found ${report.corruptedCount} corrupted item(s). Click 'Repair' to restore safe defaults.`
          : `⚠️ พบข้อมูลเสียหาย ${report.corruptedCount} รายการ สามารถกดปุ่มซ่อมแซมเพื่อคืนค่าปลอดภัยได้`,
        { type: 'warn' },
      );
  }

  if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
    navigator.storage
      .estimate()
      .then((est) => {
        const idbInfoEl = document.getElementById('storage-idb-info');
        if (idbInfoEl) {
          const usedMb = ((est.usage || 0) / (1024 * 1024)).toFixed(1);
          const totalMb = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
          idbInfoEl.textContent = isEN
            ? `IndexedDB Engine: Active (Device quota: ${usedMb} MB used / ~${totalMb} MB total)`
            : `ระบบ IndexedDB: พร้อมใช้งาน (โควต้าเครื่อง: ใช้ไป ${usedMb} MB / ประมาณ ${totalMb} MB)`;
          idbInfoEl.style.display = 'block';
        }
      })
      .catch(() => {});
  }

  if (listEl) {
    const esc =
      typeof MoneyApp !== 'undefined' && typeof MoneyApp.escapeHtml === 'function'
        ? MoneyApp.escapeHtml
        : (s) =>
            String(s ?? '')
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');
    listEl.innerHTML = '';
    if (report.items.length === 0) {
      listEl.innerHTML = `<div style="color:#5B7168; font-size:10px; padding:4px;">${isEN ? 'No data stored yet' : 'ยังไม่มีข้อมูลถูกบันทึก'}</div>`;
    } else {
      report.items.forEach((item) => {
        const safeKey = esc(item.key);
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.alignItems = 'center';
        row.style.fontSize = '10px';
        row.style.padding = '3px 4px';
        row.style.borderRadius = '4px';
        row.style.background = item.isCorrupted ? 'var(--danger-dim)' : 'var(--panel-2)';
        row.innerHTML = `
            <div style="display:flex; align-items:center; gap:6px; overflow:hidden;">
              <span>${item.isCorrupted ? '⚠️' : '📄'}</span>
              <span style="font-family:monospace; color:${item.isCorrupted ? 'var(--danger)' : 'var(--ink)'}; font-weight:${item.isCorrupted ? '700' : '400'}; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;" title="${safeKey}">${safeKey}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
              <span style="color:var(--ink-dim);">${(item.sizeBytes / 1024).toFixed(1)} KB</span>
              <span style="color:${item.isCorrupted ? 'var(--danger)' : 'var(--ok)'}; font-weight:700;">${item.isCorrupted ? (isEN ? 'Corrupted' : 'เสียหาย') : 'OK'}</span>
            </div>
          `;
        listEl.appendChild(row);
      });
    }
  }
  return report;
}

function repairCorruptedStorage() {
  const isEN = getLang() === 'en';
  const storageMap = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k) storageMap[k] = localStorage.getItem(k);
  }
  const repairedKeys = [];
  const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];

  Object.keys(storageMap).forEach((k) => {
    const isAppKey = allowedPrefixes.some((p) => k.startsWith(p));
    if (!isAppKey) return;
    const rawVal = storageMap[k] || '';
    const schema = CANONICAL_STORAGE_SCHEMAS[k];
    const shouldBeJson = schema ? schema.isJson : rawVal.trim().startsWith('{') || rawVal.trim().startsWith('[');
    if (shouldBeJson) {
      try {
        JSON.parse(rawVal);
      } catch (e) {
        if (schema && schema.defaultVal !== undefined) {
          localStorage.setItem(k, schema.defaultVal);
        } else {
          localStorage.removeItem(k);
        }
        repairedKeys.push(k);
      }
    }
  });

  runStorageHealthCheck(false);
  MoneyApp.toast(
    isEN
      ? `✓ Repaired ${repairedKeys.length} corrupted item(s) successfully!`
      : `✓ ซ่อมแซมข้อมูลที่เสียหายเรียบร้อยแล้ว (${repairedKeys.length} รายการ)!`,
    { type: 'success' },
  );
  reloadFrame();
}

function formatStorageBytes(bytes) {
  if (typeof bytes !== 'number' || Number.isNaN(bytes) || bytes < 0) return '0 B';
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const unitIndex = Math.min(Math.max(0, i), units.length - 1);
  const val = (bytes / k ** unitIndex).toFixed(unitIndex === 0 ? 0 : 1);
  return `${val} ${units[unitIndex]}`;
}

if (typeof window !== 'undefined') {
  window.runStorageHealthCheck = runStorageHealthCheck;
  window.repairCorruptedStorage = repairCorruptedStorage;
  window.inspectStorageHealth = inspectStorageHealth;
  window.formatStorageBytes = formatStorageBytes;
  window.MoneyApp = window.MoneyApp || {};
  window.MoneyApp.formatStorageBytes = formatStorageBytes;
}
