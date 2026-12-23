// Google Drive Cloud Sync UI — extracted from js/app-shell.js (Track 4 / v2.10.3)
// --- Google Drive Cloud Sync Integration ---
const DEFAULT_GOOGLE_CLIENT_ID = '1070703131970-ujtq2m3ea48f0f632c2adc7e8caq5cao.apps.googleusercontent.com';
let googleTokenClient = null;
let googleAccessToken = null;
let googleTokenExpiry = 0;

function getGoogleClientId() {
  try {
    return localStorage.getItem('moneySuperapp.googleClientId') || DEFAULT_GOOGLE_CLIENT_ID;
  } catch (e) {
    return DEFAULT_GOOGLE_CLIENT_ID;
  }
}

function saveCustomClientId() {
  const input = document.getElementById('inputGoogleClientId');
  if (!input) return;
  const val = input.value.trim();
  try {
    if (val) {
      localStorage.setItem('moneySuperapp.googleClientId', val);
    } else {
      localStorage.removeItem('moneySuperapp.googleClientId');
    }
    MoneyApp.toast(getLang() === 'en' ? 'Client ID updated.' : 'บันทึก Client ID เรียบร้อย', { type: 'success' });
    googleTokenClient = null;
    updateGoogleUI();
  } catch (_e) {}
}

function initGoogleTokenClient(onSuccessCallback) {
  if (typeof google === 'undefined' || !google.accounts || !google.accounts.oauth2) {
    MoneyApp.toast(
      getLang() === 'en'
        ? 'Google Identity Services is loading or unavailable. Please check your internet connection.'
        : 'ไม่สามารถโหลดบริการ Google Identity ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต',
      { type: 'warn' },
    );
    return false;
  }
  const clientId = getGoogleClientId();
  try {
    googleTokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/drive.appdata email profile',
      callback: async (resp) => {
        if (resp.error !== undefined) {
          console.error('Google Auth Error:', resp);
          MoneyApp.toast(
            (getLang() === 'en' ? 'Google authentication failed: ' : 'การยืนยันตัวตนกับ Google ล้มเหลว: ') +
              (resp.error_description || resp.error),
            { type: 'error' },
          );
          updateGoogleUI();
          return;
        }
        googleAccessToken = resp.access_token;
        googleTokenExpiry = Date.now() + (resp.expires_in || 3599) * 1000;
        try {
          sessionStorage.setItem('moneySuperapp.googleToken', googleAccessToken);
          sessionStorage.setItem('moneySuperapp.googleTokenExpiry', String(googleTokenExpiry));
        } catch (_e) {}
        await fetchGoogleUserInfo();
        updateGoogleUI();
        if (typeof onSuccessCallback === 'function') {
          onSuccessCallback();
        }
      },
    });
    return true;
  } catch (err) {
    console.error('initTokenClient error:', err);
    MoneyApp.toast(
      (getLang() === 'en' ? 'Failed to initialize Google Login: ' : 'ไม่สามารถเริ่มต้นระบบ Google Login ได้: ') +
        err.message,
      { type: 'error' },
    );
    return false;
  }
}

async function fetchGoogleUserInfo() {
  if (!googleAccessToken) return;
  try {
    const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${googleAccessToken}` },
    });
    if (res.ok) {
      const info = await res.json();
      localStorage.setItem(
        'moneySuperapp.googleUser',
        JSON.stringify({
          email: info.email || '',
          name: info.name || '',
          picture: info.picture || '',
        }),
      );
    }
  } catch (_e) {}
}

function handleGoogleSignIn(afterSignInCallback) {
  if (!initGoogleTokenClient(afterSignInCallback)) return;
  // Check if we already have an active valid token in memory or sessionStorage
  try {
    const savedToken = sessionStorage.getItem('moneySuperapp.googleToken');
    const savedExp = parseInt(sessionStorage.getItem('moneySuperapp.googleTokenExpiry') || '0', 10);
    if (savedToken && savedExp > Date.now() + 60000) {
      googleAccessToken = savedToken;
      googleTokenExpiry = savedExp;
      updateGoogleUI();
      if (typeof afterSignInCallback === 'function') afterSignInCallback();
      return;
    }
  } catch (_e) {}
  // Trigger standard Google OAuth popup
  googleTokenClient.requestAccessToken({ prompt: '' });
}

function handleGoogleSignOut() {
  if (googleAccessToken && typeof google !== 'undefined' && google.accounts?.oauth2) {
    try {
      google.accounts.oauth2.revoke(googleAccessToken, () => {});
    } catch (_e) {}
  }
  googleAccessToken = null;
  googleTokenExpiry = 0;
  try {
    sessionStorage.removeItem('moneySuperapp.googleToken');
    sessionStorage.removeItem('moneySuperapp.googleTokenExpiry');
    localStorage.removeItem('moneySuperapp.googleUser');
  } catch (_e) {}
  updateGoogleUI();
  MoneyApp.toast(getLang() === 'en' ? 'Signed out of Google.' : 'ออกจากระบบ Google แล้ว', { type: 'info' });
}

function getStoredGoogleUser() {
  try {
    const raw = localStorage.getItem('moneySuperapp.googleUser');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function updateGoogleUI() {
  const user = getStoredGoogleUser();
  const signedOutEl = document.getElementById('gdrive-signed-out');
  const signedInEl = document.getElementById('gdrive-signed-in');
  const emailEl = document.getElementById('gdrive-user-email');
  const avatarEl = document.getElementById('gdrive-user-avatar');
  const lastSyncEl = document.getElementById('lbl-gdrive-last-sync');
  const inputClientEl = document.getElementById('inputGoogleClientId');

  if (inputClientEl && (!inputClientEl.value || inputClientEl.value === DEFAULT_GOOGLE_CLIENT_ID)) {
    inputClientEl.value = getGoogleClientId();
  }

  if (user?.email) {
    if (signedOutEl) signedOutEl.style.display = 'none';
    if (signedInEl) signedInEl.style.display = 'flex';
    if (emailEl) emailEl.textContent = user.email;
    if (avatarEl) {
      avatarEl.innerHTML = '';
      if (user.picture) {
        const img = document.createElement('img');
        img.src = user.picture;
        img.alt = 'avatar';
        img.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;';
        avatarEl.appendChild(img);
      } else {
        avatarEl.textContent = (user.name || user.email || 'U').charAt(0).toUpperCase();
      }
    }
  } else {
    if (signedOutEl) signedOutEl.style.display = 'flex';
    if (signedInEl) signedInEl.style.display = 'none';
  }

  if (lastSyncEl) {
    try {
      const lastSync = localStorage.getItem('moneySuperapp.lastGoogleSync');
      const t = translations[getLang()] || translations.th;
      if (lastSync) {
        const d = new Date(lastSync);
        const timeStr = d.toLocaleDateString(getLang() === 'en' ? 'en-US' : 'th-TH', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        lastSyncEl.textContent =
          typeof t.gdriveLastSync === 'function' ? t.gdriveLastSync(timeStr) : `สำรองล่าสุด: ${timeStr}`;
      } else {
        lastSyncEl.textContent = t.gdriveNeverSynced || 'สำรองล่าสุด: ยังไม่เคยสำรอง';
      }
    } catch (_e) {}
  }
}

async function ensureValidGoogleToken() {
  if (googleAccessToken && googleTokenExpiry > Date.now() + 60000) {
    return googleAccessToken;
  }
  try {
    const savedToken = sessionStorage.getItem('moneySuperapp.googleToken');
    const savedExp = parseInt(sessionStorage.getItem('moneySuperapp.googleTokenExpiry') || '0', 10);
    if (savedToken && savedExp > Date.now() + 60000) {
      googleAccessToken = savedToken;
      googleTokenExpiry = savedExp;
      return googleAccessToken;
    }
  } catch (_e) {}

  return new Promise((resolve) => {
    handleGoogleSignIn(() => {
      resolve(googleAccessToken);
    });
  });
}

let pendingGdriveConflictState = null;

async function fetchGoogleDriveBackupFile(token) {
  const q = encodeURIComponent(
    "name = 'money-superapp-backup.json' and 'appDataFolder' in parents and trashed = false",
  );
  const listRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id,name,modifiedTime)`,
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  );
  if (!listRes.ok) throw new Error(`Drive API error (${listRes.status})`);
  const listData = await listRes.json();
  return listData.files && listData.files.length > 0 ? listData.files[0] : null;
}

async function uploadGoogleDriveBackup(token, backupSnapshot, existingFileId = null) {
  const backupJson = JSON.stringify(backupSnapshot, null, 2);
  let saveRes;
  if (existingFileId) {
    saveRes = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${existingFileId}?uploadType=media`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: backupJson,
    });
  } else {
    const metadata = {
      name: 'money-superapp-backup.json',
      parents: ['appDataFolder'],
      mimeType: 'application/json',
    };
    const boundary = '-------314159265358979323846';
    const delimiter = `\r\n--${boundary}\r\n`;
    const closeDelimiter = `\r\n--${boundary}--`;
    const body =
      delimiter +
      'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
      JSON.stringify(metadata) +
      delimiter +
      'Content-Type: application/json\r\n\r\n' +
      backupJson +
      closeDelimiter;

    saveRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: body,
    });
  }
  if (!saveRes.ok) throw new Error(`Upload failed (${saveRes.status})`);
  return saveRes;
}

async function downloadGoogleDriveBackup(token, fileId) {
  const getRes = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!getRes.ok) throw new Error(`Download failed (${getRes.status})`);
  return await getRes.json();
}

function openGdriveConflictModal(state) {
  pendingGdriveConflictState = state;
  const modal = document.getElementById('gdriveConflictModal');
  if (!modal) return;

  const lang = getLang();
  const GDrive = window.MoneyApp?.GoogleDrive;

  const localTimeEl = document.getElementById('gdrive-local-time');
  const localKeysEl = document.getElementById('gdrive-local-keys');
  const cloudTimeEl = document.getElementById('gdrive-cloud-time');
  const cloudKeysEl = document.getElementById('gdrive-cloud-keys');
  const diffSummaryEl = document.getElementById('gdrive-diff-summary');

  const localTime = state.localSnapshot?.exportedAt || localStorage.getItem('moneySuperapp.lastGoogleSync');
  const remoteTime = state.remoteSnapshot?.exportedAt || state.remoteFile?.modifiedTime;

  if (localTimeEl)
    localTimeEl.textContent = GDrive?.formatSyncTimestamp
      ? GDrive.formatSyncTimestamp(localTime, lang)
      : localTime || '-';
  if (localKeysEl)
    localKeysEl.textContent = `${state.comparison?.totalLocalKeys ?? Object.keys(state.localSnapshot?.data || {}).length} ${lang === 'en' ? 'items' : 'รายการ'}`;

  if (cloudTimeEl)
    cloudTimeEl.textContent = GDrive?.formatSyncTimestamp
      ? GDrive.formatSyncTimestamp(remoteTime, lang)
      : remoteTime || '-';
  if (cloudKeysEl)
    cloudKeysEl.textContent = `${state.comparison?.totalRemoteKeys ?? Object.keys(state.remoteSnapshot?.data || {}).length} ${lang === 'en' ? 'items' : 'รายการ'}`;

  if (diffSummaryEl) {
    const diffs = [];
    if (state.comparison?.modifiedKeys?.length > 0) {
      diffs.push(
        `• ${lang === 'en' ? 'Modified in both' : 'แก้ไขทั้งสองฝั่ง'}: ${state.comparison.modifiedKeys.length} ${lang === 'en' ? 'items' : 'รายการ'} (${state.comparison.modifiedKeys.slice(0, 3).join(', ')}${state.comparison.modifiedKeys.length > 3 ? '...' : ''})`,
      );
    }
    if (state.comparison?.localOnlyKeys?.length > 0) {
      diffs.push(
        `• ${lang === 'en' ? 'Local device only' : 'มีเฉพาะในเครื่องนี้'}: ${state.comparison.localOnlyKeys.length} ${lang === 'en' ? 'items' : 'รายการ'}`,
      );
    }
    if (state.comparison?.remoteOnlyKeys?.length > 0) {
      diffs.push(
        `• ${lang === 'en' ? 'Google Drive only' : 'มีเฉพาะบน Google Drive'}: ${state.comparison.remoteOnlyKeys.length} ${lang === 'en' ? 'items' : 'รายการ'}`,
      );
    }
    if (diffs.length === 0) {
      diffs.push(`• ${lang === 'en' ? 'Timestamp differences detected' : 'ตรวจพบเวลาแก้ไขต่างกัน'}`);
    }
    diffSummaryEl.innerHTML = diffs.map((d) => `<div style="margin-bottom:2px;">${d}</div>`).join('');
  }

  modal.style.display = 'flex';
  if (window.MoneyApp?.announce) {
    window.MoneyApp.announce(
      lang === 'en' ? 'Google Drive conflict dialog opened' : 'เปิดหน้าต่างจัดการข้อมูลซิงค์ Google Drive',
    );
  }
}

function closeGdriveConflictModal() {
  const modal = document.getElementById('gdriveConflictModal');
  if (modal) modal.style.display = 'none';
  pendingGdriveConflictState = null;
}

async function resolveGdriveConflict(strategy) {
  if (!pendingGdriveConflictState) return;
  const state = pendingGdriveConflictState;
  const lang = getLang();
  const GDrive = window.MoneyApp?.GoogleDrive;

  try {
    const mergedResult = GDrive?.mergeSnapshots
      ? GDrive.mergeSnapshots(state.localSnapshot, state.remoteSnapshot, strategy)
      : { strategy, data: strategy === 'local' ? state.localSnapshot.data : state.remoteSnapshot.data };

    if (strategy === 'cloud') {
      if (GDrive?.applySnapshot) {
        GDrive.applySnapshot(mergedResult.data, localStorage);
      } else {
        Object.keys(mergedResult.data).forEach((k) => {
          localStorage.setItem(k, mergedResult.data[k]);
        });
      }
      localStorage.setItem(
        'moneySuperapp.lastGoogleSync',
        state.remoteSnapshot?.exportedAt || new Date().toISOString(),
      );
      updateGoogleUI();
      closeGdriveConflictModal();
      MoneyApp.toast(
        lang === 'en' ? '✓ Backup restored from Google Drive successfully!' : '✓ กู้คืนข้อมูลจาก Google Drive สำเร็จแล้ว!',
        { type: 'success' },
      );
      reloadFrame();
      closeSettingsModal();
    } else if (strategy === 'local') {
      await uploadGoogleDriveBackup(state.token, state.localSnapshot, state.remoteFile?.id);
      localStorage.setItem('moneySuperapp.lastGoogleSync', state.localSnapshot.exportedAt || new Date().toISOString());
      updateGoogleUI();
      closeGdriveConflictModal();
      MoneyApp.toast(
        lang === 'en'
          ? '✓ Local backup saved to Google Drive successfully!'
          : '✓ สำรองข้อมูลจากเครื่องขึ้น Google Drive เรียบร้อยแล้ว!',
        { type: 'success' },
      );
    } else {
      // 'merge'
      if (GDrive?.applySnapshot) {
        GDrive.applySnapshot(mergedResult.data, localStorage);
      } else {
        Object.keys(mergedResult.data).forEach((k) => {
          localStorage.setItem(k, mergedResult.data[k]);
        });
      }
      const mergedSnapshot = {
        version: '1.1.0',
        appName: 'Money Superapp',
        exportedAt: mergedResult.exportedAt || new Date().toISOString(),
        data: mergedResult.data,
      };
      await uploadGoogleDriveBackup(state.token, mergedSnapshot, state.remoteFile?.id);
      localStorage.setItem('moneySuperapp.lastGoogleSync', mergedSnapshot.exportedAt);
      updateGoogleUI();
      closeGdriveConflictModal();
      MoneyApp.toast(
        lang === 'en' ? '✓ Successfully merged data with Google Drive!' : '✓ ผสานข้อมูลกับ Google Drive สำเร็จแล้ว!',
        { type: 'success' },
      );
      reloadFrame();
      closeSettingsModal();
    }
  } catch (err) {
    console.error('Google Drive Conflict Resolution Error:', err);
    MoneyApp.toast((lang === 'en' ? 'Resolution failed: ' : 'จัดการข้อมูลไม่สำเร็จ: ') + err.message, { type: 'error' });
  }
}

async function saveToGoogleDrive() {
  const spinner = document.getElementById('gdrive-sync-spinner');
  const btnUpload = document.getElementById('btn-gdrive-upload');
  if (spinner) spinner.style.display = 'inline';
  if (btnUpload) btnUpload.disabled = true;

  try {
    const token = await ensureValidGoogleToken();
    if (!token) throw new Error('No Google token available');

    const GDrive = window.MoneyApp?.GoogleDrive;
    const localSnapshot = GDrive?.createSnapshot
      ? GDrive.createSnapshot(localStorage)
      : {
          version: '1.1.0',
          appName: 'Money Superapp',
          exportedAt: new Date().toISOString(),
          data: {},
        };

    if (!GDrive?.createSnapshot) {
      const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && allowedPrefixes.some((p) => key.startsWith(p))) {
          localSnapshot.data[key] = localStorage.getItem(key);
        }
      }
    }

    const existingFile = await fetchGoogleDriveBackupFile(token);
    await uploadGoogleDriveBackup(token, localSnapshot, existingFile ? existingFile.id : null);

    const nowIso = localSnapshot.exportedAt || new Date().toISOString();
    localStorage.setItem('moneySuperapp.lastGoogleSync', nowIso);
    updateGoogleUI();
    MoneyApp.toast(
      getLang() === 'en' ? '✓ Backup saved to Google Drive successfully!' : '✓ สำรองข้อมูลขึ้น Google Drive เรียบร้อยแล้ว!',
      { type: 'success' },
    );
  } catch (err) {
    console.error('Google Drive Backup Error:', err);
    MoneyApp.toast((getLang() === 'en' ? 'Backup failed: ' : 'สำรองข้อมูลไม่สำเร็จ: ') + err.message, { type: 'error' });
  } finally {
    if (spinner) spinner.style.display = 'none';
    if (btnUpload) btnUpload.disabled = false;
  }
}

async function restoreFromGoogleDrive() {
  const spinner = document.getElementById('gdrive-sync-spinner');
  const btnDownload = document.getElementById('btn-gdrive-download');
  if (spinner) spinner.style.display = 'inline';
  if (btnDownload) btnDownload.disabled = true;

  try {
    const token = await ensureValidGoogleToken();
    if (!token) throw new Error('No Google token available');

    const file = await fetchGoogleDriveBackupFile(token);
    if (!file) {
      MoneyApp.toast(
        getLang() === 'en'
          ? 'No backup file found in your Google Drive AppData.'
          : 'ไม่พบไฟล์สำรองข้อมูลใน Google Drive AppData ของคุณ',
        { type: 'warn' },
      );
      return;
    }

    const remoteBackup = await downloadGoogleDriveBackup(token, file.id);
    if (!remoteBackup || typeof remoteBackup !== 'object' || !remoteBackup.data) {
      MoneyApp.toast(
        getLang() === 'en' ? 'Invalid backup data from Google Drive' : 'ข้อมูลสำรองจาก Google Drive ไม่ถูกต้อง',
        { type: 'error' },
      );
      return;
    }

    const GDrive = window.MoneyApp?.GoogleDrive;
    const localSnapshot = GDrive?.createSnapshot
      ? GDrive.createSnapshot(localStorage)
      : {
          version: '1.1.0',
          appName: 'Money Superapp',
          exportedAt: new Date().toISOString(),
          data: {},
        };

    const comparison = GDrive?.compareSnapshots
      ? GDrive.compareSnapshots(localSnapshot, remoteBackup)
      : { isIdentical: false, status: 'conflict' };

    // If identical, inform user
    if (comparison.isIdentical) {
      MoneyApp.toast(
        getLang() === 'en'
          ? '✓ Local data is already in sync with Google Drive.'
          : '✓ ข้อมูลในเครื่องตรงกับ Google Drive เรียบร้อยแล้ว',
        { type: 'success' },
      );
      return;
    }

    // Open Conflict Resolution Modal with side-by-side comparison
    openGdriveConflictModal({
      token,
      remoteFile: file,
      localSnapshot,
      remoteSnapshot: remoteBackup,
      comparison,
    });
  } catch (err) {
    console.error('Google Drive Restore Error:', err);
    MoneyApp.toast((getLang() === 'en' ? 'Restore failed: ' : 'กู้คืนข้อมูลไม่สำเร็จ: ') + err.message, { type: 'error' });
  } finally {
    if (spinner) spinner.style.display = 'none';
    if (btnDownload) btnDownload.disabled = false;
  }
}

async function syncWithGoogleDrive() {
  const spinner = document.getElementById('gdrive-sync-spinner');
  const btnSync = document.getElementById('btn-gdrive-sync');
  if (spinner) spinner.style.display = 'inline';
  if (btnSync) btnSync.disabled = true;

  try {
    const token = await ensureValidGoogleToken();
    if (!token) throw new Error('No Google token available');

    const file = await fetchGoogleDriveBackupFile(token);
    const GDrive = window.MoneyApp?.GoogleDrive;
    const localSnapshot = GDrive?.createSnapshot
      ? GDrive.createSnapshot(localStorage)
      : {
          version: '1.1.0',
          appName: 'Money Superapp',
          exportedAt: new Date().toISOString(),
          data: {},
        };

    if (!file) {
      const confirmUpload = await MoneyApp.confirm({
        message:
          getLang() === 'en'
            ? 'No existing backup found on Google Drive. Would you like to upload your local data now?'
            : 'ยังไม่มีไฟล์สำรองบน Google Drive ต้องการอัปโหลดข้อมูลในเครื่องนี้ขึ้นทันทีหรือไม่?',
        tone: 'primary',
      });
      if (confirmUpload) {
        await saveToGoogleDrive();
      }
      return;
    }

    const remoteBackup = await downloadGoogleDriveBackup(token, file.id);
    const comparison = GDrive?.compareSnapshots
      ? GDrive.compareSnapshots(localSnapshot, remoteBackup)
      : { isIdentical: false, status: 'conflict' };

    if (comparison.isIdentical) {
      MoneyApp.toast(
        getLang() === 'en'
          ? '✓ Local data is completely in sync with Google Drive.'
          : '✓ ข้อมูลในเครื่องตรงกับ Google Drive เรียบร้อยแล้ว',
        { type: 'success' },
      );
      return;
    }

    openGdriveConflictModal({
      token,
      remoteFile: file,
      localSnapshot,
      remoteSnapshot: remoteBackup,
      comparison,
    });
  } catch (err) {
    console.error('Google Drive Sync Error:', err);
    MoneyApp.toast((getLang() === 'en' ? 'Sync failed: ' : 'ซิงค์ข้อมูลไม่สำเร็จ: ') + err.message, { type: 'error' });
  } finally {
    if (spinner) spinner.style.display = 'none';
    if (btnSync) btnSync.disabled = false;
  }
}
