import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import '../js/engines/fire.js';

const { calculateFireMetrics } = globalThis.MoneyApp.FIRE;

describe('Track 5 — FIRE & Financial Freedom Engine', () => {
  it('computes deterministic FIRE target, Lean/Fat bands, and Fisher real vs nominal return', () => {
    const real = calculateFireMetrics({
      currentPortfolio: 1_000_000,
      monthlySavings: 25_000,
      monthlyExpenses: 40_000,
      expectedReturnPct: 7,
      inflationPct: 3,
      swrPct: 4,
      useRealTerms: true,
    });
    assert.equal(real.annualExpenses, 480_000);
    assert.equal(real.fireNumber, 12_000_000);
    assert.equal(real.leanFireNumber, 9_000_000);
    assert.equal(real.fatFireNumber, 18_000_000);
    assert.equal(real.monthlyPassiveIncomeAtFire, 40_000);
    assert.equal(real.milestones.length, 4);
    assert.equal(real.effectiveAnnualReturnPct, 3.88);
    assert.ok(real.yearsToFire > 0 && real.yearsToFire < 40);

    const nominal = calculateFireMetrics({
      currentPortfolio: 1_000_000,
      monthlySavings: 25_000,
      monthlyExpenses: 40_000,
      expectedReturnPct: 7,
      inflationPct: 3,
      swrPct: 4,
      useRealTerms: false,
    });
    assert.equal(nominal.effectiveAnnualReturnPct, 7);
    assert.ok(nominal.yearsToFire < real.yearsToFire, 'Nominal return must reach FIRE faster than inflation-adjusted');
  });

  it('handles edge cases cleanly without NaN or Infinity', () => {
    const reached = calculateFireMetrics({
      currentPortfolio: 15_000_000,
      monthlySavings: 0,
      monthlyExpenses: 40_000,
      swrPct: 4,
    });
    assert.equal(reached.yearsToFire, 0);
    assert.equal(reached.progressPct, 100);

    const unreachable = calculateFireMetrics({
      currentPortfolio: 0,
      monthlySavings: 0,
      monthlyExpenses: 50_000,
      expectedReturnPct: 0,
      inflationPct: 0,
      swrPct: 4,
    });
    assert.equal(unreachable.yearsToFire, null);

    const sanitized = calculateFireMetrics({
      currentPortfolio: -500,
      monthlySavings: Number.NaN,
      monthlyExpenses: -100,
      swrPct: 0,
    });
    assert.equal(sanitized.fireNumber, 0);
    assert.equal(sanitized.yearsToFire, 0);
  });

  it('passes 100-iteration fuzz check with finite outputs and savings monotonicity', () => {
    let seed = 1337;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0x100000000;
    };
    for (let i = 0; i < 100; i++) {
      const currentPortfolio = Math.floor(rand() * 10_000_000);
      const monthlyExpenses = 10_000 + Math.floor(rand() * 120_000);
      const monthlySavings = Math.floor(rand() * 60_000);
      const expectedReturnPct = 1 + rand() * 12;
      const inflationPct = rand() * 6;
      const swrPct = 2 + rand() * 6;

      const low = calculateFireMetrics({
        currentPortfolio,
        monthlySavings,
        monthlyExpenses,
        expectedReturnPct,
        inflationPct,
        swrPct,
        useRealTerms: true,
      });
      const high = calculateFireMetrics({
        currentPortfolio,
        monthlySavings: monthlySavings + 20_000,
        monthlyExpenses,
        expectedReturnPct,
        inflationPct,
        swrPct,
        useRealTerms: true,
      });

      assert.ok(Number.isFinite(low.fireNumber) && Number.isFinite(low.progressPct));
      assert.ok(low.yearsToFire === null || Number.isFinite(low.yearsToFire));
      if (low.yearsToFire !== null && high.yearsToFire !== null) {
        assert.ok(high.yearsToFire <= low.yearsToFire, 'Higher savings must never increase yearsToFire');
      }
    }
  });
});
