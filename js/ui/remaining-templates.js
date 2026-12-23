// Remaining Money Budget Presets & Templates UI — extracted from js/remaining-money.js (Track 4 / v2.10.3)
// ── Budget Templates & Starter Presets ────────────────────────────────────
const BUDGET_PRESETS = [
  {
    id: 'preset-first-jobber',
    nameTh: '💼 พนักงานเริ่มทำงานใหม่ (First Jobber)',
    nameEn: '💼 First Jobber',
    descTh: 'เงินเดือน 25k, หัก ปกส./ภาษี, ค่าเช่า 6k, น้ำไฟ 1.2k, อาหาร 7k, ออม 2.5k',
    descEn: 'Salary 25k, Rent 6k, Utilities 1.2k, Food 7k, Savings 2.5k',
    state: {
      incomes: [{ name: 'เงินเดือน', value: 25000, isSalary: true }],
      expenses: [
        { name: 'ภาษีเงินได้ (ประมาณการ)', value: 0, auto: true, autoType: 'tax' },
        { name: 'ประกันสังคม (SSO)', value: 0, auto: true, autoType: 'sso' },
        { name: 'กองทุนสำรองเลี้ยงชีพ (PVD)', value: 0, auto: true, autoType: 'pvd' },
        { name: 'ค่าเช่าห้อง / ที่พัก', value: 6000 },
        { name: 'ค่าน้ำ + ค่าไฟฟ้า', value: 1200 },
        { name: 'ค่าอาหารและเครื่องดื่ม', value: 7000 },
        { name: 'ค่าเดินทาง / BTS / น้ำมัน', value: 2500 },
        { name: 'ค่าโทรศัพท์ / อินเทอร์เน็ต', value: 600 },
      ],
      savings: [{ name: 'เงินออมฉุกเฉิน (Emergency Buffer)', value: 2500 }],
    },
  },
  {
    id: 'preset-mid-career',
    nameTh: '👨‍👩‍👧 ครอบครัว / วัยทำงาน (Family & Mid-Career)',
    nameEn: '👨‍👩‍👧 Family & Mid-Career',
    descTh: 'เงินเดือน 60k, ผ่อนบ้าน/คอนโด 15k, น้ำไฟเน็ต 3.5k, อุปโภคบริโภค 12k, ออม 10k',
    descEn: 'Salary 60k, Mortgage 15k, Utilities 3.5k, Groceries 12k, Savings 10k',
    state: {
      incomes: [
        { name: 'เงินเดือน', value: 60000, isSalary: true },
        { name: 'เงิน allowances / อื่นๆ', value: 5000 },
      ],
      expenses: [
        { name: 'ภาษีเงินได้ (ประมาณการ)', value: 0, auto: true, autoType: 'tax' },
        { name: 'ประกันสังคม (SSO)', value: 0, auto: true, autoType: 'sso' },
        { name: 'กองทุนสำรองเลี้ยงชีพ (PVD)', value: 0, auto: true, autoType: 'pvd' },
        { name: 'ผ่อนบ้าน / คอนโด', value: 15000 },
        { name: 'ค่าน้ำ + ค่าไฟฟ้า + เน็ต', value: 3500 },
        { name: 'ค่ากินอยู่และของใช้ในบ้าน', value: 12000 },
        { name: 'ประกันชีวิต / ประกันสุขภาพ', value: 3000 },
        { name: 'ค่าใช้จ่ายส่วนตัว / สันทนาการ', value: 4000 },
      ],
      savings: [{ name: 'เงินออมฉุกเฉิน / สำรองเลี้ยงชีพ', value: 10000 }],
    },
  },
  {
    id: 'preset-freelancer',
    nameTh: '🌴 ฟรีแลนซ์ / รายได้ไม่ประจำ (Freelancer)',
    nameEn: '🌴 Freelancer / Variable',
    descTh: 'รายได้โปรเจกต์ 45k, หักภาษี 3%, ค่าเครื่องมือ 3k, ค่าเช่า 8k, อาหาร 9k, ออม 10k',
    descEn: 'Project income 45k, Biz expense 3k, Rent 8k, Living 9k, Safety fund 10k',
    state: {
      incomes: [{ name: 'รายได้จากงานฟรีแลนซ์ / สัญญาจ้าง', value: 45000 }],
      expenses: [
        { name: 'ภาษีหัก ณ ที่จ่าย 3% (ประมาณการ)', value: 1350 },
        { name: 'ประกันสังคม มาตรา 39/40', value: 432 },
        { name: 'ค่าเครื่องมือ / ซอฟต์แวร์ทำงาน', value: 3000 },
        { name: 'ค่าเช่าและสาธารณูปโภค', value: 8000 },
        { name: 'ค่าอาหารและครองชีพ', value: 9000 },
        { name: 'ประกันสุขภาพส่วนบุคคล', value: 2500 },
      ],
      savings: [{ name: 'กองทุนสำรองฉุกเฉิน 6-12 เดือน', value: 10000 }],
    },
  },
  {
    id: 'preset-frugal',
    nameTh: '🥦 ประหยัดเข้มงวด / เน้นสร้างตัว (Frugal & High Savings)',
    nameEn: '🥦 Frugal & High Savings',
    descTh: 'เงินเดือน 35k, ค่าใช้จ่ายจำเป็น 13k, ลดสิ่งฟุ่มเฟือยเหลือ 3k, ออม/ลงทุนหนัก 15k (~43%)',
    descEn: 'Salary 35k, Fixed 13k, Minimal wants 3k, High savings 15k (~43% savings rate)',
    state: {
      incomes: [{ name: 'เงินเดือน', value: 35000, isSalary: true }],
      expenses: [
        { name: 'ภาษีเงินได้ (ประมาณการ)', value: 0, auto: true, autoType: 'tax' },
        { name: 'ประกันสังคม (SSO)', value: 0, auto: true, autoType: 'sso' },
        { name: 'กองทุนสำรองเลี้ยงชีพ (PVD)', value: 0, auto: true, autoType: 'pvd' },
        { name: 'ค่าเช่าห้อง / ที่พัก', value: 5500 },
        { name: 'ค่าน้ำ + ค่าไฟ + เน็ต', value: 1200 },
        { name: 'ค่าอาหารปรุงเองและของใช้จำเป็น', value: 5000 },
        { name: 'ค่าเดินทางประหยัด', value: 1500 },
        { name: 'ค่าสันทนาการจำกัดงบ', value: 1500 },
      ],
      savings: [{ name: 'เงินออมฉุกเฉิน & พอร์ตลงทุน', value: 15000 }],
    },
  },
  {
    id: 'preset-holiday',
    nameTh: '✈️ เดือนท่องเที่ยว / เทศกาล (Holiday & Travel)',
    nameEn: '✈️ Holiday & Travel',
    descTh: 'เงินเดือน 45k, งบเที่ยว/ตั๋ว/โรงแรม 12k, กินเลี้ยงสังสรรค์ 7k, ของขวัญ 3k, ออม 5k',
    descEn: 'Salary 45k, Travel/hotel 12k, Dining/social 7k, Gifts 3k, Savings 5k',
    state: {
      incomes: [{ name: 'เงินเดือน', value: 45000, isSalary: true }],
      expenses: [
        { name: 'ภาษีเงินได้ (ประมาณการ)', value: 0, auto: true, autoType: 'tax' },
        { name: 'ประกันสังคม (SSO)', value: 0, auto: true, autoType: 'sso' },
        { name: 'กองทุนสำรองเลี้ยงชีพ (PVD)', value: 0, auto: true, autoType: 'pvd' },
        { name: 'ค่าที่พัก & สาธารณูปโภค', value: 7500 },
        { name: 'ตั๋วเครื่องบิน & โรงแรมที่พัก', value: 12000 },
        { name: 'กินข้าวนอกบ้าน & สังสรรค์ปาร์ตี้', value: 7000 },
        { name: 'ของฝาก & ช้อปปิ้งเทศกาล', value: 3500 },
        { name: 'ค่าเดินทางท่องเที่ยว', value: 2500 },
      ],
      savings: [{ name: 'เงินออมสำรองประจำเดือน', value: 5000 }],
    },
  },
  {
    id: 'preset-503020',
    nameTh: '🎯 สมดุลทองคำ 50/30/20 (Golden Rule)',
    nameEn: '🎯 Golden 50/30/20 Rule',
    descTh: 'เงินเดือน 50k, Needs 50% (25k), Wants 30% (15k), Savings 20% (10k) ตามสัดส่วนเป๊ะ',
    descEn: 'Salary 50k, 50% Needs (25k), 30% Wants (15k), 20% Savings (10k)',
    state: {
      incomes: [{ name: 'เงินเดือน', value: 50000, isSalary: true }],
      expenses: [
        { name: 'ภาษีเงินได้ (ประมาณการ)', value: 0, auto: true, autoType: 'tax' },
        { name: 'ประกันสังคม (SSO)', value: 0, auto: true, autoType: 'sso' },
        { name: 'กองทุนสำรองเลี้ยงชีพ (PVD)', value: 0, auto: true, autoType: 'pvd' },
        { name: 'ผ่อนคอนโด / ค่าเช่า (Needs)', value: 14000 },
        { name: 'ค่าเดินทาง & สาธารณูปโภค (Needs)', value: 4500 },
        { name: 'ค่าอาหารพื้นฐาน (Needs)', value: 5000 },
        { name: 'กินข้าวนอกบ้าน & บุฟเฟต์ (Wants)', value: 6500 },
        { name: 'ช้อปปิ้ง & เสื้อผ้า (Wants)', value: 5000 },
        { name: 'สตรีมมิ่ง & สันทนาการ (Wants)', value: 2500 },
      ],
      savings: [{ name: 'เงินออม & DCA กองทุนดัชนี (Savings)', value: 10000 }],
    },
  },
];

const TEMPLATES_STORAGE_KEY = 'moneySuperapp.budgetTemplates.v1';
let currentActiveTemplateId = null;

function renderQuickPresetsBar() {
  const container = document.getElementById('quickPresetsGroup');
  if (!container) return;
  const isEN = LANG === 'en';

  const quickPills = [
    { id: 'preset-first-jobber', icon: '💼', shortTh: 'เริ่มทำงาน (25k)', shortEn: 'First Jobber (25k)' },
    { id: 'preset-frugal', icon: '🥦', shortTh: 'เน้นออม (35k)', shortEn: 'Frugal (35k)' },
    { id: 'preset-holiday', icon: '✈️', shortTh: 'ท่องเที่ยว (45k)', shortEn: 'Holiday (45k)' },
    { id: 'preset-503020', icon: '🎯', shortTh: 'สมดุล 50/30/20', shortEn: '50/30/20 Rule' },
    { id: 'preset-mid-career', icon: '👨‍👩‍👧', shortTh: 'ครอบครัว (60k)', shortEn: 'Mid-Career (60k)' },
  ];

  container.innerHTML = quickPills
    .map((p) => {
      const preset = BUDGET_PRESETS.find((x) => x.id === p.id);
      if (!preset) return '';
      const label = isEN ? p.shortEn : p.shortTh;
      const fullName = isEN ? preset.nameEn : preset.nameTh;
      const isActive = currentActiveTemplateId === p.id;
      const activeStyle = isActive
        ? 'background:rgba(5,150,105,0.18); border-color:var(--brand, #059669); color:var(--core); font-weight:700; box-shadow:0 0 0 1px var(--brand, #059669);'
        : 'background:var(--panel-2); border-color:var(--line); color:var(--ink-dim); font-weight:500;';
      return `
      <button type="button" data-on-click="selectQuickPreset('${p.id}')" title="${escapeAttr(fullName)}" style="font-size:11px; padding:4px 9px; border-radius:999px; border:1px solid; cursor:pointer; display:inline-flex; align-items:center; gap:4px; transition:all 0.15s; font-family:inherit; ${activeStyle}">
        <span>${p.icon}</span> <span>${escapeAttr(label)}</span>
      </button>
    `;
    })
    .join('');
}

function selectQuickPreset(id) {
  const preset = BUDGET_PRESETS.find((x) => x.id === id);
  if (!preset) return;
  const name = LANG === 'en' ? preset.nameEn : preset.nameTh;
  applyBudgetTemplate(preset.state, name, id);
}

function getCustomTemplates() {
  return MoneyApp.safeJsonParse(TEMPLATES_STORAGE_KEY, []);
}

function saveCustomTemplates(list) {
  try {
    localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(list));
  } catch (_e) {}
}

function openDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'flex';
}

function closeDriveModal() {
  const modal = document.getElementById('driveExportModal');
  if (modal) modal.style.display = 'none';
}

function openTemplateModal() {
  renderTemplatesModal();
  const modal = document.getElementById('templateModal');
  if (modal) modal.style.display = 'flex';
  const inp = document.getElementById('txtNewTemplateName');
  if (inp) inp.focus();
}

function closeTemplateModal() {
  const modal = document.getElementById('templateModal');
  if (modal) modal.style.display = 'none';
}

function saveCurrentBudgetAsTemplate() {
  const inp = document.getElementById('txtNewTemplateName');
  const name = inp ? inp.value.trim() : '';
  if (!name) {
    MoneyApp.toast(LANG === 'en' ? 'Please enter a template name.' : 'กรุณาระบุชื่อแม่แบบ', { type: 'warn' });
    if (inp) inp.focus();
    return;
  }
  const templates = getCustomTemplates();
  const newTmpl = {
    id: `tmpl-${Date.now()}`,
    name: name,
    createdAt: new Date().toISOString(),
    state: {
      incomes: JSON.parse(JSON.stringify(state.incomes || [])),
      expenses: JSON.parse(JSON.stringify(state.expenses || [])),
      savings: JSON.parse(JSON.stringify(state.savings || [])),
    },
  };
  templates.push(newTmpl);
  saveCustomTemplates(templates);
  if (inp) inp.value = '';
  renderTemplatesModal();
  showBridgeNotification(LANG === 'en' ? `✓ Template "${name}" saved!` : `✓ บันทึกแม่แบบ "${name}" เรียบร้อยแล้ว`);
}

async function deleteCustomTemplate(id) {
  const isEN = LANG === 'en';
  const confirmed = await MoneyApp.confirm({
    message: isEN ? 'Delete this template?' : 'ต้องการลบแม่แบบนี้หรือไม่?',
    tone: 'danger',
  });
  if (!confirmed) return;
  const all = getCustomTemplates();
  const deletedIdx = all.findIndex((t) => t.id === id);
  const deletedTemplate = deletedIdx !== -1 ? all[deletedIdx] : null;
  const templates = all.filter((t) => t.id !== id);
  saveCustomTemplates(templates);
  renderTemplatesModal();

  if (deletedTemplate) {
    MoneyApp.toast(isEN ? `Deleted template "${deletedTemplate.name}"` : `ลบแม่แบบ "${deletedTemplate.name}" แล้ว`, {
      type: 'info',
      duration: 5500,
      actionLabel: isEN ? 'Undo' : 'เลิกทำ',
      onAction: () => {
        const cur = getCustomTemplates();
        if (!cur.some((t) => t.id === deletedTemplate.id)) {
          cur.splice(Math.min(deletedIdx, cur.length), 0, deletedTemplate);
          saveCustomTemplates(cur);
          renderTemplatesModal();
        }
      },
    });
  }
}

function applyBudgetTemplate(tmplState, tmplName, tmplId) {
  if (!tmplState) return;
  undoMgr.push(captureSnapshot());

  currentActiveTemplateId = tmplId || null;

  state.incomes = JSON.parse(JSON.stringify(tmplState.incomes || []));
  state.expenses = JSON.parse(JSON.stringify(tmplState.expenses || []));
  state.savings = JSON.parse(JSON.stringify(tmplState.savings || []));

  updateAutoExpenses(pvdPercent);
  renderRows();
  renderPvdRow();
  compute();
  renderQuickPresetsBar();
  saveState();
  updateUndoUI();
  closeTemplateModal();

  const msg =
    LANG === 'en'
      ? `✓ Applied template "${tmplName}" (Press Ctrl+Z to undo)`
      : `✓ นำแม่แบบ "${tmplName}" มาใช้แล้ว (กด Ctrl+Z เพื่อเลิกทำ)`;
  showBridgeNotification(msg);
}

function renderTemplatesModal() {
  const isEN = LANG === 'en';
  const customContainer = document.getElementById('customTemplatesContainer');
  const presetsContainer = document.getElementById('starterPresetsContainer');

  // 1. Render Custom Templates
  if (customContainer) {
    const templates = getCustomTemplates();
    if (templates.length === 0) {
      customContainer.innerHTML = `<div style="font-size:12px; color:var(--ink-faint); padding:10px; text-align:center; background:var(--panel-2); border-radius:8px;">${isEN ? EN.noCustomTemplates : 'ยังไม่มีแม่แบบที่คุณบันทึกไว้ ระบุชื่อด้านบนเพื่อบันทึกงบประมาณปัจจุบัน'}</div>`;
    } else {
      customContainer.innerHTML = templates
        .map((t) => {
          const incTot = (t.state.incomes || []).reduce((s, i) => s + (i.value || 0), 0);
          const expTot = (t.state.expenses || []).reduce((s, i) => s + (i.value || 0), 0);
          const savTot = (t.state.savings || []).reduce((s, i) => s + (i.value || 0), 0);
          const rem = incTot - expTot - savTot;
          return `
          <div style="background:var(--panel-2); border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <div style="flex:1; min-width:0;">
              <div style="font-weight:700; font-size:13px; color:var(--ink);">${escapeAttr(t.name)}</div>
              <div style="font-size:11px; color:var(--ink-dim); margin-top:2px;">
                ${isEN ? 'Income' : 'รายได้'}: <strong>${fmt(incTot)}</strong> | ${isEN ? 'Expense' : 'จ่าย'}: <strong>${fmt(expTot)}</strong> | ${isEN ? 'Net' : 'คงเหลือ'}: <strong style="color:${rem >= 0 ? 'var(--core)' : 'var(--danger)'};">${fmt(rem)} ${unit}</strong>
              </div>
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <button type="button" data-on-click="applyCustomTemplateById('${t.id}')" style="background:var(--brand, #059669); color:#fff; border:none; padding:5px 10px; border-radius:6px; font-size:11.5px; font-weight:600; cursor:pointer;">${isEN ? EN.btnApplyTemplate : 'นำไปใช้'}</button>
              <button type="button" data-on-click="deleteCustomTemplate('${t.id}')" style="background:none; border:1px solid var(--line); color:var(--danger); padding:5px 8px; border-radius:6px; font-size:11.5px; cursor:pointer;" title="${isEN ? EN.btnDeleteTemplate : 'ลบแม่แบบ'}">🗑️</button>
            </div>
          </div>
        `;
        })
        .join('');
    }
  }

  // 2. Render Starter Presets
  if (presetsContainer) {
    presetsContainer.innerHTML = BUDGET_PRESETS.map((p, idx) => {
      const name = isEN ? p.nameEn : p.nameTh;
      const desc = isEN ? p.descEn : p.descTh;
      return `
        <div style="background:var(--panel-2); border:1px solid var(--line); border-radius:10px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <div style="flex:1; min-width:0;">
            <div style="font-weight:700; font-size:13px; color:var(--ink);">${name}</div>
            <div style="font-size:11px; color:var(--ink-dim); margin-top:2px;">${desc}</div>
          </div>
          <button type="button" data-on-click="applyPresetTemplateByIndex(${idx})" style="background:rgba(5, 150, 105, 0.12); border:1px solid var(--brand, #059669); color:var(--core); padding:5px 12px; border-radius:6px; font-size:11.5px; font-weight:600; cursor:pointer; flex-shrink:0;">${isEN ? EN.btnApplyTemplate : 'นำไปใช้'}</button>
        </div>
      `;
    }).join('');
  }
}

function applyCustomTemplateById(id) {
  const found = getCustomTemplates().find((x) => x.id === id);
  if (found) applyBudgetTemplate(found.state, found.name, found.id);
}

function applyPresetTemplateByIndex(idx) {
  const preset = BUDGET_PRESETS[idx];
  if (!preset) return;
  const name = LANG === 'en' ? preset.nameEn : preset.nameTh;
  applyBudgetTemplate(preset.state, name, preset.id);
}
