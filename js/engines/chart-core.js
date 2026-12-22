/**
 * Money Superapp — Unified SVG Chart Core Engine (Track 4 — v2.8.3)
 * Zero-dependency helpers for viewBox geometry, nice axis ticks, tooltip clamping, and safe legend pills.
 */
((global) => {
  /**
   * @typedef {Object} ChartPadding
   * @property {number} [top]
   * @property {number} [right]
   * @property {number} [bottom]
   * @property {number} [left]
   */

  /**
   * @typedef {Object} ChartViewBox
   * @property {number} width
   * @property {number} height
   * @property {number} padTop
   * @property {number} padRight
   * @property {number} padBottom
   * @property {number} padLeft
   * @property {number} innerWidth
   * @property {number} innerHeight
   * @property {string} viewBox
   */

  /**
   * @typedef {Object} TooltipPosition
   * @property {number} left
   * @property {number} top
   */

  /**
   * @typedef {Object} LegendPillItem
   * @property {string} label
   * @property {string} color
   * @property {string} [value]
   */

  function escapeText(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Compute safe SVG viewBox and inner plotting bounds.
   * @param {number} width
   * @param {number} height
   * @param {ChartPadding|number} [padding]
   * @returns {ChartViewBox}
   */
  function createViewBox(width, height, padding = 16) {
    const w = Math.max(1, Number(width) || 320);
    const h = Math.max(1, Number(height) || 180);
    const p =
      typeof padding === 'number' ? { top: padding, right: padding, bottom: padding, left: padding } : padding || {};
    const padTop = Math.max(0, Number(p.top) || 0);
    const padRight = Math.max(0, Number(p.right) || 0);
    const padBottom = Math.max(0, Number(p.bottom) || 0);
    const padLeft = Math.max(0, Number(p.left) || 0);
    return {
      width: w,
      height: h,
      padTop,
      padRight,
      padBottom,
      padLeft,
      innerWidth: Math.max(1, w - padLeft - padRight),
      innerHeight: Math.max(1, h - padTop - padBottom),
      viewBox: `0 0 ${w} ${h}`,
    };
  }

  /**
   * Compute clean rounded axis ticks for a numeric range.
   * @param {number} min
   * @param {number} max
   * @param {number} [count=5]
   * @returns {number[]}
   */
  function computeNiceTicks(min, max, count = 5) {
    const targetCount = Math.max(2, Math.floor(Number(count) || 5));
    let lo = Number.isFinite(Number(min)) ? Number(min) : 0;
    let hi = Number.isFinite(Number(max)) ? Number(max) : 100;
    if (lo > hi) {
      const tmp = lo;
      lo = hi;
      hi = tmp;
    }
    if (lo === hi) {
      const delta = lo === 0 ? 1 : Math.abs(lo) * 0.2;
      lo -= delta;
      hi += delta;
    }
    const rawStep = (hi - lo) / (targetCount - 1);
    const mag = 10 ** Math.floor(Math.log10(rawStep));
    const norm = rawStep / mag;
    let niceNorm;
    if (norm <= 1) niceNorm = 1;
    else if (norm <= 2) niceNorm = 2;
    else if (norm <= 2.5) niceNorm = 2.5;
    else if (norm <= 5) niceNorm = 5;
    else niceNorm = 10;
    const step = niceNorm * mag;
    const niceMin = Math.floor(lo / step) * step;
    const niceMax = Math.ceil(hi / step) * step;
    const ticks = [];
    for (let v = niceMin; v <= niceMax + step * 0.5 && ticks.length < 25; v += step) {
      ticks.push(Math.round(v * 1e6) / 1e6);
    }
    return ticks;
  }

  /**
   * Clamp a floating tooltip rectangle within container bounds.
   * @param {number} x
   * @param {number} y
   * @param {number} tipW
   * @param {number} tipH
   * @param {number} boundsW
   * @param {number} boundsH
   * @param {number} [margin=8]
   * @returns {TooltipPosition}
   */
  function clampTooltipPosition(x, y, tipW, tipH, boundsW, boundsH, margin = 8) {
    const m = Math.max(0, Number(margin) || 0);
    const bw = Math.max(m * 2, Number(boundsW) || 320);
    const bh = Math.max(m * 2, Number(boundsH) || 240);
    const tw = Math.max(0, Number(tipW) || 0);
    const th = Math.max(0, Number(tipH) || 0);
    const maxLeft = Math.max(m, bw - tw - m);
    const maxTop = Math.max(m, bh - th - m);
    return {
      left: Math.min(maxLeft, Math.max(m, Number(x) || 0)),
      top: Math.min(maxTop, Math.max(m, Number(y) || 0)),
    };
  }

  /**
   * Render XSS-safe HTML legend pills for charts.
   * @param {LegendPillItem[]} items
   * @returns {string}
   */
  function renderLegendPills(items) {
    if (!Array.isArray(items) || items.length === 0) return '';
    return items
      .map((item) => {
        const label = escapeText(item?.label || '');
        const color = /^#[0-9a-f]{3,8}$|^var\(--[a-z0-9-]+\)$|^rgba?\([\d.,\s]+\)$/i.test(String(item?.color || ''))
          ? String(item.color)
          : 'var(--core)';
        const valueHtml = item?.value != null ? ` <strong>${escapeText(item.value)}</strong>` : '';
        return `<span class="ms-legend-pill" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--ink-dim);padding:2px 8px;border:1px solid var(--line);border-radius:999px;background:var(--panel-2);"><span style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block;"></span>${label}${valueHtml}</span>`;
      })
      .join('');
  }

  const Chart = {
    createViewBox,
    computeNiceTicks,
    clampTooltipPosition,
    renderLegendPills,
  };

  if (global) {
    global.MoneyApp = global.MoneyApp || {};
    global.MoneyApp.Chart = Chart;
  }
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
