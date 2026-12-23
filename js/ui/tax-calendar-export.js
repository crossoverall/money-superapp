// Thai Tax Calendar & Tax Dossier Export UI — extracted from js/tax-calculator-base.js (Track 4 / v2.10.3)
const TAX_CALENDAR_STORAGE_KEY = 'moneySuperapp.taxCalendar.state.v1';

function getTaxCalendarState() {
  return MoneyApp.safeJsonParse(TAX_CALENDAR_STORAGE_KEY, { checked: {} });
}

function saveTaxCalendarState(calState) {
  try {
    localStorage.setItem(TAX_CALENDAR_STORAGE_KEY, JSON.stringify(calState));
  } catch (_e) {}
}

function toggleTaxCalendar() {
  if (taxBaseLayoutManager?.toggleCard) {
    taxBaseLayoutManager.toggleCard('panelTaxCalendar');
    return;
  }
  const panel = document.getElementById('taxCalendarPanel');
  if (!panel) return;
  const isHidden = panel.classList.contains('card-collapsed-hidden') || panel.style.display === 'none';
  if (isHidden) {
    panel.classList.remove('card-collapsed-hidden');
    panel.style.display = 'block';
    renderTaxCalendar();
  } else {
    panel.classList.add('card-collapsed-hidden');
  }
}

function toggleCalendarItem(id, isChecked) {
  const calState = getTaxCalendarState();
  if (!calState.checked) calState.checked = {};
  calState.checked[id] = Boolean(isChecked);
  saveTaxCalendarState(calState);
  renderTaxCalendar();
}

async function resetTaxCalendarChecklist() {
  const isEn = LANG === 'en';
  const msg = isEn ? 'Reset tax calendar checklist items?' : 'รีเซ็ตรายการเช็คลิสต์ปฏิทินภาษีทั้งหมดหรือไม่?';
  const confirmed = await MoneyApp.confirm({ message: msg, tone: 'danger' });
  if (!confirmed) return;
  saveTaxCalendarState({ checked: {} });
  renderTaxCalendar();
}

function renderTaxCalendar() {
  if (typeof MoneyApp.calculateThaiTaxDeadlines !== 'function') return;

  const { nextDeadline, deadlines } = MoneyApp.calculateThaiTaxDeadlines();
  const calState = getTaxCalendarState();
  const checkedMap = calState.checked || {};
  const isEn = LANG === 'en';

  const titleEl = document.getElementById('lbl-next-deadline-title');
  const descEl = document.getElementById('val-next-deadline-desc');
  const badgeEl = document.getElementById('val-next-deadline-badge');

  if (nextDeadline && descEl && badgeEl) {
    const name = isEn ? nextDeadline.titleEn : nextDeadline.titleTh;
    const dateStr = isEn
      ? `${nextDeadline.targetDateEn}, ${nextDeadline.targetYear}`
      : `${nextDeadline.targetDateTh} ${nextDeadline.targetYear + 543}`;
    const days = nextDeadline.daysRemaining;

    if (titleEl) {
      titleEl.textContent = isEn ? 'Upcoming Statutory Deadline:' : 'วันครบกำหนดที่ใกล้ที่สุด:';
    }
    descEl.textContent = `${name} (${dateStr})`;

    if (days === 0) {
      badgeEl.textContent = isEn ? 'Today!' : 'วันนี้วันสุดท้าย!';
      badgeEl.style.background = 'var(--alert)';
    } else if (days <= 7) {
      badgeEl.textContent = isEn ? `${days} days left (Urgent)` : `เหลือ ${days} วัน (ด่วน)`;
      badgeEl.style.background = 'var(--alert)';
    } else if (days <= 30) {
      badgeEl.textContent = isEn ? `${days} days left` : `เหลืออีก ${days} วัน`;
      badgeEl.style.background = 'var(--warn)';
    } else {
      badgeEl.textContent = isEn ? `${days} days left` : `เหลืออีก ${days} วัน`;
      badgeEl.style.background = 'var(--core)';
    }
  }

  const listEl = document.getElementById('taxCalendarMilestonesList');
  if (!listEl) return;

  let html = '';
  deadlines.forEach((item) => {
    const isChecked = Boolean(checkedMap[item.id]);
    const name = isEn ? item.titleEn : item.titleTh;
    const desc = isEn ? item.descEn : item.descTh;
    const audience = isEn ? item.audienceEn : item.audienceTh;
    const dateStr = isEn ? `${item.targetDateEn}, ${item.targetYear}` : `${item.targetDateTh} ${item.targetYear + 543}`;
    const days = item.daysRemaining;

    let countdownBadgeHtml = '';
    if (isChecked) {
      countdownBadgeHtml = `<span style="font-size:10px; font-weight:700; color:var(--ok); background:rgba(16, 185, 129, 0.12); padding:2px 8px; border-radius:999px;">✓ ${isEn ? 'Completed' : 'ดำเนินการแล้ว'}</span>`;
    } else if (days === 0) {
      countdownBadgeHtml = `<span style="font-size:10px; font-weight:700; color:var(--alert); background:rgba(239, 68, 68, 0.12); padding:2px 8px; border-radius:999px;">🔥 ${isEn ? 'Today' : 'วันนี้'}</span>`;
    } else if (days <= 7) {
      countdownBadgeHtml = `<span style="font-size:10px; font-weight:700; color:var(--alert); background:rgba(239, 68, 68, 0.12); padding:2px 8px; border-radius:999px;">⚠️ ${days} ${isEn ? 'days left' : 'วันสุดท้าย'}</span>`;
    } else {
      countdownBadgeHtml = `<span style="font-size:10px; font-weight:600; color:var(--ink-faint); background:var(--panel-2); padding:2px 8px; border-radius:999px;">⏳ ${days} ${isEn ? 'days' : 'วัน'}</span>`;
    }

    const itemStyle = isChecked
      ? 'opacity:0.65; background:var(--panel-2); border:1px solid var(--line);'
      : 'background:var(--panel); border:1px solid var(--line);';
    const textStyle = isChecked ? 'text-decoration:line-through;' : '';

    html += `
      <div style="padding:10px 12px; border-radius:8px; display:flex; gap:10px; align-items:flex-start; transition:all 0.15s ease; ${itemStyle}">
        <input type="checkbox" id="chk-cal-${MoneyApp.escapeAttr(item.id)}" ${isChecked ? 'checked' : ''} data-on-change="toggleCalendarItem('${MoneyApp.escapeAttr(item.id)}', this.checked)" style="margin-top:3px; cursor:pointer;" aria-label="${MoneyApp.escapeAttr(name)}">
        <div style="flex:1;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <div style="font-weight:700; color:var(--ink); ${textStyle}">${MoneyApp.escapeHtml(name)}</div>
            <div style="display:flex; align-items:center; gap:6px;">
              <span style="font-size:10px; font-weight:600; padding:1px 6px; border-radius:4px; background:var(--panel-2); border:1px solid var(--line); color:var(--ink-faint);">${MoneyApp.escapeHtml(dateStr)}</span>
              ${countdownBadgeHtml}
            </div>
          </div>
          <div style="font-size:11px; color:var(--ink-dim); margin-top:2px;">${MoneyApp.escapeHtml(desc)}</div>
          <div style="font-size:10px; color:var(--ink-faint); margin-top:3px;">
            <span>👥 <strong>${isEn ? 'Audience:' : 'กลุ่มเป้าหมาย:'}</strong> ${MoneyApp.escapeHtml(audience)}</span>
          </div>
        </div>
      </div>
    `;
  });

  listEl.innerHTML = html;
}

// Global window exports
window.toggleTaxCalendar = toggleTaxCalendar;
window.toggleCalendarItem = toggleCalendarItem;
window.resetTaxCalendarChecklist = resetTaxCalendarChecklist;
window.renderTaxCalendar = renderTaxCalendar;

loadPreflightState();
loadState();
if (typeof checkPendingPnd1Bridge === 'function') checkPendingPnd1Bridge();
calculateTax();
updateDividendTaxCreditUI();
updateSpousalTaxOptimizerUI();
renderTaxCalendar();

// Universal Card Layout Manager
const taxBaseLayoutManager =
  typeof MoneyApp !== 'undefined' && MoneyApp.initCardLayoutManager
    ? MoneyApp.initCardLayoutManager({
        container: document.getElementById('taxCardsContainer'),
        cardSelector: '.reorder-card',
        storageKey: 'moneySuperapp.layout.taxbase.v1',
        defaultCollapsed: ['dividendTaxCreditCard', 'panelTaxScenario', 'panelTaxCalendar'],
        defaultOrder: [
          'panelTaxIncome',
          'panelTaxDeductions',
          'dividendTaxCreditCard',
          'spousalTaxOptimizerCard',
          'panelTaxResults',
          'taxAdvisorCard',
          'panelEFilingWorksheet',
          'panelTaxScenario',
          'panelTaxCalendar',
        ],
        onToggle: (cardId, isCollapsed) => {
          if (!isCollapsed) {
            if (cardId === 'panelTaxScenario') {
              const scenIncInput = document.getElementById('scenIncome');
              if (scenIncInput && !scenIncInput.value) {
                copyCurrentToScenarioB();
              } else {
                runTaxScenarioComparison();
              }
            } else if (cardId === 'panelTaxCalendar') {
              renderTaxCalendar();
            } else if (cardId === 'dividendTaxCreditCard') {
              updateDividendTaxCreditUI();
            } else if (cardId === 'spousalTaxOptimizerCard') {
              updateSpousalTaxOptimizerUI();
            }
          }
        },
      })
    : null;

window.taxBaseLayoutManager = taxBaseLayoutManager;

window.resetTaxBaseLayout = () => {
  if (taxBaseLayoutManager) {
    taxBaseLayoutManager.resetLayout();
  }
};

function openDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'flex';
}

function closeDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'none';
}

function generateTaxDossierCSV() {
  if (!lastTaxCalculationData && typeof calculateTax === 'function') {
    calculateTax();
  }
  const isEN = typeof LANG !== 'undefined' ? LANG === 'en' : false;
  const data = lastTaxCalculationData || {};

  const header = 'Section,Category,Item,Amount,MaxCap,Note';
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

  function addRow(section, cat, item, amt, maxCap, note) {
    rows.push(
      [
        csvSafe(section),
        csvSafe(cat),
        csvSafe(item),
        typeof amt === 'number' ? amt : csvSafe(amt),
        typeof maxCap === 'number' ? maxCap : csvSafe(maxCap),
        csvSafe(note),
      ].join(','),
    );
  }

  // 1. Gross Income
  addRow(
    isEN ? 'Income' : 'รายได้',
    isEN ? 'Assessable Income' : 'เงินได้พึงประเมิน',
    isEN ? 'Gross Income' : 'เงินได้พึงประเมินรวม (มาตรา 40(1), 40(2))',
    Math.round(data.totalIncome || 0),
    'N/A',
    isEN ? 'Annual salary, bonus, and variable income' : 'เงินเดือน โบนัส และเงินได้พิเศษรวมทั้งปี',
  );

  // 2. Standard Expenses
  addRow(
    isEN ? 'Expenses' : 'ค่าใช้จ่าย',
    isEN ? 'Statutory Expense Deduction' : 'หักค่าใช้จ่ายตามกฎหมาย',
    isEN ? 'Standard Expenses' : 'ค่าใช้จ่ายตามกฎหมาย (50%)',
    Math.round(data.expenseDeduction || 0),
    100000,
    isEN ? '50% of income, capped at 100,000 THB' : '50% ของเงินได้ แต่ไม่เกิน 100,000 บาท',
  );

  // 3. Personal Allowance
  addRow(
    isEN ? 'Allowances' : 'ค่าลดหย่อน',
    isEN ? 'Personal & Family' : 'ค่าลดหย่อนส่วนตัวและครอบครัว',
    isEN ? 'Personal Allowance' : 'ค่าลดหย่อนส่วนตัวผู้มีเงินได้',
    Math.round(data.personalDeduction || 60000),
    60000,
    isEN ? 'Taxpayer standard allowance' : 'สิทธิ์ลดหย่อนส่วนตัวตามประมวลรัษฎากร',
  );

  // 4. Social Security Fund (SSO)
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Statutory Contributions' : 'เงินสมทบตามกฎหมาย',
    isEN ? 'Social Security Fund (SSO)' : 'เงินสมทบกองทุนประกันสังคม (SSO)',
    Math.round(data.ssoDeduction || 0),
    13800,
    isEN ? 'Statutory social security contribution' : 'เงินสมทบตามเพดานค่าจ้างที่กฎหมายกำหนด',
  );

  // 5. Provident Fund (PVD)
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Retirement Savings' : 'เงินสะสมเพื่อการเกษียณ',
    isEN ? 'Provident Fund (PVD)' : 'เงินสะสมกองทุนสำรองเลี้ยงชีพ (PVD)',
    Math.round(data.pvdDeduction || 0),
    500000,
    isEN ? 'Up to 15% of salary, capped in 500k pool' : 'ไม่เกิน 15% ของค่าจ้าง รวมในกลุ่มเกษียณ 500,000 บาท',
  );

  // 6. ThaiESG
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Sustainable Investments' : 'การลงทุนเพื่อความยั่งยืน',
    isEN ? 'Thailand ESG Fund (ThaiESG)' : 'กองทุนรวมไทยเพื่อความยั่งยืน (ThaiESG)',
    Math.round(data.effectiveThaiEsg || 0),
    300000,
    isEN ? 'Up to 30% of income, max 300,000 THB' : 'ไม่เกิน 30% ของเงินได้ สูงสุดไม่เกิน 300,000 บาท',
  );

  // 7. SSF / RMF
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Retirement Savings' : 'เงินสะสมเพื่อการเกษียณ',
    isEN ? 'Retirement Mutual Funds (SSF/RMF)' : 'กองทุนเพื่อการเกษียณ (SSF / RMF)',
    Math.round(data.effectiveFund || 0),
    500000,
    isEN ? 'Subject to 500k statutory retirement pool limit' : 'รวมกลุ่มเกษียณ (PVD+SSF+RMF) ไม่เกิน 500,000 บาท',
  );

  // 8. Life & Health Insurance
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Insurance Protection' : 'การประกันชีวิตและสุขภาพ',
    isEN ? 'Life & Health Insurance' : 'เบี้ยประกันชีวิตและสุขภาพ',
    Math.round(data.effectiveInsurance || 0),
    100000,
    isEN ? 'Combined insurance deduction max 100,000 THB' : 'เบี้ยประกันชีวิตและสุขภาพ รวมสูงสุด 100,000 บาท',
  );

  // 9. Mortgage Interest
  addRow(
    isEN ? 'Deductions' : 'ค่าลดหย่อน',
    isEN ? 'Real Estate' : 'อสังหาริมทรัพย์',
    isEN ? 'Mortgage Interest Deduction' : 'ดอกเบี้ยเงินกู้ยืมเพื่อที่อยู่อาศัย',
    Math.round(data.effectiveMortgage || 0),
    100000,
    isEN ? 'Home loan interest max 100,000 THB' : 'ดอกเบี้ยกู้ซื้อบ้านสูงสุด 100,000 บาท',
  );

  // Optional: Easy E-Receipt
  if (data.effectiveEasyReceipt) {
    addRow(
      isEN ? 'Deductions' : 'ค่าลดหย่อน',
      isEN ? 'Government Stimulus' : 'มาตรการกระตุ้นเศรษฐกิจ',
      isEN ? 'Easy E-Receipt' : 'โครงการ Easy E-Receipt',
      Math.round(data.effectiveEasyReceipt),
      50000,
      isEN ? 'E-Tax invoice purchases' : 'ใบกำกับภาษีอิเล็กทรอนิกส์ สูงสุด 50,000 บาท',
    );
  }

  // Optional: Other Deductions
  if (data.otherDeduct) {
    addRow(
      isEN ? 'Deductions' : 'ค่าลดหย่อน',
      isEN ? 'Other Allowances' : 'ลดหย่อนอื่นๆ',
      isEN ? 'Other Deductions & Donations' : 'ลดหย่อนอื่นๆ และเงินบริจาค',
      Math.round(data.otherDeduct),
      'N/A',
      isEN ? 'Family allowances and eligible donations' : 'บิดามารดา บุตร เงินบริจาค',
    );
  }

  // 10. Taxable Net Income
  addRow(
    isEN ? 'Summary' : 'สรุปผล',
    isEN ? 'Net Taxable Base' : 'ฐานภาษีสุทธิ',
    isEN ? 'Taxable Net Income' : 'เงินได้สุทธิ',
    Math.round(data.netIncome || 0),
    'N/A',
    isEN ? 'Assessable Income - Expenses - Deductions' : 'เงินได้พึงประเมิน หัก ค่าใช้จ่ายและค่าลดหย่อนทั้งหมด',
  );

  // 11. Tax Payable
  addRow(
    isEN ? 'Summary' : 'สรุปผล',
    isEN ? 'Tax Liability' : 'ภาระภาษี',
    isEN ? 'Tax Payable' : 'ภาษีที่ต้องชำระ',
    Math.round(data.tax || 0),
    'N/A',
    isEN ? 'Progressive PIT bracket calculation (P.N.D. 90/91)' : 'ภาษีคำนวณตามอัตราก้าวหน้า ภ.ง.ด. 90/91',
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
    if (typeof printTaxReport === 'function') {
      printTaxReport();
    } else {
      window.print();
    }
    return;
  }

  const csvContent = generateTaxDossierCSV();
  const dateStr = new Date().toISOString().slice(0, 10);
  const fileName = `tax_dossier_${dateStr}.csv`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

  // Web Share API with file payload
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = typeof File !== 'undefined' ? new File([blob], fileName, { type: 'text/csv' }) : null;
      if (file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: isEN ? 'Tax Dossier for Google Drive' : 'แฟ้มสรุปภาษีสำหรับ Google Drive',
          text: isEN
            ? 'Personal Income Tax Dossier & Deductions (CSV)'
            : 'แฟ้มสรุปภาษีเงินได้บุคคลธรรมดาและรายการลดหย่อน (CSV)',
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

window.generateTaxDossierCSV = generateTaxDossierCSV;
window.openDriveModal = openDriveModal;
window.closeDriveModal = closeDriveModal;
window.saveToGoogleDrive = saveToGoogleDrive;
