// Dashboard Goals Modal & Savings Allocation UI — extracted from js/dashboard.js (Track 4 / v2.10.3)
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
        <button type="button" class="ms-empty-cta" data-on-click="openGoalEditorModal()">${safeEscape(t.btnAddFirstGoal || '➕ Add First Goal')}</button>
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
              <button type="button" class="action-btn" data-on-click="openGoalEditorModal('${safeEscape(g.id)}')" style="padding:2px 6px; font-size:10px;" title="${isEn ? 'Edit' : 'แก้ไข'}">✏️</button>
              <button type="button" class="action-btn" data-on-click="deleteGoal('${safeEscape(g.id)}')" style="padding:2px 6px; font-size:10px; color:var(--danger);" title="${isEn ? 'Delete' : 'ลบ'}">🗑️</button>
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
  if (window.MoneyApp?.EventBus?.postToParent({ action: 'switchToTab', target: tabId })) {
    return;
  }
  if (typeof window.switchToTab === 'function') {
    window.switchToTab(tabId);
  } else {
    window.location.href = `${tabId}.html`;
  }
}
window.jumpToTab = jumpToTab;
