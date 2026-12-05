import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPANIES,
  COMPANY_IDS,
  CONDITIONS,
  DEFAULT_STATE,
  axisOffset,
  breakEvenValue,
  centeringCeiling,
  compute,
  costPerCard,
  decodeState,
  encodeState,
  formatMoney,
  formatSigned,
  gradeLabel,
  gradeOutcome,
  likelyRange,
  pickTier,
  ratioFromBorders,
  ratioLabel,
  sideOffsets,
  valueTiers,
} from '../src/lib/grading-calculator.ts';
import type { CalcState } from '../src/lib/grading-calculator.ts';

const centered = { lr: 50, tb: 50 };
const state = (patch: Partial<CalcState>): CalcState => ({ ...DEFAULT_STATE, values: {}, ...patch });

test('ratioFromBorders turns two border widths into shares', () => {
  assert.deepEqual(ratioFromBorders(3, 2), { first: 60, second: 40 });
  assert.deepEqual(ratioFromBorders(2, 3), { first: 40, second: 60 });
  assert.deepEqual(ratioFromBorders(2.1, 2.1), { first: 50, second: 50 });
  assert.deepEqual(ratioFromBorders(1, 2), { first: 33.3, second: 66.7 });
});

test('ratioFromBorders rejects impossible input', () => {
  assert.equal(ratioFromBorders(0, 0), null);
  assert.equal(ratioFromBorders(-1, 2), null);
  assert.equal(ratioFromBorders(Number.NaN, 2), null);
});

test('axisOffset is the larger share whichever side is entered', () => {
  assert.equal(axisOffset(42), 58);
  assert.equal(axisOffset(58), 58);
  assert.equal(axisOffset(50), 50);
  assert.equal(axisOffset(0), 100);
  assert.equal(axisOffset(140), 100);
});

test('ratioLabel prints the larger share first', () => {
  assert.equal(ratioLabel(42), '58/42');
  assert.equal(ratioLabel(55), '55/45');
  assert.equal(ratioLabel(47.5), '52.5/47.5');
});

test('sideOffsets reports worse and better axis', () => {
  assert.deepEqual(sideOffsets({ lr: 40, tb: 52 }), { worse: 60, better: 52 });
});

test('PSA front thresholds: 55/45 is a 10, 56/44 is not', () => {
  assert.equal(centeringCeiling('psa', { lr: 55, tb: 50 }, null).strict?.grade, '10');
  assert.equal(centeringCeiling('psa', { lr: 45, tb: 50 }, null).strict?.grade, '10');
  assert.equal(centeringCeiling('psa', { lr: 56, tb: 50 }, null).strict?.grade, '9');
  assert.equal(centeringCeiling('psa', { lr: 60, tb: 50 }, null).strict?.grade, '9');
  assert.equal(centeringCeiling('psa', { lr: 60.1, tb: 50 }, null).strict?.grade, '8');
  assert.equal(centeringCeiling('psa', { lr: 65, tb: 50 }, null).strict?.grade, '8');
  assert.equal(centeringCeiling('psa', { lr: 70, tb: 50 }, null).strict?.grade, '7');
  assert.equal(centeringCeiling('psa', { lr: 80, tb: 50 }, null).strict?.grade, '6');
  assert.equal(centeringCeiling('psa', { lr: 85, tb: 50 }, null).strict?.grade, '5');
  assert.equal(centeringCeiling('psa', { lr: 90, tb: 50 }, null).strict?.grade, '3');
});

test('the worse of the two front axes decides', () => {
  assert.equal(centeringCeiling('psa', { lr: 50, tb: 68 }, null).strict?.grade, '7');
  assert.equal(centeringCeiling('psa', { lr: 68, tb: 50 }, null).strict?.grade, '7');
});

test('PSA back: 75/25 keeps a 10, anything worse drops to a 9, 90/10 is the floor', () => {
  assert.equal(centeringCeiling('psa', centered, { lr: 75, tb: 50 }).strict?.grade, '10');
  assert.equal(centeringCeiling('psa', centered, { lr: 76, tb: 50 }).strict?.grade, '9');
  assert.equal(centeringCeiling('psa', centered, { lr: 90, tb: 50 }).strict?.grade, '9');
  assert.equal(centeringCeiling('psa', centered, { lr: 91, tb: 50 }).strict, null);
});

test('centering worse than every printed figure meets no grade', () => {
  const r = centeringCeiling('psa', { lr: 95, tb: 50 }, null);
  assert.equal(r.strict, null);
  assert.equal(r.lenient, null);
});

test('PSA 5-point front leeway applies to 7, 8 and 9 but not to a 10', () => {
  const at58 = centeringCeiling('psa', { lr: 58, tb: 50 }, null);
  assert.equal(at58.strict?.grade, '9');
  assert.equal(at58.lenient?.grade, '9');

  const at63 = centeringCeiling('psa', { lr: 63, tb: 50 }, null);
  assert.equal(at63.strict?.grade, '8');
  assert.equal(at63.lenient?.grade, '9');

  const at68 = centeringCeiling('psa', { lr: 68, tb: 50 }, null);
  assert.equal(at68.strict?.grade, '7');
  assert.equal(at68.lenient?.grade, '8');

  const at75 = centeringCeiling('psa', { lr: 75, tb: 50 }, null);
  assert.equal(at75.strict?.grade, '6');
  assert.equal(at75.lenient?.grade, '7');

  const at82 = centeringCeiling('psa', { lr: 82, tb: 50 }, null);
  assert.equal(at82.strict?.grade, '5');
  assert.equal(at82.lenient?.grade, '5');
});

test('companies without a leeway rule give the same strict and lenient result', () => {
  for (const id of ['bgs', 'sgc', 'cgc'] as const) {
    const r = centeringCeiling(id, { lr: 63, tb: 50 }, null);
    assert.equal(r.strict?.grade, r.lenient?.grade);
  }
});

test('BGS: 50/50 all around for a 10, one axis at 55/45 for a 9.5, both for a 9', () => {
  assert.equal(centeringCeiling('bgs', { lr: 50, tb: 50 }, null).strict?.grade, '10 Pristine');
  assert.equal(centeringCeiling('bgs', { lr: 50.4, tb: 49.7 }, null).strict?.grade, '10 Pristine');
  assert.equal(centeringCeiling('bgs', { lr: 51, tb: 50 }, null).strict?.grade, '9.5');
  assert.equal(centeringCeiling('bgs', { lr: 55, tb: 50 }, null).strict?.grade, '9.5');
  assert.equal(centeringCeiling('bgs', { lr: 55, tb: 55 }, null).strict?.grade, '9');
  assert.equal(centeringCeiling('bgs', { lr: 53, tb: 52 }, null).strict?.grade, '9');
  assert.equal(centeringCeiling('bgs', { lr: 56, tb: 50 }, null).strict?.grade, '8');
  assert.equal(centeringCeiling('bgs', { lr: 61, tb: 50 }, null).strict?.grade, '7');
});

test('BGS back figures cap the centering subgrade', () => {
  assert.equal(centeringCeiling('bgs', centered, { lr: 55, tb: 50 }).strict?.grade, '10 Pristine');
  assert.equal(centeringCeiling('bgs', centered, { lr: 60, tb: 50 }).strict?.grade, '9.5');
  assert.equal(centeringCeiling('bgs', centered, { lr: 70, tb: 50 }).strict?.grade, '9');
  assert.equal(centeringCeiling('bgs', centered, { lr: 80, tb: 50 }).strict?.grade, '8');
  assert.equal(centeringCeiling('bgs', centered, { lr: 90, tb: 50 }).strict?.grade, '7');
});

test('SGC prints no back figure, so the back never caps the result', () => {
  assert.equal(centeringCeiling('sgc', centered, { lr: 90, tb: 90 }).strict?.grade, '10 Pristine');
  assert.equal(centeringCeiling('sgc', { lr: 55, tb: 50 }, null).strict?.grade, '10 Gem');
  assert.equal(centeringCeiling('sgc', { lr: 60, tb: 50 }, null).strict?.grade, '9');
  assert.equal(centeringCeiling('sgc', { lr: 75, tb: 50 }, null).strict?.grade, '6');
});

test('CGC: Pristine needs 50/50, Gem Mint 55/45 with a 75/25 back, 9 allows 60/40 and 90/10', () => {
  assert.equal(centeringCeiling('cgc', centered, null).strict?.grade, 'Pristine 10');
  assert.equal(centeringCeiling('cgc', { lr: 54, tb: 50 }, null).strict?.grade, 'Gem Mint 10');
  assert.equal(centeringCeiling('cgc', { lr: 54, tb: 50 }, { lr: 80, tb: 50 }).strict?.grade, '9');
  assert.equal(centeringCeiling('cgc', { lr: 60, tb: 50 }, { lr: 90, tb: 50 }).strict?.grade, '9');
  assert.equal(centeringCeiling('cgc', { lr: 72, tb: 50 }, null).strict?.grade, '6');
  assert.equal(centeringCeiling('cgc', { lr: 80, tb: 50 }, null).strict?.grade, '4.5');
});

test('every company lists standards from best to worst with non-tightening limits', () => {
  for (const id of COMPANY_IDS) {
    const s = COMPANIES[id].standards;
    for (let i = 1; i < s.length; i += 1) {
      assert.ok(s[i].tier < s[i - 1].tier, `${id} tiers descend`);
      assert.ok(s[i].front >= s[i - 1].front, `${id} front limits loosen`);
      const a = s[i - 1].back;
      const b = s[i].back;
      if (a !== null && b !== null) assert.ok(b >= a, `${id} back limits loosen`);
    }
  }
});

test('next reports what blocks the grade above', () => {
  const r = centeringCeiling('psa', { lr: 58, tb: 50 }, { lr: 80, tb: 50 });
  assert.equal(r.strict?.grade, '9');
  assert.equal(r.next?.standard.grade, '10');
  assert.deepEqual(r.next?.blockedBy, ['front', 'back']);
  assert.equal(r.next?.frontGap, 3);
  assert.equal(r.next?.backGap, 5);

  const top = centeringCeiling('psa', centered, null);
  assert.equal(top.next, null);

  const bgs = centeringCeiling('bgs', { lr: 53, tb: 52 }, null);
  assert.equal(bgs.next?.standard.grade, '9.5');
  assert.deepEqual(bgs.next?.blockedBy, ['front']);
  assert.equal(bgs.next?.frontGap, 2);
});

test('gradeLabel uses each company’s own names', () => {
  assert.equal(gradeLabel('psa', 10), 'PSA 10');
  assert.equal(gradeLabel('psa', 11), 'PSA 10');
  assert.equal(gradeLabel('bgs', 11), 'BGS 10 Pristine');
  assert.equal(gradeLabel('bgs', 10), 'BGS 9.5');
  assert.equal(gradeLabel('bgs', 9), 'BGS 9');
  assert.equal(gradeLabel('sgc', 10), 'SGC 10 Gem');
  assert.equal(gradeLabel('cgc', 11), 'CGC Pristine 10');
});

test('valueTiers asks for the top grades down to a 6', () => {
  assert.deepEqual(valueTiers('psa'), [10, 9, 8, 7, 6]);
  assert.deepEqual(valueTiers('bgs'), [11, 10, 9, 8, 7, 6]);
});

test('likelyRange: the lower of condition and centering sets each end', () => {
  const clean = centeringCeiling('psa', centered, null);
  assert.deepEqual(likelyRange('psa', clean, 'gem'), { high: 10, low: 9, cappedBy: 'both' });
  assert.deepEqual(likelyRange('psa', clean, 'nmmt'), { high: 8, low: 7, cappedBy: 'condition' });
  assert.deepEqual(likelyRange('psa', clean, 'flawless'), { high: 10, low: 10, cappedBy: 'both' });

  const off = centeringCeiling('psa', { lr: 63, tb: 50 }, null);
  assert.deepEqual(likelyRange('psa', off, 'gem'), { high: 9, low: 8, cappedBy: 'centering' });

  const wayOff = centeringCeiling('psa', { lr: 95, tb: 50 }, null);
  assert.deepEqual(likelyRange('psa', wayOff, 'gem'), { high: 0, low: 0, cappedBy: 'centering' });

  const bgs = centeringCeiling('bgs', centered, null);
  assert.deepEqual(likelyRange('bgs', bgs, 'flawless'), { high: 11, low: 10, cappedBy: 'both' });
});

test('every condition option has a sane range', () => {
  for (const c of CONDITIONS) assert.ok(c.low <= c.high && c.low >= 1 && c.high <= 11, c.id);
});

test('costPerCard adds the fee to this card’s share of shipping', () => {
  assert.equal(costPerCard({ fee: 39.99, shipTo: 8, shipBack: 12, cards: 1 }), 59.99);
  assert.equal(costPerCard({ fee: 20, shipTo: 20, shipBack: 40, cards: 10 }), 26);
  assert.equal(costPerCard({ fee: 17, shipTo: 0, shipBack: 0, cards: 25 }), 17);
  assert.equal(costPerCard({ fee: 10, shipTo: 10, shipBack: 0, cards: 3 }), 13.33);
});

test('costPerCard treats a zero or negative card count as one card', () => {
  assert.equal(costPerCard({ fee: 10, shipTo: 10, shipBack: 10, cards: 0 }), 30);
  assert.equal(costPerCard({ fee: 10, shipTo: -5, shipBack: 10, cards: -2 }), 20);
});

test('gradeOutcome compares the slab with selling raw', () => {
  assert.deepEqual(gradeOutcome(60, 220, 59.99, 0), { net: 160.01, netRaw: 60, gain: 100.01, roi: 1.67 });
  assert.deepEqual(gradeOutcome(60, 90, 59.99, 0), { net: 30.01, netRaw: 60, gain: -29.99, roi: -0.5 });
});

test('gradeOutcome applies the selling fee to both sales', () => {
  const o = gradeOutcome(100, 300, 50, 10);
  assert.equal(o.net, 220);
  assert.equal(o.netRaw, 90);
  assert.equal(o.gain, 130);
  assert.equal(o.roi, 2.6);
});

test('gradeOutcome has no ROI when grading costs nothing', () => {
  assert.equal(gradeOutcome(10, 20, 0, 0).roi, null);
});

test('breakEvenValue is raw plus cost, grossed up for selling fees', () => {
  assert.equal(breakEvenValue(60, 59.99, 0), 119.99);
  assert.equal(breakEvenValue(100, 45, 10), 150);
  assert.equal(breakEvenValue(100, 45, 100), null);
});

test('a slab sold at the break-even value gains exactly nothing', () => {
  for (const [raw, cost, fee] of [
    [60, 59.99, 0],
    [100, 45, 10],
    [400, 84.99, 13.25],
    [20, 26, 5],
  ]) {
    const be = breakEvenValue(raw, cost, fee);
    assert.ok(be !== null);
    assert.ok(Math.abs(gradeOutcome(raw, be, cost, fee).gain) <= 0.01, `${raw}/${cost}/${fee}`);
  }
});

test('pickTier chooses the cheapest open tier that covers the declared value', () => {
  assert.equal(pickTier('psa', 200, 1).tier.id, 'value');
  assert.equal(pickTier('psa', 500, 1).tier.id, 'value');
  assert.equal(pickTier('psa', 501, 1).tier.id, 'standard');
  assert.equal(pickTier('psa', 1200, 1).tier.id, 'priority');
  assert.equal(pickTier('psa', 9000, 1).tier.id, 'premier');
});

test('pickTier never auto-selects members-only or sold-out tiers', () => {
  assert.equal(pickTier('psa', 100, 20).tier.id, 'value');
  assert.equal(pickTier('bgs', 100, 1).tier.id, 'standard');
});

test('pickTier respects card minimums', () => {
  assert.equal(pickTier('cgc', 100, 1).tier.id, 'economy');
  assert.equal(pickTier('cgc', 100, 25).tier.id, 'bulk');
  assert.equal(pickTier('cgc', 800, 25).tier.id, 'economy');
});

test('pickTier flags a value above every cap', () => {
  const r = pickTier('psa', 50000, 1);
  assert.equal(r.overCap, true);
  assert.equal(r.tier.id, 'premier');
});

test('fee tiers are internally consistent', () => {
  for (const id of COMPANY_IDS) {
    const ids = new Set<string>();
    for (const t of COMPANIES[id].tiers) {
      assert.ok(t.fee > 0, `${id}/${t.id} fee`);
      assert.ok(!ids.has(t.id), `${id}/${t.id} unique`);
      ids.add(t.id);
    }
  }
});

test('compute: clean card that only pays as a 10 is borderline', () => {
  const r = compute(
    state({ fl: 54, ft: 52, bl: 60, bt: 50, shipTo: 8, shipBack: 12, raw: 60, values: { 10: 220, 9: 90, 8: 55 } }),
  );
  assert.equal(r.rangeLabel, 'PSA 9 to PSA 10');
  assert.equal(r.feeTier?.id, 'value');
  assert.equal(r.cost, 59.99);
  assert.equal(r.breakEven, 119.99);
  assert.equal(r.verdict, 'borderline');
  assert.equal(r.rows.find((x) => x.tier === 10)?.outcome?.gain, 100.01);
  assert.equal(r.rows.find((x) => x.tier === 9)?.outcome?.gain, -29.99);
  assert.equal(r.breakEvenTier, 10);
});

test('compute: off-center card that still pays across its range is worth grading', () => {
  const r = compute(
    state({
      fl: 68,
      ft: 55,
      bl: 80,
      bt: 50,
      cond: 'nmmt',
      shipTo: 10,
      shipBack: 15,
      raw: 400,
      values: { 8: 900, 7: 600 },
    }),
  );
  assert.equal(r.centering.strict?.grade, '7');
  assert.equal(r.centering.lenient?.grade, '8');
  assert.equal(r.rangeLabel, 'PSA 7 to PSA 8');
  assert.equal(r.feeTier?.id, 'standard');
  assert.equal(r.cost, 84.99);
  assert.equal(r.breakEven, 484.99);
  assert.equal(r.verdict, 'grade');
});

test('compute: cheap card loses money even at the top grade', () => {
  const r = compute(
    state({ co: 'cgc', cards: 10, shipTo: 20, shipBack: 40, raw: 20, cond: 'gem', fl: 52, values: { 10: 45, 9: 22 } }),
  );
  assert.equal(r.feeTier?.id, 'economy');
  assert.equal(r.cost, 26);
  assert.equal(r.breakEven, 46);
  assert.equal(r.verdict, 'skip');
  assert.equal(r.rows.find((x) => x.tier === 10)?.outcome?.gain, -1);
});

test('compute: no raw value means no verdict yet', () => {
  const r = compute(state({}));
  assert.equal(r.verdict, 'incomplete');
  assert.equal(r.breakEven, null);
});

test('compute: raw value without a graded value for the top of the range is incomplete', () => {
  const r = compute(state({ raw: 50, values: { 8: 70 } }));
  assert.equal(r.verdict, 'incomplete');
  assert.equal(r.breakEven, 89.99);
});

test('compute: a priced top grade with an unpriced bottom grade is borderline', () => {
  const r = compute(state({ raw: 50, values: { 10: 400 } }));
  assert.equal(r.verdict, 'borderline');
});

test('compute: a one-grade range that pays is worth grading', () => {
  const r = compute(state({ cond: 'flawless', raw: 50, values: { 10: 400 } }));
  assert.equal(r.rangeLabel, 'PSA 10');
  assert.equal(r.verdict, 'grade');
});

test('compute: a likely grade below the priced grades is a skip', () => {
  const r = compute(state({ cond: 'vg', raw: 50, values: { 10: 400 } }));
  assert.equal(r.verdict, 'skip');
  const off = compute(state({ fl: 97, raw: 50, values: { 10: 400 } }));
  assert.equal(off.verdict, 'skip');
  assert.equal(off.range.high, 0);
});

test('compute: grades above the centering ceiling are flagged', () => {
  const r = compute(state({ fl: 63, raw: 50, values: { 10: 400, 9: 120, 8: 60 } }));
  assert.equal(r.rows.find((x) => x.tier === 10)?.aboveRange, true);
  assert.equal(r.rows.find((x) => x.tier === 9)?.inRange, true);
  assert.equal(r.rows.find((x) => x.tier === 8)?.inRange, true);
});

test('compute: auto tier follows the graded value in the likely range', () => {
  const r = compute(state({ raw: 300, values: { 10: 1400, 9: 700 } }));
  assert.equal(r.feeTier?.id, 'priority');
  assert.equal(r.capExceeded, false);
});

test('compute: a hand-picked tier that is too small for the value is flagged', () => {
  const r = compute(state({ tier: 'value', raw: 300, values: { 10: 1400, 9: 700 } }));
  assert.equal(r.feeTier?.id, 'value');
  assert.equal(r.capExceeded, true);
});

test('compute: a tier with a card minimum is flagged for small submissions', () => {
  assert.equal(compute(state({ co: 'cgc', tier: 'bulk', cards: 3 })).belowMinCards, true);
  assert.equal(compute(state({ co: 'cgc', tier: 'bulk', cards: 25 })).belowMinCards, false);
});

test('compute: custom fee replaces the published tier', () => {
  const r = compute(state({ tier: 'custom', fee: 25, raw: 100, values: { 10: 300, 9: 150 } }));
  assert.equal(r.feeTier, null);
  assert.equal(r.fee, 25);
  assert.equal(r.cost, 25);
  assert.equal(r.verdict, 'grade');
});

test('compute: results cover all four companies at once', () => {
  const r = compute(state({ fl: 55, ft: 50 }));
  assert.deepEqual(
    r.allCompanies.map((c) => `${c.company}:${c.strict?.grade}`),
    ['psa:10', 'bgs:9.5', 'sgc:10 Gem', 'cgc:Gem Mint 10'],
  );
});

test('formatMoney and formatSigned', () => {
  assert.equal(formatMoney(1234.5), '$1,234.50');
  assert.equal(formatMoney(20), '$20');
  assert.equal(formatMoney(-29.99), '-$29.99');
  assert.equal(formatSigned(100.01), '+$100.01');
  assert.equal(formatSigned(-1), '-$1');
  assert.equal(formatSigned(0), '$0');
});

test('encodeState writes only what differs from the defaults', () => {
  assert.equal(encodeState(DEFAULT_STATE), '');
  assert.equal(encodeState(state({ fl: 58, raw: 60, values: { 10: 220, 9: 90 } })), 'fl=58&raw=60&v10=220&v9=90');
});

test('share links round-trip the full state', () => {
  const s = state({
    fl: 42.5,
    ft: 53,
    bl: 61,
    bt: 48,
    cond: 'mint',
    co: 'bgs',
    tier: 'express',
    cards: 12,
    shipTo: 18.5,
    shipBack: 32,
    sell: 13.25,
    raw: 140,
    values: { 11: 2500, 10: 600, 9: 210 },
  });
  assert.deepEqual(decodeState(encodeState(s)), s);

  const custom = state({ tier: 'custom', fee: 22.5, raw: 10 });
  assert.deepEqual(decodeState(encodeState(custom)), custom);
});

test('decodeState ignores junk and clamps out-of-range values', () => {
  const s = decodeState('fl=abc&ft=140&co=xyz&cond=nope&tier=nonsense&cards=0&sell=250&raw=-5&v10=-3&v9=12');
  assert.equal(s.fl, 50);
  assert.equal(s.ft, 100);
  assert.equal(s.co, 'psa');
  assert.equal(s.cond, 'gem');
  assert.equal(s.tier, 'auto');
  assert.equal(s.cards, 1);
  assert.equal(s.sell, 100);
  assert.equal(s.raw, 0);
  assert.deepEqual(s.values, { 9: 12 });
});

test('decodeState drops a tier id that belongs to another company', () => {
  assert.equal(decodeState('co=cgc&tier=premier').tier, 'auto');
  assert.equal(decodeState('co=cgc&tier=economy').tier, 'economy');
});

test('decodeState only keeps graded values the selected company has a grade for', () => {
  assert.deepEqual(decodeState('co=psa&v11=900&v10=500').values, { 10: 500 });
  assert.deepEqual(decodeState('co=sgc&v11=900&v10=500').values, { 11: 900, 10: 500 });
});
