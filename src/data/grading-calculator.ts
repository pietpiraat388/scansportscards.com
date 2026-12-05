import { CHECKED_ON, DEFAULT_STATE } from '../lib/grading-calculator';
import type { CalcState } from '../lib/grading-calculator';
import type { FaqEntry } from './types';

export const calculatorPage = {
  path: '/card-grading-calculator',
  name: 'Is My Card Worth Grading? Calculator',
  title: 'Is My Card Worth Grading? Free Calculator | CardSense',
  description:
    'Free card grading calculator: enter centering, condition and PSA, BGS, SGC or CGC fees to see the likely grade, profit per grade and break-even value.',
  eyebrow: 'Free tool',
  h1: 'Is My Card Worth Grading? Centering and Profit Calculator',
  lede: 'Enter the centering, the condition, a grading company, and what the card sells for raw and graded. You get a likely grade range, the profit or loss at each grade, the break-even price, and a straight answer.',
  ogImage: '/og/card-grading-calculator.png',
  datePublished: '2026-12-05',
  dateModified: '2026-12-05',
  related: ['/sports-card-grading', '/sports-card-prices', '/sports-card-value'],
};

export interface WorkedExample {
  title: string;
  setup: string;
  state: CalcState;
}

const base = (patch: Partial<CalcState>): CalcState => ({ ...DEFAULT_STATE, ...patch });

/** Round, made-up numbers that show the math. They are not market prices. */
export const workedExamples: WorkedExample[] = [
  {
    title: 'A clean modern rookie that only pays as a 10',
    setup:
      'Front centering measures 54/46 left to right and 52/48 top to bottom, the back is 60/40, and you cannot find a flaw without a loupe. You send one card to PSA and pay $8 to ship it and $12 to get it back.',
    state: base({
      fl: 54,
      ft: 52,
      bl: 60,
      bt: 50,
      cond: 'gem',
      co: 'psa',
      shipTo: 8,
      shipBack: 12,
      raw: 60,
      values: { 10: 220, 9: 90, 8: 55 },
    }),
  },
  {
    title: 'An off-center vintage card that is still worth slabbing',
    setup:
      'Front centering is 68/32 left to right and 55/45 top to bottom, the back is 80/20, and there is slight fraying on two corners. One card to PSA, $10 to ship it and $15 for insured return.',
    state: base({
      fl: 68,
      ft: 55,
      bl: 80,
      bt: 50,
      cond: 'nmmt',
      co: 'psa',
      shipTo: 10,
      shipBack: 15,
      raw: 400,
      values: { 8: 900, 7: 600 },
    }),
  },
  {
    title: 'A $20 card in a ten-card CGC order',
    setup:
      'Centering is 52/48 on the front, the card looks clean, and it goes to CGC with nine others. The box costs $20 to send and $40 to get back, so this card carries $6 of shipping.',
    state: base({
      fl: 52,
      ft: 50,
      cond: 'gem',
      co: 'cgc',
      cards: 10,
      shipTo: 20,
      shipBack: 40,
      raw: 20,
      values: { 10: 45, 9: 22 },
    }),
  },
];

export const calculatorFaqs: FaqEntry[] = [
  {
    q: 'Is my card worth grading?',
    a: 'A card is worth grading for profit when the slab, at the grade you honestly expect, sells for more than the raw card plus the grading fee and shipping. Work it out per grade, not just for a 10. If the card only comes out ahead at the very top grade, treat it as a gamble, and if it loses money even there, keep it raw.',
  },
  {
    q: 'How do I measure card centering?',
    a: 'Measure the border on each side of the front, then divide each border by the pair total. A 3 mm left border and a 2 mm right border is 3 / (3 + 2) = 60%, so the card is 60/40 left to right. Do the same top to bottom, then repeat on the back. Graders judge the worse of the two directions on each side.',
  },
  {
    q: 'What centering does a PSA 10 need?',
    a: `PSA's grading standards, checked on ${CHECKED_ON}, say a Gem Mint 10 must be centered within approximately 55/45 on the front and 75/25 on the back. A PSA 9 allows 60/40 on the front and 90/10 on the back, a PSA 8 allows 65/35, and a PSA 7 allows 70/30. PSA also says graders can allow a small variance based on eye appeal.`,
  },
  {
    q: 'PSA vs BGS: which is stricter on centering?',
    a: `BGS is stricter. A BGS Pristine 10 needs 50/50 on the front and 55/45 on the back (Beckett's page, checked on ${CHECKED_ON}), and a BGS 9.5 allows 55/45 in one direction only. PSA allows 55/45 in both directions on the front of a 10. So a 55/45 by 55/45 card can be a PSA 10 but tops out at a 9 centering subgrade at BGS.`,
  },
  {
    q: 'PSA vs BGS: which should I pick?',
    a: 'Pick the company whose slabs sell best for your card, then check the fee. PSA is usually the most liquid for modern sports cards. BGS prints four subgrades on the label, which helps a card that is strong everywhere, and its 9.5 and 10 can carry a premium on some cards. Enter graded values for each company in turn and compare the verdicts.',
  },
  {
    q: 'Does the back centering matter?',
    a: 'Yes, but less than the front. PSA allows 75/25 on the back of a 10 and 90/10 from a 9 down. BGS allows 55/45 on the back of a Pristine 10 and 60/40 for a 9.5. CGC prints 75/25 for a Gem Mint 10 and 90/10 for a 9. A badly off-center back can cost a grade even when the front is perfect.',
  },
  {
    q: 'Where do the raw and graded values come from?',
    a: 'From you. The calculator has no price database and does not guess. Look up recent sold listings for the exact card, raw and in each grade, and enter those numbers. Asking prices and price-guide highs overstate what a card brings, so use completed sales from the last few weeks.',
  },
  {
    q: 'Can centering alone tell me the grade?',
    a: 'No. Centering sets a ceiling. Corners, edges and surface decide the rest, and graders make judgment calls on eye appeal. That is why the calculator gives a range and asks for your condition estimate, and why a card that measures 50/50 can still come back an 8.',
  },
  {
    q: 'Is my photo uploaded when I use the centering helper?',
    a: 'No. The photo is read by your browser on your own device and is never sent to a server. Nothing you type is stored either. The share link holds the inputs in the web address, so only the people you send it to can see them.',
  },
];
