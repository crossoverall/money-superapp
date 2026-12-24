/**
 * Money Superapp - Shared Core Utilities
 * Lightweight, zero-dependency helper functions shared across all tools.
 * 100% offline & client-side compatible (file:// and http(s)://).
 */

((global) => {
  var LANG = (() => {
    try {
      return (typeof localStorage !== 'undefined' && localStorage.getItem('moneySuperapp.lang')) || 'th';
    } catch (_e) {
      return 'th';
    }
  })();

  var THEME = (() => {
    try {
      return (typeof localStorage !== 'undefined' && localStorage.getItem('moneySuperapp.theme')) || 'light';
    } catch (_e) {
      return 'light';
    }
  })();

  var unit = LANG === 'en' ? 'THB' : 'บาท';

  function initTheme() {
    if (typeof document !== 'undefined' && document.documentElement) {
      try {
        LANG = (typeof localStorage !== 'undefined' && localStorage.getItem('moneySuperapp.lang')) || 'th';
        THEME = (typeof localStorage !== 'undefined' && localStorage.getItem('moneySuperapp.theme')) || 'light';
        unit = LANG === 'en' ? 'THB' : 'บาท';
      } catch (_e) {}
      document.documentElement.lang = LANG;
      document.documentElement.dataset.theme = THEME;
      if (global.MoneyApp?.I18n) {
        global.MoneyApp.I18n.setLanguage(LANG);
        global.MoneyApp.I18n.applyLocalization(document, LANG);
      }
    }
  }

  /**
   * Origin-locked cross-frame messaging helper (Track 3 — v2.8.2).
   * Uses strict `window.location.origin` on http(s): and falls back to '*' only on file:// / null origin.
   */
  const EventBus = {
    getTargetOrigin: () => {
      if (typeof window !== 'undefined' && window.location) {
        const proto = window.location.protocol;
        const origin = window.location.origin;
        if ((proto === 'http:' || proto === 'https:') && origin && origin !== 'null') {
          return origin;
        }
      }
      return '*';
    },
    isTrustedOrigin: (origin) => {
      const expected = EventBus.getTargetOrigin();
      if (expected === '*') return true;
      return origin === expected;
    },
    postToParent: (payload) => {
      try {
        if (typeof window !== 'undefined' && window.parent && window.parent !== window) {
          window.parent.postMessage(payload, EventBus.getTargetOrigin());
          return true;
        }
      } catch (_err) {}
      return false;
    },
    postToFrame: (iframeOrWin, payload) => {
      try {
        const targetWin = iframeOrWin?.contentWindow || iframeOrWin;
        if (targetWin && typeof targetWin.postMessage === 'function') {
          targetWin.postMessage(payload, EventBus.getTargetOrigin());
          return true;
        }
      } catch (_err) {}
      return false;
    },
    onMessage: (handler) => {
      if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') {
        return () => {};
      }
      const wrapped = (e) => {
        if (!EventBus.isTrustedOrigin(e?.origin)) return;
        handler(e);
      };
      window.addEventListener('message', wrapped);
      return () => {
        if (typeof window.removeEventListener === 'function') {
          window.removeEventListener('message', wrapped);
        }
      };
    },
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('message', (e) => {
      if (!EventBus.isTrustedOrigin(e?.origin)) return;
      if (e.data && e.data.type === 'THEME_CHANGE' && e.data.theme) {
        THEME = e.data.theme;
        try {
          if (typeof localStorage !== 'undefined') localStorage.setItem('moneySuperapp.theme', THEME);
        } catch (_e) {}
        if (document.documentElement) {
          document.documentElement.dataset.theme = THEME;
        }
      }
      if (e.data && e.data.type === 'LANG_CHANGE' && e.data.lang) {
        LANG = e.data.lang;
        unit = LANG === 'en' ? 'THB' : 'บาท';
        try {
          if (typeof localStorage !== 'undefined') localStorage.setItem('moneySuperapp.lang', LANG);
        } catch (_e) {}
        if (document.documentElement) {
          document.documentElement.lang = LANG;
        }
        if (global.MoneyApp?.I18n) {
          global.MoneyApp.I18n.setLanguage(LANG);
          global.MoneyApp.I18n.applyLocalization(document, LANG);
        }
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'moneySuperapp.theme' && e.newValue) {
        THEME = e.newValue;
        if (document.documentElement) {
          document.documentElement.dataset.theme = THEME;
        }
      }
      if (e.key === 'moneySuperapp.lang' && e.newValue) {
        LANG = e.newValue;
        unit = LANG === 'en' ? 'THB' : 'บาท';
        if (document.documentElement) {
          document.documentElement.lang = LANG;
        }
        if (global.MoneyApp?.I18n) {
          global.MoneyApp.I18n.setLanguage(LANG);
          global.MoneyApp.I18n.applyLocalization(document, LANG);
        }
      }
    });
  }

  function formatMoney(amount, decimals) {
    var dec = typeof decimals === 'number' ? decimals : 0;
    var num = Number(amount) || 0;
    return num.toLocaleString(LANG === 'en' ? 'en-US' : 'th-TH', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    });
  }

  function parseNum(val) {
    if (typeof val === 'number') return Number.isNaN(val) ? 0 : val;
    if (!val) return 0;
    var clean = String(val).replace(/,/g, '').trim();
    return parseFloat(clean) || 0;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(
      /[&<>"']/g,
      (m) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[m],
    );
  }

  function escapeAttr(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function rawHTML(str) {
    return { __isSafeHTML: true, value: String(str == null ? '' : str) };
  }

  function safeHTML(strings, ...values) {
    let result = '';
    const len = strings.length;
    for (let i = 0; i < len; i++) {
      result += strings[i];
      if (i < values.length) {
        const val = values[i];
        if (val === null || val === undefined) {
          continue;
        }
        if (typeof val === 'number' || typeof val === 'boolean') {
          result += String(val);
        } else if (val && val.__isSafeHTML === true) {
          result += val.value;
        } else if (Array.isArray(val)) {
          result += val
            .map((item) => {
              if (item === null || item === undefined) return '';
              if (typeof item === 'number' || typeof item === 'boolean') return String(item);
              if (item && item.__isSafeHTML === true) return item.value;
              return escapeHtml(String(item));
            })
            .join('');
        } else {
          result += escapeHtml(String(val));
        }
      }
    }
    return result;
  }
  safeHTML.raw = rawHTML;

  function initShortcutForwarding() {
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('keydown', (e) => {
        if (e.altKey && e.key >= '1' && e.key <= '7') {
          try {
            EventBus.postToParent({ action: 'shortcutKey', key: e.key });
          } catch (_err) {}
        }
      });
    }
  }

  function safeJsonParse(key, fallback) {
    if (typeof localStorage === 'undefined') return fallback;
    var raw;
    var parsed;
    try {
      raw = localStorage.getItem(key);
      if (!raw) return fallback;
      parsed = JSON.parse(raw);
      return parsed != null ? parsed : fallback;
    } catch (_e) {
      console.warn('[MoneySuperapp] Corrupted localStorage key:', key);
      return fallback;
    }
  }

  function createUndoManager(options) {
    var opts = options || {};
    var maxDepth = opts.maxDepth || 15;
    var onUndo = opts.onUndo || (() => {});
    var stack = [];

    function push(state) {
      if (state == null) return;
      var clone;
      try {
        clone = JSON.parse(JSON.stringify(state));
        stack.push(clone);
        if (stack.length > maxDepth) {
          stack.shift();
        }
      } catch (_e) {}
    }

    function undo() {
      if (stack.length === 0) return null;
      var previous = stack.pop();
      try {
        onUndo(previous);
      } catch (_e) {}
      return previous;
    }

    function canUndo() {
      return stack.length > 0;
    }

    function size() {
      return stack.length;
    }

    function clear() {
      stack = [];
    }

    if (opts.enableShortcuts && typeof window !== 'undefined') {
      window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
          const tag = e.target?.tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA') return;
          if (canUndo()) {
            e.preventDefault();
            undo();
          }
        }
      });
    }

    return {
      push: push,
      undo: undo,
      canUndo: canUndo,
      size: size,
      clear: clear,
    };
  }

  function detectSwipeGesture(params) {
    if (!params) return null;
    var startX = params.startX;
    var startY = params.startY;
    var endX = params.endX;
    var endY = params.endY;
    var startTime = params.startTime || 0;
    var endTime = params.endTime || 0;
    var minDistance = params.minDistance || 60;
    var maxPerpendicular = params.maxPerpendicular || 50;
    var maxDuration = params.maxDuration || 550;

    if (typeof startX !== 'number' || typeof endX !== 'number') return null;
    if (typeof startY !== 'number' || typeof endY !== 'number') return null;

    var duration = endTime - startTime;
    if (duration > maxDuration) return null;

    var deltaX = endX - startX;
    var deltaY = endY - startY;
    var absX = Math.abs(deltaX);
    var absY = Math.abs(deltaY);

    if (absX < minDistance) return null;
    if (absY > maxPerpendicular) return null;
    if (absX / (absY + 1) < 1.7) return null;

    return {
      direction: deltaX < 0 ? 'next' : 'prev',
      deltaX: deltaX,
      deltaY: deltaY,
      duration: duration,
    };
  }

  function isInteractiveElement(target) {
    if (!target?.closest) return false;
    return Boolean(
      target.closest(
        'input, textarea, select, button, [contenteditable="true"], .no-swipe, [role="slider"], [role="scrollbar"]',
      ),
    );
  }

  function initTouchSwipeNavigation() {
    if (typeof window === 'undefined' || !window.addEventListener) return;
    var touchStartX = 0;
    var touchStartY = 0;
    var touchStartTime = 0;
    var isIgnored = false;

    window.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches?.length !== 1) {
          isIgnored = true;
          return;
        }
        isIgnored = isInteractiveElement(e.target);
        if (isIgnored) return;

        var touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        touchStartTime = Date.now();
      },
      { passive: true },
    );

    window.addEventListener(
      'touchend',
      (e) => {
        if (isIgnored || !e.changedTouches?.length) return;
        var touch = e.changedTouches[0];
        var swipe = detectSwipeGesture({
          startX: touchStartX,
          startY: touchStartY,
          endX: touch.clientX,
          endY: touch.clientY,
          startTime: touchStartTime,
          endTime: Date.now(),
        });
        if (swipe) {
          try {
            EventBus.postToParent({ action: 'swipeTab', direction: swipe.direction });
          } catch (_err) {}
        }
      },
      { passive: true },
    );
  }

  function formatBytes(bytes) {
    if (bytes == null || Number.isNaN(bytes) || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = Math.floor(Math.log(bytes) / Math.log(1024));
    i = Math.min(units.length - 1, Math.max(0, i));
    const val = bytes / 1024 ** i;
    return `${val < 10 && i > 0 ? val.toFixed(1) : Math.round(val)} ${units[i]}`;
  }

  function partitionSnapshots(snapshots, maxMonths, referenceDate) {
    const months = typeof maxMonths === 'number' ? maxMonths : 12;
    const ref = referenceDate instanceof Date ? referenceDate : new Date();
    if (!Array.isArray(snapshots) || snapshots.length <= 3) {
      return {
        active: snapshots || [],
        toArchive: [],
        cutoffDate: null,
      };
    }

    const cutoff = new Date(ref.getFullYear(), ref.getMonth() - months, 1);
    const y = cutoff.getFullYear();
    const m = String(cutoff.getMonth() + 1).padStart(2, '0');
    const d = String(cutoff.getDate()).padStart(2, '0');
    const cutoffStr = `${y}-${m}-${d}`;

    const sorted = snapshots.slice().sort((a, b) => new Date(a.date) - new Date(b.date));
    const active = [];
    const toArchive = [];

    for (let i = 0; i < sorted.length; i++) {
      const s = sorted[i];
      if (s.date < cutoffStr) {
        toArchive.push(s);
      } else {
        active.push(s);
      }
    }

    while (active.length < 3 && toArchive.length > 0) {
      active.unshift(toArchive.pop());
    }

    return {
      active: active,
      toArchive: toArchive,
      cutoffDate: cutoffStr,
    };
  }

  function createIndexedDBAdapter(options) {
    const opts = options || {};
    const dbName = opts.dbName || 'moneySuperapp_idb';
    const storeName = opts.storeName || 'keyvalue';
    const version = opts.version || 1;
    const customIDB =
      opts.indexedDB || (typeof window !== 'undefined' && 'indexedDB' in window ? window.indexedDB : null);
    const fallbackMemory = {};
    let dbPromise = null;

    function openDB() {
      if (dbPromise) return dbPromise;
      if (!customIDB) {
        return Promise.resolve(null);
      }
      dbPromise = new Promise((resolve) => {
        try {
          const req = customIDB.open(dbName, version);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(storeName)) {
              db.createObjectStore(storeName);
            }
          };
          req.onsuccess = (e) => resolve(e.target.result);
          req.onerror = () => resolve(null);
        } catch (_e) {
          resolve(null);
        }
      });
      return dbPromise;
    }

    function get(key) {
      return openDB().then((db) => {
        if (!db) {
          return Object.hasOwn(fallbackMemory, key) ? fallbackMemory[key] : null;
        }
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const req = store.get(key);
            req.onsuccess = () => resolve(req.result != null ? req.result : null);
            req.onerror = () => resolve(null);
          } catch (_e) {
            resolve(null);
          }
        });
      });
    }

    function set(key, value) {
      return openDB().then((db) => {
        fallbackMemory[key] = value;
        if (!db) {
          return Promise.resolve(true);
        }
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const req = store.put(value, key);
            req.onsuccess = () => resolve(true);
            req.onerror = () => resolve(false);
          } catch (_e) {
            resolve(false);
          }
        });
      });
    }

    function del(key) {
      return openDB().then((db) => {
        delete fallbackMemory[key];
        if (!db) {
          return Promise.resolve(true);
        }
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const req = store.delete(key);
            req.onsuccess = () => resolve(true);
            req.onerror = () => resolve(false);
          } catch (_e) {
            resolve(false);
          }
        });
      });
    }

    function keys() {
      return openDB().then((db) => {
        if (!db) {
          return Promise.resolve(Object.keys(fallbackMemory));
        }
        return new Promise((resolve) => {
          try {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            if (store.getAllKeys) {
              const req = store.getAllKeys();
              req.onsuccess = () => resolve(req.result || []);
              req.onerror = () => resolve(Object.keys(fallbackMemory));
            } else {
              resolve(Object.keys(fallbackMemory));
            }
          } catch (_e) {
            resolve(Object.keys(fallbackMemory));
          }
        });
      });
    }

    function estimate() {
      if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.estimate) {
        return navigator.storage
          .estimate()
          .then((est) => {
            const usage = est.usage || 0;
            const quota = est.quota || 0;
            const pct = quota > 0 ? parseFloat(((usage / quota) * 100).toFixed(2)) : 0;
            return {
              supported: true,
              usage: usage,
              quota: quota,
              usagePct: pct,
              formattedUsage: formatBytes(usage),
              formattedQuota: formatBytes(quota),
            };
          })
          .catch(() => fallbackEstimate());
      }
      return Promise.resolve(fallbackEstimate());
    }

    function fallbackEstimate() {
      let bytes = 0;
      try {
        if (typeof localStorage !== 'undefined') {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            const v = localStorage.getItem(k);
            bytes += (k ? k.length : 0) + (v ? v.length : 0);
          }
        }
      } catch (_e) {}
      const approxBytes = bytes * 2;
      const defaultQuota = 5 * 1024 * 1024;
      return {
        supported: false,
        usage: approxBytes,
        quota: defaultQuota,
        usagePct: parseFloat(((approxBytes / defaultQuota) * 100).toFixed(2)),
        formattedUsage: formatBytes(approxBytes),
        formattedQuota: '5.0 MB (localStorage limit)',
      };
    }

    return {
      get: get,
      set: set,
      delete: del,
      keys: keys,
      estimate: estimate,
      formatBytes: formatBytes,
      isSupported: Boolean(customIDB),
    };
  }

  var idbStorage = createIndexedDBAdapter();
  var Storage =
    global?.MoneyApp?.Storage ||
    (typeof createStorageDB === 'function'
      ? createStorageDB()
      : typeof global?.createStorageDB === 'function'
        ? global.createStorageDB()
        : idbStorage);

  var _ext = global?.MoneyApp || {};

  var encryptVaultData =
    _ext.encryptVaultData ||
    ((plainText, passphrase) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.encryptVaultData === 'function' &&
        global.MoneyApp.encryptVaultData !== encryptVaultData
      ) {
        return global.MoneyApp.encryptVaultData(plainText, passphrase);
      }
    });

  var decryptVaultData =
    _ext.decryptVaultData ||
    ((vaultPayloadOrString, passphrase) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.decryptVaultData === 'function' &&
        global.MoneyApp.decryptVaultData !== decryptVaultData
      ) {
        return global.MoneyApp.decryptVaultData(vaultPayloadOrString, passphrase);
      }
    });

  var generateSalt =
    _ext.generateSalt ||
    ((byteLength) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.generateSalt === 'function' &&
        global.MoneyApp.generateSalt !== generateSalt
      ) {
        return global.MoneyApp.generateSalt(byteLength);
      }
    });

  var hashPin =
    _ext.hashPin ||
    ((pin, salt) => {
      if (global.MoneyApp && typeof global.MoneyApp.hashPin === 'function' && global.MoneyApp.hashPin !== hashPin) {
        return global.MoneyApp.hashPin(pin, salt);
      }
    });

  var verifyPin =
    _ext.verifyPin ||
    ((pin, salt, expectedHash) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.verifyPin === 'function' &&
        global.MoneyApp.verifyPin !== verifyPin
      ) {
        return global.MoneyApp.verifyPin(pin, salt, expectedHash);
      }
    });

  var formatAppLockTimeout =
    _ext.formatAppLockTimeout ||
    ((seconds, lang) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.formatAppLockTimeout === 'function' &&
        global.MoneyApp.formatAppLockTimeout !== formatAppLockTimeout
      ) {
        return global.MoneyApp.formatAppLockTimeout(seconds, lang);
      }
    });

  var TAX_DEADLINE_MILESTONES = _ext.TAX_DEADLINE_MILESTONES || [];
  var calculateThaiTaxDeadlines =
    _ext.calculateThaiTaxDeadlines ||
    ((refDate) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiTaxDeadlines === 'function' &&
        global.MoneyApp.calculateThaiTaxDeadlines !== calculateThaiTaxDeadlines
      ) {
        return global.MoneyApp.calculateThaiTaxDeadlines(refDate);
      }
    });

  var calculateInsuranceAdequacy =
    _ext.calculateInsuranceAdequacy ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateInsuranceAdequacy === 'function' &&
        global.MoneyApp.calculateInsuranceAdequacy !== calculateInsuranceAdequacy
      ) {
        return global.MoneyApp.calculateInsuranceAdequacy(params);
      }
    });

  var calculateThaiGoldMetrics =
    _ext.calculateThaiGoldMetrics ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiGoldMetrics === 'function' &&
        global.MoneyApp.calculateThaiGoldMetrics !== calculateThaiGoldMetrics
      ) {
        return global.MoneyApp.calculateThaiGoldMetrics(params);
      }
    });

  /**
   * Calculates Thai Inheritance Tax (พ.ร.บ. ภาษีการรับมรดก พ.ศ. 2558)
   * and Annual Gift Tax (ประมวลรัษฎากร มาตรา 42(26)-(28) & 48(6)).
   */
  var calculateThaiInheritanceAndGiftTax =
    _ext.calculateThaiInheritanceAndGiftTax ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiInheritanceAndGiftTax === 'function' &&
        global.MoneyApp.calculateThaiInheritanceAndGiftTax !== calculateThaiInheritanceAndGiftTax
      ) {
        return global.MoneyApp.calculateThaiInheritanceAndGiftTax(params);
      }
    });

  /**
   * Calculates Retirement 3-Bucket Cash Flow Allocation and Drawdown Schedule
   */
  var calculateRetirementThreeBuckets =
    _ext.calculateRetirementThreeBuckets ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateRetirementThreeBuckets === 'function' &&
        global.MoneyApp.calculateRetirementThreeBuckets !== calculateRetirementThreeBuckets
      ) {
        return global.MoneyApp.calculateRetirementThreeBuckets(params);
      }
    });

  var THAI_PIT_TAX_BRACKETS = _ext.THAI_PIT_TAX_BRACKETS || [
    { limit: 150000, rate: 0 },
    { limit: 150000, rate: 0.05 },
    { limit: 200000, rate: 0.1 },
    { limit: 250000, rate: 0.15 },
    { limit: 250000, rate: 0.2 },
    { limit: 1000000, rate: 0.25 },
    { limit: 3000000, rate: 0.3 },
    { limit: Infinity, rate: 0.35 },
  ];

  var THAI_PIT_TIERS = _ext.THAI_PIT_TIERS || [
    { min: 0, max: 150000, rate: 0 },
    { min: 150000, max: 300000, rate: 0.05 },
    { min: 300000, max: 500000, rate: 0.1 },
    { min: 500000, max: 750000, rate: 0.15 },
    { min: 750000, max: 1000000, rate: 0.2 },
    { min: 1000000, max: 2000000, rate: 0.25 },
    { min: 2000000, max: 5000000, rate: 0.3 },
    { min: 5000000, max: Infinity, rate: 0.35 },
  ];

  var computeThaiPitTax =
    _ext.computeThaiPitTax ||
    ((netIncome) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.computeThaiPitTax === 'function' &&
        global.MoneyApp.computeThaiPitTax !== computeThaiPitTax
      ) {
        return global.MoneyApp.computeThaiPitTax(netIncome);
      }
      var remaining = Math.max(0, parseNum(netIncome));
      var totalTax = 0;
      var i;
      var b;
      var taxable;
      for (i = 0; i < THAI_PIT_TAX_BRACKETS.length; i++) {
        if (remaining <= 0) break;
        b = THAI_PIT_TAX_BRACKETS[i];
        taxable = Math.min(remaining, b.limit);
        totalTax += taxable * b.rate;
        remaining -= taxable;
      }
      return Math.round(totalTax);
    });

  var calculateTaxBracketStepDown =
    _ext.calculateTaxBracketStepDown ||
    ((netTaxableIncome) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateTaxBracketStepDown === 'function' &&
        global.MoneyApp.calculateTaxBracketStepDown !== calculateTaxBracketStepDown
      ) {
        return global.MoneyApp.calculateTaxBracketStepDown(netTaxableIncome);
      }
    });

  var calculateThaiDividendTaxCredit =
    _ext.calculateThaiDividendTaxCredit ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiDividendTaxCredit === 'function' &&
        global.MoneyApp.calculateThaiDividendTaxCredit !== calculateThaiDividendTaxCredit
      ) {
        return global.MoneyApp.calculateThaiDividendTaxCredit(params);
      }
    });

  /**
   * Calculates Thai Land and Building Tax (ภาษีที่ดินและสิ่งปลูกสร้าง พ.ร.บ. 2562)
   */
  var calculateThaiLandAndBuildingTax =
    _ext.calculateThaiLandAndBuildingTax ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiLandAndBuildingTax === 'function' &&
        global.MoneyApp.calculateThaiLandAndBuildingTax !== calculateThaiLandAndBuildingTax
      ) {
        return global.MoneyApp.calculateThaiLandAndBuildingTax(params);
      }
    });

  /**
   * Auto-detects and parses Thai Mobile Banking CSV Statements (KBank, SCB, Krungthai, KKP, etc.)
   */
  var detectAndParseThaiBankStatement =
    _ext.detectAndParseThaiBankStatement ||
    ((csvText, fileName) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.detectAndParseThaiBankStatement === 'function' &&
        global.MoneyApp.detectAndParseThaiBankStatement !== detectAndParseThaiBankStatement
      ) {
        return global.MoneyApp.detectAndParseThaiBankStatement(csvText, fileName);
      }
    });

  var calculateForeignRepatriationTax =
    _ext.calculateForeignRepatriationTax ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateForeignRepatriationTax === 'function' &&
        global.MoneyApp.calculateForeignRepatriationTax !== calculateForeignRepatriationTax
      ) {
        return global.MoneyApp.calculateForeignRepatriationTax(params);
      }
    });

  /**
   * Target Date Fund (TDF) Glidepath Allocation Engine (Roadmap Phase 64)
   */
  var calculateTargetDateGlidepath =
    _ext.calculateTargetDateGlidepath ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateTargetDateGlidepath === 'function' &&
        global.MoneyApp.calculateTargetDateGlidepath !== calculateTargetDateGlidepath
      ) {
        return global.MoneyApp.calculateTargetDateGlidepath(params);
      }
    });

  function calculateReorderLayout(orderList, idToMove, direction) {
    if (!Array.isArray(orderList)) return [];
    const list = orderList.slice();
    const idx = list.indexOf(idToMove);
    if (idx === -1) return list;
    if (direction === 'up' && idx > 0) {
      const prev = list[idx - 1];
      list[idx - 1] = list[idx];
      list[idx] = prev;
    } else if (direction === 'down' && idx < list.length - 1) {
      const next = list[idx + 1];
      list[idx + 1] = list[idx];
      list[idx] = next;
    }
    return list;
  }

  function initCardLayoutManager(options) {
    if (typeof document === 'undefined' || !options || !options.storageKey) return null;
    const container =
      typeof options.container === 'string'
        ? document.querySelector(options.container)
        : options.container || document.querySelector('.content') || document.body;
    if (!container) return null;

    const cardSelector = options.cardSelector || '.reorder-card, .card[id], .panel[id]';
    const storageKey = options.storageKey;
    const onReorder = typeof options.onReorder === 'function' ? options.onReorder : null;
    const onToggle = typeof options.onToggle === 'function' ? options.onToggle : null;

    function getStorageData() {
      let data = { order: [], collapsed: {} };
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            data = {
              order: Array.isArray(parsed.order) ? parsed.order : [],
              collapsed: parsed.collapsed && typeof parsed.collapsed === 'object' ? parsed.collapsed : {},
            };
          }
        }
      } catch (_e) {}
      if (Array.isArray(options.defaultCollapsed)) {
        options.defaultCollapsed.forEach((id) => {
          if (data.collapsed[id] === undefined) {
            data.collapsed[id] = true;
          }
        });
      }
      return data;
    }

    function saveStorageData(data) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(data));
      } catch (_e) {}
    }

    function getCardId(el) {
      return el.getAttribute('data-card-id') || el.id;
    }

    function getCards() {
      const all = Array.prototype.slice.call(container.querySelectorAll(cardSelector));
      return all.filter((el) => {
        return (el.id || el.getAttribute('data-card-id')) && el.parentNode === container;
      });
    }

    function getCardHeader(card) {
      return (
        card.querySelector('.card-header, .panel-header, .panel-title, [data-card-header]') || card.firstElementChild
      );
    }

    function getCardBodies(card) {
      const explicit = Array.prototype.slice.call(card.querySelectorAll('.card-body, .panel-body, [data-card-body]'));
      if (explicit.length > 0) return explicit;

      const cardId = getCardId(card);
      const namedBody =
        document.getElementById(`${cardId}Body`) ||
        document.getElementById(`${cardId.replace(/^panel/, '').toLowerCase()}PanelBody`) ||
        card.querySelector('[id$="Body"], [id$="PanelBody"]');
      if (namedBody && (namedBody.parentNode === card || namedBody.closest('.reorder-card') === card)) {
        return [namedBody];
      }

      const header = getCardHeader(card);
      const bodies = [];
      for (let i = 0; i < card.children.length; i++) {
        const child = card.children[i];
        if (child !== header && !child.classList.contains('card-reorder-controls')) {
          bodies.push(child);
        }
      }
      return bodies;
    }

    function updateControlStates() {
      const currentCards = getCards();
      const data = getStorageData();
      const order = [];

      currentCards.forEach((card, index) => {
        const id = getCardId(card);
        order.push(id);
        const upBtn = card.querySelector('.btn-card-up');
        const downBtn = card.querySelector('.btn-card-down');
        const toggleBtn = card.querySelector('.btn-card-toggle');
        if (upBtn) upBtn.disabled = index === 0;
        if (downBtn) downBtn.disabled = index === currentCards.length - 1;

        const isCollapsed = Boolean(data.collapsed[id]);
        if (toggleBtn) {
          toggleBtn.textContent = isCollapsed ? '▼' : '▲';
          toggleBtn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
        }
        const bodies = getCardBodies(card);
        bodies.forEach((body) => {
          if (isCollapsed) {
            body.classList.add('card-collapsed-hidden');
          } else {
            body.classList.remove('card-collapsed-hidden');
          }
        });
      });

      updateToolbarButtonStates();
      return order;
    }

    function areAllCollapsed() {
      const currentCards = getCards();
      if (currentCards.length === 0) return false;
      const data = getStorageData();
      return currentCards.every((c) => Boolean(data.collapsed[getCardId(c)]));
    }

    function areAllExpanded() {
      const currentCards = getCards();
      if (currentCards.length === 0) return false;
      const data = getStorageData();
      return currentCards.every((c) => !data.collapsed[getCardId(c)]);
    }

    function collapseAll() {
      const currentCards = getCards();
      const data = getStorageData();
      currentCards.forEach((c) => {
        data.collapsed[getCardId(c)] = true;
      });
      saveStorageData(data);
      updateControlStates();
      if (onToggle) {
        currentCards.forEach((c) => {
          onToggle(getCardId(c), true);
        });
      }
    }

    function expandAll() {
      const currentCards = getCards();
      const data = getStorageData();
      currentCards.forEach((c) => {
        data.collapsed[getCardId(c)] = false;
      });
      saveStorageData(data);
      updateControlStates();
      if (onToggle) {
        currentCards.forEach((c) => {
          onToggle(getCardId(c), false);
        });
      }
    }

    function toggleAll() {
      if (areAllCollapsed()) {
        expandAll();
      } else {
        collapseAll();
      }
    }

    function resetLayout() {
      try {
        localStorage.removeItem(storageKey);
      } catch (_e) {}
      if (typeof window !== 'undefined') window.location.reload();
    }

    function getToolbarElement() {
      if (options.toolbarContainer) {
        return typeof options.toolbarContainer === 'string'
          ? document.querySelector(options.toolbarContainer)
          : options.toolbarContainer;
      }
      return (
        container.querySelector('#cardLayoutToolbar, .card-layout-toolbar') ||
        document.getElementById('cardLayoutToolbar') ||
        document.querySelector('.card-layout-toolbar')
      );
    }

    function updateToolbarButtonStates(tbEl) {
      const tb = tbEl || getToolbarElement();
      if (!tb) return;
      const foldBtn = tb.querySelector('.btn-fold-all');
      const expandBtn = tb.querySelector('.btn-expand-all');
      if (foldBtn) foldBtn.disabled = areAllCollapsed();
      if (expandBtn) expandBtn.disabled = areAllExpanded();
    }

    function renderToolbar() {
      const tb = getToolbarElement();
      if (!tb) return;

      tb.classList.add('card-layout-toolbar');
      tb.innerHTML = '';

      const isEn = typeof LANG !== 'undefined' && LANG === 'en';

      const foldBtn = document.createElement('button');
      foldBtn.type = 'button';
      foldBtn.className = 'btn-card-toolbar btn-fold-all';
      foldBtn.id = 'btnFoldAllCards';
      foldBtn.title = isEn ? 'Fold all cards' : 'พับการ์ดทั้งหมด';
      foldBtn.setAttribute('aria-label', foldBtn.title);
      foldBtn.innerHTML = `▼ <span>${isEn ? 'Fold All' : 'พับทั้งหมด'}</span>`;
      foldBtn.onclick = (e) => {
        e.preventDefault();
        collapseAll();
      };

      const expandBtn = document.createElement('button');
      expandBtn.type = 'button';
      expandBtn.className = 'btn-card-toolbar btn-expand-all';
      expandBtn.id = 'btnExpandAllCards';
      expandBtn.title = isEn ? 'Expand all cards' : 'ขยายการ์ดทั้งหมด';
      expandBtn.setAttribute('aria-label', expandBtn.title);
      expandBtn.innerHTML = `▲ <span>${isEn ? 'Expand All' : 'ขยายทั้งหมด'}</span>`;
      expandBtn.onclick = (e) => {
        e.preventDefault();
        expandAll();
      };

      const resetBtn = document.createElement('button');
      resetBtn.type = 'button';
      resetBtn.className = 'btn-card-toolbar btn-reset-layout';
      resetBtn.id = 'btnResetCardsLayout';
      resetBtn.title = isEn ? 'Reset card order and state' : 'รีเซ็ตลำดับการ์ดและสถานะ';
      resetBtn.setAttribute('aria-label', resetBtn.title);
      resetBtn.innerHTML = `↺ <span>${isEn ? 'Reset' : 'รีเซ็ตลำดับ'}</span>`;
      resetBtn.onclick = (e) => {
        e.preventDefault();
        resetLayout();
      };

      tb.appendChild(foldBtn);
      tb.appendChild(expandBtn);
      tb.appendChild(resetBtn);
      updateToolbarButtonStates(tb);
    }

    function moveCard(cardEl, direction) {
      const currentCards = getCards();
      const idx = currentCards.indexOf(cardEl);
      if (idx === -1) return;

      if (direction === 'up' && idx > 0) {
        const prevCard = currentCards[idx - 1];
        container.insertBefore(cardEl, prevCard);
      } else if (direction === 'down' && idx < currentCards.length - 1) {
        const nextCard = currentCards[idx + 1];
        container.insertBefore(cardEl, nextCard.nextSibling);
      }

      const newOrder = updateControlStates();
      const data = getStorageData();
      data.order = newOrder;
      saveStorageData(data);
      if (onReorder) onReorder(newOrder);
    }

    function toggleCard(cardEl) {
      const id = getCardId(cardEl);
      const data = getStorageData();
      const isNowCollapsed = !data.collapsed[id];
      data.collapsed[id] = isNowCollapsed;
      saveStorageData(data);
      updateControlStates();
      if (onToggle) onToggle(id, isNowCollapsed);
    }

    // Apply saved order on initialization
    const initialData = getStorageData();
    const initialCards = getCards();
    if (initialData.order && initialData.order.length > 0) {
      const cardMap = {};
      initialCards.forEach((c) => {
        cardMap[getCardId(c)] = c;
      });
      initialData.order.forEach((id) => {
        if (cardMap[id]) {
          container.appendChild(cardMap[id]);
        }
      });
      initialCards.forEach((c) => {
        if (initialData.order.indexOf(getCardId(c)) === -1) {
          container.appendChild(c);
        }
      });
    } else if (Array.isArray(options.defaultOrder) && options.defaultOrder.length > 0) {
      const cardMap = {};
      initialCards.forEach((c) => {
        cardMap[getCardId(c)] = c;
      });
      options.defaultOrder.forEach((id) => {
        if (cardMap[id]) {
          container.appendChild(cardMap[id]);
        }
      });
      initialCards.forEach((c) => {
        if (options.defaultOrder.indexOf(getCardId(c)) === -1) {
          container.appendChild(c);
        }
      });
    }

    // Attach control clusters
    const currentCards = getCards();
    currentCards.forEach((card) => {
      card.classList.add('reorder-card');
      const cluster = card.querySelector('.card-reorder-controls');
      if (!cluster) {
        const newCluster = document.createElement('div');
        newCluster.className = 'card-reorder-controls';
        newCluster.setAttribute('role', 'group');
        newCluster.setAttribute('aria-label', 'Card order and toggle actions');

        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'btn-card-ctrl btn-card-up';
        upBtn.title = LANG === 'en' ? 'Move Up' : 'เลื่อนขึ้น';
        upBtn.setAttribute('aria-label', upBtn.title);
        upBtn.textContent = '↑';
        upBtn.onclick = (e) => {
          e.stopPropagation();
          moveCard(card, 'up');
        };

        const downBtn = document.createElement('button');
        downBtn.type = 'button';
        downBtn.className = 'btn-card-ctrl btn-card-down';
        downBtn.title = LANG === 'en' ? 'Move Down' : 'เลื่อนลง';
        downBtn.setAttribute('aria-label', downBtn.title);
        downBtn.textContent = '↓';
        downBtn.onclick = (e) => {
          e.stopPropagation();
          moveCard(card, 'down');
        };

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'btn-card-ctrl btn-card-toggle';
        toggleBtn.title = LANG === 'en' ? 'Fold / Expand' : 'ย่อ / ขยาย';
        toggleBtn.setAttribute('aria-label', toggleBtn.title);
        toggleBtn.textContent = '▲';
        toggleBtn.onclick = (e) => {
          e.stopPropagation();
          toggleCard(card);
        };

        newCluster.appendChild(upBtn);
        newCluster.appendChild(downBtn);
        newCluster.appendChild(toggleBtn);

        const header = getCardHeader(card);
        if (header) {
          if (typeof window !== 'undefined' && window.getComputedStyle) {
            const disp = window.getComputedStyle(header).display;
            if (disp.indexOf('flex') === -1) {
              header.style.display = 'flex';
              header.style.justifyContent = 'space-between';
              header.style.alignItems = 'center';
            }
          }
          header.appendChild(newCluster);
        } else {
          card.insertBefore(newCluster, card.firstChild);
        }
      } else {
        const upBtn2 = cluster.querySelector('.btn-card-up');
        const downBtn2 = cluster.querySelector('.btn-card-down');
        const toggleBtn2 = cluster.querySelector('.btn-card-toggle');
        if (upBtn2) {
          upBtn2.onclick = (e) => {
            e.stopPropagation();
            moveCard(card, 'up');
          };
        }
        if (downBtn2) {
          downBtn2.onclick = (e) => {
            e.stopPropagation();
            moveCard(card, 'down');
          };
        }
        if (toggleBtn2) {
          toggleBtn2.onclick = (e) => {
            e.stopPropagation();
            toggleCard(card);
          };
        }
      }
    });

    updateControlStates();
    renderToolbar();

    return {
      getOrder: () => getCards().map(getCardId),
      moveCard: (id, direction) => {
        const card = getCards().find((c) => getCardId(c) === id);
        if (card) moveCard(card, direction);
      },
      toggleCard: (id) => {
        const card = getCards().find((c) => getCardId(c) === id);
        if (card) toggleCard(card);
      },
      collapseAll: collapseAll,
      expandAll: expandAll,
      toggleAll: toggleAll,
      areAllCollapsed: areAllCollapsed,
      areAllExpanded: areAllExpanded,
      resetLayout: resetLayout,
      reset: resetLayout,
      updateToolbar: renderToolbar,
    };
  }

  /**
   * Phase 65: Synthesizes high-level cross-domain financial metrics into an
   * Executive Dossier data structure across Net Worth, Runway, Investments,
   * Debts, Insurance, and Taxes.
   */
  function generateExecutiveDossier(params) {
    var p = params || {};
    var dash = p.dashboardState || {};
    var port = p.portfolioState || {};
    var debt = p.debtState || {};
    var tax = p.taxBaseState || {};
    var slips = p.slipsState || {};
    var rem = p.remainingState || {};
    var ins = p.insuranceState || {};
    var ret3b = p.retire3bState || {};
    var glide = p.glidepathState || {};
    var isMasked = Boolean(p.isMasked);

    // 1. Executive Summary & Net Worth
    var netWorth = typeof dash.netWorth === 'number' ? dash.netWorth : (dash.assets || 0) - (dash.debts || 0);
    var grossAssets = typeof dash.assets === 'number' ? dash.assets : netWorth + (dash.debts || 0);
    var totalDebts = typeof dash.debts === 'number' ? dash.debts : debt.totalDebt || 0;
    if (grossAssets < netWorth + totalDebts) {
      grossAssets = Math.max(0, netWorth + totalDebts);
    }
    var solvencyRatioPct =
      grossAssets > 0
        ? Math.min(100, Math.max(0, Math.round((netWorth / grossAssets) * 1000) / 10))
        : totalDebts === 0
          ? 100
          : 0;

    var monthlyIncome = rem.monthlyIncome || slips.monthlySalary || 0;
    var monthlyExpense = rem.monthlyExpense || dash.monthlyExpenses || 0;
    var monthlySavings = rem.monthlySavings || dash.monthlySavings || Math.max(0, monthlyIncome - monthlyExpense);
    var emergencyFunds = dash.emergencyFund || rem.emergencyFund || 0;
    var runwayMonths =
      typeof dash.runway === 'number'
        ? dash.runway
        : monthlyExpense > 0
          ? Math.round((emergencyFunds / monthlyExpense) * 10) / 10
          : 0;
    var healthScore = typeof dash.financialHealthScore === 'number' ? dash.financialHealthScore : 75;

    // 2. Pillars
    var runwayStatus = runwayMonths >= 6 ? 'healthy' : runwayMonths >= 3 ? 'caution' : 'critical';

    var portfolioValue = port.totalValue || dash.investments || 0;
    var monthlyDca = port.monthlyBudget || 0;
    var glidepathEquityPct = typeof glide.equityPct === 'number' ? glide.equityPct : 0;

    var debtPayoffMonths =
      debt.monthsToFreedom ||
      (debt.totalDebt > 0 && debt.monthlyPayment > 0 ? Math.ceil(debt.totalDebt / debt.monthlyPayment) : 0);
    var debtStrategy = debt.strategy || 'avalanche';
    var isDebtFree = totalDebts <= 0;

    var insNeed = ins.totalNeed || 0;
    var insCoverage = ins.existingCoverage || 0;
    var insGap = typeof ins.protectionGap === 'number' ? ins.protectionGap : Math.max(0, insNeed - insCoverage);
    var insAdequacyPct = insNeed > 0 ? Math.round((insCoverage / insNeed) * 100) : insCoverage > 0 ? 100 : 0;

    var assessableIncome = tax.totalIncome || slips.annualTotalIncome || 0;
    var taxDeductions = tax.totalDeductions || slips.annualDeductions || 0;
    var projectedTax = tax.netTax || slips.annualProjectedTax || 0;
    var taxWithheld = tax.withholding50Tawi || slips.annualTaxWithheld || 0;
    var taxBalance = taxWithheld - projectedTax; // > 0: refund, < 0: payable

    var b1 = ret3b.bucket1 || 0;
    var b2 = ret3b.bucket2 || 0;
    var b3 = ret3b.bucket3 || 0;
    var ssoPension = ret3b.ssoPension || 0;

    return {
      timestamp: Date.now(),
      isMasked: isMasked,
      summary: {
        netWorth: netWorth,
        grossAssets: grossAssets,
        totalDebts: totalDebts,
        solvencyRatioPct: solvencyRatioPct,
        monthlyIncome: monthlyIncome,
        monthlyExpense: monthlyExpense,
        monthlySavings: monthlySavings,
        runwayMonths: runwayMonths,
        healthScore: healthScore,
      },
      pillars: {
        runway: {
          emergencyFunds: emergencyFunds,
          monthlyExpenses: monthlyExpense,
          runwayMonths: runwayMonths,
          status: runwayStatus,
        },
        investments: {
          portfolioValue: portfolioValue,
          monthlyDca: monthlyDca,
          glidepathEquityPct: glidepathEquityPct,
        },
        debts: {
          totalDebt: totalDebts,
          monthsToFreedom: debtPayoffMonths,
          strategy: debtStrategy,
          isDebtFree: isDebtFree,
        },
        insurance: {
          totalNeed: insNeed,
          existingCoverage: insCoverage,
          protectionGap: insGap,
          adequacyPct: insAdequacyPct,
        },
        tax: {
          assessableIncome: assessableIncome,
          deductions: taxDeductions,
          projectedTax: projectedTax,
          withheld50Tawi: taxWithheld,
          refundOrPayable: taxBalance,
        },
        retirement: {
          bucket1Cash: b1,
          bucket2FixedIncome: b2,
          bucket3Equities: b3,
          monthlySsoPension: ssoPension,
        },
      },
    };
  }

  function formatMaskedAmount(amount, isMasked, currency) {
    if (isMasked) {
      return `${currency ? `${currency} ` : '฿ '}••••••`;
    }
    return formatMoney(amount) + (currency ? ` ${currency}` : '');
  }

  /**
   * Phase 80: Formats Executive Dossier into clean, shareable plain text summary
   *
   * @param {Object} dossier - Object returned by generateExecutiveDossier
   * @param {Object} [options]
   * @param {boolean} [options.isMasked=false]
   * @param {string} [options.lang='th']
   * @returns {string} Plain text formatted summary
   */
  function formatExecutiveDossierSummaryText(dossier, options) {
    if (!dossier) return '';
    options = options || {};
    var isMasked = options.isMasked !== undefined ? Boolean(options.isMasked) : Boolean(dossier.isMasked);
    var isEn = options.lang === 'en';

    var s = dossier.summary || {};
    var p = dossier.pillars || {};
    var runway = p.runway || {};
    var inv = p.investments || {};
    var debt = p.debts || {};
    var ins = p.insurance || {};
    var tax = p.tax || {};

    var fmt = (val) => {
      if (isMasked) {
        return isEn ? 'THB ••••••' : '฿ ••••••';
      }
      return formatMaskedAmount(val, false, isEn ? 'THB' : 'บาท');
    };

    var dateStr = new Date(dossier.timestamp || Date.now()).toLocaleDateString(isEn ? 'en-US' : 'th-TH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

    var debtStatusStr = debt.isDebtFree
      ? isEn
        ? 'Debt-Free 🎉'
        : 'ปลอดหนี้แล้ว 🎉'
      : isEn
        ? `Payoff in ${debt.monthsToFreedom} months`
        : `ปลอดหนี้ใน ${debt.monthsToFreedom} เดือน`;

    var taxStatusStr =
      (tax.refundOrPayable || 0) >= 0
        ? (isEn ? 'Refund: ' : 'ขอคืน: ') + fmt(tax.refundOrPayable || 0)
        : (isEn ? 'Payable: ' : 'จ่ายเพิ่ม: ') + fmt(Math.abs(tax.refundOrPayable || 0));

    var insStatusStr =
      ins.adequacyPct >= 100
        ? isEn
          ? 'Adequate (100%)'
          : 'เพียงพอ (100%)'
        : (isEn ? 'Shortfall: ' : 'ยังขาด: ') + fmt(ins.protectionGap || 0);

    var lines = [
      isEn ? '📋 Money Superapp — Executive Financial Dossier' : '📋 Money Superapp — แฟ้มสรุปการเงินฉบับผู้บริหาร',
      (isEn ? '📅 Date: ' : '📅 วันที่สรุป: ') + dateStr,
      '',
      isEn ? '💰 1. Net Worth & Liabilities' : '💰 1. ความมั่งคั่งสุทธิ & หนี้สิน',
      `   • ${isEn ? 'Net Worth: ' : 'ความมั่งคั่งสุทธิ: '}${fmt(s.netWorth || 0)}`,
      `   • ${isEn ? 'Gross Assets: ' : 'สินทรัพย์รวม: '}${fmt(s.grossAssets || 0)}`,
      `   • ${isEn ? 'Total Debts: ' : 'หนี้สินรวม: '}${fmt(s.totalDebts || 0)}`,
      `   • ${isEn ? 'Solvency: ' : 'ความมั่นคง: '}${s.solvencyRatioPct || 0}%`,
      '',
      isEn ? '🛡️ 2. Emergency Runway & Savings' : '🛡️ 2. สายป่านฉุกเฉิน & การออม',
      '   • ' +
        (isEn ? 'Runway Reserve: ' : 'เงินสำรองฉุกเฉิน: ') +
        fmt(runway.emergencyFunds || 0) +
        ' (' +
        (runway.runwayMonths || 0) +
        (isEn ? ' mos)' : ' เดือน)'),
      `   • ${isEn ? 'Monthly Savings: ' : 'เงินออม/เดือน: '}${fmt(s.monthlySavings || 0)}`,
      '',
      isEn ? '📈 3. Investment & Portfolio' : '📈 3. พอร์ตลงทุน & DCA',
      `   • ${isEn ? 'Portfolio Value: ' : 'มูลค่าพอร์ต: '}${fmt(inv.portfolioValue || 0)}`,
      `   • ${isEn ? 'Monthly DCA: ' : 'DCA/เดือน: '}${fmt(inv.monthlyDca || 0)}`,
      '',
      isEn ? '🚀 4. Debt Elimination' : '🚀 4. แผนปลดหนี้สิน',
      `   • ${isEn ? 'Strategy: ' : 'กลยุทธ์: '}${(debt.strategy || 'avalanche').toUpperCase()}`,
      `   • ${isEn ? 'Status: ' : 'สถานะ: '}${debtStatusStr}`,
      '',
      isEn ? '🛡️ 5. Life Insurance Protection' : '🛡️ 5. ความคุ้มครองประกันชีวิต',
      `   • ${isEn ? 'Current Coverage: ' : 'ทุนประกันปัจจุบัน: '}${fmt(ins.existingCoverage || 0)}`,
      `   • ${isEn ? 'Status: ' : 'สถานะ: '}${insStatusStr}`,
      '',
      isEn ? '🧾 6. Tax Forecast & Withholding' : '🧾 6. ภาษีเงินได้ & ขอคืน 50 ทวิ',
      `   • ${isEn ? 'Annual Tax: ' : 'ภาษีทั้งปี: '}${fmt(tax.projectedTax || 0)}`,
      `   • ${isEn ? 'Tax Balance: ' : 'ยอดสุทธิ: '}${taxStatusStr}`,
      '',
      isEn
        ? '🔒 100% Client-Side Private • Generated by Money Superapp'
        : '🔒 ความเป็นส่วนตัวสมบูรณ์ ข้อมูลไม่ส่งออกนอกเครื่อง • สร้างโดย Money Superapp',
    ];

    return lines.join('\n');
  }

  /**
   * Phase 80: Validates and categorizes incoming Web Share Target payloads
   *
   * @param {Object} payload - { name: string, content: string, type?: string }
   * @returns {Object} { isValid: boolean, kind: 'vault' | 'backup' | 'statement' | 'text' | 'unknown', reason?: string }
   */
  function validateShareTargetPayload(payload) {
    if (!payload || typeof payload !== 'object') {
      return { isValid: false, kind: 'unknown', reason: 'Missing payload object' };
    }
    if (typeof payload.content !== 'string' || !payload.content.trim()) {
      return { isValid: false, kind: 'unknown', reason: 'Payload content is empty' };
    }

    var fileName = (payload.name || '').toLowerCase();
    var content = payload.content.trim();
    var bankRes;
    var parsed;

    // 1. Vault check
    if (fileName.endsWith('.vault')) {
      return { isValid: true, kind: 'vault' };
    }
    try {
      parsed = JSON.parse(content);
      if (parsed && parsed.format === 'money-superapp-vault-v1') {
        return { isValid: true, kind: 'vault' };
      }
      if (parsed && (parsed.appName === 'Money Superapp' || parsed.data)) {
        return { isValid: true, kind: 'backup' };
      }
    } catch (_ignore) {}

    // 2. Bank statement check (CSV or bank-like content)
    if (fileName.endsWith('.csv') || fileName.endsWith('.txt')) {
      bankRes = detectAndParseThaiBankStatement(content, fileName);
      if (bankRes?.isBankStatement) {
        return { isValid: true, kind: 'statement', bankCode: bankRes.bankCode, bankName: bankRes.bankName };
      }
      if (content.includes(',') || content.includes('\t') || content.includes('\n')) {
        return { isValid: true, kind: 'statement', bankCode: 'generic_csv', bankName: 'CSV Statement' };
      }
    }

    // 3. Fallback text
    return { isValid: true, kind: 'text' };
  }

  /**
   * Phase 81: Estimates affordable Term Life Insurance premium to bridge protection shortfall
   *
   * @param {number} coverageGap - Protection shortfall amount in THB
   * @param {Object} [options]
   * @param {number} [options.ratePerMillion=3000] - Benchmark pure term annual premium per 1M THB (default: 3,000 THB)
   * @param {number} [options.marginalTaxRate=0] - Marginal tax bracket (%) for Section 47 tax deduction savings
   * @returns {Object} Structured premium estimate
   */
  var calculateTermLifePremiumEstimate =
    _ext.calculateTermLifePremiumEstimate ||
    ((coverageGap, options) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateTermLifePremiumEstimate === 'function' &&
        global.MoneyApp.calculateTermLifePremiumEstimate !== calculateTermLifePremiumEstimate
      ) {
        return global.MoneyApp.calculateTermLifePremiumEstimate(coverageGap, options);
      }
    });

  var calculateRetirementCeilingPool =
    _ext.calculateRetirementCeilingPool ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateRetirementCeilingPool === 'function' &&
        global.MoneyApp.calculateRetirementCeilingPool !== calculateRetirementCeilingPool
      ) {
        return global.MoneyApp.calculateRetirementCeilingPool(params);
      }
    });

  var evaluateEFilingPreFlightChecklist =
    _ext.evaluateEFilingPreFlightChecklist ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.evaluateEFilingPreFlightChecklist === 'function' &&
        global.MoneyApp.evaluateEFilingPreFlightChecklist !== evaluateEFilingPreFlightChecklist
      ) {
        return global.MoneyApp.evaluateEFilingPreFlightChecklist(params);
      }
    });

  var calculateThaiEFilingWorksheet =
    _ext.calculateThaiEFilingWorksheet ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateThaiEFilingWorksheet === 'function' &&
        global.MoneyApp.calculateThaiEFilingWorksheet !== calculateThaiEFilingWorksheet
      ) {
        return global.MoneyApp.calculateThaiEFilingWorksheet(params);
      }
    });

  /**
   * Phase 75: Client-side Debt Payoff Simulation Engine.
   */
  var simulateDebtPayoff =
    _ext.simulateDebtPayoff ||
    ((debtsList, extraMonthly, strategy, windfall) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.simulateDebtPayoff === 'function' &&
        global.MoneyApp.simulateDebtPayoff !== simulateDebtPayoff
      ) {
        return global.MoneyApp.simulateDebtPayoff(debtsList, extraMonthly, strategy, windfall);
      }
    });

  var compareDebtVelocity =
    _ext.compareDebtVelocity ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.compareDebtVelocity === 'function' &&
        global.MoneyApp.compareDebtVelocity !== compareDebtVelocity
      ) {
        return global.MoneyApp.compareDebtVelocity(params);
      }
    });

  var calculateTaxAccrualAndRefundPlan =
    _ext.calculateTaxAccrualAndRefundPlan ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateTaxAccrualAndRefundPlan === 'function' &&
        global.MoneyApp.calculateTaxAccrualAndRefundPlan !== calculateTaxAccrualAndRefundPlan
      ) {
        return global.MoneyApp.calculateTaxAccrualAndRefundPlan(params);
      }
    });

  var calculateDebtConsolidation =
    _ext.calculateDebtConsolidation ||
    ((options) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateDebtConsolidation === 'function' &&
        global.MoneyApp.calculateDebtConsolidation !== calculateDebtConsolidation
      ) {
        return global.MoneyApp.calculateDebtConsolidation(options);
      }
    });

  /**
   * Phase 67: Emergency Fund & Income Shock Stress-Tester.
   */
  var calculateIncomeShockStressTest =
    _ext.calculateIncomeShockStressTest ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateIncomeShockStressTest === 'function' &&
        global.MoneyApp.calculateIncomeShockStressTest !== calculateIncomeShockStressTest
      ) {
        return global.MoneyApp.calculateIncomeShockStressTest(params);
      }
    });

  /**
   * Phase 68: Child Education & Higher Learning Sinking Fund Planner.
   */
  var calculateChildEducationFund =
    _ext.calculateChildEducationFund ||
    ((params) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.calculateChildEducationFund === 'function' &&
        global.MoneyApp.calculateChildEducationFund !== calculateChildEducationFund
      ) {
        return global.MoneyApp.calculateChildEducationFund(params);
      }
    });

  /**
   * Phase 69: Encrypted Offline QR Code P2P Device Sync Engine.
   */
  var renderQrSvg =
    _ext.renderQrSvg ||
    _ext.generateQrSvg ||
    ((text, options) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.renderQrSvg === 'function' &&
        global.MoneyApp.renderQrSvg !== renderQrSvg
      ) {
        return global.MoneyApp.renderQrSvg(text, options);
      }
    });

  var chunkPayload =
    _ext.chunkPayload ||
    ((payload, maxChunkSize, transferId) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.chunkPayload === 'function' &&
        global.MoneyApp.chunkPayload !== chunkPayload
      ) {
        return global.MoneyApp.chunkPayload(payload, maxChunkSize, transferId);
      }
    });

  var assembleChunks =
    _ext.assembleChunks ||
    ((chunkArray) => {
      if (
        global.MoneyApp &&
        typeof global.MoneyApp.assembleChunks === 'function' &&
        global.MoneyApp.assembleChunks !== assembleChunks
      ) {
        return global.MoneyApp.assembleChunks(chunkArray);
      }
    });

  // Auto-initialize document theme, shortcuts, and swipe navigation when running in browser
  initTheme();
  initShortcutForwarding();
  initTouchSwipeNavigation();

  function requestAppBadgeUpdate(count) {
    EventBus.postToParent({ action: 'updateBadge', count: count });
  }

  function requestAppBadgeClear() {
    EventBus.postToParent({ action: 'clearBadge' });
  }

  function announce(message, priority = 'polite') {
    const text = message !== undefined && message !== null ? String(message) : '';
    const safePriority = priority === 'assertive' ? 'assertive' : 'polite';

    if (typeof document !== 'undefined' && document.body) {
      let announcer = document.getElementById('a11y-announcer');
      if (!announcer) {
        announcer = document.createElement('div');
        announcer.id = 'a11y-announcer';
        announcer.className = 'sr-only';
        announcer.setAttribute('aria-live', safePriority);
        announcer.setAttribute('aria-atomic', 'true');
        document.body.appendChild(announcer);
      } else if (announcer.getAttribute('aria-live') !== safePriority) {
        announcer.setAttribute('aria-live', safePriority);
      }

      announcer.textContent = text;
      return announcer;
    }

    return text;
  }

  function getActiveLang() {
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) {
      return document.documentElement.lang === 'en' ? 'en' : 'th';
    }
    return LANG === 'en' ? 'en' : 'th';
  }

  function inferToastType(text) {
    const t = String(text || '').trim();
    if (/^[✓✅]/.test(t)) return 'success';
    if (/^❌/.test(t) || /failed|error|invalid|ไม่สำเร็จ|ผิดพลาด|ไม่ถูกต้อง/i.test(t)) return 'error';
    if (/^⚠/.test(t)) return 'warn';
    return 'info';
  }

  function toast(message, options = {}) {
    const text = message !== undefined && message !== null ? String(message) : '';
    const opts = options && typeof options === 'object' ? options : {};
    const type = ['success', 'warn', 'error', 'info'].includes(opts.type) ? opts.type : inferToastType(text);
    const hasAction = typeof opts.onAction === 'function' && Boolean(opts.actionLabel);
    const duration = typeof opts.duration === 'number' ? opts.duration : hasAction ? 5500 : 4000;

    announce(text, type === 'error' ? 'assertive' : 'polite');

    if (typeof document === 'undefined' || !document.body) {
      return { dismiss: () => {}, message: text, type };
    }

    let container = document.getElementById('msToastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'msToastContainer';
      container.className = 'ms-toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-relevant', 'additions');
      document.body.appendChild(container);
    }

    // Keep toast stack compact (max 4 visible)
    while (container.children && container.children.length >= 4) {
      const oldest = container.firstElementChild;
      if (oldest && typeof oldest.remove === 'function') {
        oldest.remove();
      } else {
        break;
      }
    }

    const iconMap = {
      success: '✅',
      warn: '⚠️',
      error: '❌',
      info: 'ℹ️',
    };

    const el = document.createElement('div');
    el.className = `ms-toast ms-toast-${type}`;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');

    // Only prepend icon if message doesn't already start with one of the common leading emojis
    if (!/^(?:✓|✅|❌|⚠️|ℹ️|📋|🔄|📤|📥|🔐|🔒)/.test(text.trim())) {
      const iconEl = document.createElement('span');
      iconEl.className = 'ms-toast-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = iconMap[type] || 'ℹ️';
      el.appendChild(iconEl);
    }

    const bodyEl = document.createElement('div');
    bodyEl.className = 'ms-toast-body';
    bodyEl.textContent = text;
    el.appendChild(bodyEl);

    let dismissed = false;
    let timer = null;
    let remaining = duration;
    let startedAt = Date.now();

    const clearTimer = () => {
      if (timer !== null) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      clearTimer();
      el.classList.add('ms-toast-leaving');
      setTimeout(() => {
        if (typeof el.remove === 'function') el.remove();
      }, 190);
    };

    const startTimer = (ms) => {
      if (ms <= 0 || dismissed) return;
      startedAt = Date.now();
      clearTimer();
      timer = setTimeout(dismiss, ms);
    };

    if (hasAction) {
      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'ms-toast-action';
      actionBtn.textContent = String(opts.actionLabel);
      actionBtn.addEventListener('click', () => {
        try {
          opts.onAction();
        } finally {
          dismiss();
        }
      });
      el.appendChild(actionBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ms-toast-close';
    closeBtn.setAttribute('aria-label', getActiveLang() === 'en' ? 'Dismiss notification' : 'ปิดการแจ้งเตือน');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', dismiss);
    el.appendChild(closeBtn);

    el.addEventListener('mouseenter', () => {
      if (duration > 0 && timer !== null) {
        remaining = Math.max(500, remaining - (Date.now() - startedAt));
        clearTimer();
      }
    });
    el.addEventListener('mouseleave', () => {
      if (duration > 0 && !dismissed) startTimer(remaining);
    });
    el.addEventListener('focusin', () => {
      if (duration > 0 && timer !== null) {
        remaining = Math.max(500, remaining - (Date.now() - startedAt));
        clearTimer();
      }
    });
    el.addEventListener('focusout', () => {
      if (duration > 0 && !dismissed) startTimer(remaining);
    });

    container.appendChild(el);
    if (duration > 0) startTimer(duration);

    return { el, dismiss, message: text, type };
  }

  function confirmDialog(messageOrOptions) {
    if (typeof document === 'undefined' || !document.body) {
      return Promise.resolve(false);
    }

    const isEn = getActiveLang() === 'en';
    const opts =
      typeof messageOrOptions === 'string'
        ? { message: messageOrOptions }
        : messageOrOptions && typeof messageOrOptions === 'object'
          ? messageOrOptions
          : {};
    const tone = opts.tone === 'danger' ? 'danger' : 'primary';

    const existing = document.getElementById('msConfirmDialog');
    if (existing && typeof existing.remove === 'function') existing.remove();

    const prevFocus = document.activeElement;

    return new Promise((resolve) => {
      let settled = false;
      const backdrop = document.createElement('div');
      backdrop.id = 'msConfirmDialog';
      backdrop.className = 'ms-dialog-backdrop';
      backdrop.setAttribute('role', 'alertdialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'msConfirmTitle');
      backdrop.setAttribute('aria-describedby', 'msConfirmMessage');

      const box = document.createElement('div');
      box.className = 'ms-dialog-box';

      const titleEl = document.createElement('h3');
      titleEl.id = 'msConfirmTitle';
      titleEl.className = 'ms-dialog-title';
      titleEl.textContent = opts.title || (isEn ? 'Confirm Action' : 'ยืนยันการทำรายการ');

      const msgEl = document.createElement('p');
      msgEl.id = 'msConfirmMessage';
      msgEl.className = 'ms-dialog-message';
      msgEl.textContent = opts.message !== undefined && opts.message !== null ? String(opts.message) : '';

      const actions = document.createElement('div');
      actions.className = 'ms-dialog-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.id = 'msConfirmCancel';
      cancelBtn.type = 'button';
      cancelBtn.className = 'ms-dialog-btn-cancel';
      cancelBtn.textContent = opts.cancelText || (isEn ? 'Cancel' : 'ยกเลิก');

      const acceptBtn = document.createElement('button');
      acceptBtn.id = 'msConfirmAccept';
      acceptBtn.type = 'button';
      acceptBtn.className = tone === 'danger' ? 'ms-dialog-btn-danger' : 'ms-dialog-btn-confirm';
      acceptBtn.textContent = opts.confirmText || (isEn ? 'Confirm' : 'ยืนยัน');

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          finish(false);
        } else if (e.key === 'Tab') {
          const focusables = [cancelBtn, acceptBtn];
          const idx = focusables.indexOf(document.activeElement);
          if (e.shiftKey) {
            if (idx <= 0) {
              e.preventDefault();
              focusables[focusables.length - 1].focus();
            }
          } else if (idx === focusables.length - 1 || idx === -1) {
            e.preventDefault();
            focusables[0].focus();
          }
        }
      };

      const finish = (val) => {
        if (settled) return;
        settled = true;
        document.removeEventListener('keydown', onKeyDown, true);
        if (typeof backdrop.remove === 'function') backdrop.remove();
        if (prevFocus && typeof prevFocus.focus === 'function') {
          try {
            prevFocus.focus();
          } catch (_e) {}
        }
        resolve(val);
      };

      cancelBtn.addEventListener('click', () => finish(false));
      acceptBtn.addEventListener('click', () => finish(true));
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) finish(false);
      });

      actions.appendChild(cancelBtn);
      actions.appendChild(acceptBtn);
      box.appendChild(titleEl);
      box.appendChild(msgEl);
      box.appendChild(actions);
      backdrop.appendChild(box);
      document.body.appendChild(backdrop);

      document.addEventListener('keydown', onKeyDown, true);
      if (tone === 'danger') {
        cancelBtn.focus();
      } else {
        acceptBtn.focus();
      }
    });
  }

  function promptDialog(messageOrOptions) {
    if (typeof document === 'undefined' || !document.body) {
      return Promise.resolve(null);
    }

    const isEn = getActiveLang() === 'en';
    const opts =
      typeof messageOrOptions === 'string'
        ? { message: messageOrOptions }
        : messageOrOptions && typeof messageOrOptions === 'object'
          ? messageOrOptions
          : {};

    const existing = document.getElementById('msPromptDialog');
    if (existing && typeof existing.remove === 'function') existing.remove();

    const prevFocus = document.activeElement;

    return new Promise((resolve) => {
      let settled = false;
      const backdrop = document.createElement('div');
      backdrop.id = 'msPromptDialog';
      backdrop.className = 'ms-dialog-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-labelledby', 'msPromptTitle');
      backdrop.setAttribute('aria-describedby', 'msPromptMessage');

      const box = document.createElement('div');
      box.className = 'ms-dialog-box';

      const titleEl = document.createElement('h3');
      titleEl.id = 'msPromptTitle';
      titleEl.className = 'ms-dialog-title';
      titleEl.textContent = opts.title || (isEn ? 'Input Required' : 'กรอกข้อมูล');

      const msgEl = document.createElement('p');
      msgEl.id = 'msPromptMessage';
      msgEl.className = 'ms-dialog-message';
      msgEl.textContent = opts.message !== undefined && opts.message !== null ? String(opts.message) : '';

      const inputEl = document.createElement('input');
      inputEl.id = 'msPromptInput';
      inputEl.className = 'ms-dialog-input';
      inputEl.type = opts.inputType === 'password' ? 'password' : 'text';
      inputEl.setAttribute('autocomplete', 'off');
      if (opts.inputMode) inputEl.setAttribute('inputmode', String(opts.inputMode));
      if (opts.placeholder) inputEl.placeholder = String(opts.placeholder);
      inputEl.value = opts.defaultValue !== undefined && opts.defaultValue !== null ? String(opts.defaultValue) : '';

      const actions = document.createElement('div');
      actions.className = 'ms-dialog-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.id = 'msPromptCancel';
      cancelBtn.type = 'button';
      cancelBtn.className = 'ms-dialog-btn-cancel';
      cancelBtn.textContent = opts.cancelText || (isEn ? 'Cancel' : 'ยกเลิก');

      const acceptBtn = document.createElement('button');
      acceptBtn.id = 'msPromptAccept';
      acceptBtn.type = 'button';
      acceptBtn.className = 'ms-dialog-btn-confirm';
      acceptBtn.textContent = opts.confirmText || (isEn ? 'OK' : 'ตกลง');

      const onKeyDown = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          finish(null);
        } else if (e.key === 'Tab') {
          const focusables = [inputEl, cancelBtn, acceptBtn];
          const idx = focusables.indexOf(document.activeElement);
          if (e.shiftKey) {
            if (idx <= 0) {
              e.preventDefault();
              focusables[focusables.length - 1].focus();
            }
          } else if (idx === focusables.length - 1 || idx === -1) {
            e.preventDefault();
            focusables[0].focus();
          }
        }
      };

      const finish = (val) => {
        if (settled) return;
        settled = true;
        document.removeEventListener('keydown', onKeyDown, true);
        if (typeof backdrop.remove === 'function') backdrop.remove();
        if (prevFocus && typeof prevFocus.focus === 'function') {
          try {
            prevFocus.focus();
          } catch (_e) {}
        }
        resolve(val);
      };

      inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          finish(inputEl.value);
        }
      });
      cancelBtn.addEventListener('click', () => finish(null));
      acceptBtn.addEventListener('click', () => finish(inputEl.value));
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) finish(null);
      });

      actions.appendChild(cancelBtn);
      actions.appendChild(acceptBtn);
      box.appendChild(titleEl);
      box.appendChild(msgEl);
      box.appendChild(inputEl);
      box.appendChild(actions);
      backdrop.appendChild(box);
      document.body.appendChild(backdrop);

      document.addEventListener('keydown', onKeyDown, true);
      inputEl.focus();
    });
  }

  function initNumericInputErgonomics() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') {
      return false;
    }
    if (initNumericInputErgonomics._initialized) return true;
    initNumericInputErgonomics._initialized = true;

    document.addEventListener('focusin', (e) => {
      const el = e?.target;
      if (el?.tagName !== 'INPUT') return;
      const mode = el.getAttribute ? el.getAttribute('inputmode') : null;
      const isNumeric = el.type === 'number' || mode === 'decimal' || mode === 'numeric';
      if (!isNumeric) return;
      if (!el.hasAttribute('inputmode')) el.setAttribute('inputmode', 'decimal');
      if (!el.hasAttribute('autocomplete')) el.setAttribute('autocomplete', 'off');
      if (el.value === '0' || el.value === '0.00') {
        try {
          el.select();
        } catch (_err) {}
      }
    });
    return true;
  }

  function initStickySummaryBar(options = {}) {
    if (typeof document === 'undefined' || !document.body) {
      return { el: null, update: () => {}, destroy: () => {} };
    }
    const opts = options && typeof options === 'object' ? options : {};
    const target = opts.targetSelector ? document.querySelector(opts.targetSelector) : null;
    const items = Array.isArray(opts.items) ? opts.items : [];
    if (!target || items.length === 0) {
      return { el: null, update: () => {}, destroy: () => {} };
    }

    const barId = opts.id || 'msStickySummaryBar';
    const existing = document.getElementById(barId);
    if (existing && typeof existing.remove === 'function') existing.remove();

    const bar = document.createElement('div');
    bar.id = barId;
    bar.className = 'ms-sticky-summary no-print';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', getActiveLang() === 'en' ? 'Live Summary' : 'สรุปผลลัพธ์แบบเรียลไทม์');

    const valueEls = items.map((item) => {
      const wrap = document.createElement('div');
      wrap.className = 'ms-sticky-item';
      const lbl = document.createElement('span');
      lbl.className = 'ms-sticky-label';
      lbl.textContent = String(item.label || '');
      const val = document.createElement('span');
      val.className = 'ms-sticky-value';
      val.textContent = '-';
      wrap.appendChild(lbl);
      wrap.appendChild(val);
      bar.appendChild(wrap);
      return { val, lbl, item };
    });

    const update = () => {
      valueEls.forEach(({ val, lbl, item }) => {
        if (typeof item.getLabel === 'function') lbl.textContent = String(item.getLabel() || '');
        const v = typeof item.getValue === 'function' ? item.getValue() : '';
        val.textContent = v !== undefined && v !== null && String(v).trim() !== '' ? String(v) : '-';
      });
    };

    bar.addEventListener('click', () => {
      if (typeof target.scrollIntoView === 'function') {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    document.body.appendChild(bar);
    update();

    let observer = null;
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          const outOfView = entry && !entry.isIntersecting;
          if (outOfView) update();
          bar.classList.toggle('visible', Boolean(outOfView));
        },
        { threshold: 0.1 },
      );
      observer.observe(target);
    }

    const onInput = () => {
      if (bar.classList.contains('visible')) update();
    };
    document.addEventListener('input', onInput);
    document.addEventListener('change', onInput);

    return {
      el: bar,
      update,
      destroy: () => {
        if (observer) observer.disconnect();
        document.removeEventListener('input', onInput);
        document.removeEventListener('change', onInput);
        if (typeof bar.remove === 'function') bar.remove();
      },
    };
  }

  function showBridgeBanner(message, options = {}) {
    const text = message !== undefined && message !== null ? String(message) : '';
    announce(text, 'polite');
    if (typeof document === 'undefined' || !document.body) {
      return { el: null, dismiss: () => {} };
    }
    const opts = options && typeof options === 'object' ? options : {};
    const id = opts.id || 'msBridgeArrivalBanner';
    const existing = document.getElementById(id);
    if (existing && typeof existing.remove === 'function') existing.remove();

    const banner = document.createElement('div');
    banner.id = id;
    banner.className = 'ms-bridge-banner no-print';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');

    const msgEl = document.createElement('span');
    msgEl.textContent = text;
    banner.appendChild(msgEl);

    const actions = document.createElement('div');
    actions.className = 'ms-bridge-banner-actions';

    const dismiss = () => {
      if (typeof banner.remove === 'function') banner.remove();
    };

    if (typeof opts.onUndo === 'function') {
      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'ms-toast-action';
      undoBtn.textContent = opts.undoLabel || (getActiveLang() === 'en' ? 'Undo' : 'เลิกทำ');
      undoBtn.addEventListener('click', () => {
        try {
          opts.onUndo();
        } finally {
          dismiss();
        }
      });
      actions.appendChild(undoBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ms-toast-close';
    closeBtn.setAttribute('aria-label', opts.dismissLabel || (getActiveLang() === 'en' ? 'Dismiss' : 'ปิด'));
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', dismiss);
    actions.appendChild(closeBtn);
    banner.appendChild(actions);

    const anchor = opts.anchorSelector ? document.querySelector(opts.anchorSelector) : null;
    if (anchor?.parentNode) {
      anchor.parentNode.insertBefore(banner, anchor);
    } else {
      document.body.insertBefore(banner, document.body.firstChild);
    }

    const duration = typeof opts.duration === 'number' ? opts.duration : 9000;
    if (duration > 0) setTimeout(dismiss, duration);

    return { el: banner, dismiss };
  }

  const GLOSSARY = {
    section485: {
      titleTh: 'ภาษีเงินก้อน ม.48(5)',
      titleEn: 'Section 48(5) Lump-Sum Tax',
      bodyTh:
        'เงินชดเชยเลิกจ้างหรือ PVD ที่ทำงานครบ 5 ปีขึ้นไป สามารถเลือกแยกคำนวณภาษีตามเกณฑ์อายุงาน ลดหย่อนได้ 7,000 บาท × จำนวนปี และหักอีก 50% ของส่วนที่เหลือ',
      bodyEn:
        'Severance or PVD payouts with 5+ years of service may be taxed separately: deduct 7,000 THB × years of service, then 50% of the remainder, using progressive PIT rates.',
    },
    thaiEsgCap: {
      titleTh: 'เพดาน ThaiESG vs SSF/RMF/PVD',
      titleEn: 'ThaiESG vs Retirement Fund Caps',
      bodyTh:
        'กลุ่มเกษียณ (PVD + RMF + SSF + ประกันบำนาญ) รวมกันไม่เกิน 500,000 บาท/ปี ส่วน ThaiESG มีวงเงินแยกต่างหากสูงสุด 30% ของรายได้ ไม่เกิน 300,000 บาท/ปี',
      bodyEn:
        'Retirement funds (PVD + RMF + SSF + pension insurance) share a combined 500,000 THB/year cap. ThaiESG has a separate cap of 30% of income up to 300,000 THB/year.',
    },
    ssoCeiling: {
      titleTh: 'เพดานค่าจ้างประกันสังคม (SSO)',
      titleEn: 'Social Security (SSO) Wage Ceiling',
      bodyTh: 'สมทบ 5% ของค่าจ้างตามเพดานที่กำหนด (750 / 875 / 1,000 / 1,150 บาทต่อเดือน) ใช้ลดหย่อนภาษีตามที่จ่ายจริงทั้งปี',
      bodyEn:
        'Employees contribute 5% capped by the statutory wage ceiling (750 / 875 / 1,000 / 1,150 THB/mo). Actual annual contributions are tax-deductible.',
    },
    avalancheVsSnowball: {
      titleTh: 'Avalanche vs Snowball',
      titleEn: 'Avalanche vs Snowball Strategy',
      bodyTh:
        'Avalanche โปะหนี้ดอกเบี้ยสูงสุดก่อนเพื่อประหยัดดอกเบี้ยรวมมากที่สุด ส่วน Snowball โปะยอดหนี้เล็กสุดก่อนเพื่อสร้างกำลังใจและปลดบัญชีเร็วขึ้น',
      bodyEn:
        'Avalanche targets the highest-interest debt first to minimize total interest paid. Snowball pays off the smallest balance first for faster momentum and quick wins.',
    },
    sequenceRisk: {
      titleTh: 'ความเสี่ยงลำดับผลตอบแทน (SRR)',
      titleEn: 'Sequence of Returns Risk (SRR)',
      bodyTh: 'หากตลาดตกแรงในช่วงต้นของการเกษียณ เงินต้นจะลดลงเร็วกว่าปกติ การแบ่งเงินเป็น 3 ถังช่วยลดความจำเป็นในการขายหุ้นตอนราคาตก',
      bodyEn:
        'Sharp market drawdowns early in retirement erode portfolios faster. A 3-bucket cash buffer avoids selling equities during downturns.',
    },
  };

  let activeTooltipEl = null;
  let activeTooltipTrigger = null;

  function hideTooltip() {
    if (activeTooltipEl && typeof activeTooltipEl.remove === 'function') {
      activeTooltipEl.remove();
    }
    if (activeTooltipTrigger && typeof activeTooltipTrigger.setAttribute === 'function') {
      activeTooltipTrigger.setAttribute('aria-expanded', 'false');
    }
    activeTooltipEl = null;
    activeTooltipTrigger = null;
  }

  function showTooltip(triggerEl, title, body) {
    if (typeof document === 'undefined' || !document.body || !triggerEl) return null;
    if (activeTooltipTrigger === triggerEl && activeTooltipEl) {
      hideTooltip();
      return null;
    }
    hideTooltip();

    const pop = document.createElement('div');
    pop.id = 'msTooltipPopover';
    pop.className = 'ms-tooltip-popover';
    pop.setAttribute('role', 'tooltip');

    if (title) {
      const tEl = document.createElement('div');
      tEl.className = 'ms-tooltip-title';
      tEl.textContent = String(title);
      pop.appendChild(tEl);
    }
    const bEl = document.createElement('div');
    bEl.textContent = String(body || '');
    pop.appendChild(bEl);

    document.body.appendChild(pop);
    triggerEl.setAttribute('aria-expanded', 'true');

    // Clamp strictly within viewport bounds so tooltips never clip on mobile
    const tr = triggerEl.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    const vw = typeof window !== 'undefined' ? window.innerWidth : 375;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 667;
    const margin = 12;
    let left = tr.left + tr.width / 2 - pr.width / 2;
    left = Math.max(margin, Math.min(vw - pr.width - margin, left));
    let top = tr.bottom + 8;
    if (top + pr.height > vh - margin) {
      top = Math.max(margin, tr.top - pr.height - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;

    activeTooltipEl = pop;
    activeTooltipTrigger = triggerEl;
    announce(title ? `${title}: ${body}` : String(body || ''), 'polite');
    return pop;
  }

  const Tooltip = {
    show: showTooltip,
    hide: hideTooltip,
    glossary: GLOSSARY,
  };

  function initGuidanceAndSkipLink() {
    if (typeof document === 'undefined' || !document.body || typeof document.addEventListener !== 'function') {
      return false;
    }
    if (initGuidanceAndSkipLink._initialized) return true;
    initGuidanceAndSkipLink._initialized = true;

    // Auto-inject accessible skip-link on standalone tool pages (index.html already has one)
    if (!document.querySelector('.skip-link') && !document.querySelector('.ms-skip-link')) {
      const target = document.querySelector('main, h1, .panel, .card');
      if (target) {
        if (!target.id) target.id = 'msMainContent';
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        const link = document.createElement('a');
        link.className = 'ms-skip-link no-print';
        link.href = `#${target.id}`;
        link.textContent = getActiveLang() === 'en' ? 'Skip to content' : 'ข้ามไปยังเนื้อหาหลัก';
        document.body.insertBefore(link, document.body.firstChild);
      }
    }

    document.addEventListener('click', (e) => {
      const trigger = e?.target?.closest?.('[data-ms-glossary], [data-ms-tooltip]');
      if (trigger) {
        e.preventDefault();
        e.stopPropagation();
        const gKey = trigger.getAttribute('data-ms-glossary');
        if (gKey && GLOSSARY[gKey]) {
          const entry = GLOSSARY[gKey];
          const isEn = getActiveLang() === 'en';
          showTooltip(trigger, isEn ? entry.titleEn : entry.titleTh, isEn ? entry.bodyEn : entry.bodyTh);
        } else {
          const msg = trigger.getAttribute('data-ms-tooltip') || '';
          const title = trigger.getAttribute('data-ms-tooltip-title') || '';
          showTooltip(trigger, title, msg);
        }
        return;
      }
      if (activeTooltipEl && !activeTooltipEl.contains(e?.target)) {
        hideTooltip();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeTooltipEl) {
        const prev = activeTooltipTrigger;
        hideTooltip();
        if (prev && typeof prev.focus === 'function') {
          try {
            prev.focus();
          } catch (_err) {}
        }
      }
    });

    return true;
  }

  const _loadedEnginePromises = new Map();

  /**
   * Lazily load an optional engine module from `./js/engines/<name>.js`.
   * Deduplicates concurrent/repeat requests and works on both `http(s):` and `file://`.
   * Returns `Promise<boolean>` (`false` in non-DOM environments or invalid names).
   */
  function loadEngine(engineName) {
    if (typeof engineName !== 'string' || !/^[a-z0-9-]+$/i.test(engineName)) {
      return Promise.reject(new Error('Invalid engine name'));
    }
    const cleanName = engineName.toLowerCase();
    const src = `./js/engines/${cleanName}.js`;
    const doc = global?.document || null;
    if (!doc || typeof doc.createElement !== 'function' || !doc.head) {
      return Promise.resolve(false);
    }
    if (_loadedEnginePromises.has(cleanName)) {
      return _loadedEnginePromises.get(cleanName);
    }
    // Check if script tag is already present in the document
    const existing =
      typeof doc.querySelectorAll === 'function'
        ? Array.from(doc.querySelectorAll('script[src]')).find((el) => {
            const s = String(el.getAttribute('src') || '');
            return s === `js/engines/${cleanName}.js` || s === src || s.endsWith(`/js/engines/${cleanName}.js`);
          })
        : null;
    if (existing) {
      _loadedEngineReady.add(cleanName);
      const resolved = Promise.resolve(true);
      _loadedEnginePromises.set(cleanName, resolved);
      return resolved;
    }
    const promise = new Promise((resolve, reject) => {
      const script = doc.createElement('script');
      script.src = src;
      script.async = true;
      script.dataset.lazyEngine = cleanName;
      script.onload = () => {
        _loadedEngineReady.add(cleanName);
        resolve(true);
      };
      script.onerror = () => {
        _loadedEnginePromises.delete(cleanName);
        reject(new Error(`Failed to load engine: ${cleanName}`));
      };
      doc.head.appendChild(script);
    });
    _loadedEnginePromises.set(cleanName, promise);
    return promise;
  }

  const _loadedEngineReady = new Set();

  function isEngineLoaded(engineName) {
    if (typeof engineName !== 'string' || !/^[a-z0-9-]+$/i.test(engineName)) return false;
    const cleanName = engineName.toLowerCase();
    if (_loadedEngineReady.has(cleanName)) return true;
    const doc = global?.document || null;
    if (!doc || typeof doc.querySelectorAll !== 'function') return false;
    const src = `./js/engines/${cleanName}.js`;
    const found = Array.from(doc.querySelectorAll('script[src]')).some((el) => {
      const s = String(el.getAttribute('src') || '');
      return s === `js/engines/${cleanName}.js` || s === src || s.endsWith(`/js/engines/${cleanName}.js`);
    });
    if (found) _loadedEngineReady.add(cleanName);
    return found;
  }

  function getSimulationWorker() {
    const proto = global?.location ? global.location.protocol : '';
    const isHttp = proto === 'http:' || proto === 'https:';
    const WorkerCtor =
      typeof global?.Worker === 'function' ? global.Worker : typeof Worker === 'function' ? Worker : null;
    if (!isHttp || !WorkerCtor) return null;
    if (!_simWorker) {
      try {
        _simWorker = new WorkerCtor('./js/workers/simulation-worker.js');
        _simWorker.onmessage = (e) => {
          const data = e?.data || {};
          const entry = _simPending.get(data.id);
          if (!entry) return;
          _simPending.delete(data.id);
          clearTimeout(entry.timer);
          if (data.success || String(data.type || '').endsWith('_SUCCESS')) {
            entry.resolve(data.result !== undefined ? data.result : data.payload);
          } else {
            entry.fallback();
          }
        };
        _simWorker.onerror = () => {
          for (const [, entry] of _simPending) {
            clearTimeout(entry.timer);
            entry.fallback();
          }
          _simPending.clear();
          _simWorker = null;
        };
      } catch (_err) {
        _simWorker = null;
        return null;
      }
    }
    return _simWorker;
  }

  function terminateSimulationWorker() {
    if (_simWorker) {
      try {
        _simWorker.terminate();
      } catch (_e) {}
      _simWorker = null;
    }
    for (const [, entry] of _simPending) {
      clearTimeout(entry.timer);
    }
    _simPending.clear();
  }

  let _simWorker = null;
  let _simSeq = 1;
  const _simPending = new Map();

  /**
   * Run a heavy simulation off the main thread via `./js/workers/simulation-worker.js` on http(s):
   * Falls back cleanly to `fallbackFn(payload)` on file://, Node VM tests, worker errors, or timeouts.
   */
  function runSimulationAsync(task, payload, fallbackFn) {
    const runFallback = () => {
      try {
        return Promise.resolve(typeof fallbackFn === 'function' ? fallbackFn(payload) : null);
      } catch (err) {
        return Promise.reject(err);
      }
    };
    const worker = getSimulationWorker();
    if (!worker) {
      return runFallback();
    }
    try {
      const id = _simSeq++;
      return new Promise((resolve, reject) => {
        const settleFallback = () => {
          runFallback().then(resolve, reject);
        };
        const timer = setTimeout(() => {
          _simPending.delete(id);
          settleFallback();
        }, 4000);
        _simPending.set(id, { resolve, fallback: settleFallback, timer });
        worker.postMessage({ id, type: task, payload });
      });
    } catch (_err) {
      return runFallback();
    }
  }

  // ─── Track 1 (v2.10.0): Strict-CSP Declarative Event Delegator & Safe UI Primitives ───
  const FORBIDDEN_CALL_PROPS = new Set(['__proto__', 'constructor', 'prototype', 'eval', 'Function']);

  function splitRespectingQuotes(str, delimiter) {
    const parts = [];
    let cur = '';
    let quote = null;
    let depth = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (quote) {
        cur += ch;
        if (ch === '\\' && i + 1 < str.length) {
          cur += str[++i];
        } else if (ch === quote) {
          quote = null;
        }
      } else if (ch === "'" || ch === '"') {
        quote = ch;
        cur += ch;
      } else if (ch === '(' || ch === '[' || ch === '{') {
        depth++;
        cur += ch;
      } else if (ch === ')' || ch === ']' || ch === '}') {
        depth = Math.max(0, depth - 1);
        cur += ch;
      } else if (ch === delimiter && depth === 0) {
        parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function parseDeclarativeArg(raw, el, event) {
    const tok = raw.trim();
    if (!tok) return undefined;
    if (tok === 'event') return event;
    if (tok === 'this') return el;
    if (tok === 'this.value') return el ? el.value : '';
    if (tok === 'this.checked') return el ? Boolean(el.checked) : false;
    if (tok === 'true') return true;
    if (tok === 'false') return false;
    if (tok === 'null') return null;
    if (tok === 'undefined') return undefined;
    if (/^-?\d+(?:\.\d+)?$/.test(tok)) return Number(tok);
    if ((tok.startsWith("'") && tok.endsWith("'")) || (tok.startsWith('"') && tok.endsWith('"'))) {
      return tok.slice(1, -1).replace(/\\(['"\\])/g, '$1');
    }
    return tok;
  }

  function resolveCallablePath(pathStr) {
    if (!/^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*$/.test(pathStr)) return null;
    const segments = pathStr.split('.');
    let ctx = global;
    let startIdx = 0;
    if (segments[0] === 'window' || segments[0] === 'globalThis') {
      startIdx = 1;
    }
    for (let i = startIdx; i < segments.length - 1; i++) {
      const seg = segments[i];
      if (FORBIDDEN_CALL_PROPS.has(seg) || ctx == null) return null;
      ctx = ctx[seg];
    }
    const fnName = segments[segments.length - 1];
    if (FORBIDDEN_CALL_PROPS.has(fnName) || ctx == null) return null;
    const fn = ctx[fnName];
    return typeof fn === 'function' ? { fn, ctx } : null;
  }

  function invokeDeclarativeExpr(expr, el, event) {
    if (!expr || typeof expr !== 'string') return;
    const statements = splitRespectingQuotes(expr, ';');
    for (const stmt of statements) {
      const m = stmt.match(/^([A-Za-z_$][\w$.]*)\s*\(([\s\S]*)\)$/);
      if (!m) continue;
      const resolved = resolveCallablePath(m[1]);
      if (!resolved) continue;
      const rawArgs = m[2].trim();
      const args = rawArgs ? splitRespectingQuotes(rawArgs, ',').map((a) => parseDeclarativeArg(a, el, event)) : [];
      resolved.fn.apply(resolved.ctx, args);
    }
  }

  function switchTab(target) {
    if (!target) return;
    EventBus.postToParent({ action: 'switchToTab', target: String(target) });
  }

  function hideEl(id) {
    if (typeof document === 'undefined' || !id) return;
    const el = document.getElementById(String(id));
    if (el) el.style.display = 'none';
  }

  function hideParent(el) {
    if (el?.parentElement) el.parentElement.style.display = 'none';
  }

  function clickEl(id) {
    if (typeof document === 'undefined' || !id) return;
    const el = document.getElementById(String(id));
    if (el && typeof el.click === 'function') el.click();
  }

  function printPage() {
    if (typeof global.print === 'function') global.print();
  }

  function normalizeEventElement(target) {
    if (!target) return null;
    if (target.nodeType === 1) return target;
    return target.parentElement || null;
  }

  let _declarativeEventsBound = false;
  function initDeclarativeEvents() {
    if (_declarativeEventsBound) return;
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;
    _declarativeEventsBound = true;

    document.addEventListener('click', (event) => {
      const t = normalizeEventElement(event.target);
      if (!t) return;
      if (typeof t.hasAttribute === 'function' && t.hasAttribute('data-on-backdrop-click')) {
        event._msDeclarativeHandled = true;
        try {
          invokeDeclarativeExpr(t.getAttribute('data-on-backdrop-click'), t, event);
        } catch (err) {
          console.error('[MoneyApp] Declarative backdrop handler error:', err);
        }
        return;
      }
      const el = typeof t.closest === 'function' ? t.closest('[data-on-click]') : null;
      if (el) {
        event._msDeclarativeHandled = true;
        try {
          invokeDeclarativeExpr(el.getAttribute('data-on-click'), el, event);
        } catch (err) {
          console.error('[MoneyApp] Declarative click handler error:', err);
        }
      }
    });

    for (const [evtName, attrName] of [
      ['change', 'data-on-change'],
      ['input', 'data-on-input'],
      ['keydown', 'data-on-keydown'],
      ['submit', 'data-on-submit'],
    ]) {
      document.addEventListener(evtName, (event) => {
        const t = normalizeEventElement(event.target);
        const el = t && typeof t.closest === 'function' ? t.closest(`[${attrName}]`) : null;
        if (el) {
          event._msDeclarativeHandled = true;
          try {
            invokeDeclarativeExpr(el.getAttribute(attrName), el, event);
          } catch (err) {
            console.error(`[MoneyApp] Declarative ${evtName} handler error:`, err);
          }
        }
      });
    }
  }

  initNumericInputErgonomics();
  initGuidanceAndSkipLink();
  initDeclarativeEvents();

  var MoneyApp = Object.assign(global.MoneyApp || {}, {
    LANG: LANG,
    THEME: THEME,
    unit: unit,
    formatMoney: formatMoney,
    parseNum: parseNum,
    escapeHtml: escapeHtml,
    escapeAttr: escapeAttr,
    safeHTML: safeHTML,
    rawHTML: rawHTML,
    formatBytes: formatBytes,
    initTheme: initTheme,
    initShortcutForwarding: initShortcutForwarding,
    safeJsonParse: safeJsonParse,
    createUndoManager: createUndoManager,
    detectSwipeGesture: detectSwipeGesture,
    initTouchSwipeNavigation: initTouchSwipeNavigation,
    partitionSnapshots: partitionSnapshots,
    createIndexedDBAdapter: createIndexedDBAdapter,
    idbStorage: idbStorage,
    Storage: Storage,
    StorageDB: Storage,
    encryptVaultData: encryptVaultData,
    decryptVaultData: decryptVaultData,
    TAX_DEADLINE_MILESTONES: TAX_DEADLINE_MILESTONES,
    calculateThaiTaxDeadlines: calculateThaiTaxDeadlines,
    calculateInsuranceAdequacy: calculateInsuranceAdequacy,
    calculateThaiGoldMetrics: calculateThaiGoldMetrics,
    calculateThaiInheritanceAndGiftTax: calculateThaiInheritanceAndGiftTax,
    calculateRetirementThreeBuckets: calculateRetirementThreeBuckets,
    calculateThaiDividendTaxCredit: calculateThaiDividendTaxCredit,
    calculateThaiLandAndBuildingTax: calculateThaiLandAndBuildingTax,
    detectAndParseThaiBankStatement: detectAndParseThaiBankStatement,
    calculateForeignRepatriationTax: calculateForeignRepatriationTax,
    calculateTargetDateGlidepath: calculateTargetDateGlidepath,
    calculateReorderLayout: calculateReorderLayout,
    initCardLayoutManager: initCardLayoutManager,
    generateExecutiveDossier: generateExecutiveDossier,
    formatMaskedAmount: formatMaskedAmount,
    calculateThaiEFilingWorksheet: calculateThaiEFilingWorksheet,
    calculateIncomeShockStressTest: calculateIncomeShockStressTest,
    calculateChildEducationFund: calculateChildEducationFund,
    generateQrSvg: renderQrSvg,
    chunkPayload: chunkPayload,
    assembleChunks: assembleChunks,
    generateSalt: generateSalt,
    hashPin: hashPin,
    verifyPin: verifyPin,
    formatAppLockTimeout: formatAppLockTimeout,
    calculateRetirementCeilingPool: calculateRetirementCeilingPool,
    evaluateEFilingPreFlightChecklist: evaluateEFilingPreFlightChecklist,
    simulateDebtPayoff: simulateDebtPayoff,
    compareDebtVelocity: compareDebtVelocity,
    calculateTaxAccrualAndRefundPlan: calculateTaxAccrualAndRefundPlan,
    calculateDebtConsolidation: calculateDebtConsolidation,
    calculateTaxBracketStepDown: calculateTaxBracketStepDown,
    formatExecutiveDossierSummaryText: formatExecutiveDossierSummaryText,
    validateShareTargetPayload: validateShareTargetPayload,
    calculateTermLifePremiumEstimate: calculateTermLifePremiumEstimate,
    THAI_PIT_TIERS: THAI_PIT_TIERS,
    requestAppBadgeUpdate: requestAppBadgeUpdate,
    requestAppBadgeClear: requestAppBadgeClear,
    announce: announce,
    toast: toast,
    confirm: confirmDialog,
    prompt: promptDialog,
    initNumericInputErgonomics: initNumericInputErgonomics,
    initStickySummaryBar: initStickySummaryBar,
    showBridgeBanner: showBridgeBanner,
    GLOSSARY: GLOSSARY,
    Tooltip: Tooltip,
    initGuidanceAndSkipLink: initGuidanceAndSkipLink,
    loadEngine: loadEngine,
    isEngineLoaded: isEngineLoaded,
    EventBus: EventBus,
    runSimulationAsync: runSimulationAsync,
    getSimulationWorker: getSimulationWorker,
    terminateSimulationWorker: terminateSimulationWorker,
    initDeclarativeEvents: initDeclarativeEvents,
    invokeDeclarativeExpr: invokeDeclarativeExpr,
    switchTab: switchTab,
    hideEl: hideEl,
    hideParent: hideParent,
    clickEl: clickEl,
    printPage: printPage,
  });

  // Expose on global window object
  if (typeof global !== 'undefined') {
    global.MoneyApp = MoneyApp;
    // Backwards-compatible globals
    if (typeof global.LANG === 'undefined') global.LANG = LANG;
    if (typeof global.THEME === 'undefined') global.THEME = THEME;
    if (typeof global.unit === 'undefined') global.unit = unit;
    if (typeof global.formatMoney === 'undefined') global.formatMoney = formatMoney;
    if (typeof global.parseNum === 'undefined') global.parseNum = parseNum;
    if (typeof global.escapeHtml === 'undefined') global.escapeHtml = escapeHtml;
    if (typeof global.escapeAttr === 'undefined') global.escapeAttr = escapeAttr;
    if (typeof global.safeHTML === 'undefined') global.safeHTML = safeHTML;
    if (typeof global.rawHTML === 'undefined') global.rawHTML = rawHTML;
    if (typeof global.safeJsonParse === 'undefined') global.safeJsonParse = safeJsonParse;
    if (typeof global.createUndoManager === 'undefined') global.createUndoManager = createUndoManager;
    if (typeof global.detectSwipeGesture === 'undefined') global.detectSwipeGesture = detectSwipeGesture;
    if (typeof global.formatBytes === 'undefined') global.formatBytes = formatBytes;
    if (typeof global.partitionSnapshots === 'undefined') global.partitionSnapshots = partitionSnapshots;
    if (typeof global.createIndexedDBAdapter === 'undefined') global.createIndexedDBAdapter = createIndexedDBAdapter;
    if (typeof global.idbStorage === 'undefined') global.idbStorage = idbStorage;
    if (typeof global.encryptVaultData === 'undefined') global.encryptVaultData = encryptVaultData;
    if (typeof global.decryptVaultData === 'undefined') global.decryptVaultData = decryptVaultData;
    if (typeof global.TAX_DEADLINE_MILESTONES === 'undefined') global.TAX_DEADLINE_MILESTONES = TAX_DEADLINE_MILESTONES;
    if (typeof global.calculateThaiTaxDeadlines === 'undefined')
      global.calculateThaiTaxDeadlines = calculateThaiTaxDeadlines;
    if (typeof global.calculateInsuranceAdequacy === 'undefined')
      global.calculateInsuranceAdequacy = calculateInsuranceAdequacy;
    if (typeof global.calculateThaiGoldMetrics === 'undefined')
      global.calculateThaiGoldMetrics = calculateThaiGoldMetrics;
    if (typeof global.calculateThaiInheritanceAndGiftTax === 'undefined')
      global.calculateThaiInheritanceAndGiftTax = calculateThaiInheritanceAndGiftTax;
    if (typeof global.calculateRetirementThreeBuckets === 'undefined')
      global.calculateRetirementThreeBuckets = calculateRetirementThreeBuckets;
    if (typeof global.calculateThaiDividendTaxCredit === 'undefined')
      global.calculateThaiDividendTaxCredit = calculateThaiDividendTaxCredit;
    if (typeof global.calculateThaiLandAndBuildingTax === 'undefined')
      global.calculateThaiLandAndBuildingTax = calculateThaiLandAndBuildingTax;
    if (typeof global.detectAndParseThaiBankStatement === 'undefined')
      global.detectAndParseThaiBankStatement = detectAndParseThaiBankStatement;
    if (typeof global.calculateForeignRepatriationTax === 'undefined')
      global.calculateForeignRepatriationTax = calculateForeignRepatriationTax;
    if (typeof global.calculateTargetDateGlidepath === 'undefined')
      global.calculateTargetDateGlidepath = calculateTargetDateGlidepath;
    if (typeof global.generateExecutiveDossier === 'undefined')
      global.generateExecutiveDossier = generateExecutiveDossier;
    if (typeof global.formatMaskedAmount === 'undefined') global.formatMaskedAmount = formatMaskedAmount;
    if (typeof global.formatExecutiveDossierSummaryText === 'undefined')
      global.formatExecutiveDossierSummaryText = formatExecutiveDossierSummaryText;
    if (typeof global.validateShareTargetPayload === 'undefined')
      global.validateShareTargetPayload = validateShareTargetPayload;
    if (typeof global.calculateTermLifePremiumEstimate === 'undefined')
      global.calculateTermLifePremiumEstimate = calculateTermLifePremiumEstimate;
    if (typeof global.calculateThaiEFilingWorksheet === 'undefined')
      global.calculateThaiEFilingWorksheet = calculateThaiEFilingWorksheet;
    if (typeof global.calculateIncomeShockStressTest === 'undefined')
      global.calculateIncomeShockStressTest = calculateIncomeShockStressTest;
    if (typeof global.calculateChildEducationFund === 'undefined')
      global.calculateChildEducationFund = calculateChildEducationFund;
    if (typeof global.generateQrSvg === 'undefined') global.generateQrSvg = renderQrSvg;
    if (typeof global.chunkPayload === 'undefined') global.chunkPayload = chunkPayload;
    if (typeof global.assembleChunks === 'undefined') global.assembleChunks = assembleChunks;
    if (typeof global.generateSalt === 'undefined') global.generateSalt = generateSalt;
    if (typeof global.hashPin === 'undefined') global.hashPin = hashPin;
    if (typeof global.verifyPin === 'undefined') global.verifyPin = verifyPin;
    if (typeof global.formatAppLockTimeout === 'undefined') global.formatAppLockTimeout = formatAppLockTimeout;
    if (typeof global.calculateRetirementCeilingPool === 'undefined')
      global.calculateRetirementCeilingPool = calculateRetirementCeilingPool;
    if (typeof global.evaluateEFilingPreFlightChecklist === 'undefined')
      global.evaluateEFilingPreFlightChecklist = evaluateEFilingPreFlightChecklist;
    if (typeof global.simulateDebtPayoff === 'undefined') global.simulateDebtPayoff = simulateDebtPayoff;
    if (typeof global.compareDebtVelocity === 'undefined') global.compareDebtVelocity = compareDebtVelocity;
    if (typeof global.calculateTaxAccrualAndRefundPlan === 'undefined')
      global.calculateTaxAccrualAndRefundPlan = calculateTaxAccrualAndRefundPlan;
    if (typeof global.calculateDebtConsolidation === 'undefined')
      global.calculateDebtConsolidation = calculateDebtConsolidation;
    if (typeof global.calculateTaxBracketStepDown === 'undefined')
      global.calculateTaxBracketStepDown = calculateTaxBracketStepDown;
    if (typeof global.requestAppBadgeUpdate === 'undefined') global.requestAppBadgeUpdate = requestAppBadgeUpdate;
    if (typeof global.requestAppBadgeClear === 'undefined') global.requestAppBadgeClear = requestAppBadgeClear;
    if (typeof global.announce === 'undefined') global.announce = announce;
  }
})(typeof window !== 'undefined' ? window : this);
