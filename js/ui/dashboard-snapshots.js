// Dashboard Historical Snapshots & Trend Chart UI — extracted from js/dashboard.js (Track 4 / v2.10.3)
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
        <button type="button" class="ms-empty-cta" data-on-click="takeSnapshot()">${t.btnRecordFirstSnapshot || (LANG === 'en' ? '➕ Record First Snapshot' : '➕ บันทึกจุดแรกเลย')}</button>
      </div>`;
    return;
  }

  [...snapshots].reverse().forEach((s) => {
    const tr = document.createElement('div');
    tr.className = 'history-row';
    const safeDeleteTitle =
      typeof window !== 'undefined' && typeof window.MoneyApp?.escapeHtml === 'function'
        ? window.MoneyApp.escapeHtml(t.deleteTitle || '')
        : typeof escapeHtml === 'function'
          ? escapeHtml(t.deleteTitle || '')
          : String(t.deleteTitle || '')
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;');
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
                    <button class="h-del" title="${safeDeleteTitle}">&times;</button>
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
  const rawLeft = e.clientX - rect.left + 10;
  const rawTop = e.clientY - rect.top - 30;
  if (typeof MoneyApp !== 'undefined' && MoneyApp.Chart?.clampTooltipPosition) {
    const pos = MoneyApp.Chart.clampTooltipPosition(
      rawLeft,
      rawTop,
      tip.offsetWidth || 120,
      tip.offsetHeight || 44,
      rect.width || 320,
      rect.height || 220,
      6,
    );
    tip.style.left = `${pos.left}px`;
    tip.style.top = `${pos.top}px`;
  } else {
    tip.style.left = `${rawLeft}px`;
    tip.style.top = `${rawTop}px`;
  }
}

function hideChartTooltip() {
  const tip = document.getElementById('chartTooltip');
  tip.style.opacity = '0';
}
