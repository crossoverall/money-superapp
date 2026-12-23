// Remaining Money CSV & JSON Import Modal UI — extracted from js/remaining-money.js (Track 4 / v2.10.3)
// ── Import Features (CSV, JSON, Preview & Apply) ──────────────────────────
let pendingImportData = null;

function parseCSVRows(csvText) {
  return window.MoneyApp?.BudgetImport?.parseCSVRows?.(csvText) ?? [];
}

function detectColumns(headerRow) {
  return window.MoneyApp?.BudgetImport?.detectColumns?.(headerRow) ?? { catCol: 0, itemCol: 1, amtCol: 2, noteCol: 3 };
}

function cleanField(val) {
  return window.MoneyApp?.BudgetImport?.cleanField?.(val) ?? '';
}

function cleanAmount(val) {
  return window.MoneyApp?.BudgetImport?.cleanAmount?.(val) ?? 0;
}

function isSubtotalRow(cat, item) {
  return window.MoneyApp?.BudgetImport?.isSubtotalRow?.(cat, item) ?? false;
}

function handleImportFile(inputEl) {
  if (!inputEl?.files?.[0]) return;
  const file = inputEl.files[0];
  const fileName = file.name || 'import';
  const reader = new FileReader();

  reader.onload = (e) => {
    try {
      const text = e.target.result;
      if (typeof text !== 'string' || !text.trim()) {
        showBridgeNotification(
          t('importNoData') || (LANG === 'en' ? 'No income or expense data found' : 'ไม่พบข้อมูลรายได้หรือค่าใช้จ่าย'),
        );
        return;
      }
      const trimmed = text.trim();
      const isJson =
        file.name.toLowerCase().endsWith('.json') ||
        (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
        (trimmed.startsWith('[') && trimmed.endsWith(']'));

      if (isJson) {
        parseImportJSON(trimmed, fileName);
      } else {
        parseImportCSV(text, fileName);
      }
    } catch (err) {
      console.error('Import error:', err);
      showBridgeNotification(
        t('importError') || (LANG === 'en' ? 'Could not import file' : 'เกิดข้อผิดพลาดในการนำเข้าไฟล์'),
      );
    } finally {
      inputEl.value = '';
    }
  };

  reader.onerror = () => {
    showBridgeNotification(t('importError') || (LANG === 'en' ? 'Could not import file' : 'เกิดข้อผิดพลาดในการนำเข้าไฟล์'));
    inputEl.value = '';
  };

  reader.readAsText(file);
}

function parseImportJSON(text, fileName = 'data.json') {
  const importer = window.MoneyApp?.BudgetImport;
  const candidate = importer?.parseImportJSON
    ? importer.parseImportJSON(text, {
        storageKey: STORAGE_KEY,
        pvdKey: PVD_PERCENT_KEY,
        defaultPvd: pvdPercent,
        isEN: LANG === 'en',
      })
    : null;

  if (!candidate) {
    showBridgeNotification(t('importError') || (LANG === 'en' ? 'Could not import file' : 'เกิดข้อผิดพลาดในการนำเข้าไฟล์'));
    return null;
  }
  showImportPreview(candidate, fileName, 'JSON');
  return candidate;
}

function parseImportCSV(text, fileName = 'data.csv') {
  if (typeof text !== 'string' || !text.trim()) {
    showBridgeNotification(
      t('importNoData') || (LANG === 'en' ? 'No income or expense data found' : 'ไม่พบข้อมูลรายได้หรือค่าใช้จ่าย'),
    );
    return null;
  }

  const importer = window.MoneyApp?.BudgetImport;
  const candidate = importer?.parseImportCSV
    ? importer.parseImportCSV(text, {
        fileName,
        defaultPvd: pvdPercent,
      })
    : null;

  if (!candidate) {
    showBridgeNotification(
      t('importNoData') || (LANG === 'en' ? 'No income or expense data found' : 'ไม่พบข้อมูลรายได้หรือค่าใช้จ่าย'),
    );
    return null;
  }

  const format = candidate.format || (candidate.isBankStatement ? `${candidate.bankName} CSV` : 'CSV');
  showImportPreview(candidate, fileName, format);
  return candidate;
}

function showImportPreview(candidate, fileName, format) {
  pendingImportData = candidate;
  if (typeof document === 'undefined') return;

  const isEN = LANG === 'en';
  const nameEl = document.getElementById('importFileName');
  if (nameEl) nameEl.textContent = fileName || '—';

  const badgeEl = document.getElementById('importFormatBadge');
  if (badgeEl) badgeEl.textContent = format || 'FILE';

  const incCount = (candidate.incomes || []).length;
  const incTotal = (candidate.incomes || []).reduce((s, it) => s + (Number(it.value) || 0), 0);

  const salary = (candidate.incomes || []).find((it, idx) => isSalaryRow(it, idx))?.value || 0;
  const candPvdPct =
    candidate.pvdPercent != null && !Number.isNaN(candidate.pvdPercent) ? candidate.pvdPercent : pvdPercent;

  let expCount = 0;
  let expTotal = 0;
  (candidate.expenses || []).forEach((it) => {
    const aType = getAutoType(it);
    let v = Number(it.value) || 0;
    if (aType) {
      if (v === 0 && salary > 0) {
        if (aType === 'tax') v = calculateMonthlyTax(salary, candPvdPct);
        else if (aType === 'sso') v = calculateSSO(salary);
        else if (aType === 'pvd') v = calculatePVD(salary, candPvdPct);
      }
      if (v > 0) expCount++;
    } else {
      expCount++;
    }
    expTotal += v;
  });

  const savCount = (candidate.savings || []).length;
  const savTotal = (candidate.savings || []).reduce((s, it) => s + (Number(it.value) || 0), 0);
  const remaining = Math.round(incTotal - expTotal - savTotal);

  const incSummaryEl = document.getElementById('importIncomeSummary');
  if (incSummaryEl) incSummaryEl.textContent = `${fmtCurrency(incTotal)} (${incCount} ${isEN ? 'items' : 'รายการ'})`;

  const expSummaryEl = document.getElementById('importExpenseSummary');
  if (expSummaryEl) expSummaryEl.textContent = `${fmtCurrency(expTotal)} (${expCount} ${isEN ? 'items' : 'รายการ'})`;

  const savSummaryEl = document.getElementById('importSavingSummary');
  if (savSummaryEl) savSummaryEl.textContent = `${fmtCurrency(savTotal)} (${savCount} ${isEN ? 'items' : 'รายการ'})`;

  const remSummaryEl = document.getElementById('importRemainingSummary');
  if (remSummaryEl) {
    remSummaryEl.textContent = fmtCurrency(remaining);
    remSummaryEl.style.color = remaining > 0 ? 'var(--core)' : remaining < 0 ? 'var(--warn)' : 'var(--ink)';
  }

  const runwayRow = document.getElementById('importRunwayRow');
  const runwaySummaryEl = document.getElementById('importRunwaySummary');
  if (candidate.showEmergencyRunway || candidate.currentEmergencyReserve > 0) {
    const reserve = Number(candidate.currentEmergencyReserve) || 0;
    const runwayMonths = expTotal > 0 ? (reserve / expTotal).toFixed(1) : '—';
    if (runwaySummaryEl) {
      runwaySummaryEl.textContent = `${fmtCurrency(reserve)} (${runwayMonths} ${isEN ? 'months' : 'เดือน'})`;
    }
    if (runwayRow) runwayRow.style.display = 'flex';
  } else {
    if (runwayRow) runwayRow.style.display = 'none';
  }

  const rReplace = document.getElementById('importModeReplace');
  if (rReplace) rReplace.checked = true;

  const modal = document.getElementById('importModal');
  if (modal) modal.style.display = 'flex';
}

function confirmImport() {
  if (!pendingImportData) {
    closeImportModal();
    return;
  }

  const isEN = LANG === 'en';
  const modeReplaceEl = document.getElementById('importModeReplace');
  const isReplace = modeReplaceEl ? modeReplaceEl.checked : true;

  const candidate = pendingImportData;
  undoMgr.push(captureSnapshot());

  if (isReplace) {
    state.incomes = candidate.incomes.map((item) => ({ ...item }));
    if (state.incomes.length === 0) state.incomes.push({ name: 'เงินเดือน', value: 0, isSalary: true });
    state.expenses = candidate.expenses.map((item) => ({ ...item }));
    state.savings = (candidate.savings || []).map((item) => ({ ...item }));

    if (candidate.manualOverrides) {
      manualOverrides.tax = !!candidate.manualOverrides.tax;
      manualOverrides.sso = !!candidate.manualOverrides.sso;
      manualOverrides.pvd = !!candidate.manualOverrides.pvd;
    } else {
      manualOverrides.tax = false;
      manualOverrides.sso = false;
      manualOverrides.pvd = false;
    }

    if (candidate.pvdPercent != null && !Number.isNaN(candidate.pvdPercent)) {
      pvdPercent = candidate.pvdPercent;
      try {
        localStorage.setItem(PVD_PERCENT_KEY, String(pvdPercent));
      } catch (_e) {}
    }

    state.showEmergencyRunway = !!candidate.showEmergencyRunway;
    state.currentEmergencyReserve = Number(candidate.currentEmergencyReserve) || 0;
  } else {
    // Merge mode
    (candidate.incomes || []).forEach((candInc) => {
      const isSal = isSalaryRow(candInc);
      if (isSal) {
        const sal = state.incomes.find((it, idx) => isSalaryRow(it, idx));
        if (sal) {
          if (candInc.value > 0) sal.value = candInc.value;
        } else {
          state.incomes.unshift({ ...candInc });
        }
      } else {
        const existing = state.incomes.find(
          (it) =>
            !isSalaryRow(it) &&
            String(it.name || '')
              .trim()
              .toLowerCase() ===
              String(candInc.name || '')
                .trim()
                .toLowerCase(),
        );
        if (existing) {
          existing.value = candInc.value;
        } else {
          state.incomes.push({ ...candInc });
        }
      }
    });

    (candidate.expenses || []).forEach((candExp) => {
      const aType = getAutoType(candExp);
      if (aType) {
        const autoExp = state.expenses.find((it) => getAutoType(it) === aType);
        if (autoExp && candExp.value > 0) {
          autoExp.value = candExp.value;
        }
      } else {
        const existing = state.expenses.find(
          (it) =>
            !getAutoType(it) &&
            String(it.name || '')
              .trim()
              .toLowerCase() ===
              String(candExp.name || '')
                .trim()
                .toLowerCase(),
        );
        if (existing) {
          existing.value = candExp.value;
        } else {
          state.expenses.push({ ...candExp });
        }
      }
    });

    if (!Array.isArray(state.savings)) state.savings = [];
    (candidate.savings || []).forEach((candSav) => {
      const existing = state.savings.find(
        (it) =>
          String(it.name || '')
            .trim()
            .toLowerCase() ===
          String(candSav.name || '')
            .trim()
            .toLowerCase(),
      );
      if (existing) {
        existing.value = candSav.value;
      } else {
        state.savings.push({ ...candSav });
      }
    });

    if (candidate.manualOverrides) {
      if (candidate.manualOverrides.tax) manualOverrides.tax = true;
      if (candidate.manualOverrides.sso) manualOverrides.sso = true;
      if (candidate.manualOverrides.pvd) manualOverrides.pvd = true;
    }

    if (candidate.pvdPercent != null && !Number.isNaN(candidate.pvdPercent)) {
      pvdPercent = candidate.pvdPercent;
      try {
        localStorage.setItem(PVD_PERCENT_KEY, String(pvdPercent));
      } catch (_e) {}
    }

    if (candidate.showEmergencyRunway) {
      state.showEmergencyRunway = true;
    }
    if (candidate.currentEmergencyReserve > 0) {
      state.currentEmergencyReserve = candidate.currentEmergencyReserve;
    }
  }

  const txtReserve = document.getElementById('txtCurrentReserve');
  if (txtReserve) {
    txtReserve.value = state.currentEmergencyReserve || '';
  }

  const chkRunway = document.getElementById('chkShowRunway');
  if (chkRunway) {
    chkRunway.checked = !!state.showEmergencyRunway;
    const runwayContent = document.getElementById('runwayContent');
    if (runwayContent) runwayContent.style.display = state.showEmergencyRunway ? '' : 'none';
  }

  const pvdInp = document.getElementById('pvdPctInput');
  if (pvdInp) {
    pvdInp.value = pvdPercent;
  }

  updateAutoExpenses(pvdPercent);
  renderRows();
  renderPvdRow();
  compute();
  saveState();
  updateUndoUI();

  closeImportModal();

  const incCount = state.incomes.length;
  const expCount = state.expenses.filter((e) => !getAutoType(e) || e.value > 0).length;
  const savCount = (state.savings || []).length;
  const summaryMsg =
    (t('importSuccess') || (LANG === 'en' ? '✓ Data imported successfully' : '✓ นำเข้าข้อมูลเรียบร้อยแล้ว')) +
    (LANG === 'en'
      ? ` (${incCount} incomes, ${expCount} expenses, ${savCount} savings)`
      : ` (รายได้ ${incCount}, ค่าใช้จ่าย ${expCount}, เงินออม ${savCount} รายการ)`);
  showBridgeNotification(summaryMsg);
}

function closeImportModal() {
  const modal = document.getElementById('importModal');
  if (modal) modal.style.display = 'none';
  pendingImportData = null;
}
