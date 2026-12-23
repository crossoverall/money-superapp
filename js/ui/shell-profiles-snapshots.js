// Multi-Profile & Rolling Snapshots UI — extracted from js/app-shell.js (Track 4 / v2.10.3)
// Phase 139: Multi-Profile & Partition UI Controller
function getPartitionEngine() {
  return (
    window.MoneyApp?.ProfilePartition ||
    (typeof globalThis !== 'undefined' ? globalThis.MoneyApp?.ProfilePartition : null)
  );
}

function updateProfileUI(currentLang) {
  const partition = getPartitionEngine();
  if (!partition) return;

  const lang = currentLang || getLang();
  const t = translations[lang] || translations.th;

  try {
    const { activeProfile, profiles } = partition.initProfiles();

    // Topbar Icon and Label
    const iconEl = document.getElementById('activeProfileIcon');
    if (iconEl) iconEl.textContent = activeProfile.icon || '👤';

    const nameEl = document.getElementById('activeProfileName');
    if (nameEl) {
      nameEl.textContent = lang === 'th' ? activeProfile.nameTh || activeProfile.name : activeProfile.name;
    }

    const switcherBtn = document.getElementById('btn-profile-switcher');
    if (switcherBtn) {
      switcherBtn.title = t.profileSwitcherTitle || 'Financial Profile Switcher';
      switcherBtn.setAttribute('aria-label', `${t.profileSwitcherTitle || 'Profile'}: ${activeProfile.name}`);
    }

    // Topbar Dropdown Menu
    const esc =
      window.MoneyApp?.escapeHtml ||
      ((s) =>
        String(s ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;'));
    const dropdownMenu = document.getElementById('profileDropdownMenu');
    if (dropdownMenu) {
      let html = '';
      for (const p of profiles) {
        const isActive = p.id === activeProfile.id;
        const displayName = esc(lang === 'th' ? p.nameTh || p.name : p.name);
        const safeId = esc(p.id);
        const safeIcon = esc(p.icon || '📁');
        html += `
          <button class="profile-menu-item ${isActive ? 'active' : ''}" data-on-click="switchAppProfile('${safeId}')" role="menuitem">
            <span class="profile-item-meta">
              <span>${safeIcon}</span>
              <span>${displayName}</span>
            </span>
            ${isActive ? '<span style="font-size:12px; font-weight:700;">✓</span>' : ''}
          </button>
        `;
      }
      html += `
        <div class="profile-menu-divider"></div>
        <button class="profile-menu-item" data-on-click="openProfileManagerFromDropdown()" role="menuitem">
          <span class="profile-item-meta">
            <span>⚙️</span>
            <span>${t.profileManageBtn || 'Manage Profiles'}</span>
          </span>
        </button>
      `;
      dropdownMenu.innerHTML = html;
    }

    // Update Settings Modal list if visible
    const settingsModal = document.getElementById('settingsModal');
    if (settingsModal && settingsModal.style.display !== 'none') {
      updateProfileSettingsUI(lang);
    }
  } catch (_e) {}
}

function toggleProfileMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('profileDropdownMenu');
  const btn = document.getElementById('btn-profile-switcher');
  if (!menu) return;

  const isHidden = menu.style.display === 'none' || !menu.style.display;
  if (isHidden) {
    updateProfileUI();
    menu.style.display = 'flex';
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    menu.style.display = 'none';
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
}

function openProfileManagerFromDropdown() {
  const menu = document.getElementById('profileDropdownMenu');
  if (menu) menu.style.display = 'none';
  const btn = document.getElementById('btn-profile-switcher');
  if (btn) btn.setAttribute('aria-expanded', 'false');

  openSettingsModal();
  const card = document.getElementById('profileManagerCard');
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function updateProfileSettingsUI(currentLang) {
  const partition = getPartitionEngine();
  const container = document.getElementById('profileListContainer');
  if (!partition || !container) return;

  const lang = currentLang || getLang();
  const t = translations[lang] || translations.th;
  const profiles = partition.listProfiles();
  const activeProfile = partition.getActiveProfile();

  const escProf =
    window.MoneyApp?.escapeHtml ||
    ((s) =>
      String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;'));

  let html = '';
  for (const p of profiles) {
    const isActive = p.id === activeProfile.id;
    const displayName = lang === 'th' ? p.nameTh || p.name : p.name;
    const desc = lang === 'th' ? p.descriptionTh || p.description || '' : p.description || '';
    const metrics = partition.getProfileMetrics(p.id);
    const safeProfId = escProf(p.id);
    const safeProfIcon = escProf(p.icon || '📁');
    const safeProfName = escProf(displayName);
    const safeProfDesc = escProf(desc);

    html += `
      <div style="background: var(--bg); border: 1px solid ${isActive ? 'var(--core)' : 'var(--line)'}; border-radius: 8px; padding: 10px 12px; display: flex; flex-direction: column; gap: 6px;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 18px; line-height: 1;">${safeProfIcon}</span>
            <div>
              <div style="font-weight: 700; font-size: 13px; color: var(--ink); display: flex; align-items: center; gap: 6px;">
                <span>${safeProfName}</span>
                ${p.isDefault ? `<span style="font-size: 10px; padding: 1px 6px; border-radius: 999px; background: var(--panel-2); color: var(--ink-dim);">${t.profileDefaultBadge || 'Default'}</span>` : ''}
                ${isActive ? `<span style="font-size: 10px; padding: 1px 6px; border-radius: 999px; background: var(--core-dim); color: var(--ok); font-weight: 700;">${t.profileActiveBadge || 'Active'}</span>` : ''}
              </div>
              <div style="font-size: 11px; color: var(--ink-dim); margin-top: 1px;">
                ${safeProfDesc ? `<span>${safeProfDesc} • </span>` : ''}<span>${metrics.keyCount} ${t.profileItemKeys || 'records'} (${metrics.formattedSize})</span>
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 4px; align-items: center;">
            ${
              !isActive
                ? `
              <button data-on-click="switchAppProfile('${safeProfId}')" style="background: var(--core); color: #fff; border: none; padding: 4px 8px; border-radius: 5px; font-size: 11px; font-weight: 600; cursor: pointer;">
                ${t.btnProfileSwitch || 'Switch'}
              </button>
            `
                : ''
            }
            <button data-on-click="cloneAppProfile('${safeProfId}')" title="${t.btnProfileClone || 'Clone'}" style="background: none; border: 1px solid var(--line); color: var(--ink-dim); padding: 4px 8px; border-radius: 5px; font-size: 11px; cursor: pointer;">
              ${t.btnProfileClone || 'Clone'}
            </button>
            ${
              !p.isDefault && !isActive
                ? `
              <button data-on-click="deleteAppProfile('${safeProfId}')" title="${t.btnProfileDelete || 'Delete'}" style="background: none; border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444; padding: 4px 7px; border-radius: 5px; font-size: 11px; cursor: pointer;">
                ${t.btnProfileDelete || 'Delete'}
              </button>
            `
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }
  container.innerHTML = html;
}

function switchAppProfile(profileId) {
  const partition = getPartitionEngine();
  if (!partition) return;

  const lang = getLang();
  const t = translations[lang] || translations.th;

  try {
    partition.switchProfile(profileId);
    const target = partition.getProfileById(profileId);
    const name = target ? (lang === 'th' ? target.nameTh || target.name : target.name) : profileId;

    // Close menu
    const menu = document.getElementById('profileDropdownMenu');
    if (menu) menu.style.display = 'none';
    const btn = document.getElementById('btn-profile-switcher');
    if (btn) btn.setAttribute('aria-expanded', 'false');

    updateProfileUI(lang);

    const msg = (t.profileSwitchSuccess || 'Switched profile to {name}').replace('{name}', name);
    if (typeof MoneyApp !== 'undefined' && MoneyApp.announce) {
      MoneyApp.announce(msg);
    }

    // Reload active child tool iframe to reflect newly activated partition
    const appFrame = document.getElementById('app');
    if (appFrame?.contentWindow) {
      try {
        appFrame.contentWindow.location.reload();
      } catch (_e) {
        const curSrc = appFrame.getAttribute('src');
        if (curSrc) appFrame.setAttribute('src', curSrc);
      }
    }
  } catch (err) {
    MoneyApp.toast(err.message, { type: 'error' });
  }
}

function toggleNewProfileForm() {
  const form = document.getElementById('newProfileFormContainer');
  if (!form) return;
  const isHidden = form.style.display === 'none' || !form.style.display;
  form.style.display = isHidden ? 'block' : 'none';
  if (isHidden) {
    const input = document.getElementById('newProfileName');
    if (input) {
      input.value = '';
      input.focus();
    }
  }
}

function handleCreateProfileSubmit() {
  const partition = getPartitionEngine();
  if (!partition) return;

  const nameInput = document.getElementById('newProfileName');
  const iconInput = document.getElementById('newProfileIcon');
  const name = nameInput ? nameInput.value.trim() : '';
  const icon = iconInput ? iconInput.value : '📁';

  if (!name) {
    if (nameInput) nameInput.focus();
    return;
  }

  try {
    partition.createProfile({
      name,
      nameTh: name,
      icon,
      type: 'custom',
    });
    toggleNewProfileForm();
    updateProfileUI();
  } catch (err) {
    MoneyApp.toast(err.message, { type: 'error' });
  }
}

function cloneAppProfile(sourceProfileId) {
  const partition = getPartitionEngine();
  if (!partition) return;

  const lang = getLang();
  const t = translations[lang] || translations.th;
  const source = partition.getProfileById(sourceProfileId);
  if (!source) return;

  try {
    const cloned = partition.cloneProfile(sourceProfileId, {
      name: `${source.name} (Copy)`,
      nameTh: `${source.nameTh || source.name} (สำเนา)`,
    });
    updateProfileUI(lang);
    const msg = (t.profileClonedSuccess || 'Cloned profile {name}').replace('{name}', cloned.name);
    if (typeof MoneyApp !== 'undefined' && MoneyApp.announce) {
      MoneyApp.announce(msg);
    }
  } catch (err) {
    MoneyApp.toast(err.message, { type: 'error' });
  }
}

async function deleteAppProfile(profileId) {
  const partition = getPartitionEngine();
  if (!partition) return;

  const lang = getLang();
  const t = translations[lang] || translations.th;
  const target = partition.getProfileById(profileId);
  if (!target) return;

  const displayName = lang === 'th' ? target.nameTh || target.name : target.name;
  const confirmMsg = (t.profileDeleteConfirm || 'Delete profile {name}?').replace('{name}', displayName);

  const confirmed = await MoneyApp.confirm({ message: confirmMsg, tone: 'danger' });
  if (!confirmed) {
    return;
  }

  try {
    partition.deleteProfile(profileId);
    updateProfileUI(lang);
    const msg = t.profileDeletedSuccess || 'Profile deleted successfully';
    if (typeof MoneyApp !== 'undefined' && MoneyApp.announce) {
      MoneyApp.announce(msg);
    }
  } catch (err) {
    MoneyApp.toast(err.message, { type: 'error' });
  }
}

if (typeof window !== 'undefined') {
  window.toggleProfileMenu = toggleProfileMenu;
  window.updateProfileUI = updateProfileUI;
  window.updateProfileSettingsUI = updateProfileSettingsUI;
  window.switchAppProfile = switchAppProfile;
  window.toggleNewProfileForm = toggleNewProfileForm;
  window.handleCreateProfileSubmit = handleCreateProfileSubmit;
  window.cloneAppProfile = cloneAppProfile;
  window.deleteAppProfile = deleteAppProfile;
  window.openProfileManagerFromDropdown = openProfileManagerFromDropdown;

  document.addEventListener('click', (e) => {
    const container = document.getElementById('profileSwitcherContainer');
    const menu = document.getElementById('profileDropdownMenu');
    if (menu && container && !container.contains(e.target)) {
      menu.style.display = 'none';
      const btn = document.getElementById('btn-profile-switcher');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

function renderRollingSnapshotsUI() {
  const container = document.getElementById('rolling-snapshots-list');
  if (!container) return;

  const lang = getLang();
  const Rolling = window.MoneyApp?.RollingBackup;
  const snapshots = Rolling?.listSnapshots ? Rolling.listSnapshots(localStorage) : [];

  if (!snapshots || snapshots.length === 0) {
    const emptyMsg = translations[lang]?.noSnapshotsFound || 'No snapshots recorded yet';
    container.innerHTML = `<div style="color: var(--ink-dim); font-style: italic; text-align: center; padding: 6px 0;" id="lbl-no-snapshots">${emptyMsg}</div>`;
    return;
  }

  const btnRestoreText = translations[lang]?.btnRestoreSnapshot || 'Restore';
  const btnDeleteText = translations[lang]?.btnDeleteSnapshot || 'Delete';

  const escSnap =
    window.MoneyApp?.escapeHtml ||
    ((s) =>
      String(s ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;'));
  let html = '';
  snapshots.forEach((snap) => {
    const formattedDate = snap.timestamp
      ? new Date(snap.timestamp).toLocaleString(lang === 'en' ? 'en-US' : 'th-TH', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        })
      : snap.id;
    const label = escSnap(snap.label || formattedDate);
    const safeSnapId = escSnap(snap.id);
    const safeDate = escSnap(formattedDate);
    const itemsCount = `${snap.keyCount ?? 0} ${lang === 'en' ? 'items' : 'รายการ'}`;

    html += `
      <div style="display: flex; justify-content: space-between; align-items: center; background: var(--bg); border: 1px solid var(--line); padding: 6px 8px; border-radius: 6px;">
        <div style="overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 65%;">
          <div style="font-weight: 600; color: var(--ink); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis;">${label}</div>
          <div style="color: var(--ink-dim); font-size: 10px;">${safeDate} • ${itemsCount}</div>
        </div>
        <div style="display: flex; gap: 4px; flex-shrink: 0;">
          <button data-on-click="restoreRollingSnapshot('${safeSnapId}')" style="background: var(--blue-dim); border: 1px solid var(--blue); color: var(--blue); padding: 3px 6px; border-radius: 4px; font-size: 10.5px; font-weight: 600; cursor: pointer;">
            ${btnRestoreText}
          </button>
          <button data-on-click="deleteRollingSnapshot('${safeSnapId}')" style="background: var(--danger-dim); border: 1px solid var(--danger); color: var(--danger); padding: 3px 6px; border-radius: 4px; font-size: 10.5px; font-weight: 600; cursor: pointer;">
            ${btnDeleteText}
          </button>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function createManualRollingSnapshot() {
  const Rolling = window.MoneyApp?.RollingBackup;
  if (!Rolling?.createSnapshot) return;

  const lang = getLang();
  const label =
    lang === 'en'
      ? `Manual Snapshot ${new Date().toLocaleTimeString()}`
      : `จุดสำรองข้อมูลสร้างเอง ${new Date().toLocaleTimeString()}`;
  const snap = Rolling.createSnapshot(localStorage, label);
  if (snap) {
    renderRollingSnapshotsUI();
    const successMsg = translations[lang]?.snapshotCreatedMsg || '✓ Snapshot created successfully!';
    MoneyApp.toast(successMsg, { type: 'success' });
  }
}

async function restoreRollingSnapshot(id) {
  const Rolling = window.MoneyApp?.RollingBackup;
  if (!Rolling) return;

  const lang = getLang();
  const snapshots = Rolling.listSnapshots(localStorage);
  const target = snapshots.find((s) => s.id === id);
  if (!target) return;

  const confirmFn = translations[lang]?.confirmRestoreSnapshot;
  const confirmMsg =
    typeof confirmFn === 'function'
      ? confirmFn(target.label || target.id)
      : `Restore snapshot "${target.label || target.id}"?`;

  const confirmed = await MoneyApp.confirm({ message: confirmMsg, tone: 'primary' });
  if (!confirmed) return;

  const success = Rolling.restoreSnapshot(id, localStorage);
  if (success) {
    MoneyApp.toast(translations[lang]?.snapshotRestoredMsg || '✓ Snapshot restored successfully!', { type: 'success' });
    reloadFrame();
    closeSettingsModal();
  }
}

async function deleteRollingSnapshot(id) {
  const Rolling = window.MoneyApp?.RollingBackup;
  if (!Rolling) return;

  const lang = getLang();
  const confirmMsg = translations[lang]?.confirmDeleteSnapshot || 'Are you sure you want to delete this snapshot?';
  const confirmed = await MoneyApp.confirm({ message: confirmMsg, tone: 'danger' });
  if (!confirmed) return;

  Rolling.deleteSnapshot(id, localStorage);
  renderRollingSnapshotsUI();
}
