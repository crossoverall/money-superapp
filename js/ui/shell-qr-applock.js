// QR P2P Sync & App Lock PIN UI — extracted from js/app-shell.js (Track 4 / v2.10.3)
// --- Phase 69: Offline QR Code P2P Device Sync Subsystem ---
let qrExportChunks = [];
let qrExportIndex = 0;
let qrAutoPlayTimer = null;
let qrScanStream = null;
let qrScanInterval = null;
let qrImportedChunks = {};
let qrImportExpectedTotal = 0;
let qrImportSessionId = null;

async function openQrExportModal() {
  const isEn = getLang() === 'en';
  const promptMsg = isEn
    ? 'Enter a secure passphrase to encrypt your QR backup vault:'
    : 'กรุณากำหนดรหัสผ่านเพื่อเข้ารหัสข้อมูลสำรอง QR Code:';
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
    const plainJson = JSON.stringify(backup);
    const encryptFn = (typeof MoneyApp !== 'undefined' && MoneyApp.encryptVaultData) || window.encryptVaultData;
    if (!encryptFn) throw new Error('Encryption module not loaded');
    const encryptedVaultJson = await encryptFn(plainJson, passphrase);

    const chunkFn = (typeof MoneyApp !== 'undefined' && MoneyApp.chunkPayload) || window.chunkPayload;
    const transferId = `tx_${Math.random().toString(36).slice(2, 8)}`;
    qrExportChunks = chunkFn
      ? chunkFn(encryptedVaultJson, 180, transferId)
      : [{ c: 1, t: 1, d: encryptedVaultJson, id: transferId }];
    qrExportIndex = 0;

    renderQrExportFrame(0);

    const modal = document.getElementById('qrExportModal');
    if (modal) modal.style.display = 'flex';
  } catch (err) {
    MoneyApp.toast((isEn ? 'Failed to prepare QR export: ' : 'เตรียมส่งออก QR ไม่สำเร็จ: ') + err.message, {
      type: 'error',
    });
  }
}

function closeQrExportModal() {
  if (qrAutoPlayTimer) {
    clearInterval(qrAutoPlayTimer);
    qrAutoPlayTimer = null;
  }
  const btnAuto = document.getElementById('btn-qr-autoplay');
  const t = translations[getLang()] || translations.th;
  if (btnAuto) {
    btnAuto.innerHTML = `<span id="lbl-qr-btn-autoplay">${t.qrBtnAutoPlay}</span>`;
  }
  const modal = document.getElementById('qrExportModal');
  if (modal) modal.style.display = 'none';
}

function renderQrExportFrame(idx) {
  if (!qrExportChunks || qrExportChunks.length === 0) return;
  let targetIdx = idx;
  if (targetIdx < 0) targetIdx = 0;
  if (targetIdx >= qrExportChunks.length) targetIdx = qrExportChunks.length - 1;
  qrExportIndex = targetIdx;

  const chunk = qrExportChunks[targetIdx];
  const chunkJson = JSON.stringify(chunk);
  const genSvgFn = (typeof MoneyApp !== 'undefined' && MoneyApp.generateQrSvg) || window.generateQrSvg;
  const container = document.getElementById('qrExportSvgContainer');
  if (container && genSvgFn) {
    container.innerHTML = genSvgFn(chunkJson, { size: 240, margin: 2 });
  }

  const counterEl = document.getElementById('qrExportCounter');
  if (counterEl) {
    counterEl.textContent = `${targetIdx + 1} / ${qrExportChunks.length}`;
  }
  const fillEl = document.getElementById('qrExportProgressFill');
  if (fillEl) {
    fillEl.style.width = `${((targetIdx + 1) / qrExportChunks.length) * 100}%`;
  }
}

function nextQrExportFrame() {
  if (!qrExportChunks.length) return;
  const nextIdx = (qrExportIndex + 1) % qrExportChunks.length;
  renderQrExportFrame(nextIdx);
}

function prevQrExportFrame() {
  if (!qrExportChunks.length) return;
  const prevIdx = (qrExportIndex - 1 + qrExportChunks.length) % qrExportChunks.length;
  renderQrExportFrame(prevIdx);
}

function toggleQrExportAutoPlay() {
  const btnAuto = document.getElementById('btn-qr-autoplay');
  const t = translations[getLang()] || translations.th;
  if (qrAutoPlayTimer) {
    clearInterval(qrAutoPlayTimer);
    qrAutoPlayTimer = null;
    if (btnAuto) btnAuto.innerHTML = `<span id="lbl-qr-btn-autoplay">${t.qrBtnAutoPlay}</span>`;
  } else {
    qrAutoPlayTimer = setInterval(() => {
      nextQrExportFrame();
    }, 1600);
    if (btnAuto) btnAuto.innerHTML = `<span id="lbl-qr-btn-autoplay">${t.qrBtnPause}</span>`;
  }
}

function copyQrCurrentChunk() {
  if (!qrExportChunks?.[qrExportIndex]) return;
  const chunkJson = JSON.stringify(qrExportChunks[qrExportIndex]);
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(chunkJson).then(() => {
      const isEn = getLang() === 'en';
      MoneyApp.toast(isEn ? 'Copied QR slice JSON to clipboard!' : 'คัดลอกโค้ดชิ้นส่วนลง Clipboard แล้ว!', {
        type: 'success',
      });
    });
  }
}

let qrCameraFacing = 'environment';
let qrTorchEnabled = false;

async function initQrCamera() {
  const video = document.getElementById('qrScanVideo');
  const fallback = document.getElementById('qrCameraFallbackNotice');
  const btnSwitch = document.getElementById('btn-qr-switch-camera');
  const btnTorch = document.getElementById('btn-qr-torch');

  if (qrScanInterval) {
    clearInterval(qrScanInterval);
    qrScanInterval = null;
  }
  if (qrScanStream) {
    qrScanStream.getTracks().forEach((track) => {
      track.stop();
    });
    qrScanStream = null;
  }
  qrTorchEnabled = false;
  if (btnTorch) {
    btnTorch.style.background = 'var(--panel-2)';
    btnTorch.style.color = 'var(--ink)';
  }

  if (
    typeof navigator !== 'undefined' &&
    navigator.mediaDevices &&
    typeof navigator.mediaDevices.getUserMedia === 'function' &&
    typeof window.BarcodeDetector !== 'undefined'
  ) {
    try {
      if (fallback) fallback.style.display = 'none';
      if (video) video.style.display = 'block';
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: qrCameraFacing },
      });
      qrScanStream = stream;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      if (btnSwitch) btnSwitch.style.display = 'inline-block';

      const track = stream.getVideoTracks()[0];
      const caps = track?.getCapabilities ? track.getCapabilities() : null;
      if (btnTorch) {
        btnTorch.style.display = caps?.torch ? 'inline-block' : 'none';
      }

      startBarcodeScannerLoop(video);
    } catch (_err) {
      if (fallback) fallback.style.display = 'block';
      if (video) video.style.display = 'none';
      if (btnSwitch) btnSwitch.style.display = 'none';
      if (btnTorch) btnTorch.style.display = 'none';
    }
  } else {
    if (fallback) fallback.style.display = 'block';
    if (video) video.style.display = 'none';
    if (btnSwitch) btnSwitch.style.display = 'none';
    if (btnTorch) btnTorch.style.display = 'none';
  }
}

async function openQrImportModal() {
  qrImportedChunks = {};
  qrImportExpectedTotal = 0;
  qrImportSessionId = null;
  updateQrImportUI();

  const modal = document.getElementById('qrImportModal');
  if (modal) modal.style.display = 'flex';

  await initQrCamera();
}

function closeQrImportModal() {
  if (qrScanInterval) {
    clearInterval(qrScanInterval);
    qrScanInterval = null;
  }
  if (qrScanStream) {
    qrScanStream.getTracks().forEach((track) => {
      track.stop();
    });
    qrScanStream = null;
  }
  qrTorchEnabled = false;
  const btnTorch = document.getElementById('btn-qr-torch');
  if (btnTorch) {
    btnTorch.style.display = 'none';
    btnTorch.style.background = 'var(--panel-2)';
    btnTorch.style.color = 'var(--ink)';
  }
  const btnSwitch = document.getElementById('btn-qr-switch-camera');
  if (btnSwitch) btnSwitch.style.display = 'none';

  const modal = document.getElementById('qrImportModal');
  if (modal) modal.style.display = 'none';
}

async function toggleQrCameraFacing() {
  qrCameraFacing = qrCameraFacing === 'environment' ? 'user' : 'environment';
  await initQrCamera();
}

async function toggleQrCameraTorch() {
  const track = qrScanStream?.getVideoTracks?.()[0];
  if (!track) return;
  try {
    qrTorchEnabled = !qrTorchEnabled;
    await track.applyConstraints({
      advanced: [{ torch: qrTorchEnabled }],
    });
    const btnTorch = document.getElementById('btn-qr-torch');
    if (btnTorch) {
      btnTorch.style.background = qrTorchEnabled ? '#f59e0b' : 'var(--panel-2)';
      btnTorch.style.color = qrTorchEnabled ? '#000000' : 'var(--ink)';
    }
  } catch (_e) {}
}

async function handleQrImageUpload(input) {
  if (!input?.files || input.files.length === 0) return;
  const file = input.files[0];
  input.value = '';
  const isEn = getLang() === 'en';
  try {
    const detector =
      MoneyApp.createBarcodeDetector?.() ||
      (typeof window.BarcodeDetector !== 'undefined' ? new window.BarcodeDetector({ formats: ['qr_code'] }) : null);
    if (!detector) {
      MoneyApp.toast(
        isEn ? 'BarcodeDetector API is not supported on this browser.' : 'เบราว์เซอร์ไม่รองรับระบบตรวจจับ Barcode / QR',
        { type: 'warn' },
      );
      return;
    }
    const bitmap = await createImageBitmap(file);
    const barcodes = await detector.detect(bitmap);
    if (barcodes && barcodes.length > 0) {
      let captured = false;
      for (const code of barcodes) {
        if (code.rawValue) {
          const ok = handleScannedChunkString(code.rawValue);
          if (ok) captured = true;
        }
      }
      if (captured) {
        if (MoneyApp.playScanFeedbackChime) {
          MoneyApp.playScanFeedbackChime({ frequency: 1046, duration: 0.1 });
        }
      } else {
        MoneyApp.toast(
          isEn ? 'Detected QR code does not contain a valid sync chunk.' : 'ตรวจพบ QR Code แต่ข้อมูลไม่ใช่ชิ้นส่วนซิงค์ของแอป',
          { type: 'warn' },
        );
      }
    } else {
      MoneyApp.toast(t.qrImageDecodeError || (isEn ? 'No QR code detected in this image.' : 'ไม่พบ QR Code ในรูปภาพนี้'), {
        type: 'warn',
      });
    }
  } catch (err) {
    console.error('QR image decode failed:', err);
    MoneyApp.toast(isEn ? 'Failed to process image file.' : 'ไม่สามารถอ่านไฟล์รูปภาพได้', { type: 'error' });
  }
}

function startBarcodeScannerLoop(video) {
  if (typeof window.BarcodeDetector === 'undefined') return;
  const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
  qrScanInterval = setInterval(async () => {
    if (!video || video.readyState < 2) return;
    try {
      const barcodes = await detector.detect(video);
      if (barcodes && barcodes.length > 0) {
        for (const code of barcodes) {
          if (code.rawValue) {
            handleScannedChunkString(code.rawValue);
          }
        }
      }
    } catch (_e) {}
  }, 300);
}

function handleScannedChunkString(rawStr) {
  try {
    const chunk = typeof rawStr === 'string' ? JSON.parse(rawStr) : rawStr;
    if (!chunk || typeof chunk !== 'object' || !chunk.c || !chunk.t || !chunk.d) {
      return false;
    }

    if (chunk.id) {
      if (qrImportSessionId && qrImportSessionId !== chunk.id) {
        qrImportedChunks = {};
      }
      qrImportSessionId = chunk.id;
    }

    qrImportExpectedTotal = chunk.t;
    qrImportedChunks[chunk.c] = chunk;
    updateQrImportUI();

    // Trigger visual, audio, and haptic feedback
    const overlay = document.getElementById('qrCameraOverlay');
    if (overlay) {
      overlay.style.borderColor = '#10b981';
      setTimeout(() => {
        if (overlay) overlay.style.borderColor = '#4FA894';
      }, 250);
    }
    if (typeof MoneyApp !== 'undefined' && MoneyApp.playScanFeedbackChime) {
      MoneyApp.playScanFeedbackChime({ frequency: 880, duration: 0.08 });
    }
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(50);
      } catch (_v) {}
    }

    const assembleFn = (typeof MoneyApp !== 'undefined' && MoneyApp.assembleChunks) || window.assembleChunks;
    const chunkList = Object.values(qrImportedChunks);
    const res = assembleFn
      ? assembleFn(chunkList)
      : { complete: chunkList.length === chunk.t, payload: chunkList.map((c) => c.d).join('') };

    if (res.complete && res.payload) {
      finalizeQrImport(res.payload);
      return true;
    }
    return true;
  } catch (_e) {
    return false;
  }
}

function updateQrImportUI() {
  const isEn = getLang() === 'en';
  const progressText = document.getElementById('qrImportProgressText');
  const progressBar = document.getElementById('qrImportProgressBar');
  const notice = document.getElementById('qrImportMissingNotice');

  const receivedCount = Object.keys(qrImportedChunks).length;
  const total = qrImportExpectedTotal || 0;

  if (progressText) {
    progressText.textContent = `${receivedCount} / ${total} ${isEn ? 'slices' : 'ชิ้นส่วน'}`;
  }
  if (progressBar) {
    const pct = total > 0 ? (receivedCount / total) * 100 : 0;
    progressBar.style.width = `${pct}%`;
  }
  if (notice) {
    if (total === 0) {
      notice.textContent = isEn ? 'Waiting for first QR slice...' : 'รอสแกนชิ้นส่วนแรก...';
    } else if (receivedCount < total) {
      const missing = [];
      for (let i = 1; i <= total; i++) {
        if (!qrImportedChunks[i]) missing.push(i);
      }
      notice.textContent = isEn ? `Missing slices: [${missing.join(', ')}]` : `ชิ้นส่วนที่ยังขาด: [${missing.join(', ')}]`;
    } else {
      notice.textContent = isEn ? '✓ All slices received! Decrypting...' : '✓ ได้รับชิ้นส่วนครบถ้วน! กำลังเตรียมถอดรหัส...';
    }
  }
}

function processManualQrChunk() {
  const input = document.getElementById('qrManualChunkInput');
  if (!input) return;
  const str = input.value.trim();
  const isEn = getLang() === 'en';
  if (!str) {
    MoneyApp.toast(isEn ? 'Please paste chunk JSON string.' : 'กรุณาวางโค้ด JSON ชิ้นส่วน', { type: 'warn' });
    return;
  }
  const ok = handleScannedChunkString(str);
  if (ok) {
    input.value = '';
    MoneyApp.toast(isEn ? '✓ Chunk recorded!' : '✓ บันทึกชิ้นส่วนเรียบร้อย!', { type: 'success' });
  } else {
    MoneyApp.toast(isEn ? 'Invalid chunk JSON format.' : 'รูปแบบโค้ด JSON ชิ้นส่วนไม่ถูกต้อง', { type: 'error' });
  }
}

async function finalizeQrImport(payloadCiphertext) {
  closeQrImportModal();
  const isEn = getLang() === 'en';
  const passPrompt = isEn
    ? 'All slices received! Enter passphrase to decrypt:'
    : 'ได้รับข้อมูลครบทุกชิ้นแล้ว! กรุณากรอกรหัสผ่านเพื่อถอดรหัส:';
  const passphrase = await MoneyApp.prompt({ message: passPrompt, inputType: 'password' });
  if (!passphrase) {
    MoneyApp.toast(isEn ? 'Import cancelled: Passphrase required.' : 'ยกเลิกการนำเข้า: จำเป็นต้องระบุรหัสผ่าน', {
      type: 'warn',
    });
    return;
  }

  try {
    const decryptFn = (typeof MoneyApp !== 'undefined' && MoneyApp.decryptVaultData) || window.decryptVaultData;
    if (!decryptFn) throw new Error('Decryption module not loaded');
    const plainJson = await decryptFn(payloadCiphertext, passphrase);
    const backup = JSON.parse(plainJson);

    if (!backup || typeof backup !== 'object' || !backup.data) {
      throw new Error('Invalid restored backup structure');
    }

    const allowedPrefixes = ['moneySuperapp.', 'remainingMoneyCalculator.', 'rebalanceCalculator.'];
    let restoredKeys = 0;
    Object.keys(backup.data).forEach((key) => {
      if (allowedPrefixes.some((p) => key.startsWith(p)) && typeof backup.data[key] === 'string') {
        localStorage.setItem(key, backup.data[key]);
        restoredKeys++;
      }
    });

    MoneyApp.toast(
      isEn
        ? `✓ Restored ${restoredKeys} items via Offline QR Sync successfully!`
        : `✓ กู้คืนข้อมูลสำเร็จ (${restoredKeys} รายการ) ผ่าน Offline QR Sync เรียบร้อยแล้ว!`,
      { type: 'success' },
    );
    reloadFrame();
    closeSettingsModal();
  } catch (err) {
    MoneyApp.toast(
      isEn
        ? `❌ Decryption failed: Incorrect passphrase or corrupted QR data (${err.message})`
        : `❌ ถอดรหัสไม่สำเร็จ: รหัสผ่านไม่ถูกต้อง หรือข้อมูล QR เสียหาย (${err.message})`,
      { type: 'error' },
    );
  }
}

window.openQrExportModal = openQrExportModal;
window.closeQrExportModal = closeQrExportModal;
window.renderQrExportFrame = renderQrExportFrame;
window.nextQrExportFrame = nextQrExportFrame;
window.prevQrExportFrame = prevQrExportFrame;
window.toggleQrExportAutoPlay = toggleQrExportAutoPlay;
window.copyQrCurrentChunk = copyQrCurrentChunk;
window.openQrImportModal = openQrImportModal;
window.closeQrImportModal = closeQrImportModal;
window.processManualQrChunk = processManualQrChunk;
window.toggleQrCameraFacing = toggleQrCameraFacing;
window.toggleQrCameraTorch = toggleQrCameraTorch;
window.handleQrImageUpload = handleQrImageUpload;
window.handleScannedChunkString = handleScannedChunkString;
window.handleScannedChunkString = handleScannedChunkString;

// --- Phase 70: Biometric / PIN App Lock & Session Privacy Guard Subsystem ---
const APP_LOCK_STORAGE_KEY = 'moneySuperapp.appLock.v1';
let appLockConfig = {
  enabled: false,
  salt: '',
  pinHash: '',
  timeout: 300, // seconds (5 min default)
  biometricEnabled: false,
  biometricCredId: null,
};
let isAppLocked = false;
let currentEnteredPin = '';
let appLockFailedAttempts = 0;
let appLockLockoutUntil = 0;
let appLastActivityTimestamp = Date.now();
let appInactivityInterval = null;

function loadAppLockConfig() {
  try {
    const raw = localStorage.getItem(APP_LOCK_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appLockConfig = Object.assign(appLockConfig, parsed);
    }
  } catch (_e) {}
}

function saveAppLockConfig() {
  try {
    localStorage.setItem(APP_LOCK_STORAGE_KEY, JSON.stringify(appLockConfig));
  } catch (_e) {}
  updateAppLockSettingsUI();
}

function updateAppLockSettingsUI() {
  const chk = document.getElementById('chkAppLockEnabled');
  const panel = document.getElementById('appLockConfigPanel');
  const selTimeout = document.getElementById('selAutoLockTimeout');
  const bioRow = document.getElementById('biometricEnrollRow');
  const bioBtn = document.getElementById('lbl-btn-biometric-status');
  const t = translations[getLang()] || translations.th;

  if (chk) chk.checked = Boolean(appLockConfig.enabled);
  if (panel) panel.style.display = appLockConfig.enabled ? 'flex' : 'none';
  if (selTimeout) selTimeout.value = String(appLockConfig.timeout);

  if (bioRow && typeof window !== 'undefined' && window.PublicKeyCredential) {
    bioRow.style.display = 'flex';
    if (bioBtn) {
      bioBtn.textContent = appLockConfig.biometricEnabled ? t.btnBiometricStatusOn : t.btnBiometricStatusOff;
    }
  }
}

async function toggleAppLockSetting(enable) {
  const isEn = getLang() === 'en';
  if (enable) {
    const pin = await MoneyApp.prompt({
      message: isEn ? 'Create a 6-digit PIN to lock your app:' : 'กรุณากำหนดรหัส PIN 6 หลักเพื่อล็อกแอป:',
      inputType: 'password',
      inputMode: 'numeric',
    });
    if (!pin || pin.trim().length < 4) {
      MoneyApp.toast(isEn ? 'PIN must be at least 4 digits.' : 'รหัส PIN ต้องมีความยาวอย่างน้อย 4 หลัก', { type: 'warn' });
      const chk = document.getElementById('chkAppLockEnabled');
      if (chk) chk.checked = false;
      return;
    }
    const confirmPin = await MoneyApp.prompt({
      message: isEn ? 'Confirm your PIN:' : 'ยืนยันรหัส PIN อีกครั้ง:',
      inputType: 'password',
      inputMode: 'numeric',
    });
    if (pin !== confirmPin) {
      MoneyApp.toast(isEn ? 'PINs do not match.' : 'รหัส PIN ไม่ตรงกัน', { type: 'error' });
      const chk = document.getElementById('chkAppLockEnabled');
      if (chk) chk.checked = false;
      return;
    }

    const saltFn = (typeof MoneyApp !== 'undefined' && MoneyApp.generateSalt) || window.generateSalt;
    const hashFn = (typeof MoneyApp !== 'undefined' && MoneyApp.hashPin) || window.hashPin;
    const salt = saltFn ? saltFn(16) : 'default_salt';
    const hash = hashFn ? await hashFn(pin, salt) : pin;

    appLockConfig.enabled = true;
    appLockConfig.salt = salt;
    appLockConfig.pinHash = hash;
    saveAppLockConfig();
    MoneyApp.toast(isEn ? '✓ App Lock enabled successfully!' : '✓ เปิดใช้งานการล็อกแอปเรียบร้อยแล้ว!', {
      type: 'success',
    });
  } else {
    const isConfirmed = await MoneyApp.confirm({
      message: isEn
        ? 'Disable App Lock? Anyone with access to this device will be able to view your data.'
        : 'ต้องการปิดการล็อกแอปหรือไม่? ทุกคนที่ใช้อุปกรณ์นี้จะสามารถดูข้อมูลได้',
      tone: 'danger',
    });
    if (!isConfirmed) {
      updateAppLockSettingsUI();
      return;
    }
    appLockConfig.enabled = false;
    saveAppLockConfig();
    unlockApp();
  }
}

async function promptChangePin() {
  const isEn = getLang() === 'en';
  const currentPin = await MoneyApp.prompt({
    message: isEn ? 'Enter current PIN:' : 'กรุณากรอกรหัส PIN ปัจจุบัน:',
    inputType: 'password',
    inputMode: 'numeric',
  });
  if (!currentPin) return;

  const verifyFn = (typeof MoneyApp !== 'undefined' && MoneyApp.verifyPin) || window.verifyPin;
  const isMatch = verifyFn ? await verifyFn(currentPin, appLockConfig.salt, appLockConfig.pinHash) : false;
  if (!isMatch) {
    MoneyApp.toast(isEn ? 'Incorrect PIN.' : 'รหัส PIN ไม่ถูกต้อง', { type: 'error' });
    return;
  }

  const newPin = await MoneyApp.prompt({
    message: isEn ? 'Enter new 6-digit PIN:' : 'กรุณากรอกรหัส PIN 6 หลักใหม่:',
    inputType: 'password',
    inputMode: 'numeric',
  });
  if (!newPin || newPin.trim().length < 4) {
    MoneyApp.toast(isEn ? 'PIN must be at least 4 digits.' : 'รหัส PIN ต้องมีความยาวอย่างน้อย 4 หลัก', { type: 'warn' });
    return;
  }
  const confirmPin = await MoneyApp.prompt({
    message: isEn ? 'Confirm new PIN:' : 'ยืนยันรหัส PIN ใหม่อีกครั้ง:',
    inputType: 'password',
    inputMode: 'numeric',
  });
  if (newPin !== confirmPin) {
    MoneyApp.toast(isEn ? 'PINs do not match.' : 'รหัส PIN ไม่ตรงกัน', { type: 'error' });
    return;
  }

  const saltFn = (typeof MoneyApp !== 'undefined' && MoneyApp.generateSalt) || window.generateSalt;
  const hashFn = (typeof MoneyApp !== 'undefined' && MoneyApp.hashPin) || window.hashPin;
  const salt = saltFn ? saltFn(16) : 'default_salt';
  const hash = hashFn ? await hashFn(newPin, salt) : newPin;

  appLockConfig.salt = salt;
  appLockConfig.pinHash = hash;
  saveAppLockConfig();
  MoneyApp.toast(isEn ? '✓ PIN changed successfully!' : '✓ เปลี่ยนรหัส PIN เรียบร้อยแล้ว!', { type: 'success' });
}

function updateAutoLockTimeout(val) {
  appLockConfig.timeout = parseInt(val, 10);
  saveAppLockConfig();
}

async function toggleBiometricsEnrollment() {
  const isEn = getLang() === 'en';
  if (!window.PublicKeyCredential) {
    MoneyApp.toast(
      isEn ? 'Biometrics (WebAuthn) is not supported in this browser.' : 'เบราว์เซอร์นี้ไม่รองรับการสแกนลายนิ้วมือ/ใบหน้า',
      { type: 'warn' },
    );
    return;
  }

  if (appLockConfig.biometricEnabled) {
    appLockConfig.biometricEnabled = false;
    appLockConfig.biometricCredId = null;
    saveAppLockConfig();
    MoneyApp.toast(isEn ? 'Biometrics disabled.' : 'ปิดการใช้งาน Biometrics แล้ว', { type: 'info' });
    return;
  }

  try {
    const challenge = new Uint8Array(32);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(challenge);
    const userId = new Uint8Array(16);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(userId);

    const credential = await navigator.credentials.create({
      publicKey: {
        challenge: challenge,
        rp: { name: 'Money Superapp' },
        user: {
          id: userId,
          name: 'user@moneysuperapp.local',
          displayName: 'Money Superapp Owner',
        },
        pubKeyCredParams: [
          { alg: -7, type: 'public-key' },
          { alg: -257, type: 'public-key' },
        ],
        authenticatorSelection: { userVerification: 'preferred' },
        timeout: 60000,
      },
    });

    if (credential?.id) {
      appLockConfig.biometricEnabled = true;
      appLockConfig.biometricCredId = credential.id;
      saveAppLockConfig();
      MoneyApp.toast(isEn ? '✓ Biometrics enrolled successfully!' : '✓ ลงทะเบียน Biometrics เรียบร้อยแล้ว!', {
        type: 'success',
      });
    }
  } catch (err) {
    console.warn('WebAuthn enrollment error:', err);
    MoneyApp.toast(
      (isEn ? 'Biometrics setup cancelled or failed: ' : 'การลงทะเบียน Biometrics ล้มเหลวหรือถูกยกเลิก: ') + err.message,
      { type: 'error' },
    );
  }
}

function lockAppNow() {
  if (!appLockConfig.enabled) {
    MoneyApp.toast(getLang() === 'en' ? 'App Lock is not enabled.' : 'ยังไม่ได้เปิดใช้งานการล็อกแอป', { type: 'warn' });
    return;
  }
  closeSettingsModal();
  isAppLocked = true;
  currentEnteredPin = '';
  refreshPinDots();
  const notice = document.getElementById('pinErrorNotice');
  if (notice) notice.textContent = '';

  const overlay = document.getElementById('appLockOverlay');
  if (overlay) overlay.style.display = 'flex';

  const bioBtn = document.getElementById('btnBiometricUnlock');
  if (bioBtn) {
    bioBtn.style.display = appLockConfig.biometricEnabled ? 'inline-flex' : 'none';
  }
}

function unlockApp() {
  isAppLocked = false;
  currentEnteredPin = '';
  appLockFailedAttempts = 0;
  appLastActivityTimestamp = Date.now();
  const overlay = document.getElementById('appLockOverlay');
  if (overlay) overlay.style.display = 'none';
}

function refreshPinDots() {
  for (let i = 0; i < 6; i++) {
    const dot = document.getElementById(`pindot-${i}`);
    if (dot) {
      if (i < currentEnteredPin.length) {
        dot.style.background = '#2F8B76';
        dot.style.borderColor = '#2F8B76';
      } else {
        dot.style.background = 'transparent';
        dot.style.borderColor = '#2F8B76';
      }
    }
  }
}

function enterPinDigit(digit) {
  if (Date.now() < appLockLockoutUntil) {
    const waitSec = Math.ceil((appLockLockoutUntil - Date.now()) / 1000);
    const notice = document.getElementById('pinErrorNotice');
    if (notice) {
      notice.textContent = getLang() === 'en' ? `Locked out. Try again in ${waitSec}s.` : `กรุณารออีก ${waitSec} วินาที`;
    }
    return;
  }

  if (currentEnteredPin.length < 6) {
    currentEnteredPin += String(digit);
    refreshPinDots();
  }

  if (currentEnteredPin.length === 6) {
    verifyEnteredPin(currentEnteredPin);
  }
}

function clearPinInput() {
  currentEnteredPin = '';
  refreshPinDots();
  const notice = document.getElementById('pinErrorNotice');
  if (notice) notice.textContent = '';
}

function deletePinDigit() {
  if (currentEnteredPin.length > 0) {
    currentEnteredPin = currentEnteredPin.slice(0, -1);
    refreshPinDots();
  }
}

async function verifyEnteredPin(pin) {
  const verifyFn = (typeof MoneyApp !== 'undefined' && MoneyApp.verifyPin) || window.verifyPin;
  const isMatch = verifyFn ? await verifyFn(pin, appLockConfig.salt, appLockConfig.pinHash) : false;

  if (isMatch) {
    unlockApp();
  } else {
    appLockFailedAttempts++;
    const notice = document.getElementById('pinErrorNotice');
    if (appLockFailedAttempts >= 5) {
      appLockLockoutUntil = Date.now() + 30000;
      if (notice) {
        notice.textContent =
          getLang() === 'en' ? 'Too many failed attempts. Locked for 30s.' : 'ใส่รหัสผิดเกิน 5 ครั้ง ระงับการลอง 30 วินาที';
      }
    } else {
      const remaining = 5 - appLockFailedAttempts;
      if (notice) {
        notice.textContent =
          getLang() === 'en'
            ? `Incorrect PIN (${remaining} attempts left)`
            : `รหัส PIN ไม่ถูกต้อง (เหลืออีก ${remaining} ครั้ง)`;
      }
    }
    currentEnteredPin = '';
    setTimeout(() => {
      refreshPinDots();
    }, 200);
  }
}

async function triggerBiometricUnlock() {
  if (!appLockConfig.biometricEnabled) return;
  const isEn = getLang() === 'en';
  try {
    const challenge = new Uint8Array(32);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(challenge);
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge: challenge,
        timeout: 60000,
        userVerification: 'preferred',
      },
    });
    if (assertion) {
      unlockApp();
    }
  } catch (_err) {
    const notice = document.getElementById('pinErrorNotice');
    if (notice) {
      notice.textContent = isEn ? 'Biometric verification failed.' : 'การสแกนไม่สำเร็จ กรุณาใช้รหัส PIN';
    }
  }
}

function initAppLockGuard() {
  loadAppLockConfig();
  updateAppLockSettingsUI();

  if (appLockConfig.enabled) {
    lockAppNow();
  }

  window.addEventListener('keydown', (e) => {
    if (!isAppLocked) return;
    if (e.key >= '0' && e.key <= '9') {
      enterPinDigit(e.key);
    } else if (e.key === 'Backspace') {
      deletePinDigit();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
      clearPinInput();
    }
  });

  const recordActivity = () => {
    appLastActivityTimestamp = Date.now();
  };
  window.addEventListener('pointerdown', recordActivity, { passive: true });
  window.addEventListener('keydown', recordActivity, { passive: true });
  window.addEventListener('touchstart', recordActivity, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!appLockConfig.enabled || isAppLocked) return;
    if (document.visibilityState === 'hidden') {
      if (appLockConfig.timeout === 0) {
        lockAppNow();
      }
    } else if (document.visibilityState === 'visible') {
      if (appLockConfig.timeout > 0) {
        const elapsedSec = (Date.now() - appLastActivityTimestamp) / 1000;
        if (elapsedSec >= appLockConfig.timeout) {
          lockAppNow();
        }
      }
    }
  });

  if (appInactivityInterval) clearInterval(appInactivityInterval);
  appInactivityInterval = setInterval(() => {
    if (!appLockConfig.enabled || isAppLocked) return;
    if (appLockConfig.timeout > 0) {
      const elapsedSec = (Date.now() - appLastActivityTimestamp) / 1000;
      if (elapsedSec >= appLockConfig.timeout) {
        lockAppNow();
      }
    }
  }, 10000);
}

window.toggleAppLockSetting = toggleAppLockSetting;
window.promptChangePin = promptChangePin;
window.updateAutoLockTimeout = updateAutoLockTimeout;
window.toggleBiometricsEnrollment = toggleBiometricsEnrollment;
window.lockAppNow = lockAppNow;
window.unlockApp = unlockApp;
window.enterPinDigit = enterPinDigit;
window.clearPinInput = clearPinInput;
window.deletePinDigit = deletePinDigit;
window.triggerBiometricUnlock = triggerBiometricUnlock;
window.initAppLockGuard = initAppLockGuard;
window.updateAppLockSettingsUI = updateAppLockSettingsUI;
