// Remaining Money CSV, JSON & Clipboard Export UI — extracted from js/remaining-money.js (Track 4 / v2.10.3)
// ── Export Features (CSV, JSON, Clipboard Summary) ────────────────────────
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

function exportCSV() {
  const isEN = LANG === 'en';
  const totalIncome = state.incomes.reduce((s, item) => s + (item.value || 0), 0);
  const totalExpense = state.expenses.reduce((s, item) => s + (item.value || 0), 0);
  const totalSavings = (state.savings || []).reduce((s, item) => s + (item.value || 0), 0);
  const remaining = Math.round(totalIncome - totalExpense - totalSavings);

  const header = isEN
    ? 'Category,Item,Amount (THB),Note'
    : 'หมวดหมู่ / Category,รายการ / Item,จำนวนเงิน (บาท) / Amount (THB),หมายเหตุ / Note';

  const rows = [header];

  function addRow(cat, item, amount, note = '') {
    rows.push(
      [csvSafe(cat), csvSafe(item), typeof amount === 'number' ? amount : csvSafe(amount), csvSafe(note)].join(','),
    );
  }

  // 1. Income rows
  const catIncome = isEN ? 'Income' : 'รายได้';
  state.incomes.forEach((item, idx) => {
    const isSal = isSalaryRow(item, idx);
    const note = isSal ? (isEN ? 'Primary Salary' : 'เงินเดือนหลัก') : '';
    addRow(catIncome, getDisplayName(item.name), Math.round(item.value || 0), note);
  });
  addRow(catIncome, isEN ? 'Total Income' : 'รวมรายได้', Math.round(totalIncome), '');

  // 2. Expense rows
  const catExpense = isEN ? 'Expense' : 'ค่าใช้จ่าย';
  state.expenses.forEach((item) => {
    const autoType = getAutoType(item);
    let note = '';
    if (autoType === 'tax') note = isEN ? 'Estimated Tax' : 'ภาษีเงินได้ (ประมาณการ)';
    else if (autoType === 'sso') note = isEN ? 'Social Security (SSO)' : 'ประกันสังคม (SSO)';
    else if (autoType === 'pvd') note = isEN ? `Provident Fund (${pvdPercent}%)` : `กองทุนสำรองเลี้ยงชีพ (${pvdPercent}%)`;
    addRow(catExpense, getDisplayName(item.name), Math.round(item.value || 0), note);
  });
  addRow(catExpense, isEN ? 'Total Expenses' : 'รวมค่าใช้จ่าย', Math.round(totalExpense), '');

  // 3. Savings rows
  if (state.savings && state.savings.length > 0) {
    const catSaving = isEN ? 'Savings' : 'เงินออม';
    state.savings.forEach((item) => {
      addRow(catSaving, getDisplayName(item.name), Math.round(item.value || 0), '');
    });
    addRow(catSaving, isEN ? 'Total Savings' : 'รวมเงินออม', Math.round(totalSavings), '');
  }

  // 4. Net Remaining Money
  const catSummary = isEN ? 'Summary' : 'สรุป';
  const remLabel =
    totalSavings > 0
      ? isEN
        ? 'Remaining for Investment'
        : 'เงินคงเหลือสำหรับลงทุน'
      : isEN
        ? 'Remaining Money'
        : 'เงินคงเหลือ';
  const remNote =
    remaining > 0
      ? isEN
        ? 'Surplus'
        : 'เหลือเงิน'
      : remaining < 0
        ? isEN
          ? 'Deficit'
          : 'เกินงบ'
        : isEN
          ? 'Balanced'
          : 'สมดุล';
  addRow(catSummary, remLabel, remaining, remNote);

  // 5. Emergency Reserve & Runway
  if (state.showEmergencyRunway) {
    const catRunway = isEN ? 'Emergency Runway' : 'เงินสำรองฉุกเฉิน';
    const reserve = Number(state.currentEmergencyReserve) || 0;
    const runwayMonths = totalExpense > 0 ? Math.round((reserve / totalExpense) * 10) / 10 : 0;
    const note =
      totalExpense > 0
        ? isEN
          ? `${runwayMonths.toFixed(1)} months buffer`
          : `สำรองได้ ${runwayMonths.toFixed(1)} เดือน`
        : '';
    addRow(catRunway, isEN ? 'Current Emergency Reserve' : 'เงินสำรองฉุกเฉินปัจจุบัน', Math.round(reserve), note);
    addRow(
      catRunway,
      isEN ? 'Runway (Months)' : 'ระยะเวลาเงินสำรอง (เดือน)',
      totalExpense > 0 ? runwayMonths.toFixed(1) : 0,
      '',
    );
  }

  const bom = '\uFEFF';
  const csvContent = bom + rows.join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `remaining_money_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function generateExpenseLedgerCSV() {
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const dateStr = new Date().toISOString().slice(0, 10);
  const monthStr = dateStr.slice(0, 7);

  const totalIncome = (state.incomes || []).reduce((s, item) => s + (item.value || 0), 0);
  const totalExpense = (state.expenses || []).reduce((s, item) => s + (item.value || 0), 0);
  const totalSavings = (state.savings || []).reduce((s, item) => s + (item.value || 0), 0);
  const remaining = Math.round(totalIncome - totalExpense - totalSavings);

  const header = 'Date,Type,Category,Item,Amount (THB),Note,Month';
  const rows = [header];

  function addRow(date, type, cat, item, amount, note, month) {
    rows.push(
      [
        csvSafe(date),
        csvSafe(type),
        csvSafe(cat),
        csvSafe(item),
        typeof amount === 'number' ? amount : csvSafe(amount),
        csvSafe(note),
        csvSafe(month),
      ].join(','),
    );
  }

  // 1. Incomes (Type: Income/รายได้)
  const typeIncome = isEN ? 'Income' : 'รายได้';
  (state.incomes || []).forEach((item, idx) => {
    const isSal = isSalaryRow(item, idx);
    const cat = isSal ? (isEN ? 'Salary' : 'เงินเดือน') : isEN ? 'Other Income' : 'รายได้อื่นๆ';
    const note = isSal ? (isEN ? 'Primary Salary' : 'เงินเดือนหลัก') : '';
    addRow(dateStr, typeIncome, cat, getDisplayName(item.name), Math.round(item.value || 0), note, monthStr);
  });

  // 2. Expenses (Type: Expense/ค่าใช้จ่าย)
  const typeExpense = isEN ? 'Expense' : 'ค่าใช้จ่าย';
  (state.expenses || []).forEach((item) => {
    const autoType = getAutoType(item);
    let cat = isEN ? 'Living Expense' : 'ค่าใช้จ่ายทั่วไป';
    let note = '';
    if (autoType === 'tax') {
      cat = isEN ? 'Tax' : 'ภาษี';
      note = isEN ? 'Estimated Income Tax' : 'ภาษีเงินได้ (ประมาณการ)';
    } else if (autoType === 'sso') {
      cat = isEN ? 'Social Security' : 'ประกันสังคม';
      note = isEN ? 'Social Security (SSO)' : 'ประกันสังคม (SSO)';
    } else if (autoType === 'pvd') {
      cat = isEN ? 'Provident Fund' : 'กองทุนสำรองเลี้ยงชีพ';
      note = isEN ? `Provident Fund (${pvdPercent}%)` : `กองทุนสำรองเลี้ยงชีพ (${pvdPercent}%)`;
    }
    addRow(dateStr, typeExpense, cat, getDisplayName(item.name), Math.round(item.value || 0), note, monthStr);
  });

  // 3. Savings (Type: Savings/เงินออม)
  const typeSavings = isEN ? 'Savings' : 'เงินออม';
  (state.savings || []).forEach((item) => {
    const cat = isEN ? 'Savings & Investment' : 'เงินออมและการลงทุน';
    addRow(dateStr, typeSavings, cat, getDisplayName(item.name), Math.round(item.value || 0), '', monthStr);
  });

  // 4. Net Remaining & Summary Block (Type: Summary/สรุป)
  const typeSummary = isEN ? 'Summary' : 'สรุป';
  const remLabel =
    totalSavings > 0
      ? isEN
        ? 'Remaining for Investment'
        : 'เงินคงเหลือสำหรับลงทุน'
      : isEN
        ? 'Remaining Money'
        : 'เงินคงเหลือ';
  const remNote =
    remaining > 0
      ? isEN
        ? 'Surplus'
        : 'เหลือเงิน'
      : remaining < 0
        ? isEN
          ? 'Deficit'
          : 'เกินงบ'
        : isEN
          ? 'Balanced'
          : 'สมดุล';

  addRow(
    dateStr,
    typeSummary,
    isEN ? 'Summary' : 'สรุป',
    isEN ? 'Total Income' : 'รวมรายได้',
    Math.round(totalIncome),
    '',
    monthStr,
  );
  addRow(
    dateStr,
    typeSummary,
    isEN ? 'Summary' : 'สรุป',
    isEN ? 'Total Expenses' : 'รวมค่าใช้จ่าย',
    Math.round(totalExpense),
    '',
    monthStr,
  );
  if ((state.savings || []).length > 0) {
    addRow(
      dateStr,
      typeSummary,
      isEN ? 'Summary' : 'สรุป',
      isEN ? 'Total Savings' : 'รวมเงินออม',
      Math.round(totalSavings),
      '',
      monthStr,
    );
  }
  addRow(dateStr, typeSummary, isEN ? 'Summary' : 'สรุป', remLabel, remaining, remNote, monthStr);

  // 5. Emergency Runway if enabled
  if (state.showEmergencyRunway) {
    const reserve = Number(state.currentEmergencyReserve) || 0;
    const runwayMonths = totalExpense > 0 ? Math.round((reserve / totalExpense) * 10) / 10 : 0;
    const note =
      totalExpense > 0
        ? isEN
          ? `${runwayMonths.toFixed(1)} months buffer`
          : `สำรองได้ ${runwayMonths.toFixed(1)} เดือน`
        : '';
    addRow(
      dateStr,
      typeSummary,
      isEN ? 'Emergency Runway' : 'เงินสำรองฉุกเฉิน',
      isEN ? 'Current Emergency Reserve' : 'เงินสำรองฉุกเฉินปัจจุบัน',
      Math.round(reserve),
      note,
      monthStr,
    );
  }

  const bom = '\uFEFF';
  return bom + rows.join('\r\n');
}

async function saveToGoogleDrive() {
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const formatInput = document.querySelector('input[name="driveFormat"]:checked');
  const format = formatInput ? formatInput.value : 'csv';

  if (format === 'pdf') {
    closeDriveModal();
    window.print();
    return;
  }

  const csvContent = generateExpenseLedgerCSV();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `remaining_expense_ledger_${dateStr}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // Web Share API with file payload
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined' ? new File([blob], fileName, { type: 'text/csv' }) : null;
      if (file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isEN ? 'Expense Ledger for Google Drive' : 'บัญชีรายรับ-รายจ่ายสำหรับ Google Drive',
          text: isEN ? 'Monthly Cash Flow & Expense Ledger (CSV)' : 'บันทึกบัญชีรายรับ-รายจ่ายและกระแสเงินสดประจำเดือน (CSV)',
        });
        closeDriveModal();
        showBridgeNotification(isEN ? '✓ Shared expense ledger successfully!' : '✓ แชร์บัญชีรายจ่ายเรียบร้อยแล้ว');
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
  showBridgeNotification(
    isEN
      ? `✓ Downloaded ${fileName} — Ready to upload to Google Drive`
      : `✓ ดาวน์โหลด ${fileName} เรียบร้อย — พร้อมอัปโหลดขึ้น Google Drive`,
  );
}

function fallbackCopyText(text, onSuccess) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    if (typeof onSuccess === 'function') onSuccess();
  } catch (_e) {}
}

function copySummary() {
  const isEN = LANG === 'en';
  const totalIncome = state.incomes.reduce((s, item) => s + (item.value || 0), 0);
  const totalExpense = state.expenses.reduce((s, item) => s + (item.value || 0), 0);
  const totalSavings = (state.savings || []).reduce((s, item) => s + (item.value || 0), 0);
  const remaining = Math.round(totalIncome - totalExpense - totalSavings);

  const lines = [
    isEN ? '📊 Monthly Cash Flow Summary' : '📊 สรุปกระแสเงินสดรายเดือน',
    '==============================',
    (isEN ? 'Total Income: ' : 'รวมรายได้: ') + fmtCurrency(totalIncome),
  ];

  if (state.incomes.length > 0) {
    state.incomes.forEach((item) => {
      const name = getDisplayName(item.name);
      lines.push(`  + ${name}: ${fmtCurrency(item.value || 0)}`);
    });
  }

  lines.push('');
  lines.push((isEN ? 'Total Expenses: ' : 'รวมค่าใช้จ่าย: ') + fmtCurrency(totalExpense));
  if (state.expenses.length > 0) {
    state.expenses.forEach((item) => {
      const name = getDisplayName(item.name);
      const aType = getAutoType(item);
      const note =
        aType === 'tax'
          ? ` (${isEN ? 'Estimated Tax' : 'ภาษีเงินได้'})`
          : aType === 'sso'
            ? ` (${isEN ? 'Social Security' : 'ประกันสังคม'})`
            : aType === 'pvd'
              ? ` (PVD ${pvdPercent}%)`
              : '';
      lines.push(`  - ${name}${note}: ${fmtCurrency(item.value || 0)}`);
    });
  }

  if (state.savings && state.savings.length > 0) {
    lines.push('');
    lines.push((isEN ? 'Total Savings: ' : 'รวมเงินออม: ') + fmtCurrency(totalSavings));
    state.savings.forEach((item) => {
      const name = getDisplayName(item.name);
      lines.push(`  - ${name}: ${fmtCurrency(item.value || 0)}`);
    });
  }

  lines.push('------------------------------');
  const remLabel =
    totalSavings > 0
      ? isEN
        ? 'Remaining for Investment: '
        : 'เงินคงเหลือสำหรับลงทุน: '
      : isEN
        ? 'Remaining Money: '
        : 'เงินคงเหลือ: ';
  lines.push(remLabel + fmtCurrency(remaining));

  if (state.showEmergencyRunway && state.currentEmergencyReserve > 0) {
    const reserve = Number(state.currentEmergencyReserve) || 0;
    const runwayMonths = totalExpense > 0 ? (Math.round((reserve / totalExpense) * 10) / 10).toFixed(1) : '—';
    lines.push('');
    lines.push(
      isEN
        ? `🛡️ Emergency Reserve: ${fmtCurrency(reserve)} (Runway: ${runwayMonths} months)`
        : `🛡️ เงินสำรองฉุกเฉิน: ${fmtCurrency(reserve)} (อยู่รอดได้ ${runwayMonths} เดือน)`,
    );
  }

  const text = lines.join('\n');
  const doFeedback = () => {
    const lbl = document.getElementById('lblCopySummary');
    if (lbl) {
      lbl.textContent = t('copiedSuccess') || (isEN ? '✓ Copied!' : '✓ คัดลอกแล้ว!');
      setTimeout(() => {
        lbl.textContent = t('lblCopySummary') || (isEN ? 'Copy Summary' : 'คัดลอกสรุป');
      }, 1800);
    }
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(doFeedback)
      .catch(() => {
        fallbackCopyText(text, doFeedback);
      });
  } else {
    fallbackCopyText(text, doFeedback);
  }
}

function exportJSON() {
  const totalIncome = state.incomes.reduce((s, item) => s + (item.value || 0), 0);
  const totalExpense = state.expenses.reduce((s, item) => s + (item.value || 0), 0);
  const totalSavings = (state.savings || []).reduce((s, item) => s + (item.value || 0), 0);
  const remaining = Math.round(totalIncome - totalExpense - totalSavings);
  const reserve = Number(state.currentEmergencyReserve) || 0;
  const runwayMonths = totalExpense > 0 ? Math.round((reserve / totalExpense) * 10) / 10 : 0;

  const payload = {
    version: '1.0.0',
    app: 'Money Superapp - Remaining Money Calculator',
    exportedAt: new Date().toISOString(),
    currency: 'THB',
    data: state,
    summary: {
      totalIncome,
      totalExpense,
      totalSavings,
      remaining,
      runwayMonths,
    },
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `remaining_money_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
