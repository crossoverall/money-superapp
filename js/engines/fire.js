/**
 * Money Superapp — FIRE & Financial Freedom Calculator Engine (Track 5 — v2.9.0)
 * Pure zero-dependency computation with Fisher real return adjustment and 100-year compounding cap.
 */
((global) => {
  /**
   * @typedef {Object} FireParams
   * @property {number} [currentPortfolio=0] - Current investable portfolio (THB)
   * @property {number} [monthlySavings=0] - Monthly contribution (THB/mo)
   * @property {number} [monthlyExpenses=0] - Target retirement monthly spending (THB/mo)
   * @property {number} [expectedReturnPct=7] - Nominal annual return (%)
   * @property {number} [inflationPct=3] - Expected annual inflation (%)
   * @property {number} [swrPct=4] - Safe Withdrawal Rate (%)
   * @property {boolean} [useRealTerms=true] - Use Fisher inflation-adjusted real return
   */

  /**
   * @typedef {Object} FireMilestone
   * @property {number} pct
   * @property {number} targetAmount
   * @property {boolean} reached
   */

  /**
   * @typedef {Object} FireMetrics
   * @property {number} annualExpenses
   * @property {number} fireNumber
   * @property {number} leanFireNumber
   * @property {number} fatFireNumber
   * @property {number} progressPct
   * @property {number} effectiveAnnualReturnPct
   * @property {number|null} yearsToFire
   * @property {number} monthlyPassiveIncomeAtFire
   * @property {FireMilestone[]} milestones
   */

  function sanitizeNonNegative(val, fallback = 0) {
    const n = Number(val);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return n;
  }

  /**
   * Calculate FIRE target, Lean/Fat bands, progress, and time to independence.
   * @param {FireParams} params
   * @returns {FireMetrics}
   */
  function calculateFireMetrics(params = {}) {
    const p = params && typeof params === 'object' ? params : {};
    const currentPortfolio = sanitizeNonNegative(p.currentPortfolio, 0);
    const monthlySavings = sanitizeNonNegative(p.monthlySavings, 0);
    const monthlyExpenses = sanitizeNonNegative(p.monthlyExpenses, 0);
    const expectedReturnPct = Number.isFinite(Number(p.expectedReturnPct))
      ? Math.max(-20, Math.min(30, Number(p.expectedReturnPct)))
      : 7;
    const inflationPct = Number.isFinite(Number(p.inflationPct))
      ? Math.max(0, Math.min(20, Number(p.inflationPct)))
      : 3;
    const swrRaw = Number(p.swrPct);
    const swrPct = Number.isFinite(swrRaw) ? Math.max(0.5, Math.min(20, swrRaw)) : 4;
    const useRealTerms = p.useRealTerms !== false;

    const annualExpenses = Math.round(monthlyExpenses * 12);
    const fireNumber = annualExpenses > 0 ? Math.round(annualExpenses / (swrPct / 100)) : 0;
    const leanFireNumber = Math.round(fireNumber * 0.75);
    const fatFireNumber = Math.round(fireNumber * 1.5);
    const progressPct =
      fireNumber > 0
        ? Math.min(100, Math.round((currentPortfolio / fireNumber) * 1000) / 10)
        : currentPortfolio > 0
          ? 100
          : 0;

    const nominalRate = expectedReturnPct / 100;
    const inflRate = inflationPct / 100;
    const effectiveRate = useRealTerms ? (1 + nominalRate) / (1 + inflRate) - 1 : nominalRate;
    const effectiveAnnualReturnPct = Math.round(effectiveRate * 10000) / 100;

    let yearsToFire = null;
    if (fireNumber <= 0 || currentPortfolio >= fireNumber) {
      yearsToFire = 0;
    } else {
      const monthlyRate = (1 + effectiveRate) ** (1 / 12) - 1;
      let bal = currentPortfolio;
      const maxMonths = 1200; // 100-year cap
      for (let m = 1; m <= maxMonths; m++) {
        bal = bal * (1 + monthlyRate) + monthlySavings;
        if (bal >= fireNumber) {
          yearsToFire = Math.round((m / 12) * 10) / 10;
          break;
        }
        if (bal <= 0 && monthlySavings <= 0) {
          break;
        }
      }
    }

    const monthlyPassiveIncomeAtFire = Math.round((fireNumber * (swrPct / 100)) / 12);
    const milestones = [25, 50, 75, 100].map((pct) => {
      const targetAmount = Math.round((fireNumber * pct) / 100);
      return {
        pct,
        targetAmount,
        reached: fireNumber === 0 ? true : currentPortfolio >= targetAmount,
      };
    });

    return {
      annualExpenses,
      fireNumber,
      leanFireNumber,
      fatFireNumber,
      progressPct,
      effectiveAnnualReturnPct,
      yearsToFire,
      monthlyPassiveIncomeAtFire,
      milestones,
    };
  }

  const FIRE = {
    calculateFireMetrics,
  };

  if (global) {
    global.MoneyApp = global.MoneyApp || {};
    global.MoneyApp.FIRE = FIRE;
  }
})(typeof window !== 'undefined' ? window : typeof globalThis !== 'undefined' ? globalThis : this);
