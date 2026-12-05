/**
 * Math and reference data for /card-grading-calculator.
 *
 * Pure functions only: no DOM, no imports. The page script, the build-time
 * worked examples, and the tests all call the same code.
 *
 * Tier numbers are a shared ladder so the four companies can be compared:
 * 11 = "pristine" (above gem mint), 10 = gem mint, 9 = mint, 8 = NM-MT, down to 1.
 * PSA has no tier 11.
 */

export const CHECKED_ON = '5 Dec 2026';

export type CompanyId = 'psa' | 'bgs' | 'sgc' | 'cgc';

export const COMPANY_IDS: CompanyId[] = ['psa', 'bgs', 'sgc', 'cgc'];

export interface CenteringStandard {
  tier: number;
  /** Grade as the company prints it, e.g. "9.5" or "10 Pristine". */
  grade: string;
  /** Largest allowed share of the border on the worse front axis (55 means 55/45). */
  front: number;
  /** BGS 9.5 only: the limit for the better front axis ("50/50 one way, 55/45 the other"). */
  frontBetter?: number;
  /** Largest allowed share on the back, or null when the company prints no back figure. */
  back: number | null;
}

export interface FeeTier {
  id: string;
  name: string;
  fee: number;
  /** Max declared / insured value per card, or null when the company prints none. */
  maxValue: number | null;
  turnaround: string | null;
  minCards?: number;
  membersOnly?: boolean;
  soldOut?: boolean;
  note?: string;
}

export interface Company {
  id: CompanyId;
  name: string;
  short: string;
  /** Highest tier on this company's scale (10 for PSA, 11 where a Pristine grade exists). */
  topTier: number;
  /** What the centering result means at this company. */
  centeringRole: 'grade' | 'subgrade';
  standards: CenteringStandard[];
  /** Extra points PSA allows on the front for some grades when eye appeal is good. */
  leeway?: { points: number; minTier: number; maxTier: number };
  standardsSource: { name: string; url: string; status: string };
  tiers: FeeTier[];
  feesSource: { name: string; url: string; status: string };
  /** True when we could not read the company's own page on the check date. */
  unverified?: boolean;
}

export const COMPANIES: Record<CompanyId, Company> = {
  psa: {
    id: 'psa',
    name: 'PSA',
    short: 'PSA',
    topTier: 10,
    centeringRole: 'grade',
    standards: [
      { tier: 10, grade: '10', front: 55, back: 75 },
      { tier: 9, grade: '9', front: 60, back: 90 },
      { tier: 8, grade: '8', front: 65, back: 90 },
      { tier: 7, grade: '7', front: 70, back: 90 },
      { tier: 6, grade: '6', front: 80, back: 90 },
      { tier: 5, grade: '5', front: 85, back: 90 },
      { tier: 4, grade: '4', front: 85, back: 90 },
      { tier: 3, grade: '3', front: 90, back: 90 },
      { tier: 2, grade: '2', front: 90, back: 90 },
      { tier: 1, grade: '1.5', front: 90, back: 90 },
    ],
    leeway: { points: 5, minTier: 7, maxTier: 9 },
    standardsSource: {
      name: 'PSA Grading Standards',
      url: 'https://www.psacard.com/gradingstandards',
      status: `checked on ${CHECKED_ON}`,
    },
    tiers: [
      {
        id: 'bulk',
        name: 'Bulk (Collectors Club)',
        fee: 31.99,
        maxValue: 500,
        turnaround: '90-110 business days',
        minCards: 15,
        membersOnly: true,
        note: 'Collectors Club members only. Minimum 15 cards per submission, maximum 50 cards per month.',
      },
      { id: 'value', name: 'Value', fee: 39.99, maxValue: 500, turnaround: '75-85 business days' },
      { id: 'standard', name: 'Standard', fee: 59.99, maxValue: 1000, turnaround: '60-70 business days' },
      { id: 'priority', name: 'Priority', fee: 79.99, maxValue: 1500, turnaround: null },
      { id: 'express', name: 'Express', fee: 199, maxValue: 2500, turnaround: null },
      {
        id: 'super-express',
        name: 'Super Express',
        fee: 349,
        maxValue: 5000,
        turnaround: null,
        note: 'Insured-value cap from the 28 Nov 2026 archived copy of the PSA page.',
      },
      {
        id: 'premier',
        name: 'Premier',
        fee: 599,
        maxValue: 10000,
        turnaround: null,
        note: 'Insured-value cap from the 28 Nov 2026 archived copy of the PSA page.',
      },
    ],
    feesSource: {
      name: 'PSA trading card grading prices',
      url: 'https://www.psacard.com/services/tradingcardgrading',
      status: `checked on ${CHECKED_ON}`,
    },
  },
  bgs: {
    id: 'bgs',
    name: 'Beckett (BGS)',
    short: 'BGS',
    topTier: 11,
    centeringRole: 'subgrade',
    standards: [
      { tier: 11, grade: '10 Pristine', front: 50, back: 55 },
      { tier: 10, grade: '9.5', front: 55, frontBetter: 50, back: 60 },
      { tier: 9, grade: '9', front: 55, back: 70 },
      { tier: 8, grade: '8', front: 60, back: 80 },
      { tier: 7, grade: '7', front: 65, back: 90 },
      { tier: 6, grade: '6', front: 70, back: 95 },
      { tier: 5, grade: '5', front: 75, back: 95 },
      { tier: 4, grade: '4', front: 80, back: 100 },
      { tier: 3, grade: '3', front: 85, back: 100 },
      { tier: 2, grade: '2', front: 90, back: 100 },
      { tier: 1, grade: '1', front: 100, back: 100 },
    ],
    standardsSource: {
      name: 'Beckett grading scale',
      url: 'https://www.beckett.com/grading',
      status: `Pristine 10 line checked on ${CHECKED_ON}; 9.5 and lower from Beckett's scale as archived 3 May 2026`,
    },
    tiers: [
      {
        id: 'base',
        name: 'Base, no subgrades',
        fee: 14.95,
        maxValue: null,
        turnaround: '120+ business days',
        soldOut: true,
        note: `Marked sold out on Beckett's page on ${CHECKED_ON}.`,
      },
      {
        id: 'base-sub',
        name: 'Base, with subgrades',
        fee: 17.95,
        maxValue: null,
        turnaround: '120+ business days',
        soldOut: true,
        note: `Marked sold out on Beckett's page on ${CHECKED_ON}.`,
      },
      { id: 'standard', name: 'Standard', fee: 34.95, maxValue: null, turnaround: '45 business days' },
      { id: 'express', name: 'Express', fee: 79.95, maxValue: null, turnaround: '15 business days' },
      { id: 'priority', name: 'Priority', fee: 124.95, maxValue: null, turnaround: '5 business days' },
    ],
    feesSource: {
      name: 'Beckett card grading service levels and pricing',
      url: 'https://www.beckett.com/grading',
      status: `checked on ${CHECKED_ON}`,
    },
  },
  sgc: {
    id: 'sgc',
    name: 'SGC',
    short: 'SGC',
    topTier: 11,
    centeringRole: 'grade',
    standards: [
      { tier: 11, grade: '10 Pristine', front: 50, back: null },
      { tier: 10, grade: '10 Gem', front: 55, back: null },
      { tier: 9, grade: '9', front: 60, back: null },
      { tier: 8, grade: '8', front: 65, back: null },
      { tier: 7, grade: '7', front: 70, back: null },
      { tier: 6, grade: '6', front: 75, back: null },
      { tier: 5, grade: '5', front: 80, back: null },
      { tier: 4, grade: '4', front: 85, back: null },
      { tier: 3, grade: '3', front: 90, back: null },
      { tier: 2, grade: '2', front: 90, back: null },
    ],
    standardsSource: {
      name: 'SGC grading scale',
      url: 'https://gosgc.com/card-grading/scale',
      status: `not readable on ${CHECKED_ON}; figures as reported from SGC's page by independent readers in Sep-Oct 2026`,
    },
    tiers: [
      { id: 'standard-1500', name: 'Standard, value up to $1,500', fee: 50, maxValue: 1500, turnaround: '40+ business days' },
      { id: 'standard-3500', name: 'Standard, value up to $3,500', fee: 85, maxValue: 3500, turnaround: '40+ business days' },
      { id: 'expedited-3500', name: 'Expedited, value up to $3,500', fee: 150, maxValue: 3500, turnaround: '2-3 business days' },
      { id: 'expedited-7500', name: 'Expedited, value up to $7,500', fee: 250, maxValue: 7500, turnaround: '2-3 business days' },
      { id: 'expedited-20000', name: 'Expedited, value up to $20,000', fee: 500, maxValue: 20000, turnaround: '2-3 business days' },
    ],
    feesSource: {
      name: 'SGC services and pricing',
      url: 'https://gosgc.com/card-grading/services-pricing',
      status: `not readable on ${CHECKED_ON}; figures as reported from SGC's page by independent trackers on 23 and 30 Nov 2026`,
    },
    unverified: true,
  },
  cgc: {
    id: 'cgc',
    name: 'CGC Cards',
    short: 'CGC',
    topTier: 11,
    centeringRole: 'grade',
    standards: [
      { tier: 11, grade: 'Pristine 10', front: 50, back: 75 },
      { tier: 10, grade: 'Gem Mint 10', front: 55, back: 75 },
      { tier: 9, grade: '9', front: 60, back: 90 },
      { tier: 8, grade: '8', front: 65, back: null },
      { tier: 7, grade: '7', front: 70, back: null },
      { tier: 6, grade: '6', front: 75, back: null },
      { tier: 4, grade: '4.5', front: 85, back: null },
      { tier: 3, grade: '3.5', front: 90, back: null },
    ],
    standardsSource: {
      name: 'CGC Cards grading scale',
      url: 'https://www.cgccards.com/card-grading/grading-scale/',
      status: `checked on ${CHECKED_ON}`,
    },
    tiers: [
      {
        id: 'bulk',
        name: 'Bulk',
        fee: 17,
        maxValue: 500,
        turnaround: '150 working days',
        minCards: 25,
        note: '25-card minimum.',
      },
      { id: 'economy', name: 'Economy', fee: 20, maxValue: 1000, turnaround: '90 working days' },
      { id: 'standard', name: 'Standard', fee: 55, maxValue: 3000, turnaround: '10 working days' },
      { id: 'express', name: 'Express', fee: 100, maxValue: 10000, turnaround: '5 working days' },
      { id: 'walkthrough', name: 'WalkThrough', fee: 300, maxValue: 100000, turnaround: '2 working days' },
    ],
    feesSource: {
      name: 'CGC Cards services and fees (US direct submissions)',
      url: 'https://www.cgccards.com/submit/services-fees/cgc-grading/',
      status: `checked on ${CHECKED_ON}`,
    },
  },
};

export type ConditionId = 'flawless' | 'gem' | 'mint' | 'nmmt' | 'nm' | 'exmt' | 'ex' | 'vg';

export interface ConditionOption {
  id: ConditionId;
  label: string;
  hint: string;
  /** Best and worst tier this self-assessment supports, before centering. */
  high: number;
  low: number;
}

/**
 * A self-assessment of corners, edges, and surface. The wording follows the
 * PSA grade descriptions; the one-grade spread below the best case is our
 * allowance for flaws you only see under a loupe.
 */
export const CONDITIONS: ConditionOption[] = [
  {
    id: 'flawless',
    label: 'Flawless under magnification',
    hint: 'Nothing to find on either side with a 10x loupe. Rare, even straight from a pack.',
    high: 11,
    low: 10,
  },
  {
    id: 'gem',
    label: 'No flaws to the naked eye',
    hint: 'Four sharp corners, clean edges, full gloss, no print lines or scratches in raking light.',
    high: 10,
    low: 9,
  },
  {
    id: 'mint',
    label: 'One tiny flaw',
    hint: 'A single minor printing imperfection, a faint wax stain on the back, or slightly off-white borders.',
    high: 9,
    low: 8,
  },
  {
    id: 'nmmt',
    label: 'Slight corner or print issue',
    hint: 'The slightest fraying at one or two corners, or a minor print imperfection you can see without a loupe.',
    high: 8,
    low: 7,
  },
  {
    id: 'nm',
    label: 'Light wear on close inspection',
    hint: 'Slight surface wear, slight fraying on some corners, most of the gloss still there.',
    high: 7,
    low: 6,
  },
  {
    id: 'exmt',
    label: 'Visible light wear',
    hint: 'Visible surface wear or a light scratch, slightly fuzzy corners, some gloss lost.',
    high: 6,
    low: 5,
  },
  {
    id: 'ex',
    label: 'Corners starting to round',
    hint: 'Minor corner rounding, more obvious surface wear, minor edge chipping.',
    high: 5,
    low: 4,
  },
  {
    id: 'vg',
    label: 'Rounded corners or a crease',
    hint: 'Rounded corners, a crease, staining, or scuffing. Grade for authentication, not profit.',
    high: 4,
    low: 2,
  },
];

export function conditionById(id: string): ConditionOption {
  return CONDITIONS.find((c) => c.id === id) ?? CONDITIONS[1];
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Share of the combined border held by each side, in percent, from two border widths. */
export function ratioFromBorders(a: number, b: number): { first: number; second: number } | null {
  if (!Number.isFinite(a) || !Number.isFinite(b) || a < 0 || b < 0 || a + b <= 0) return null;
  const first = round1((a / (a + b)) * 100);
  return { first, second: round1(100 - first) };
}

/** The larger share on one axis: 42 and 58 both mean a 58/42 axis. */
export function axisOffset(firstSharePct: number): number {
  const p = Math.min(100, Math.max(0, firstSharePct));
  return round1(Math.max(p, 100 - p));
}

/** "58/42" style label for a share entered as the first side's percent. */
export function ratioLabel(firstSharePct: number): string {
  const off = axisOffset(firstSharePct);
  const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1));
  return `${fmt(off)}/${fmt(round1(100 - off))}`;
}

export interface SideCentering {
  /** Left share of the left+right border, percent. */
  lr: number;
  /** Top share of the top+bottom border, percent. */
  tb: number;
}

/** Worse and better axis of a side, each as the larger share. */
export function sideOffsets(side: SideCentering): { worse: number; better: number } {
  const a = axisOffset(side.lr);
  const b = axisOffset(side.tb);
  return { worse: Math.max(a, b), better: Math.min(a, b) };
}

/**
 * A printed 50/50 cannot be measured exactly, so anything that rounds to
 * 50/50 (up to 50.4/49.6) counts as meeting it.
 */
function limitWithTolerance(limit: number): number {
  return limit === 50 ? 50.4 : limit;
}

function meets(
  std: CenteringStandard,
  front: { worse: number; better: number },
  backWorse: number | null,
  extraFront: number,
): boolean {
  if (front.worse > limitWithTolerance(std.front + extraFront)) return false;
  if (std.frontBetter !== undefined && front.better > limitWithTolerance(std.frontBetter)) return false;
  if (backWorse !== null && std.back !== null && backWorse > limitWithTolerance(std.back)) return false;
  return true;
}

export interface CenteringResult {
  company: CompanyId;
  front: { worse: number; better: number };
  back: { worse: number; better: number } | null;
  /** Highest grade whose printed centering figures the card meets as written. Null when it meets none. */
  strict: CenteringStandard | null;
  /** Same, with PSA's front leeway for good eye appeal applied. Equal to strict elsewhere. */
  lenient: CenteringStandard | null;
  /** The next grade up from strict and what stops the card reaching it. */
  next: { standard: CenteringStandard; blockedBy: ('front' | 'back')[]; frontGap: number; backGap: number } | null;
}

/** Highest grade (or BGS centering subgrade) the measured centering supports. */
export function centeringCeiling(
  companyId: CompanyId,
  frontSide: SideCentering,
  backSide: SideCentering | null,
): CenteringResult {
  const company = COMPANIES[companyId];
  const front = sideOffsets(frontSide);
  const back = backSide ? sideOffsets(backSide) : null;
  const backWorse = back ? back.worse : null;

  const strict = company.standards.find((s) => meets(s, front, backWorse, 0)) ?? null;
  const lw = company.leeway;
  const lenient =
    company.standards.find((s) => {
      const extra = lw && s.tier >= lw.minTier && s.tier <= lw.maxTier ? lw.points : 0;
      return meets(s, front, backWorse, extra);
    }) ?? null;

  let next: CenteringResult['next'] = null;
  const strictIndex = strict ? company.standards.indexOf(strict) : company.standards.length;
  if (strictIndex > 0) {
    const standard = company.standards[strictIndex - 1];
    const frontGap = Math.max(
      0,
      round1(front.worse - standard.front),
      standard.frontBetter !== undefined ? round1(front.better - standard.frontBetter) : 0,
    );
    const backGap =
      backWorse !== null && standard.back !== null ? Math.max(0, round1(backWorse - standard.back)) : 0;
    const blockedBy: ('front' | 'back')[] = [];
    if (!meets({ ...standard, back: null }, front, null, 0)) blockedBy.push('front');
    if (backWorse !== null && standard.back !== null && backWorse > limitWithTolerance(standard.back)) {
      blockedBy.push('back');
    }
    next = { standard, blockedBy, frontGap, backGap };
  }

  return { company: companyId, front, back, strict, lenient, next };
}

/** Label for a tier on a company's scale, e.g. gradeLabel('bgs', 10) is "BGS 9.5". */
export function gradeLabel(companyId: CompanyId, tier: number): string {
  const c = COMPANIES[companyId];
  const t = Math.min(tier, c.topTier);
  if (t <= 0) return `below the ${c.short} scale`;
  if (companyId === 'bgs') {
    if (t === 11) return 'BGS 10 Pristine';
    if (t === 10) return 'BGS 9.5';
  }
  if (companyId === 'sgc') {
    if (t === 11) return 'SGC 10 Pristine';
    if (t === 10) return 'SGC 10 Gem';
  }
  if (companyId === 'cgc') {
    if (t === 11) return 'CGC Pristine 10';
    if (t === 10) return 'CGC Gem Mint 10';
  }
  return `${c.short} ${t}`;
}

/** Tiers the calculator asks a graded value for, best first. */
export function valueTiers(companyId: CompanyId): number[] {
  const top = COMPANIES[companyId].topTier;
  const tiers: number[] = [];
  for (let t = top; t >= 6; t -= 1) tiers.push(t);
  return tiers;
}

export interface GradeRange {
  high: number;
  low: number;
  /** What sets the top of the range. */
  cappedBy: 'centering' | 'condition' | 'both';
}

/** Combine the centering ceiling with the condition estimate into a likely grade range. */
export function likelyRange(companyId: CompanyId, centering: CenteringResult, conditionId: ConditionId): GradeRange {
  const cond = conditionById(conditionId);
  const top = COMPANIES[companyId].topTier;
  const lenientTier = centering.lenient ? centering.lenient.tier : 0;
  const strictTier = centering.strict ? centering.strict.tier : 0;
  const condHigh = Math.min(cond.high, top);
  const condLow = Math.min(cond.low, top);
  const high = Math.min(condHigh, lenientTier);
  const low = Math.min(condLow, strictTier, high);
  const cappedBy = lenientTier < condHigh ? 'centering' : lenientTier === condHigh ? 'both' : 'condition';
  return { high, low, cappedBy };
}

export interface CostInput {
  fee: number;
  /** Whole-package cost to ship to the grader. */
  shipTo: number;
  /** Whole-package return shipping and insurance. */
  shipBack: number;
  /** Cards sharing that package. */
  cards: number;
}

/** All-in grading cost for one card. */
export function costPerCard(input: CostInput): number {
  const cards = Math.max(1, Math.floor(input.cards || 1));
  const shipping = (Math.max(0, input.shipTo || 0) + Math.max(0, input.shipBack || 0)) / cards;
  return round2(Math.max(0, input.fee || 0) + shipping);
}

export interface Outcome {
  /** Cash left after selling the slab and paying grading costs. */
  net: number;
  /** Cash left after selling the card raw today. */
  netRaw: number;
  /** net minus netRaw: what grading added or lost. */
  gain: number;
  /** gain divided by the grading cost, or null when the cost is zero. */
  roi: number | null;
}

/** Result of grading and selling at one grade, compared with selling raw. */
export function gradeOutcome(raw: number, graded: number, cost: number, sellFeePct: number): Outcome {
  const keep = 1 - clampPct(sellFeePct) / 100;
  const net = round2(graded * keep - cost);
  const netRaw = round2(raw * keep);
  const gain = round2(net - netRaw);
  return { net, netRaw, gain, roi: cost > 0 ? round2(gain / cost) : null };
}

/** Graded sale price at which grading exactly matches selling raw. Null when the selling fee is 100%. */
export function breakEvenValue(raw: number, cost: number, sellFeePct: number): number | null {
  const keep = 1 - clampPct(sellFeePct) / 100;
  if (keep <= 0) return null;
  return round2(raw + cost / keep);
}

function clampPct(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(100, Math.max(0, n));
}

/**
 * Cheapest open tier that accepts the declared value and the submission size.
 * Members-only and sold-out tiers are skipped. Falls back to the most
 * expensive tier, flagged, when the value is above every published cap.
 */
export function pickTier(
  companyId: CompanyId,
  declaredValue: number,
  cards: number,
): { tier: FeeTier; overCap: boolean } {
  const open = COMPANIES[companyId].tiers.filter(
    (t) => !t.membersOnly && !t.soldOut && (t.minCards ?? 1) <= Math.max(1, cards),
  );
  const sorted = [...open].sort((a, b) => a.fee - b.fee);
  const fit = sorted.find((t) => t.maxValue === null || declaredValue <= t.maxValue);
  if (fit) return { tier: fit, overCap: false };
  return { tier: sorted[sorted.length - 1], overCap: true };
}

export type VerdictId = 'grade' | 'borderline' | 'skip' | 'incomplete';

export interface CalcState {
  /** Front: left share of the left+right border, percent. */
  fl: number;
  /** Front: top share of the top+bottom border, percent. */
  ft: number;
  /** Back shares, or null when the back has not been measured. */
  bl: number | null;
  bt: number | null;
  cond: ConditionId;
  co: CompanyId;
  /** 'auto', 'custom', or a tier id of the selected company. */
  tier: string;
  /** Per-card fee used when tier is 'custom'. */
  fee: number | null;
  cards: number;
  shipTo: number;
  shipBack: number;
  /** Selling fee percent applied to both the raw and the graded sale. */
  sell: number;
  raw: number | null;
  /** Graded sale values the user entered, keyed by tier. */
  values: Record<number, number>;
}

export const DEFAULT_STATE: CalcState = {
  fl: 50,
  ft: 50,
  bl: null,
  bt: null,
  cond: 'gem',
  co: 'psa',
  tier: 'auto',
  fee: null,
  cards: 1,
  shipTo: 0,
  shipBack: 0,
  sell: 0,
  raw: null,
  values: {},
};

export interface GradeRow {
  tier: number;
  label: string;
  value: number | null;
  outcome: Outcome | null;
  inRange: boolean;
  /** Above what the centering and condition inputs support. */
  aboveRange: boolean;
}

export interface CalcResult {
  centering: CenteringResult;
  allCompanies: CenteringResult[];
  range: GradeRange;
  rangeLabel: string;
  fee: number;
  feeTier: FeeTier | null;
  /** The declared value is above every published cap for this company. */
  overCap: boolean;
  /** The chosen tier's declared-value cap is below a graded value in the likely range. */
  capExceeded: boolean;
  /** Fewer cards than the chosen tier's minimum. */
  belowMinCards: boolean;
  cost: number;
  breakEven: number | null;
  /** Lowest tier whose entered value clears break-even, or null. */
  breakEvenTier: number | null;
  rows: GradeRow[];
  verdict: VerdictId;
  headline: string;
  reason: string;
}

function money(n: number): string {
  const abs = Math.abs(n);
  const s = abs.toLocaleString('en-US', {
    minimumFractionDigits: Number.isInteger(abs) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  return `${n < 0 ? '-' : ''}$${s}`;
}

export function formatMoney(n: number): string {
  return money(n);
}

export function formatSigned(n: number): string {
  return n > 0 ? `+${money(n)}` : money(n);
}

/** Run the whole calculator for one set of inputs. */
export function compute(state: CalcState): CalcResult {
  const company = COMPANIES[state.co];
  const frontSide = { lr: state.fl, tb: state.ft };
  const backSide =
    state.bl !== null || state.bt !== null ? { lr: state.bl ?? 50, tb: state.bt ?? 50 } : null;

  const centering = centeringCeiling(state.co, frontSide, backSide);
  const allCompanies = COMPANY_IDS.map((id) => centeringCeiling(id, frontSide, backSide));
  const range = likelyRange(state.co, centering, state.cond);
  const rangeLabel =
    range.high <= 0
      ? `Below the ${company.short} centering scale`
      : range.low === range.high
        ? gradeLabel(state.co, range.high)
        : `${gradeLabel(state.co, range.low)} to ${gradeLabel(state.co, range.high)}`;

  const tiers = valueTiers(state.co);
  const valueAt = (tier: number): number | null => {
    const v = state.values[tier];
    return typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null;
  };

  const inRangeValues = tiers.filter((t) => t <= range.high && t >= range.low).map(valueAt);
  const known = inRangeValues.filter((v): v is number => v !== null);
  const declared = known.length > 0 ? Math.max(...known) : (state.raw ?? 0);

  let fee = 0;
  let feeTier: FeeTier | null = null;
  let overCap = false;
  if (state.tier === 'custom') {
    fee = Math.max(0, state.fee ?? 0);
  } else {
    const chosen = company.tiers.find((t) => t.id === state.tier);
    if (chosen) {
      feeTier = chosen;
    } else {
      const picked = pickTier(state.co, declared, state.cards);
      feeTier = picked.tier;
      overCap = picked.overCap;
    }
    fee = feeTier.fee;
  }
  const capExceeded = feeTier !== null && feeTier.maxValue !== null && declared > feeTier.maxValue;
  const belowMinCards = feeTier !== null && (feeTier.minCards ?? 1) > Math.max(1, state.cards);

  const cost = costPerCard({ fee, shipTo: state.shipTo, shipBack: state.shipBack, cards: state.cards });
  const raw = state.raw !== null && state.raw >= 0 ? state.raw : null;
  const breakEven = raw !== null ? breakEvenValue(raw, cost, state.sell) : null;

  const rows: GradeRow[] = tiers.map((tier) => {
    const value = valueAt(tier);
    return {
      tier,
      label: gradeLabel(state.co, tier),
      value,
      outcome: raw !== null && value !== null ? gradeOutcome(raw, value, cost, state.sell) : null,
      inRange: tier <= range.high && tier >= range.low,
      aboveRange: tier > range.high,
    };
  });

  let breakEvenTier: number | null = null;
  for (const row of rows) {
    if (row.outcome && row.outcome.gain > 0) breakEvenTier = row.tier;
  }

  const lowestAsked = tiers[tiers.length - 1];
  const highRow = rows.find((r) => r.tier === range.high) ?? null;
  const lowRow = rows.find((r) => r.tier === range.low) ?? null;

  let verdict: VerdictId;
  let headline: string;
  let reason: string;

  if (range.high < lowestAsked) {
    verdict = 'skip';
    headline = 'Not worth grading for profit';
    reason =
      range.high <= 0
        ? `The centering is outside every figure ${company.short} prints, so expect an off-center qualifier or a very low grade.`
        : `The best realistic result is ${gradeLabel(state.co, range.high)}. Low grades rarely sell for more than the raw card plus ${money(cost)} of grading costs. Grade it only if you want it authenticated and slabbed.`;
  } else if (raw === null) {
    verdict = 'incomplete';
    headline = 'Add the raw value to get a verdict';
    reason = `Likely grade: ${rangeLabel}. Enter what the card sells for raw and what it sells for graded, and the calculator does the rest.`;
  } else if (!highRow || highRow.outcome === null) {
    verdict = 'incomplete';
    headline = `Add a ${gradeLabel(state.co, range.high)} value to get a verdict`;
    reason = `Likely grade: ${rangeLabel}. A slab has to sell for more than ${money(breakEven ?? raw + cost)} to beat selling the card raw.`;
  } else {
    const highGain = highRow.outcome.gain;
    const lowKnown = lowRow && lowRow.outcome ? lowRow.outcome.gain : null;
    if (highGain <= 0) {
      verdict = 'skip';
      headline = 'Not worth grading for profit';
      reason = `Even at ${highRow.label}, the top of the likely range, grading leaves you ${money(Math.abs(highGain))} worse off than selling the card raw.`;
    } else if (range.low === range.high) {
      verdict = 'grade';
      headline = 'Worth grading';
      reason = `At ${highRow.label} you clear ${formatSigned(highGain)} over selling raw, after ${money(cost)} of grading costs.`;
    } else if (lowKnown === null) {
      verdict = 'borderline';
      headline = 'Borderline: only the top grade is priced';
      reason = `${highRow.label} clears ${formatSigned(highGain)} over selling raw, but there is no value entered for ${gradeLabel(state.co, range.low)}, the bottom of the likely range. Add it before you submit.`;
    } else if (lowKnown > 0) {
      verdict = 'grade';
      headline = 'Worth grading';
      reason = `Grading beats selling raw across the likely range: ${formatSigned(lowKnown)} at ${lowRow!.label} and ${formatSigned(highGain)} at ${highRow.label}, after ${money(cost)} of grading costs.`;
    } else {
      verdict = 'borderline';
      headline = `Borderline: it only pays at ${highRow.label}`;
      reason = `${highRow.label} clears ${formatSigned(highGain)} over selling raw, but ${lowRow!.label} leaves you ${money(Math.abs(lowKnown))} behind. Submit only if you are confident in the higher grade.`;
    }
  }

  return {
    centering,
    allCompanies,
    range,
    rangeLabel,
    fee,
    feeTier,
    overCap,
    capExceeded,
    belowMinCards,
    cost,
    breakEven,
    breakEvenTier,
    rows,
    verdict,
    headline,
    reason,
  };
}

const NUM_KEYS = ['fl', 'ft', 'cards', 'shipTo', 'shipBack', 'sell'] as const;

function numOrNull(raw: string | null, min: number, max: number): number | null {
  if (raw === null || raw.trim() === '') return null;
  const n = Number(raw);
  if (!Number.isFinite(n)) return null;
  return Math.min(max, Math.max(min, n));
}

/** Query string for a share link. Only values that differ from the defaults are written. */
export function encodeState(state: CalcState): string {
  const p = new URLSearchParams();
  const d = DEFAULT_STATE;
  for (const key of NUM_KEYS) {
    if (state[key] !== d[key]) p.set(key, String(state[key]));
  }
  if (state.bl !== null) p.set('bl', String(state.bl));
  if (state.bt !== null) p.set('bt', String(state.bt));
  if (state.cond !== d.cond) p.set('cond', state.cond);
  if (state.co !== d.co) p.set('co', state.co);
  if (state.tier !== d.tier) p.set('tier', state.tier);
  if (state.tier === 'custom' && state.fee !== null) p.set('fee', String(state.fee));
  if (state.raw !== null) p.set('raw', String(state.raw));
  for (const tier of Object.keys(state.values).map(Number).sort((a, b) => b - a)) {
    const v = state.values[tier];
    if (Number.isFinite(v) && v > 0) p.set(`v${tier}`, String(v));
  }
  return p.toString();
}

/** Read a share link back into a full state. Unknown or broken values fall back to the defaults. */
export function decodeState(query: string): CalcState {
  const p = new URLSearchParams(query);
  const d = DEFAULT_STATE;
  const co = COMPANY_IDS.includes(p.get('co') as CompanyId) ? (p.get('co') as CompanyId) : d.co;
  const condRaw = p.get('cond');
  const cond = CONDITIONS.some((c) => c.id === condRaw) ? (condRaw as ConditionId) : d.cond;
  const tierRaw = p.get('tier');
  const tier =
    tierRaw === 'custom' || COMPANIES[co].tiers.some((t) => t.id === tierRaw) ? (tierRaw as string) : 'auto';
  const values: Record<number, number> = {};
  for (const t of valueTiers(co)) {
    const v = numOrNull(p.get(`v${t}`), 0, 1e9);
    if (v !== null && v > 0) values[t] = v;
  }
  return {
    fl: numOrNull(p.get('fl'), 0, 100) ?? d.fl,
    ft: numOrNull(p.get('ft'), 0, 100) ?? d.ft,
    bl: numOrNull(p.get('bl'), 0, 100),
    bt: numOrNull(p.get('bt'), 0, 100),
    cond,
    co,
    tier,
    fee: tier === 'custom' ? numOrNull(p.get('fee'), 0, 1e9) : null,
    cards: Math.max(1, Math.floor(numOrNull(p.get('cards'), 1, 10000) ?? d.cards)),
    shipTo: numOrNull(p.get('shipTo'), 0, 1e9) ?? d.shipTo,
    shipBack: numOrNull(p.get('shipBack'), 0, 1e9) ?? d.shipBack,
    sell: numOrNull(p.get('sell'), 0, 100) ?? d.sell,
    raw: numOrNull(p.get('raw'), 0, 1e9),
    values,
  };
}
