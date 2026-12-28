import type { FeatureImage, Guide } from './types';
import { rookieGuides } from './rookies';

const D = '2026-12-28';

function feat(slug: string, alt: string): FeatureImage {
  return { src: `/assets/guides/${slug}-feature.webp`, alt, width: 1536, height: 1024 };
}

export const guides: Guide[] = [
  {
    slug: 'sports-card-value',
    path: '/sports-card-value',
    tag: 'Value guide',
    title: 'Sports Card Value: What Makes a Card Valuable?',
    metaTitle: 'Sports Card Value Guide: Five Factors | CardSense',
    description:
      'Sports card value comes down to five factors: player, rookie status, scarcity, condition, and demand. Learn how to check any card from a photo.',
    eyebrow: 'Value guide',
    lede: 'Two cards can look nearly identical and sell for wildly different amounts. These five factors are why, and they are what you need before you trust a number.',
    directAnswer:
      '<strong>Sports card value is set by five factors:</strong> the player, whether it is a rookie card, how scarce it is, its condition, and current demand. The number that matters is what buyers recently paid for that exact card in the same condition, not an asking price.',
    cardTitle: "What determines a sports card's value?",
    cardText:
      'Player, rookie status, rarity, condition, and demand. Why two cards that look alike can sell for wildly different amounts.',
    featuredOnHome: true,
    featureImage: feat(
      'sports-card-value',
      'Worn cream trading card, gold holographic card, magnifying loupe, and torn cardboard on torn blue paper',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-prices', '/sports-card-worth', '/sports-card-grading', '/baseball-cards-worth-money'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'What makes a sports card valuable?',
        a: 'Five factors: the player, rookie status, scarcity (print run, parallels, serial numbers), condition, and demand. The cards that bring real money score high on several of those at once.',
      },
      {
        q: 'Are old sports cards always valuable?',
        a: 'No. Age is not a value factor by itself. Cards from the late 1980s and early 1990s were printed in huge quantities, so most are cheap even though they are decades old. Scarcity and demand beat age.',
      },
    ],
    sections: [
      {
        h2: 'The five factors that determine sports card value',
        paras: [
          'Every expensive card combines several of these. Missing even one of them is usually what separates a spectacular card from an ordinary one. If you are sorting a baseball stack and want a trait checklist first, see <a href="/baseball-cards-worth-money">what baseball cards are worth money</a>.',
        ],
      },
      {
        h2: 'The player',
        paras: [
          'The player is the foundation. Superstars, Hall of Famers, and hyped young talents carry demand; role players rarely do. Awards, championships, records, and comebacks all pull collectors toward a player\'s cards, and prices follow that story week to week.',
        ],
      },
      {
        h2: 'Rookie status',
        paras: [
          'A rookie card is a player\'s first officially licensed card. Collectors treat it as the definitive version to own, so it usually sells for more than later cards of the same player. Many modern cards carry an RC logo or a Rated Rookie style mark that makes them easy to spot. A rookie of a player who never became a star is still just a common. For Judge, Trout, Jordan, and Ruth, start at <a href="/rookie-card-values">rookie card values</a>.',
        ],
      },
      {
        h2: 'Scarcity: print runs, parallels, and serial numbers',
        paras: [
          'Fewer copies means each one can be worth more. Modern sets express scarcity through parallels: alternate versions with different colors or foils, often serial-numbered (/99, /10, 1/1). Vintage scarcity is different. Older cards survive in small numbers because most were thrown away, played with, or damaged.',
        ],
      },
      {
        h2: 'Condition and grading',
        paras: [
          'Condition can multiply or destroy value. Collectors look at corners, edges, surface, and <a href="/card-grading-calculator#centering-standards">centering</a>. PSA, BGS, and SGC score cards from 1 to 10 and seal them in slabs. The same card in worn shape can be a small fraction of its top-grade price. See <a href="/sports-card-grading#grading-cost">how much grading costs</a> before you spend a submission fee.',
        ],
      },
      {
        h2: 'Demand and timing',
        paras: [
          'Value is not static. A playoff run, an MVP season, an injury, or simple hype can move a price within weeks. That is why recent sold sales beat any printed guide: the market is what buyers are paying now.',
        ],
        figure: {
          shot: 4,
          caption: 'Market data screen with an indicative asking price, the range, and active eBay listings',
        },
      },
      {
        h2: 'Why two nearly identical cards can have different values',
        paras: ['The usual mistake is comparing your card to a different version of it.'],
        list: {
          items: [
            '<strong>Base vs parallel:</strong> the same photo and number can exist in a dozen print runs.',
            '<strong>Reprints:</strong> famous vintage cards get reprinted. A reprint is a different card.',
            '<strong>Graded vs raw:</strong> a high grade usually sells for more than an ungraded copy.',
            '<strong>Different sets, same year:</strong> brands release many sets per season.',
          ],
        },
      },
      {
        h2: 'How to find the value of a sports card',
        paras: ['Three steps. Identification is the one people skip, and it is the one that wrecks a lookup.'],
        list: {
          ordered: true,
          items: [
            '<strong>Identify the exact card</strong> (player, year, set, number, parallel).',
            '<strong>Judge condition</strong> on corners, edges, surface, and centering.',
            '<strong>Compare recent sold prices</strong> for that version. <a href="/sports-card-prices">How to read averages, medians, and ranges</a>.',
          ],
        },
        cta: {
          title: 'Check a card from a photo',
          text: 'CardSense identifies player, year, set, card number, and rarity, then shows an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'A worked example without naming a sale price',
        paras: [
          'Take two cards that share a player photo. One is the unnumbered base rookie. The other is a gold parallel serial-stamped to 10 copies. Same player, same year, same set name on the back. The base card might trade for a modest amount if the player is real. The /10 can be a different order of magnitude because scarcity and demand stack. If you price the /10 against sold listings of the base card, you will lowball it. If you price the base against the /10, you will fool yourself.',
          'Condition does the same job. A vintage star in a worn, centered-poor copy is still that player, still that set, still that number. Collectors who want a wall piece may pay something. Collectors who want a slab will walk. Grade is not a vibe. It is corners, edges, surface, centering, scored by a third party or judged strictly by you.',
          'Demand is the factor you cannot see on the cardboard. A role player\'s autograph from a dead set can sit. A star\'s base rookie can jump on a playoff run and give it back a month later. That is why this page refuses a static "the card is worth X" table. The honest output of a lookup is a recent range, with the exact version named.',
        ],
      },
      {
        h2: 'What this guide is not',
        paras: [
          'It is not a substitute for SportsCardsPro, CardLadder, or a full sold-listings search when you are pricing a high-end card to sell. Those tools exist because the market is a database problem at scale. This page is the method: name the five factors, name the exact version, then go get comps. A <a href="/best-sports-card-scanner-app">sports card scanner app</a> is a faster way through the naming step, not a different theory of value. Baseball stacks can start at <a href="/baseball-card-scanner">scan baseball cards</a>.',
        ],
      },
    ],
  },
  {
    slug: 'sports-card-prices',
    path: '/sports-card-prices',
    tag: 'Price guide',
    title: 'Sports Card Prices: How to Check What Cards Really Sell For',
    metaTitle: 'Sports Card Prices: Check Real Market Prices | CardSense',
    description:
      'Sports card prices are set by recent sold sales, not asking prices. Learn how to read averages and ranges, then check a card from a photo.',
    eyebrow: 'Price guide',
    lede: 'Listed prices tell you what sellers hope for. Sold prices tell you what cards trade for. Here is how to read the second number.',
    directAnswer:
      '<strong>The price of a sports card is what buyers recently paid for it</strong> in comparable condition. Identify the exact card, then look at completed sales and read the average, median, and range rather than a single result.',
    cardTitle: 'How to check sports card prices',
    cardText:
      'Sold listings beat asking prices. How to read averages, medians, and ranges, and the usual mistakes when pricing a card.',
    featuredOnHome: true,
    featureImage: feat(
      'sports-card-prices',
      'Wooden desk with a blank notepad of wave lines, a brass magnifying glass, a stack of blank slips, and a blank card',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-value', '/sports-card-worth', '/sports-card-grading'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'SportsCardsPro price guide', url: 'https://www.sportscardspro.com/' },
    ],
    faqs: [
      {
        q: 'Why are asking prices so much higher than sold prices?',
        a: 'Anyone can list a card at any price. Optimistic sellers often ask several times what the card actually trades for. A card is only worth what a buyer pays, so completed sales are the reference, not active listings.',
      },
      {
        q: 'What if there are no recent sales of my card?',
        a: 'Thinly traded cards are harder to price. Look at the closest comparables: the same card in a different grade, the same player in a similar set, or a nearby serial-number range. A wide estimated range is normal when few copies trade.',
      },
    ],
    sections: [
      {
        h2: 'Asking prices vs sold prices',
        paras: [
          'Marketplaces mix two numbers. An asking price is what a seller wants. A sold price is what a buyer paid. Only the second one is a data point. Hopeful listings can sit for months. When someone says a card "goes for" a number, ask: listed, or sold?',
        ],
      },
      {
        h2: 'Where sports card prices come from',
        paras: [
          'For most cards, the reference market is eBay. It hosts the most completed sports card sales across sports, eras, and price brackets. CardSense shows the other half of that market: active eBay listings, which are asking prices. Six-figure cards also trade at specialist auctions, but for the cards in a typical binder, recent eBay sales are the market.',
        ],
        figure: {
          shot: 4,
          caption: 'Indicative asking price, range, and comparable active eBay listings on the Market data screen',
        },
      },
      {
        h2: 'How to read card prices',
        paras: ['One sale is an anecdote. A cluster of recent sales is a price.'],
        table: {
          headers: ['Metric', 'What it tells you'],
          rows: [
            ['Average', 'The mean of recent sales. Useful, but a single outlier can pull it.'],
            ['Median', 'The middle sale. Often the saner "typical" price.'],
            ['Range', 'Low to high. A wide range means condition, timing, or thin trading.'],
            ['Price history', 'Whether the last months climbed, dipped, or sat still.'],
          ],
        },
      },
      {
        h2: 'Mistakes that inflate a number',
        paras: [],
        list: {
          items: [
            'Comparing your raw card to a PSA 10 sold listing.',
            'Using an active auction bid as a sold price.',
            'Ignoring shipping, or mixing domestic and international comps.',
            'Pricing a parallel against the base card because the photo matches.',
          ],
        },
        cta: {
          title: 'Skip the manual eBay search',
          text: 'Photograph the card. CardSense identifies it and shows an estimated value, plus active eBay listings with an indicative asking price and the range.',
        },
      },
      {
        h2: 'How often prices move',
        paras: [
          'Constantly, for anything with a pulse. Games, playoffs, awards, injuries, and collector hype all hit. Popular modern cards can move week to week, which is why a chart beats a printed annual. For the five factors behind those moves, read <a href="/sports-card-value">what determines sports card value</a>.',
        ],
      },
      {
        h2: 'A practical sold-listings workflow',
        paras: [
          'Search the exact player, year, set, and card number. Add the parallel name or serial range if you have one. Filter to sold and completed. Ignore auctions that ended with one weird bid and a lot of watchers but no second bidder. Prefer a handful of sales from the last 30 to 90 days over a two-year-old outlier.',
          'Match condition. A raw near-mint copy is not a PSA 10, and a PSA 8 is not a raw "looks fine in the photo" card. If you only find graded comps, say so to yourself and discount. If you only find raw comps and you plan to sell graded, you do not have the number yet.',
          'Shipping and fees are part of the price. A $40 card plus $8 shipping is not a $40 sale. International postage makes this worse. When an app shows a range, find out whether it comes from sold or active listings. In CardSense the range comes from active eBay listings, so sanity-check it against two or three completed sales if the card is valuable enough to argue about.',
        ],
      },
      {
        h2: 'When a scanner helps, and when it does not',
        paras: [
          'A scanner earns its keep when you do not know the set. It is weaker when the card is so rare that three sales exist in a year, or when the photo is a bad crop of a foil that fools the model. In those cases, do the manual sold search anyway. The app is a first pass, not a closing price for an auction house lot. Compare tools on the <a href="/best-sports-card-scanner-app">best sports card scanner app</a> page, or <a href="/baseball-card-scanner">scan baseball cards</a> if that is the stack in front of you.',
        ],
      },
    ],
  },
  {
    slug: 'sports-card-worth',
    path: '/sports-card-worth',
    tag: 'Worth check',
    title: 'What Are My Sports Cards Worth? Find Out in 3 Steps',
    metaTitle: 'What Are My Sports Cards Worth? 3 Steps | CardSense',
    description:
      'Your sports cards are worth what buyers recently paid for the same cards in the same condition. Identify, assess condition, then compare sold prices.',
    eyebrow: 'Worth check',
    lede: 'A shoebox in the attic or a binder from childhood: here is a three-step method to get from unknown cardboard to a real market number.',
    directAnswer:
      '<strong>Your sports cards are worth what buyers recently paid</strong> for the same cards in the same condition. Identify each card exactly (year, set, number, variant), judge condition honestly, then compare recent sold prices. A scanner app can do the identification from a photo and show an estimated value.',
    cardTitle: 'What are my sports cards worth?',
    cardText:
      'Found a box in the attic? Identify the exact card, judge condition, then compare recent sold prices. The app can identify the card from a photo.',
    featuredOnHome: true,
    featureImage: feat(
      'sports-card-worth',
      'Open cardboard box of face-down trading cards on attic floorboards beside a worn baseball glove',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-value', '/sports-card-prices', '/sports-card-grading', '/baseball-cards-worth-money'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'PSA grading overview', url: 'https://www.psacard.com/' },
    ],
    howto: {
      name: 'How to find out what your sports cards are worth',
      description: 'Identify the exact card, assess condition, then compare recent sold prices.',
      steps: [
        { name: 'Identify the exact card', text: 'Record player, year, set, card number, and any parallel, autograph, or serial number.' },
        { name: 'Assess condition', text: 'Check corners, edges, surface, and centering. Be strict.' },
        { name: 'Compare recent sold prices', text: 'Use completed sales of that exact version in similar condition. Read average, median, and range.' },
      ],
    },
    faqs: [
      {
        q: 'Are sports cards from the 1980s and 1990s worth anything?',
        a: 'Most cards from roughly 1987 to 1993, the junk wax era, were printed in such volume that even star-player commons trade for very little. Exceptions are key rookies of all-time greats in top condition, and scarcer premium sets from the early 1990s.',
      },
      {
        q: 'Which cards in a collection are most likely to be valuable?',
        a: 'Start with rookie cards of stars and Hall of Famers, anything serial-numbered or autographed, memorabilia cards, and vintage cards from before about 1980. Sharp corners and clean surfaces are what separate a keeper from a common.',
      },
    ],
    sections: [
      {
        h2: 'Step 1: Identify exactly which card you have',
        paras: [
          '"A Michael Jordan card" is not enough. His cards span decades, dozens of sets, and thousands of versions. You need player and team, year and set, card number, and variant markers (foil, color, serial number, autograph, RC logo).',
          'That identification step is where manual lookups go wrong, and it is what a <a href="/">sports card scanner</a> automates from a photo.',
        ],
        figure: {
          shot: 1,
          caption: 'Scan frame around a card, with the photo library and shutter below it',
        },
      },
      {
        h2: 'Step 2: Assess the condition honestly',
        paras: ['Condition is the multiplier. Collectors and graders judge four things.'],
        list: {
          items: [
            '<strong>Corners</strong> - sharp, or rounded and frayed.',
            '<strong>Edges</strong> - clean, or chipped.',
            '<strong>Surface</strong> - scratches, print lines, stains, creases.',
            '<strong>Centering</strong> - even borders, or not.',
          ],
        },
      },
      {
        h2: 'Step 3: Compare recent sold prices',
        paras: [
          'With the exact card and its condition known, look at what that card actually sold for, not what sellers are asking. Read the average, the median, and the range. <a href="/sports-card-prices">How to check sports card prices</a> walks through each number.',
        ],
        cta: {
          title: 'Get the answer from one photo',
          text: 'Scan a card with CardSense: identification plus an estimated value, with active eBay listings and their price range to compare.',
        },
      },
      {
        h2: 'How to find value of sports cards in a mystery box',
        paras: ['The attic-box method:'],
        list: {
          ordered: true,
          items: [
            '<strong>Sort by era.</strong> The back usually shows a copyright year. Pre-1980 cards deserve individual attention; 1987-1993 cards are mostly mass-printed.',
            '<strong>Pull the obvious candidates:</strong> stars, <a href="/rookie-card-values">rookies</a>, autographs, serial numbers, anything that looks premium. For baseball, the <a href="/baseball-cards-worth-money">what baseball cards are worth money</a> checklist names the same traits; for football, see <a href="/football-cards-worth-money">football cards worth money</a>.',
            '<strong>Scan the candidates</strong> and let the estimates tell you where to spend time. Save them into a folder so you build an inventory.',
            '<strong>Do not toss the rest carelessly.</strong> Sentimental value is real, and bulk lots of commons still find buyers.',
          ],
        },
      },
      {
        h2: 'Sell, grade, or keep?',
        paras: [],
        list: {
          items: [
            '<strong>Sell</strong> when the current price meets your goal, especially around a career peak.',
            '<strong>Grade</strong> when a card is valuable and clean enough that a certified grade would beat the fee. See <a href="/sports-card-grading">sports card grading</a>, or check one card with the <a href="/card-grading-calculator">card grading calculator</a>.',
            '<strong>Keep</strong> and track. CardSense keeps a collection total and a value chart, so you can decide later.',
          ],
        },
      },
      {
        h2: 'How to find the value of sports cards you cannot name',
        paras: [
          'This is the actual attic problem. You do not know the set. The back is in a language you do not collect. The foil pattern does not match the two sets you remember from childhood. Manual lookup here means flipping through checklists until something matches the photo, which is how people spend an evening and still price the wrong parallel.',
          'Work in batches. Photograph a stack in decent light. Identify each card. Save anything with a real number attached. Leave the rest in a "look later" pile instead of throwing it out. Junk-wax commons are still easier to move as a bulk lot than as 400 individual listings. <a href="/baseball-card-scanner">Scan baseball cards</a> when the box is mostly Topps; the <a href="/best-sports-card-scanner-app">best sports card scanner app</a> page is the pick if you still need to choose a tool.',
          'If a card comes back with a wide range, that is information. Wide range usually means thin trading, mixed condition in the comps, or a variant the market does not agree on. Do not pick the high end because it feels better. Pick the middle and move on unless the card is valuable enough to justify a longer search.',
        ],
      },
    ],
  },
  {
    slug: 'sports-card-grading',
    path: '/sports-card-grading',
    tag: 'Grading',
    title: 'Sports Card Grading: How It Works and When It Pays',
    metaTitle: 'Card Grading Cost 2026: PSA, SGC & CGC Fees | CardSense',
    description:
      'What it costs to get baseball cards graded at PSA, SGC and CGC, per card and per tier, plus when the fee is worth it. Prices from official fee pages.',
    eyebrow: 'Grading guide',
    lede: 'A professional grade turns "nice condition" into a number the market trusts. Here is how it works, what it costs you, and when the math actually works.',
    directAnswer:
      '<strong>Sports card grading is a professional condition assessment:</strong> PSA, BGS, or SGC scores a card from 1 to 10 on centering, corners, edges, and surface, then seals it in a slab. Grading is worth it when the expected graded price minus the fee clearly exceeds what the card sells for raw.',
    cardTitle: 'Sports card grading: when does it pay?',
    cardText:
      'How PSA, BGS, and SGC grade cards, what a slab does for resale, and the simple fee math before you submit.',
    featuredOnHome: true,
    featureImage: feat(
      'sports-card-grading',
      'White-gloved hand holding a slabbed silhouette baseball card next to a bent raw copy on a white table',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-value', '/sports-card-prices', '/sports-card-worth', '/baseball-cards-worth-money'],
    sources: [
      {
        name: 'PSA trading card grading fees (checked October 22, 2026)',
        url: 'https://www.psacard.com/services/tradingcardgrading',
      },
      {
        name: 'PSA pricing page (checked October 22, 2026)',
        url: 'https://www.psacard.com/services/pricing',
      },
      {
        name: 'PSA service-level update, May 28, 2026 (Value tiers paused June 2, 2026)',
        url: 'https://www.psacard.com/articles/articleview/15210/service-level-update-may-2026',
      },
      {
        name: 'PSA Standard service level and name changes, September 9, 2026',
        url: 'https://www.psacard.com/articles/articleview/15763/psa-new-standard-service-level',
      },
      {
        name: 'CGC Cards services and fees, US Collector submissions (checked October 22, 2026)',
        url: 'https://www.cgccards.com/submit/services-fees/cgc-grading/',
      },
      {
        name: 'SGC services and pricing (official page; live fees could not be read on October 22, 2026)',
        url: 'https://gosgc.com/card-grading/services-pricing',
      },
      {
        name: 'Beckett card grading (checked October 22, 2026)',
        url: 'https://www.beckett.com/grading',
      },
    ],
    faqs: [
      {
        q: 'What does a PSA 10 mean?',
        a: 'PSA 10 (Gem Mint) is the top of PSA\'s 1-10 scale: a virtually flawless card with sharp corners, clean edges and surface, and strong centering. Because so few cards earn it, a 10 usually sells for a clear premium over a 9 of the same card.',
      },
      {
        q: 'Does grading always increase a card\'s value?',
        a: 'No. Grading adds a fee, and a low grade can hurt resale. It pays when the card is valuable and clean: expected graded price minus fee should beat the raw price. For common or worn cards, the math rarely works.',
      },
      {
        q: 'How much does PSA charge to grade a card?',
        a: 'On October 22, 2026, PSA\'s open trading-card tiers on its official grading page started at Standard for $59.99 per card (max insured value $1,000, estimated 90-100 business days). Value Bulk, Value, Value Plus, and Value Max were paused. Faster tiers cost more. Confirm the live page before you submit.',
      },
      {
        q: 'What is the cheapest way to get cards graded?',
        a: 'Among fees we could read on official pages on October 22, 2026, CGC Bulk was $17 per card with a 25-card minimum, and CGC Economy was $20. PSA\'s cheapest open tier was Standard at $59.99. SGC\'s official pricing page did not return readable numbers, so this page does not quote an SGC fee. Shipping and memberships sit on top of the per-card fee.',
      },
      {
        q: 'How long does grading take?',
        a: 'It depends on the company and the tier. On the check date, CGC Economy listed 90 working days and CGC Bulk 150; PSA Standard listed 90-100 business days. Faster CGC and PSA tiers listed as little as a few working days. Those times are estimates, not guarantees, and they start after the order is entered.',
      },
      {
        q: 'Do I pay shipping on top of the grading fee?',
        a: 'Yes. You typically pay to ship cards in and to get slabs back, plus insurance that follows the declared value. Memberships can change the per-card fee. Add those costs before you decide the grade is worth it.',
      },
      {
        q: 'Is it worth grading a card worth $20?',
        a: 'Usually no. If a card sells raw for about $20, even a cheap open tier plus shipping often eats the spread, and a mid grade can leave you behind the raw price. Grade when a realistic graded sold price, minus fee and shipping, clearly beats the raw sold price.',
        learnMore: { href: '/card-grading-calculator', label: 'Check a card with the grading calculator' },
      },
    ],
    sections: [
      {
        h2: 'What grading actually does',
        paras: [
          'A grader inspects centering, corners, edges, and surface, assigns a number, and seals the card in a tamper-evident holder with a certification number. Buyers no longer have to guess condition from photos, so high-grade slabs trade more easily than raw copies of the same card.',
        ],
      },
      {
        h2: 'PSA, BGS, and SGC',
        paras: [
          'PSA is the largest and usually the most liquid market for slabs. CGC publishes a full US fee table. BGS is known for subgrades and its Black Label. SGC has a strong vintage reputation. The "best" company depends on the card and where you plan to sell it, not a universal ranking.',
        ],
        figure: {
          shot: 6,
          caption: 'Card specifications and a rarity score after a scan. Condition still has to be judged separately from the ID.',
        },
      },
      {
        h2: 'The simple math before you submit',
        answer:
          'Grading only pays when the graded sale price, minus the fee and shipping, clearly beats the raw sale price. Check what the card sells for raw, then what it sells for in the grade you honestly expect. Most modern base cards and junk-wax commons don\'t clear that bar.',
        paras: [
          'Take the recent sold price of the card raw. Take the recent sold price of the same card in the grade you honestly expect. Subtract the grading fee and shipping. If there is not a clear margin, keep it raw. Grading a junk-wax common almost never pays.',
          'To run those numbers for one card, use the <a href="/card-grading-calculator">is my card worth grading calculator</a>. It turns your centering measurements into a likely grade range and shows the profit or loss at each grade.',
        ],
        cta: {
          title: 'Price the card raw first',
          text: 'Scan the card, see the estimated value and active eBay listings, then compare that raw number to graded comps before you pay a submission fee.',
        },
      },
      {
        h2: 'This app estimates condition. It does not grade cards',
        paras: [
          'CardSense identifies a card, estimates its value, and suggests a condition from the photo. That is an AI estimate, not a grade, and it does not replace PSA, BGS, or SGC. Use the scan to decide whether a card is even in the conversation, then look at graded comps if the raw number is high enough.',
          'Some other apps do estimate a grade from a photo. Our comparison of <a href="/card-grading-app">card grading apps</a> explains what those estimates can and cannot tell you.',
        ],
      },
      {
        h2: 'What graders actually look at',
        paras: [
          'Centering is the borders. A card that is obviously shifted left will not gem, even if the corners are knife-sharp. Corners are the easiest tell for a non-grader: look for fraying, dings, or whitening. Edges chip. Surfaces pick up scratches, print defects, wax stains, and roller marks that only show in raking light.',
          'If you cannot describe those four things honestly, you are not ready to pick a grade target. "Looks pretty good in a toploader on my desk" is how people pay for a 6 and feel cheated. Pull the card out. Tilt it. Compare it to photos of known 8s and 9s of the same issue if they exist.',
        ],
      },
      {
        h2: 'How much does it cost to get cards graded?',
        id: 'grading-cost',
        answer:
          'Grading a baseball card costs roughly $17 to $60 per card at the cheapest open tiers in late 2026: CGC Bulk is $17 (25-card minimum), CGC Economy $20, and PSA Standard $59.99. Faster tiers cost $100 to $600 or more. Shipping and insurance come on top, and the fee depends on the card\'s declared value.',
        paras: [
          'Figures below are what the official PSA and CGC pages showed on October 22, 2026. SGC\'s official pricing page loaded as a JavaScript app and did not expose readable fees, so SGC is omitted from the table. Beckett\'s grading page was live, but several BGS rows were too ambiguous to tabulate. Always re-open the source URL before you submit.',
        ],
        table: {
          headers: ['Company', 'Tier', 'Fee per card', 'Max declared value', 'Est. turnaround', 'Source (checked October 22, 2026)'],
          rows: [
            [
              'PSA',
              'Value Bulk / Value / Value Plus / Value Max',
              'Paused',
              '$500 on Value Bulk and Value (other Value caps not shown on the live page)',
              'Paused since June 2, 2026',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>; <a href="https://www.psacard.com/articles/articleview/15210/service-level-update-may-2026" rel="noopener">May 2026 update</a>',
            ],
            [
              'PSA',
              'Standard',
              '$59.99',
              '$1,000 max insured',
              '90-100 business days',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>',
            ],
            [
              'PSA',
              'Priority',
              '$79.99',
              '$1,500 max insured',
              '70-80 business days',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>; <a href="https://www.psacard.com/articles/articleview/15763/psa-new-standard-service-level" rel="noopener">Sep 2026 names</a>',
            ],
            [
              'PSA',
              'Express',
              '$199',
              '$2,500 max insured',
              '20-30 business days',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>',
            ],
            [
              'PSA',
              'Super Express',
              '$349',
              '$5,000 max insured',
              '10-15 business days',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>',
            ],
            [
              'PSA',
              'Premier',
              '$599',
              '$10,000 max insured',
              '7-10 business days',
              '<a href="https://www.psacard.com/services/tradingcardgrading" rel="noopener">PSA grading</a>; <a href="https://www.psacard.com/articles/articleview/15763/psa-new-standard-service-level" rel="noopener">Sep 2026 names</a>',
            ],
            [
              'CGC',
              'Bulk (25-card minimum)',
              '$17',
              '$500',
              '150 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
            [
              'CGC',
              'Economy',
              '$20',
              '$1,000',
              '90 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
            [
              'CGC',
              'Standard',
              '$55',
              '$3,000',
              '10 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
            [
              'CGC',
              'Express',
              '$100',
              '$10,000',
              '5 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
            [
              'CGC',
              'WalkThrough',
              '$300',
              '$100,000',
              '2 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
            [
              'CGC',
              'Unlimited Value',
              '$300 + 1% FMV',
              'Unlimited',
              '2 working days',
              '<a href="https://www.cgccards.com/submit/services-fees/cgc-grading/" rel="noopener">CGC services and fees</a>',
            ],
          ],
        },
        h3s: [
          {
            h3: 'PSA',
            paras: [
              'PSA Value tiers (Value Bulk, Value, Value Plus, and Value Max) have been paused to new submissions since June 2, 2026. On September 14, 2026 PSA opened Standard at $59.99 and renamed Regular to Priority ($79.99) and Walk-Through to Premier ($599). Express is $199. Higher walk-through-style tiers above Premier appeared on the live page without names clear enough to tabulate, so they are left out.',
            ],
          },
          {
            h3: 'SGC',
            paras: [
              'SGC\'s official services and pricing page is a JavaScript app. On October 22, 2026 it did not return readable tier names or fees, so this table does not list SGC numbers and does not use third-party reports. Check <a href="https://gosgc.com/card-grading/services-pricing" rel="noopener">gosgc.com/card-grading/services-pricing</a> before you submit.',
            ],
          },
          {
            h3: 'CGC',
            paras: [
              'CGC\'s US Collector fee table listed Bulk at $17 (25-card minimum), Economy at $20, Standard at $55, Express at $100, WalkThrough at $300, and Unlimited Value at $300 plus 1% of fair market value. Associate and Premium members save 10% on grading; Elite members save 20%. If CGC finds the fair market value is above the declared value, it moves the card to a higher tier and charges the difference.',
            ],
          },
          {
            h3: 'Costs on top of the fee',
            paras: [
              'Return shipping, insurance, and inbound postage sit on top of the per-card fee. A higher declared value can bump the tier, which is how CGC describes its declared-value policy. PSA and CGC memberships can change what you pay. Beckett\'s page was live and showed a Base fee of $14.95 (Sold Out, 75+ business days) and Priority at $124.95 (5 business days); other BGS rows mixed prices without a clear declared-value cap, so they are not in the table. Check <a href="https://www.beckett.com/grading" rel="noopener">beckett.com/grading</a>.',
            ],
          },
          {
            h3: 'Worked example',
            paras: [
              'Say a card sells raw for $12 and recent comps for a 10 are about $25. CGC Economy, the cheapest single-card CGC tier we could read, is $20. After the fee you have $5 before shipping, which is worse than selling it raw. If the card comes back a 9, the spread is worse. That is why a $12 common is the wrong card to mail. Use <a href="/sports-card-prices">sold prices</a> for both the raw and the graded version before you pick a tier.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'baseball-card-values',
    path: '/baseball-card-values',
    tag: 'Baseball',
    title: 'Baseball Card Values: What Are Your Cards Worth?',
    metaTitle: 'Baseball Card Values: What Are Your Cards Worth? | CardSense',
    description:
      'Baseball card values depend on era, player, rookie status, scarcity, and condition. Learn which cards hold value and how to check yours.',
    eyebrow: 'Baseball guide',
    lede: 'Baseball is where card collecting began, and it is still the deepest market. Era sets the stage; player, rookie status, scarcity, and condition do the rest.',
    directAnswer:
      '<strong>Baseball card values depend on the era, the player, rookie status, scarcity, and condition.</strong> Vintage cards (roughly pre-1980) and key modern rookies in high grades hold the most value. Mass-printed cards from 1987-1993 are usually worth little. Real value is what buyers recently paid for the same card in the same condition.',
    cardTitle: 'Baseball card values explained',
    cardText:
      'Vintage, junk wax, or modern. Which eras hold value, what makes a rookie special, and how to check any baseball card.',
    featuredOnHome: true,
    featureImage: feat(
      'baseball-card-values',
      'Baseball glove holding blank cards, a wooden bat, and a scuffed baseball on blue linen by a window',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/baseball-card-scanner', '/sports-card-worth', '/sports-card-grading', '/baseball-cards-worth-money', '/rookie-card-values'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'SportsCardsPro baseball prices', url: 'https://www.sportscardspro.com/category/baseball-cards' },
    ],
    faqs: [
      {
        q: 'Are baseball cards from the 1980s and 1990s worth anything?',
        a: 'Most cards from 1987-1993, the junk wax era, are worth very little because of enormous print runs. Exceptions are iconic Hall of Fame rookies in top graded condition and some scarcer premium issues from the early 1990s.',
      },
      {
        q: 'What is a baseball rookie card?',
        a: 'A rookie card is a player\'s first officially licensed card in a major set. Modern collectors chase first Bowman Chrome prospect cards and flagship Topps rookies marked RC. Those usually carry the biggest premium of any card of that player.',
      },
    ],
    sections: [
      {
        h2: 'What drives baseball card values',
        paras: [
          'Baseball uses the same five factors as every sport (see the <a href="/sports-card-value">sports card value guide</a>), but the era of the card sets the stage. Star power on a 1950s Topps card is a different market from a 1990 mass-market card of a similar caliber player.',
        ],
      },
      {
        h2: 'Baseball card values by era',
        paras: [],
        table: {
          headers: ['Era', 'Years (approx.)', 'What it means for value'],
          rows: [
            ['Pre-war', 'Before 1945', 'Tobacco and gum cards (T206, Goudey). Genuinely scarce; even worn key cards attract serious collectors.'],
            ['Vintage', '1945-1979', 'Classic Topps decades. Star cards and rookies are blue chips; condition is everything because few survived well.'],
            ['Junk wax', '1987-1993', 'Massive overproduction. Most cards are commons; only top rookies in top grades and scarcer premium issues stand out.'],
            ['Modern', '1994-today', 'Engineered scarcity: numbered parallels, autographs, first Bowman Chrome, and flagship rookies.'],
          ],
        },
      },
      {
        h2: 'Rookie cards and the sets that matter',
        paras: [
          'The rookie premium is amplified by prospecting. Collectors buy minor-leaguers hoping to hold a future star\'s first card.',
        ],
        list: {
          items: [
            '<strong>First Bowman Chrome:</strong> often issued years before an MLB debut. The modern chase card.',
            '<strong>Flagship Topps RC:</strong> the licensed rookie most casual collectors recognize. Player-by-player notes live on <a href="/rookie-card-values">rookie card values</a>.',
            '<strong>Vintage flagship rookies:</strong> the cards that built the hobby, where grade gaps are enormous.',
          ],
        },
        figure: {
          shot: 5,
          caption: 'Collection screen with search, filters, and folders for rookies and different sports',
        },
        cta: {
          title: 'Scan a baseball card',
          text: 'Photograph any Topps, Bowman, Fleer, or Upper Deck baseball card. CardSense returns the ID, an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'Junk wax vs vintage, in practice',
        paras: [
          'If your box is full of 1988-1992 glossy rookies in rubber-banded stacks, assume common until a scan says otherwise. The print runs from those years are the reason "old" and "valuable" parted ways. A Hall of Fame rookie from that window can still be real money in a high grade. The same player\'s 15th card from the same year is usually not. For a trait-by-trait pass before you price anything, use <a href="/baseball-cards-worth-money">what baseball cards are worth money</a>.',
          'Vintage is the opposite problem: survival. A 1950s or 1960s star that spent 40 years in an attic may be the right card and still be a low-grade copy. Do not sandbag yourself by comparing it to a PSA 8 auction result you saw on a highlight reel. Compare it to other worn copies of the same number.',
        ],
      },
      {
        h2: 'How to check a baseball card you cannot name',
        paras: [
          'Read the copyright line and the card number on the back. Note any RC mark, any foil pattern, any serial stamp. If the back is bilingual, you may be holding an O-Pee-Chee-style issue even on a baseball card from a shared design language, so do not assume Topps. Then either search those details as sold listings or photograph the card and let the scanner propose the set.',
          'Once you have the exact name, jump to <a href="/baseball-card-scanner">scanning baseball cards</a> if you have a pile, or stay on sold comps if you have one card and already know the set. The <a href="/sports-card-worth">three-step worth method</a> is the same here as in any other sport. Baseball just has more lookalikes. If you are still choosing a tool, start with the <a href="/best-sports-card-scanner-app">best sports card scanner app</a> comparison.',
        ],
      },
    ],
  },
  {
    slug: 'basketball-card-values',
    path: '/basketball-card-values',
    tag: 'Basketball',
    title: 'Basketball Card Values: What Are Your Cards Worth?',
    metaTitle: 'Basketball Card Values: What Are Yours Worth? | CardSense',
    description:
      'Basketball card values are driven by the player, rookie status, parallels, and condition. Learn which NBA cards hold value and how to check yours.',
    eyebrow: 'Basketball guide',
    lede: 'Basketball is the most parallel-driven major card market. One rookie can exist in dozens of versions with wildly different prices.',
    directAnswer:
      '<strong>Basketball card values depend on the player, rookie status, the exact parallel, and condition.</strong> Modern NBA sets print the same card in many versions. Identifying the precise parallel is the job. Real value is what buyers recently paid for that version in the same condition.',
    cardTitle: 'Basketball card values explained',
    cardText:
      'Rookies, inserts, and parallels. How the NBA card market prices the same player many ways.',
    featuredOnHome: false,
    featureImage: feat(
      'basketball-card-values',
      'Orange basketball on a gym floor next to a fan of face-down cards and a gold foil card',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/basketball-card-scanner', '/sports-card-worth', '/sports-card-grading', '/rookie-card-values/michael-jordan'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'Are basketball cards from the 1990s worth anything?',
        a: 'Base cards from the early 1990s were overprinted and are usually cheap. The exceptions are scarce inserts and premium sets of superstars, plus iconic rookies in top graded condition.',
      },
      {
        q: 'Why are two basketball cards of the same player worth different amounts?',
        a: 'Modern sets are built around parallels: colors, foils, and print runs from unnumbered base to 1/1. The exact parallel, plus condition, is what separates a common from a chase card.',
      },
    ],
    sections: [
      {
        h2: 'What makes basketball cards different',
        paras: [
          'Since the 1990s, NBA sets have layered scarce chase cards on top of base sets: refractors, colored parallels, serial-numbered versions, case hits. The gap between a base card and its rarest parallel is enormous. The five general factors still apply; see the <a href="/sports-card-value">sports card value guide</a>. For the 1986 Fleer Jordan rookie specifically, see <a href="/rookie-card-values/michael-jordan">Michael Jordan rookie card</a>.',
        ],
      },
      {
        h2: 'Basketball card values by era',
        paras: [],
        table: {
          headers: ['Era', 'Years (approx.)', 'What it means for value'],
          rows: [
            ['Vintage', '1948-1985', 'Sparse releases, low survival. Early Topps and Fleer star rookies sit at the high end.'],
            ['Insert boom', '1986-1998', 'Jordan-era hobby explosion. Base is often cheap; scarce inserts of stars still chase.'],
            ['Modern parallels', '1999-today', 'Engineered scarcity. The parallel and the autograph are the price.'],
          ],
        },
        figure: {
          shot: 2,
          caption: 'Identified 2023 Prizm Silver basketball card with an estimated value and the price range of eBay listings',
        },
        cta: {
          title: 'Scan a basketball card',
          text: 'Photograph an NBA card. CardSense reads the set and parallel, then shows an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'Inserts from the 1990s vs modern parallels',
        paras: [
          '1990s basketball taught the hobby that a pack-odds chase card can outrun a base rookie. Many of those inserts are still the cards people mean when they say a 90s basketball card is "worth something." The trap is the base set from the same year, which was printed like wallpaper.',
          'Modern NBA collecting flipped the script toward parallels of the same rookie. The photo may match. The print run does not. Color, foil, and a serial stamp are the whole identification job. If you skip them, you will search the wrong sold listings every time.',
        ],
      },
      {
        h2: 'How to check an NBA card from a photo',
        paras: [
          'Fill the frame so borders and foil are visible. Confirm the set line on the back against whatever the scanner returns. Then read the estimate as a range, not a promise. International stars often have demand from more than one country, which can make comps noisier, not cleaner.',
          'For a binder, scan rookies and anything that looks like a parallel first. Leave base commons for last. Details on the camera flow live on the <a href="/basketball-card-scanner">basketball card scanner</a> page. Still picking a tool? Read the <a href="/best-sports-card-scanner-app">sports card scanner app</a> comparison.',
        ],
      },
      {
        h2: 'International demand and thin comps',
        paras: [
          'NBA cards travel. A European or African star can have collectors at home and in the US looking at the same parallel, which sometimes tightens a market and sometimes just adds messy foreign listings to the sold feed. When the range is wide, open two or three actual sales and see whether you are looking at the same grade and the same parallel.',
          'Vintage basketball is thinner. Early Topps and Fleer <a href="/rookie-card-values">star rookies</a> are the high end because so few copies survived in high grade, not because every 1970s basketball card is a grail. Most of a mixed box from that era will still be commons once you name the set. Name it first, then decide whether condition is even worth an argument.',
          'If you are pricing to sell, pull comps from the last 60 days when you can. A Jordan-adjacent insert from the 90s can have a long tape. A current parallel of a role player may have three sales and a prayer. The range is the honest output. A single screenshot of someone else\'s asking price is not.',
        ],
      },
    ],
  },
  {
    slug: 'football-card-values',
    path: '/football-card-values',
    tag: 'Football',
    title: 'Football Card Values: What Are Your Cards Worth?',
    metaTitle: 'Football Card Values: What Are Your Cards Worth? | CardSense',
    description:
      'Football card values are driven by the player, especially quarterbacks, plus rookie status, parallels, and condition. Learn how to check yours.',
    eyebrow: 'Football guide',
    lede: 'Football cards live and die with the quarterback position, rookie classes, and the exact parallel in your hand.',
    directAnswer:
      '<strong>Football card values depend on the player and position, rookie status, the exact parallel, and condition.</strong> Quarterbacks command the biggest premiums. Rookie cards are the most collected versions. Scarcity comes from numbered parallels and autographs. Real value is what buyers recently paid for that exact version.',
    cardTitle: 'Football card values explained',
    cardText:
      'Why quarterbacks dominate the market, and which NFL rookies and parallels hold value.',
    featuredOnHome: false,
    featureImage: feat(
      'football-card-values',
      'Brown football on night turf beside a stack of red-and-gold bordered cards',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/football-card-scanner', '/sports-card-worth', '/sports-card-grading'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'Why are quarterback cards worth more?',
        a: 'Quarterbacks are the face of every franchise and dominate collector demand. Star players at other positions can still be valuable, but elite QB rookies set the top of the football market.',
      },
      {
        q: 'What is a rookie patch auto (RPA)?',
        a: 'An RPA is a rookie card with an on-card autograph and a piece of player-worn jersey or patch, usually serial-numbered to a low print run. RPAs from premium sets are the flagship chase cards of modern football.',
      },
    ],
    sections: [
      {
        h2: 'What drives football card values',
        paras: [
          'Same five factors as every sport, with two accents. Position matters: quarterbacks are collected far more than other spots. The season is event-driven. A playoff run can reprice a player\'s whole market in weeks, which is why recent sold prices beat any static guide. Background: <a href="/sports-card-value">sports card value</a>.',
        ],
      },
      {
        h2: 'The cards that carry the football market',
        paras: [],
        list: {
          items: [
            '<strong><a href="/rookie-card-values">Rookie cards</a>:</strong> the RC from a flagship set is the reference card.',
            '<strong>Colored and numbered parallels:</strong> scarcer versions of the same rookie.',
            '<strong>Rookie patch autos:</strong> serial-numbered rookies with an autograph and patch.',
            '<strong>Vintage stars:</strong> 1950s-1970s Hall of Famers, where condition and scarcity set the price.',
          ],
        },
        cta: {
          title: 'Scan a football card',
          text: 'Photograph an NFL card, including autographs and numbered parallels. CardSense identifies it and shows an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'Position, rookies, and a short season',
        paras: [
          'A late-round running back can have a gorgeous rookie. The market still prefers quarterbacks. That is not a moral claim. It is how demand has worked for years. When you triage a football collection, QB rookies, RPAs, and numbered color go in the first pile. Most other base cards go in the second.',
          'Because the NFL season is short and loud, prices jump on playoff runs and give it back in March. Price a football card with recent sales, not last year\'s peak screenshot. If you are deciding whether to grade, wait until you have both a raw number and a graded number from the same window. The <a href="/sports-card-grading">grading math</a> does not change for football; the volatility does.',
        ],
      },
      {
        h2: 'How to check an NFL card you just found',
        paras: [
          'Look for an RC logo, a serial stamp, a patch window, and an autograph. Those four marks do more than the player name. Dated examples are in <a href="/football-cards-worth-money">football cards worth money</a>. Photograph the card in light that does not blow out the foil. Confirm year, set, and number. Then read comps for that exact version. The camera walkthrough is on <a href="/football-card-scanner">football card scanner</a>. Still choosing? The <a href="/best-sports-card-scanner-app">sports card scanner app</a> comparison is the next page.',
        ],
      },
      {
        h2: 'Junk wax football and the cards that still clear',
        paras: [
          'Late-1980s and early-1990s football was overprinted like every other sport. Base cards of even famous names from those years are usually commons. The cards that still clear a lookup are high-grade flagship rookies of all-time quarterbacks, scarcer premium issues, and anything that was actually short-printed at the time rather than just old.',
          'Modern football flipped to engineered scarcity. The same rookie is a ladder of colors and patches. If you inherited a 2010s break box leftover, scan the numbered cards and the autos first. The rest of the base rainbow is homework, not a retirement plan. Use recent sold prices, because last season\'s QB hype is already stale.',
          'When a card is both numbered and autographed, search that way. Comps for the unsigned color are the wrong comps. Comps for a different serial range can be wrong too. Tight identification is the whole game on modern football, which is why a photo beats a guess from the player\'s name on the front.',
        ],
      },
    ],
  },
  {
    slug: 'hockey-card-values',
    path: '/hockey-card-values',
    tag: 'Hockey',
    title: 'Hockey Card Values: What Are Your Cards Worth?',
    metaTitle: 'Hockey Card Values: What Are Your Cards Worth? | CardSense',
    description:
      'Hockey card values are driven by the player, Young Guns rookies, scarcity, and condition. Learn which NHL cards hold value, from vintage to modern.',
    eyebrow: 'Hockey guide',
    lede: 'From vintage O-Pee-Chee cardboard to modern Young Guns rookies, hockey has one of the hobby\'s most loyal collector bases.',
    directAnswer:
      '<strong>Hockey card values depend on the player, rookie status, scarcity, and condition.</strong> Modern value concentrates in flagship rookies such as Upper Deck Young Guns and their scarcer parallels. Vintage value concentrates in star cards that survived clean. The real price is what buyers recently paid for the exact card.',
    cardTitle: 'Hockey card values explained',
    cardText:
      'Young Guns rookies, vintage O-Pee-Chee, and where NHL card value concentrates.',
    featuredOnHome: false,
    featureImage: feat(
      'hockey-card-values',
      'Black hockey puck on ice beside a toploaded card showing a skater silhouette',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-worth', '/sports-card-grading', '/baseball-card-values'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'What are Young Guns cards?',
        a: 'Young Guns are the rookie cards in Upper Deck\'s flagship hockey series. They are the standard modern hockey rookie: short-printed relative to the base set, easy to recognize, and the first card the market reprices when a prospect breaks out.',
      },
      {
        q: 'What is the difference between O-Pee-Chee and Topps vintage hockey cards?',
        a: 'For decades the same designs were issued by Topps in the US and O-Pee-Chee in Canada. Canadian versions often had different print runs and bilingual backs. Collectors price the two separately, so identifying which one you hold matters.',
      },
    ],
    sections: [
      {
        h2: 'What makes hockey collecting distinct',
        paras: [
          'One brand, Upper Deck, has defined modern NHL collecting. One rookie subset, Young Guns, is the standard in a way few sports can match. Vintage has a twist: the same designs existed as Topps (US) and O-Pee-Chee (Canada), priced separately. The universal rules from the <a href="/sports-card-value">value guide</a> still apply on top.',
        ],
      },
      {
        h2: 'Where hockey card value concentrates',
        paras: [],
        list: {
          items: [
            '<strong><a href="/rookie-card-values">Young Guns rookies</a></strong> and their parallels.',
            '<strong>High-end rookie autographs and patches</strong> from premium releases.',
            '<strong>Vintage stars</strong> from the Original Six era through the 1980s, in clean condition.',
            '<strong>O-Pee-Chee variants</strong>, collected and priced on their own.',
          ],
        },
        cta: {
          title: 'Scan a hockey card',
          text: 'Photograph Young Guns, vintage O-Pee-Chee, or a modern parallel. CardSense identifies the card and shows an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'Young Guns, and the vintage bilingual trap',
        paras: [
          'If a modern hockey card has the Young Guns design language, you are probably holding the rookie the market cares about. Parallels of that rookie still need the same careful ID as basketball color. Do not price a numbered Young Guns parallel against the base Young Guns sold listing.',
          'Vintage is where people mix Topps and O-Pee-Chee. The fronts can look like cousins. The backs and the print runs are not the same, and collectors pay accordingly. If the back is bilingual, stop assuming it is the US issue. Get the exact version name before you shop comps.',
        ],
      },
      {
        h2: 'How to check hockey cards in a mixed box',
        paras: [
          'Sort Young Guns and anything that looks like a premium rookie into one stack. Sort older cardboard into another and check the back language. Scan the first stack. For the second, identification matters as much as condition because the wrong brand version will send you to the wrong sales. There is no hockey-only scanner page. Start on the <a href="/">sports card scanner</a> homepage or the <a href="/best-sports-card-scanner-app">best sports card scanner app</a> comparison.',
          'Hockey demand is loyal and thinner than football or basketball on many names. A wide range of asking prices often means few active listings, not a broken tool. Read the underlying listings when the number would change a keep-or-sell decision.',
        ],
      },
      {
        h2: 'Goalies, skaters, and a smaller auction tape',
        paras: [
          'Star goaltenders have a dedicated following, and their key rookies are chased. The premium still concentrates on elite forwards more often than not. Position is a hint, not a rule. The player\'s actual career is the rule.',
          'Because fewer copies of many hockey cards trade, a three-sale sample can bounce. Do not treat one outlier as the market. If you are selling, look at more than the app\'s point estimate. If you are keeping, check thin names again now and then instead of trusting one number. Grade only when raw and graded comps for that exact Young Guns or vintage star are far apart after fees.',
          'Early-1990s hockey was overprinted like junk wax everywhere else. Base cards from that window are usually commons. Value from the era sits in scarcer inserts, key rookies of all-time greats in high grades, and premium issues. Age is not a shortcut around that fact.',
        ],
      },
    ],
  },
  {
    slug: 'soccer-card-values',
    path: '/soccer-card-values',
    tag: 'Soccer',
    title: 'Soccer Card Values: What Are Your Cards Worth?',
    metaTitle: 'Soccer Card Values: What Are Your Cards Worth? | CardSense',
    description:
      'Soccer card values are driven by global stars, first cards in major sets, parallels, and condition. Learn how the market works and how to check a card.',
    eyebrow: 'Soccer guide',
    lede: 'Soccer brings a worldwide collector base and tournament cycles that US sports do not have. Identification of the exact set matters even more here.',
    directAnswer:
      '<strong>Soccer card values depend on the player\'s global star power, how early the card sits in their career, the exact set and parallel, and condition.</strong> Soccer has no single rookie-card standard like the NBA or NFL, so identifying the precise set and year is the step that decides the comps. Real value is what buyers recently paid for that exact card.',
    cardTitle: 'Soccer card values explained',
    cardText:
      'Global stars, tournament cycles, and first cards in a market that still moves with the calendar.',
    featuredOnHome: false,
    featureImage: feat(
      'soccer-card-values',
      'Black-and-white soccer ball on grass at sunset with face-down cards and one rainbow foil card',
    ),
    datePublished: '2026-07-12',
    dateModified: D,
    related: ['/sports-card-worth', '/sports-card-grading', '/basketball-card-values'],
    sources: [
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'What counts as a rookie card in soccer?',
        a: 'Soccer has no single rookie-card standard. Collectors generally treat a player\'s first cards in major licensed sets as their rookie-year cards, which is why the exact set and year matter even more than in US sports.',
      },
      {
        q: 'Do soccer card values spike around the World Cup?',
        a: 'Tournament cycles move the market. Interest in international stars builds toward major tournaments, and breakout performances pull new collectors in. Club competitions like the Champions League drive a second rhythm across the season.',
      },
    ],
    sections: [
      {
        h2: 'Why soccer identification is picky',
        paras: [
          'Collectors on every continent chase the same global icons. The market is younger and less standardized than baseball or basketball, which makes exact set identification more important, not less. Stickers (especially vintage World Cup albums) are a separate hobby from modern licensed trading cards.',
        ],
        list: {
          items: [
            '<strong>Global icons:</strong> early cards, parallels, and autographs of the sport\'s legendary names.',
            '<strong>First cards of young stars</strong> in major licensed sets.',
            '<strong>Parallels and autographs</strong> with serial numbers, same playbook as US sports.',
            '<strong>Tournament cycles</strong> around World Cups and continental championships.',
          ],
        },
        cta: {
          title: 'Scan a soccer card',
          text: 'Photograph a club or national-team card. CardSense identifies it and shows an estimated value and active eBay listings to compare.',
        },
      },
      {
        h2: 'Stickers, first cards, and tournament noise',
        paras: [
          'A World Cup sticker album is not a Panini Prizm parallel. People mix those hobbies because both involve soccer and cardboard. Vintage complete albums can be collected seriously. Loose modern stickers usually are not the same market as serial-numbered trading cards. If you are pricing a trading card, stay in trading-card comps.',
          'Because soccer has no single RC standard, "<a href="/rookie-card-values">rookie</a>" is an argument. Collectors still pay a premium for early licensed cards of a star. Your job is to name the set and the year, not to win the argument. Tournament years add noise: a breakout at a World Cup can reprice a young player for a few months. Use recent sales, not a peak tweet.',
        ],
      },
      {
        h2: 'How to check a soccer card from a photo',
        paras: [
          'Club crest, national-team kit, set name, and year are the identifiers. Photograph the front and glance at the back for the set line. Confirm that the scanner\'s set matches that line. Then read the range of eBay listings. If the player is global, comps may include more than one country\'s listings; shipping and currency will scatter the range. There is no soccer-only scanner page. Use the <a href="/">sports card scanner</a> homepage or the <a href="/best-sports-card-scanner-app">sports card scanner app</a> comparison.',
        ],
      },
      {
        h2: 'Club vs country, and the young-star premium',
        paras: [
          'Some collectors chase club issues, some chase national-team tournaments. The same player can have both, with different print runs and different demand. Do not assume a club parallel comps like a World Cup card because the face is the same.',
          'Young stars at top clubs attract prospecting the way Bowman does in baseball, except without a single official rookie logo to settle arguments. Your protection is the set name and the year, written down or saved in a vault after a scan. When a tournament lights up a new name, prices can jump and then sit. Use the last few months of sales, not the week of the final.',
          'Licensed trading-card brands in soccer have changed over the years, which is another reason set name beats player name. A first card in one product is not a first card in every product. Write the product down. Then compare sold listings of that product, not a generic "rookie" search.',
        ],
      },
    ],
  },
  {
    slug: 'best-sports-card-scanner-app',
    path: '/best-sports-card-scanner-app',
    tag: 'App comparison',
    title: 'Best Sports Card Scanner App: 4 Apps Compared',
    metaTitle: 'Best Sports Card Scanner App (2026): 4 Compared',
    description:
      'CardSense, CollX, Ludex and StarSnap compared on price, sports, pricing data and platforms. Which free sports card scanner app fits how you collect?',
    eyebrow: 'App comparison',
    lede: 'Every scanner promises to identify your cards and tell you what they are worth. They differ in what happens next: selling, TCG, grading, or tracking a collection.',
    directAnswer:
      'The best sports card scanner app depends on what you do after the scan. CardSense fits iPhone collectors who want identification, an estimated value, active eBay listings and a collection vault. CollX adds a built-in marketplace. Ludex covers trading card games and Android. StarSnap leans toward grading guidance.',
    cardTitle: 'best sports card scanner app',
    cardText:
      'CardSense, CollX, Ludex, and StarSnap side by side on price, sports coverage, and pricing data. CardSense is ours; the page says so.',
    featuredOnHome: true,
    featureImage: feat(
      'best-sports-card-scanner-app',
      'Four black phones face-down on a white table with a baseball, basketball, football, hockey puck, and a blank card',
    ),
    datePublished: '2026-08-04',
    dateModified: D,
    related: ['/sports-card-prices', '/sports-card-value', '/sports-card-grading', '/baseball-card-scanner'],
    sources: [
      { name: 'CardSense on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/app/id6757801294' },
      { name: 'CollX on the App Store (checked October 22, 2026)', url: 'https://apps.apple.com/us/app/collx-sports-card-scanner/id1581164444' },
      { name: 'CollX on Google Play (checked October 22, 2026)', url: 'https://play.google.com/store/apps/details?id=app.collx.android' },
      { name: 'CollX website', url: 'https://collx.app/' },
      { name: 'Ludex on the App Store (checked October 22, 2026)', url: 'https://apps.apple.com/us/app/ludex-sports-card-scanner-tcg/id1616691213' },
      { name: 'Ludex on Google Play (checked October 22, 2026)', url: 'https://play.google.com/store/apps/details?id=com.ludexmobile' },
      { name: 'Ludex website', url: 'https://www.ludex.com/' },
      { name: 'StarSnap on the App Store (checked October 22, 2026)', url: 'https://apps.apple.com/us/app/sports-card-scanner-starsnap/id6752947519' },
    ],
    faqs: [
      {
        q: 'What is the best free sports card scanner app?',
        a: 'All four apps here are free to download. CardSense is free on iPhone, with a limited number of free scans and an optional premium upgrade for unlimited scans and your full collection. Ludex lists a free membership with unlimited scans, up to 60 saved cards, and up to 5 eBay listings a month. CollX and StarSnap are free to download with paid upgrades. Pick the free app whose paid upgrade matches the job you actually need.',
      },
      {
        q: 'Is there a sports card scanner app for Android?',
        a: 'Yes. Ludex lists iOS and Android, and CollX has a Google Play listing. CardSense is an iPhone app (iOS 18.2+) with no Play Store listing. StarSnap lists iPhone and iPad on the App Store; a Play listing was not found on October 22, 2026.',
      },
      {
        q: 'How accurate are sports card scanner apps?',
        a: 'No independent lab publishes an accuracy percentage for these apps, and this page will not invent one. Parallels that differ in a thin foil line are the hard case. Scan the card, then check the year, set, and card number the app returns before you trust the estimate.',
      },
      {
        q: 'Do card scanner apps use sold prices or asking prices?',
        a: 'It depends on the app. CardSense shows an estimated value and, next to it, active eBay listings with an indicative asking price. Ludex lists values from eBay completed sales and other marketplaces. CollX says it uses historical auction prices for an average market value. StarSnap lists market price estimates without naming the source. Sold prices beat asking prices either way.',
        learnMore: { href: '/sports-card-prices', label: 'How to check sports card prices' },
      },
      {
        q: 'Can a scanner app grade my card?',
        a: 'No. A scanner can identify a card and suggest a condition, as CardSense and StarSnap do with labels such as Mint or Near Mint. That is not a PSA, SGC, CGC, or BGS grade. Professional grading still means sending the card to a grading company.',
        learnMore: { href: '/sports-card-grading', label: 'When sports card grading pays' },
      },
    ],
    sections: [
      {
        h2: 'Disclosure: CardSense is ours',
        paras: [
          'CardSense is our app. This site exists to support it. Instead of a rigged ranking, this comparison sticks to what each app says about itself on its public listing or website (CardSense checked December 28, 2026, the other three October 22, 2026) and says which collector each one fits. Where CardSense is not the right choice, it says so.',
        ],
      },
      {
        h2: 'The four apps at a glance',
        paras: [
          'Facts in this table come from each app\'s App Store listing, Play listing, or official site, checked on October 22, 2026. The CardSense column describes version 1.2.0, checked on December 28, 2026. Limits and prices change; open the listing before you pay.',
        ],
        table: {
          headers: ['', 'CardSense', 'CollX', 'Ludex', 'StarSnap'],
          rows: [
            ['Focus', 'Identify, value, track sports cards', 'Scan plus buy/sell marketplace', 'Sports cards and TCG', 'Scan with grading guidance'],
            ['Platform', 'iPhone, iOS 18.2+', 'iPhone, iPad, and Android', 'iOS and Android', 'iPhone and iPad'],
            ['Pricing data', 'Estimated value, plus active eBay listings (asking prices)', 'Historical auction prices; average market value', 'eBay completed sales and other marketplaces', 'Market price estimates plus grade hints'],
            ['Sports', 'Baseball, basketball, football, hockey, soccer', 'Sports, TCG, and non-sport cards', 'Sports plus TCG', 'Sports cards'],
            ['Download', 'Free, with a premium unlock', 'Free, with CollX Pro', 'Free membership, plus paid plans', 'Free, with Premium'],
            [
              'Free tier: what\'s free',
              'Free download on iPhone with a limited number of scans. Premium unlocks unlimited scans and your full collection. The listing does not state the number of free scans.',
              'Free download. Scan, average market value, collection, and marketplace. CollX Pro ($10/month or $100/year) adds unlimited collection size, marketplace credit, CollX AI, CSV export, and more. The listing does not state a free collection cap.',
              'Free membership: unlimited scans, up to 60 saved cards, and up to 5 eBay listings a month.',
              'Free download. Premium adds unlimited identifications, in-depth market reports, and priority support. The listing does not state a free identification cap.',
            ],
          ],
        },
      },
      {
        h2: 'Best free sports card scanner app',
        answer:
          'All four apps are free to download. CardSense is free on iPhone, and an optional premium upgrade adds unlimited scans and your full collection. Check each app\'s listing for what its free tier includes, because limits change. Pick the free app whose paid upgrade matches the job you actually need.',
        paras: [
          'CardSense is free on the App Store for iPhone. The free version includes a limited number of scans, and an in-app premium upgrade adds unlimited scans and your full collection. The listing does not state the number of free scans, so check it in the app.',
          'CollX is free to download on the App Store and on Google Play. The listing covers scanning, an average market value, a collection, and a buy/sell marketplace. CollX Pro is listed at $10/month or $100/year and names extras such as unlimited collection size, a $10 monthly marketplace credit, CollX AI, EasyPrice, CSV export, and printable checklists.',
          'Ludex is free to download on the App Store and Google Play. Its listing spells out a Free Membership: unlimited scans across sports and TCG categories, up to 60 cards in the collection, and up to 5 eBay listings a month. Paid Lite, Standard, and Pro plans raise collection and listing limits.',
          'StarSnap is free to download on the App Store. Its listing offers identification, market price estimates, condition suggestions, and collection tools. Premium is described as unlimited identifications, in-depth market reports, and priority support. A Google Play listing was not found on the check date.',
        ],
      },
      {
        h2: 'How to choose',
        paras: [
          'Match the app to the job after the scan. If you want a marketplace in the same app, CollX is built for that. If you collect Pokémon as well as sports, or you need Android, Ludex fits, and CollX also lists Android. If you are trying to decide whether a card even looks like a grading candidate, StarSnap leans toward condition labels such as Mint, Near Mint, and Excellent. If you want identification, an estimated value with active eBay listings beside it, and a collection vault on iPhone, that is CardSense.',
        ],
        cta: {
          title: 'Try CardSense free',
          text: 'Free on the App Store for iPhone. Premium unlocks unlimited scans and your full collection.',
        },
      },
      {
        h2: 'What "best" cannot mean, plus accuracy and the hardware red herring',
        paras: [
          'Google for this query is a pile of App Store listings, Reddit threads, and each company\'s own site. There is no independent lab score. Accuracy claims in marketing copy are not something this page will repeat as fact. A useful comparison is jobs: marketplace, TCG, grading guidance, or a clean identify-and-track loop on iPhone. If you want an estimated grade from a photo, compare <a href="/card-grading-app">AI card grading apps</a> instead.',
          'CardSense does not buy or sell cards, does not scan Pokémon, and does not run on Android. If those are requirements, pick the app that lists them. If you want an estimated value, active eBay listings, and a vault after the scan, stay. The rest of this site is the method behind the numbers: <a href="/sports-card-prices">sold prices</a>, <a href="/sports-card-value">the five value factors</a>, and <a href="/sports-card-grading">when grading pays</a>.',
          'Identification is hardest on parallels that differ in a thin foil line. The workable habit is: scan, read the set line, then look at the comps. Reddit threads about "fastest scanner" are useful for software feel and less useful for a single accuracy percentage.',
          'Google also ranks physical document scanners for this query. Those machines digitize a collection. They do not identify a 1986 Fleer from a living-room photo. If you wanted a Fujitsu, you are on the wrong page. If you wanted a phone app, compare the four above and download the one whose after-scan job matches yours.',
        ],
      },
      {
        h2: 'More guides',
        paras: [
          'After you pick a scanner, the method still matters. Read <a href="/sports-card-prices">how to check sports card prices</a>, <a href="/sports-card-value">what determines sports card value</a>, and <a href="/sports-card-grading">when grading pays</a>. Sport-specific capture steps live on the <a href="/baseball-card-scanner">baseball card scanner</a>, <a href="/basketball-card-scanner">basketball card scanner</a>, and <a href="/football-card-scanner">football card scanner</a> pages.',
        ],
      },
    ],
  },
  {
    slug: 'card-grading-app',
    path: '/card-grading-app',
    tag: 'AI grading apps',
    title: 'Card Grading Apps: 5 AI Card Graders Compared',
    metaTitle: 'Best Card Grading App (2026): 5 AI Card Graders Compared',
    description:
      'What an AI card grader can and cannot see in a photo, five card grading apps compared from their own listings, and why an estimate is not a PSA grade.',
    eyebrow: 'AI grading apps',
    lede: 'A photo can tell you a lot about a card, but not everything a grader checks in hand. Here is what card grading apps do well, where they fall short, and how five of them differ.',
    directAnswer:
      'A card grading app uses AI to estimate a sports card\'s condition from photos, usually on a 1 to 10 scale. It is a pre-check, not an official grade: only a company such as PSA, BGS, SGC, or CGC can grade and seal your card. The best card grading app is the one that covers your sport and explains its score.',
    cardTitle: 'Card grading apps: 5 AI graders compared',
    cardText:
      'What AI card graders can see in a photo, how five apps compare, and why an estimate is not a PSA grade.',
    featuredOnHome: false,
    featureImage: feat(
      'card-grading-app',
      'Illustration of a sports card inside a scan frame with guide lines on its borders and corners',
    ),
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    related: ['/sports-card-grading', '/best-sports-card-scanner-app', '/sports-card-prices'],
    sources: [
      { name: 'Binder AI on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/binder-ai-card-grading-tool/id6744124434' },
      { name: 'Binder AI on Google Play (checked December 28, 2026)', url: 'https://play.google.com/store/apps/details?id=com.globaldominance.binder' },
      { name: 'Card Grader Pro on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/card-grader-pro/id6743489803' },
      { name: 'Card Grader Pro on Google Play (checked December 28, 2026)', url: 'https://play.google.com/store/apps/details?id=com.danielyaakob.packFresh' },
      { name: 'CardGrader.AI on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/cardgrader-ai-card-scanner/id6760194903' },
      { name: 'CardGrader.AI on Google Play (checked December 28, 2026)', url: 'https://play.google.com/store/apps/details?id=com.cardgrader.card_grader_app' },
      { name: 'Cardly AI on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/cardly-ai-sports-card-scanner/id6747571942' },
      { name: 'Cardly AI on Google Play (checked December 28, 2026)', url: 'https://play.google.com/store/apps/details?id=com.cardidentifier' },
      { name: 'Digital Grading Co on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/digital-grading-co/id1594172751' },
      { name: 'Digital Grading Co on Google Play (checked December 28, 2026)', url: 'https://play.google.com/store/apps/details?id=com.dominicapps.dgc' },
      { name: 'PSA grading standards (checked December 28, 2026)', url: 'https://www.psacard.com/gradingstandards' },
      { name: 'PSA app on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/us/app/psa-card-tracking-grading/id996239729' },
      { name: 'CardSense on the App Store (checked December 28, 2026)', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    faqs: [
      {
        q: 'What is the best card grading app?',
        a: 'There is no independent ranking to point to, so pick by job. Binder AI lists a 1 to 10 estimate with four subgrades. Card Grader Pro adds a paid human review. CardGrader.AI lists live grading and a free first scan. Cardly AI is built mainly for sports cards. Digital Grading Co sells detailed condition reports. We compared their store listings; we did not test the apps.',
      },
      {
        q: 'Can an app give my card a PSA grade?',
        a: 'No. Only PSA can give a PSA grade, and it does so after examining the card itself. An app gives an estimate from photos. Card Grader Pro, CardGrader.AI, and Binder AI all say in their own listings that an official grade can differ.',
        learnMore: { href: '/sports-card-grading', label: 'How official card grading works' },
      },
      {
        q: 'How accurate are AI card graders?',
        a: 'The accuracy figures we found come mostly from companies that sell AI grading, so treat any percentage with care. The estimate depends on your photo: glare, shadow, a sleeve, or a tilted camera can hide a flaw or create one. Check centering and corners yourself before you act on the number.',
      },
      {
        q: 'Is there a free AI card grader?',
        a: 'All five apps are free to download, but the grading itself often is not. CardGrader.AI lists a free first scan. Digital Grading Co says its grading report requires an in-app purchase. Binder AI and Cardly AI say scanning requires a subscription. Card Grader Pro does not state its limits in the listing text.',
      },
      {
        q: 'Does CardSense grade cards?',
        a: 'No. CardSense identifies a sports card, estimates its value, and suggests a condition, such as Near Mint, from the photo. That is an AI estimate, not a 1 to 10 grade. Use one of the apps above for an estimated grade, or a grading company for an official one.',
      },
      {
        q: 'Should I use a grading app before sending a card to PSA?',
        a: 'It can help you rule cards out. If the estimate or your own check shows a clear flaw, you may save a fee. A high estimate is weaker evidence, because the flaws that lower a grade are often the ones a photo misses. Run the costs before you submit.',
        learnMore: { href: '/card-grading-calculator', label: 'Check if a card is worth grading' },
      },
    ],
    sections: [
      {
        h2: 'Disclosure: CardSense is ours, and it is not a card grader',
        paras: [
          'This site belongs to CardSense, an iPhone app that identifies sports cards and estimates their value and condition. It does not give a 1 to 10 grade after a scan, so it is not one of the five apps compared here. The links to them are not affiliate links. We read their public store listings on December 28, 2026, and did not test how well they grade.',
        ],
      },
      {
        h2: 'What an AI card grader can and cannot do',
        paras: [
          'Official graders and grading apps look at the same four things: centering, corners, edges, and surface. The difference is that an app only has your photo.',
        ],
        table: {
          headers: ['What is checked', 'What a photo can show', 'What it can miss'],
          rows: [
            ['Centering', 'Border widths, if the photo is straight and shows all four sides', 'A tilted camera makes a centered card look off'],
            ['Corners', 'Obvious wear, dings, and whitening', 'Light fraying that needs magnification'],
            ['Edges', 'Clear chipping, mostly on dark borders', 'Small nicks hidden by a sleeve or shadow'],
            ['Surface', 'Creases, stains, and deep scratches', 'Fine scratches, dents, and print lines that only show when you tilt the card'],
            ['Authenticity', 'An obviously wrong design or text', 'Trimming, recoloring, and good counterfeits'],
          ],
        },
      },
      {
        h2: 'Five card grading apps at a glance',
        paras: [
          'Every fact below is what the app says about itself in its store listing. The order is alphabetical, not a ranking. All five are free to download and listed for both iPhone and Android. Prices and limits change, so open the store page before you pay.',
        ],
        table: {
          headers: ['App', 'Estimated grade', 'What you pay for'],
          rows: [
            ['Binder AI', '1 to 10, plus four subgrades', 'Scanning needs a subscription'],
            ['Card Grader Pro', 'Instant AI grade', 'Human review is an upgrade; AI limits not stated'],
            ['CardGrader.AI', 'Live grade, plus subgrades', 'First scan is free; later price not stated'],
            ['Cardly AI', 'Quick estimate', 'Scanning and prices need a subscription'],
            ['Digital Grading Co', 'AI condition report', 'The report is an in-app purchase'],
          ],
        },
        h3s: [
          {
            h3: 'Which one fits you',
            paras: ['Start from what you want to do with the estimate, then check the price in the store before you subscribe.'],
            list: {
              items: [
                '<strong>You want to see why a card lost points:</strong> Binder AI lists notes and damage marks on the photo.',
                '<strong>You want a person to look too:</strong> Card Grader Pro offers a human review. That is still not an official grade.',
                '<strong>You want to try before you pay:</strong> CardGrader.AI lists a free first scan.',
                '<strong>You collect mostly sports cards:</strong> Cardly AI says it is built primarily for them.',
                '<strong>You want a written condition report:</strong> Digital Grading Co is built around one.',
              ],
            },
          },
          {
            h3: 'Which sports they list',
            paras: [
              'Binder AI and CardGrader.AI name baseball, basketball, football, and hockey cards; Binder AI adds soccer and wrestling. Cardly AI and Digital Grading Co say they cover sports cards but do not name the sports. Card Grader Pro does not name any card types in its listing.',
            ],
          },
          {
            h3: 'What about the PSA app?',
            paras: [
              'PSA has its own app. Its listing covers scanning cards, tracking a collection, checking PSA labels, and sending cards in for grading. It does not list an AI grade estimate. The grade still comes from PSA after you submit the card.',
            ],
          },
        ],
      },
      {
        h2: 'Why an estimate is not a PSA grade',
        answer:
          'An AI estimate is a guess from a photo. A PSA grade is the result of an examination of the card itself, sealed in a holder with a certification number that a buyer can look up. An app\'s number does not come with that holder, so do not price or sell a raw card as if it had been graded.',
        paras: [
          'PSA\'s <a href="https://www.psacard.com/gradingstandards" rel="noopener">published standards</a> show how narrow the top grade is. A PSA 10 needs four perfectly sharp corners, full original gloss, no staining, and centering of about 55/45 on the front and 75/25 on the back. PSA also lets its graders allow a small variance for eye appeal, which is a judgment call.',
          'If you do decide to submit, our guide to <a href="/sports-card-grading">sports card grading</a> covers the companies, tiers, and fees.',
        ],
      },
      {
        h2: 'How to get a more useful estimate',
        paras: ['You control the photo, and the photo decides what the app can see.'],
        list: {
          ordered: true,
          items: [
            '<strong>Take the card out of its sleeve</strong> if you can do so safely, and lay it on a plain, dark surface.',
            '<strong>Hold the phone flat above the card</strong> so the borders look straight and all four corners are in frame.',
            '<strong>Use soft, even light.</strong> Turn off the flash and move until the glare is gone.',
            '<strong>Photograph the front and the back</strong> if the app accepts both.',
            '<strong>Scan the same card twice.</strong> If the two estimates differ, trust neither one too much.',
            '<strong>Check it by hand.</strong> Tilt the card under a lamp and measure the borders yourself. Our <a href="/card-grading-calculator#centering-standards">centering standards table</a> shows what PSA, BGS, and CGC allow.',
          ],
        },
      },
      {
        h2: 'Decide whether grading is worth the fee',
        paras: [
          'A good estimate does not mean you should submit. The card also has to be worth more graded than raw, after the fee and shipping. Put your numbers into the <a href="/card-grading-calculator">card grading calculator</a> and look at the result for one grade lower than the app suggested.',
          'You need to know exactly which card you have before you can look up either price. If that is the missing step, a scanner is more useful than a grader. See our <a href="/best-sports-card-scanner-app">comparison of sports card scanner apps</a>.',
        ],
        cta: {
          title: 'Not sure which card you have?',
          text: 'CardSense identifies the player, set, year, and card number from a photo and shows an estimated value. It does not grade cards.',
        },
      },
    ],
  },
  {
    slug: 'baseball-card-scanner',
    path: '/baseball-card-scanner',
    tag: 'Baseball scanner',
    title: 'Baseball Card Scanner: Identify and Value Cards from a Photo',
    metaTitle: 'Baseball Card Scanner: Identify & Value Any Card | CardSense',
    description:
      'Scan baseball cards with your iPhone. CardSense identifies the player, year, set, and card number, then shows its value and eBay listings.',
    eyebrow: 'Baseball scanner',
    lede: 'Seventy years of Topps, junk-wax mountains, and Bowman prospects that all look alike. Baseball is the sport where scanning beats searching by hand.',
    directAnswer:
      '<strong>A baseball card scanner identifies a card from a photo and shows what it is worth.</strong> Snap a picture with your iPhone and CardSense returns the player, team, year, set, card number, and rarity, plus an estimated value and active eBay listings to compare. It is free to download and works on junk-wax commons and vintage Topps alike.',
    cardTitle: 'Scan baseball cards from a photo',
    cardText:
      'Why baseball is the hardest sport to look up by hand, and how a scan reads the year, set, and card number that set the price.',
    featuredOnHome: true,
    featureImage: feat(
      'baseball-card-scanner',
      'Black phone hovering over a blank cream card with a blue scan glow on a wooden desk, baseball nearby',
    ),
    datePublished: '2026-08-04',
    dateModified: D,
    related: ['/baseball-card-values', '/sports-card-worth', '/best-sports-card-scanner-app'],
    sources: [
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
    ],
    howto: {
      name: 'How to scan a baseball card',
      description: 'Photograph the card, confirm the crop, then read the identification and estimated value.',
      steps: [
        { name: 'Photograph the card', text: 'Use the camera or a library photo. Keep the card fully visible and well-lit.' },
        { name: 'Confirm the crop', text: 'Check the Confirm Card screen. Retake or choose another picture if needed, then start identification.' },
        { name: 'Read the result', text: 'Check player, year, set, and number, then the estimated value and the eBay listings. Save it to a folder if you want a running total.' },
      ],
    },
    faqs: [
      {
        q: 'Can I scan baseball cards for value with just a phone camera?',
        a: 'Yes. A phone photo is enough. No flatbed scanner. CardSense works with a new camera shot and with pictures already in your library.',
      },
      {
        q: 'Does scanning work on vintage baseball cards?',
        a: 'Scanner apps handle vintage cardboard as well as modern releases. CardSense reads cards from Topps, Bowman, Fleer, and Upper Deck. Era still changes value; see the baseball values guide.',
      },
    ],
    sections: [
      {
        h2: 'Why baseball cards are the hardest to look up by hand',
        paras: [
          'Typing a modern basketball rookie into a search bar often works. Baseball is different. Topps has printed flagship sets every year since the 1950s. Bowman issues prospect cards years before the majors. The junk wax era left collections with hundreds of near-identical commons. The year, set, and number that <a href="/sports-card-value">actually determine value</a> are slow work with a checklist. A scanner reads those details from the card.',
        ],
      },
      {
        h2: 'What the scanner reads from a baseball card',
        paras: [],
        table: {
          headers: ['What CardSense identifies', 'Why it matters for value'],
          rows: [
            ['<strong>Player and team</strong>', 'Stars and Hall of Famers carry the demand.'],
            ['<strong>Year and set</strong>', 'A 1975 Topps card and a 1990 mass-market card live in different price universes.'],
            ['<strong>Card number</strong>', 'Pins down the exact card so comps match.'],
            ['<strong>Rookie status and rarity</strong>', 'Rookies, inserts, autos, and memorabilia command premiums.'],
            ['<strong>Parallels and serial numbers</strong>', 'A numbered parallel can be worth many times the base card.'],
          ],
        },
        figure: {
          shot: 6,
          caption: 'Specifications after a scan: year, brand, card number, parallel, sport, and team. The example is a basketball card; baseball cards get the same fields',
        },
      },
      {
        h2: 'From scan to market value',
        paras: [
          'After the ID, CardSense shows an estimated value. The market section adds active eBay listings: an indicative asking price, the range, and the number of matches. Those are asking prices, so compare them with sold prices the way the <a href="/sports-card-prices">prices guide</a> shows.',
        ],
        cta: {
          title: 'Scan your first baseball card free',
          text: 'Download CardSense, photograph any baseball card, and see the identification and estimated value. Camera or existing photos.',
        },
      },
      {
        h2: 'Scanning a shoebox',
        paras: ['Work through it card by card.'],
        list: {
          ordered: true,
          items: [
            'Scan the stars first: big names, obvious rookies, anything shiny or numbered.',
            'Save keepers into the app. Folders by team, player, or era.',
            'Let the totals do the math. The collection value updates as you add cards.',
          ],
        },
      },
      {
        h2: 'Scanner app or manual lookup?',
        paras: [
          'For a single modern card you already recognize, a sold-listings search is fine. The scanner pays off when identification is the bottleneck: unmarked vintage, stacks of junk wax, prospect cards from sets you do not know, or parallels that differ in a foil pattern.',
          'Hardware "card scanners" in Google results are often document scanners. That is a different product. This page is about a phone camera reading the card, then showing an estimated value and comps from active eBay listings. If you are still choosing an app, the <a href="/best-sports-card-scanner-app">scanner comparison</a> is the honest version, including where CardSense is not the pick.',
        ],
      },
      {
        h2: 'Bowman, flagship Topps, and the back of the card',
        paras: [
          'Prospect cards often predate an MLB debut. The back of a Bowman issue and the back of a <a href="/rookie-card-values">flagship Topps rookie</a> are different set names even when the player is the same kid. Scan both if you have both. Do not assume the first card you find is the "real" rookie the market wants; baseball collectors argue about that, and the sold listings settle it better than a forum thread.',
          'Always read the copyright line. A tribute or reprint can share a photo with a vintage card and share almost none of the value. If the scanner returns a modern set and the cardboard feels 50 years old, stop and look again. The confirm step is there for that mismatch.',
        ],
      },
    ],
  },
  {
    slug: 'football-card-scanner',
    path: '/football-card-scanner',
    tag: 'Football scanner',
    title: 'Football Card Scanner: Identify NFL Cards from a Photo',
    metaTitle: 'Football Card Scanner: Identify NFL Cards | CardSense',
    description:
      'Scan football cards with your iPhone. CardSense identifies NFL rookies, parallels, and autographs, then shows a value and eBay listings.',
    eyebrow: 'Football scanner',
    lede: 'Quarterbacks, rookie classes, and numbered parallels that look like the base card until you catch the foil. A photo is faster than guessing the set from memory.',
    directAnswer:
      '<strong>A football card scanner identifies an NFL card from a photo and returns an estimated market value.</strong> CardSense reads player, team, year, set, card number, and rarity, then shows an estimated value and active eBay listings to compare. It handles base rookies, colored parallels, autographs, and memorabilia cards.',
    cardTitle: 'Scan football cards from a photo',
    cardText:
      'Quarterbacks, rookies, and numbered parallels. How a phone photo identifies an NFL card and shows eBay listings to compare.',
    featuredOnHome: true,
    featureImage: feat(
      'football-card-scanner',
      'Black phone and a blank card with a blue scan glow on green cloth beside a football',
    ),
    datePublished: '2026-08-26',
    dateModified: D,
    related: ['/football-card-values', '/sports-card-worth', '/best-sports-card-scanner-app'],
    sources: [
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
    ],
    howto: {
      name: 'How to scan a football card',
      description: 'Photograph the NFL card, confirm the crop, then read the identification and estimated value.',
      steps: [
        { name: 'Photograph the card', text: 'Fill the frame. Light the surface so foil and serial numbers are visible.' },
        { name: 'Confirm, then identify', text: 'Check the crop. Start identification. Glance at year, set, and number before you trust the value.' },
        { name: 'Save keepers', text: 'Drop rookies, RPAs, and numbered parallels into a football folder so the collection total includes them.' },
      ],
    },
    faqs: [
      {
        q: 'Can a scanner tell a base football rookie from a numbered parallel?',
        a: 'That is the whole point of scanning instead of searching by player name. Parallels that share a photo still differ in foil, color, or a serial stamp. CardSense is built to pick those variants up; you should still confirm the number on the card matches the result.',
      },
      {
        q: 'Do I need a flatbed to scan football cards?',
        a: 'No. A phone camera is the scanner. Hardware document scanners show up in Google for this query; they are a different product. CardSense is an iPhone app.',
      },
    ],
    sections: [
      {
        h2: 'Why football cards are easy to mis-identify',
        paras: [
          'Modern football sets reprint the same rookie photo across a rainbow of parallels. Searching "Player Name rookie" online will surface the base card more often than the /99 you actually hold. RPAs add a patch and an autograph on top. The scan has to read those extras or the comps will be wrong. <a href="/football-card-values">Football card values</a> explains why quarterbacks and RPAs dominate the high end.',
        ],
      },
      {
        h2: 'What to check after the scan',
        paras: [
          'Look at year, set, and card number first. Then look at whether the app marked a parallel, autograph, or memorabilia variant. If the card has a serial stamp in the corner, that stamp should match the ID. Then read the estimated value next to the active eBay listings: the indicative asking price and the range, not one outlier. Check sold listings too before you buy or sell.',
        ],
        figure: {
          shot: 4,
          caption: 'Market data view with an indicative asking price, the range, and comparable active eBay listings',
        },
        cta: {
          title: 'Scan an NFL card',
          text: 'Free on the App Store. Photograph a football card and see the identification, an estimated value, and active eBay listings.',
        },
      },
      {
        h2: 'Working through a football binder',
        paras: [
          'Pull quarterback rookies, anything with a patch or signature, and anything numbered. Scan those first. Commons from the junk-wax years can wait; most are not worth a long lookup. The guide to <a href="/football-cards-worth-money">which football cards are worth money</a> shows the exceptions. Save the keepers so you are not re-identifying them next season.',
        ],
      },
      {
        h2: 'Foil, patches, and light',
        paras: [
          'Football cards hide information in gloss. A serial number in a corner disappears in glare. A patch window looks like a color blob if you shoot from too high and too close to a lamp. Tilt the card, fill the frame, and use even light. The Confirm Card screen exists so you can retake before you spend a scan.',
          'After identification, match the result to the physical card: year, set, number, parallel, autograph. Then read the range of eBay listings. If you are pricing an RPA, comps for the <a href="/rookie-card-values">base rookie</a> are the wrong comps. The <a href="/football-card-values">football values page</a> is the market context; this page is the capture step.',
        ],
      },
      {
        h2: 'When a football scan is the wrong tool',
        paras: [
          'If you already know the set and you are pricing a six-figure RPA, you want a specialist and a stack of auction results, not a phone estimate. If the card is a junk-wax common of a backup linebacker, you do not need a scan to know it is a bulk lot. The middle is the use case: a binder of mixed rookies, a break leftover, an inherited box where half the cards are numbered and you cannot name the product.',
          'CardSense is iPhone-only. If you need Android, this is not your scanner. If you need to list the card for sale inside the same app, look at marketplace apps in the <a href="/best-sports-card-scanner-app">comparison</a>. This flow ends at identification, comps, and a vault.',
          'Light from a window beats an overhead bulb on glossy football stock. If the serial number is in foil, tilt until it is readable in the photo. Retake is cheaper than a wrong parallel. Once the ID is right, treat the estimate as a starting point and compare it with recent sales of that exact version. Thin names bounce. Stars with lots of tape settle.',
        ],
      },
    ],
  },
  {
    slug: 'basketball-card-scanner',
    path: '/basketball-card-scanner',
    tag: 'Basketball scanner',
    title: 'Basketball Card Scanner: Identify NBA Cards from a Photo',
    metaTitle: 'Basketball Card Scanner: Identify NBA Cards | CardSense',
    description:
      'Scan basketball cards with your iPhone. CardSense identifies NBA rookies, inserts, and parallels, then shows a value and eBay listings.',
    eyebrow: 'Basketball scanner',
    lede: 'The same rookie photo can be a base card, a colored parallel, or a 1/1. A scan is how you find out which one you are holding.',
    directAnswer:
      '<strong>A basketball card scanner identifies an NBA card from a photo, including the parallel, and shows an estimated value, with active eBay listings to compare.</strong> CardSense returns player, team, year, set, card number, and rarity. That last field is the one that usually decides whether two cards that look alike are worth pocket change or real money.',
    cardTitle: 'Scan basketball cards from a photo',
    cardText:
      'Rookies, inserts, and parallels of the same player. Scan the card instead of guessing the set from the photo.',
    featuredOnHome: true,
    featureImage: feat(
      'basketball-card-scanner',
      'Black phone hovering over a gold-bordered blank card on hardwood, basketball at the bottom of the frame',
    ),
    datePublished: '2026-08-26',
    dateModified: D,
    related: ['/basketball-card-values', '/sports-card-worth', '/best-sports-card-scanner-app'],
    sources: [
      { name: 'CardSense App Store listing', url: 'https://apps.apple.com/app/id6757801294' },
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
    ],
    howto: {
      name: 'How to scan a basketball card',
      description: 'Photograph the NBA card, confirm the crop, then confirm the parallel before you trust the estimate.',
      steps: [
        { name: 'Photograph the card', text: 'Include the borders. Foil and colorways are how parallels differ.' },
        { name: 'Confirm identification', text: 'Start identification, then check set, number, and variant against the physical card.' },
        { name: 'Read comps', text: 'Read the estimated value, then the range of active eBay listings. Save the card if it belongs in the vault.' },
      ],
    },
    faqs: [
      {
        q: 'Can I scan inserts and refractors, not just base NBA cards?',
        a: 'Yes. CardSense lists inserts, parallels, autographs, and memorabilia cards among the things it identifies. Inserts from the 1990s are exactly the cards where a photo search by player name fails.',
      },
      {
        q: 'Does the scanner work on vintage basketball cards?',
        a: 'It reads older Topps and Fleer issues as well as modern ones. Survival and grade matter more on vintage than on a modern parallel, so after the ID, look at corners and surface before you treat the estimate as a sale price.',
      },
    ],
    sections: [
      {
        h2: 'Parallels are why basketball needs a scan',
        paras: [
          'NBA sets have stacked chase cards on base sets since the 1990s. Searching by player name returns the common version. The card in your hand might be a refractor, a color, or a numbered copy of the same photo. <a href="/basketball-card-values">Basketball card values</a> covers why that gap is larger here than in most other sports.',
        ],
      },
      {
        h2: 'A practical scan session',
        paras: [
          'Start with <a href="/rookie-card-values">rookies</a>, anything with an RC logo, and anything that looks like a parallel. Confirm the ID against the tiny set line on the back. Then look at the estimate. If you are triaging a binder, save the hits and leave the base commons for last.',
        ],
        figure: {
          shot: 5,
          caption: 'Collection screen with folders for rookies, basketball, and football, each with a card count and value',
        },
        cta: {
          title: 'Scan an NBA card',
          text: 'Free on the App Store. Photograph a basketball card and see the identification, an estimated value, and active eBay listings.',
        },
      },
      {
        h2: 'Light, borders, and the parallel you actually hold',
        paras: [
          'Basketball parallels live in the borders and the foil. Crop too tight and you throw away the evidence. Shoot in light that does not blow out a refractor into a white rectangle. If the card has a serial stamp, it should appear in the photo and in the ID.',
          'When the estimate comes back, compare it to one or two sold listings of that same parallel. If the app named the base card and you are holding a color, the number is wrong even if the player is right. That is the failure mode this page exists to prevent. Market context: <a href="/basketball-card-values">basketball card values</a>.',
        ],
      },
      {
        h2: '1990s inserts in a modern binder',
        paras: [
          'A lot of "scan my basketball cards" sessions are really "is this insert the famous one." Pack-odds chase cards from the 1990s still confuse people because the photo looks like the base set. Shoot the whole front, including any logo strip or foil pattern the insert uses, then confirm the set name on the back.',
          'Vintage NBA cardboard is a different session: fewer issues, nastier condition problems, bigger grade gaps. Identify first. Then decide whether the copy is even close to the comps you saw for clean examples. A scanner names the card. It does not magically restore corners.',
          'If you collect both modern parallels and 90s inserts, keep them in different folders. The vault total is more useful when a spike in one era does not hide a pile of commons in the other. Scan, confirm the set line, save the hits. Leave the rest of the base rainbow for a rainy Saturday.',
          'CardSense is iPhone-only. If you need Android or a built-in marketplace, pick another app from the <a href="/best-sports-card-scanner-app">scanner comparison</a>. This page is the capture step for NBA cardboard: photo, confirm, read the parallel, then decide keep, sell, or grade.',
        ],
      },
    ],
  },
  {
    slug: 'baseball-cards-worth-money',
    path: '/baseball-cards-worth-money',
    tag: 'Baseball checklist',
    title: 'What Baseball Cards Are Worth Money? A Checklist',
    metaTitle: 'What Baseball Cards Are Worth Money? 7 Signs to Check',
    description:
      'Not every old card is valuable. Check these signs, from rookie cards to condition, then scan the card for an estimate and check what it sold for on eBay.',
    eyebrow: 'Baseball checklist',
    lede: 'A pile of cards is not a price list. These seven signs tell you which baseball cards deserve a sold-price lookup, and which ones are usually commons.',
    directAnswer:
      'Baseball cards are most likely to be worth money when they are rookie cards of star players, in excellent condition, from older or low-print sets, autographed, serial-numbered, or professionally graded high. Most mass-produced cards from the late 1980s and early 1990s are worth little. To know for sure, check what the same card recently sold for.',
    cardTitle: 'What baseball cards are worth money?',
    cardText:
      'Seven signs a baseball card may be valuable, from rookies and condition to serial numbers, then how to check sold prices.',
    featuredOnHome: true,
    featureImage: feat(
      'baseball-cards-worth-money',
      'Checklist-style illustration of baseball cards and a scan frame on a navy and green field',
    ),
    datePublished: '2026-10-22',
    dateModified: D,
    related: ['/baseball-card-values', '/sports-card-worth', '/baseball-card-scanner', '/sports-card-grading'],
    sources: [
      { name: 'CardSense App Store listing (checked December 28, 2026)', url: 'https://apps.apple.com/app/id6757801294' },
      { name: 'eBay sports card price guide', url: 'https://pages.ebay.com/price-guide/' },
    ],
    faqs: [
      {
        q: 'Are baseball cards from the 1980s and 1990s worth anything?',
        a: 'Most mass-produced cards from the late 1980s and early 1990s, often called the junk wax era, are worth little because so many copies were printed. Exceptions are key rookies of stars in excellent condition, plus scarcer premium issues. Age alone is not a value signal.',
      },
      {
        q: 'How do I know if my baseball card is rare?',
        a: 'Look for a serial number, a short-print or parallel mark, an autograph or memorabilia swatch, or an older issue that did not survive in large numbers. A common from a mass-produced set is not rare just because it is old. Confirm the exact set and number, then check how often that version actually sells.',
      },
      {
        q: 'Is it worth getting my baseball cards graded?',
        a: 'Only when the expected graded sale price, minus the fee and shipping, clearly beats the raw sale price. Most modern base cards and junk-wax commons do not clear that bar. Price the card raw first, then read the grading cost section before you submit.',
        learnMore: { href: '/sports-card-grading#grading-cost', label: 'How much card grading costs' },
      },
      {
        q: 'Where can I see what a baseball card sold for?',
        a: 'Look at completed sales of the same card in similar condition, not asking prices. CardSense identifies the card from a photo and shows an estimated value, plus active eBay listings. Those are asking prices, so use eBay sold listings for the sale price.',
        learnMore: { href: '/sports-card-prices', label: 'How to check sports card prices' },
      },
      {
        q: 'What basketball cards are worth money?',
        a: 'The same signs apply: star rookies, strong condition, scarce parallels, autographs, and high grades. Modern NBA sets print the same photo many ways, so the exact parallel matters even more. This page stays on baseball; the basketball values guide covers NBA cardboard.',
        learnMore: { href: '/basketball-card-values', label: 'Basketball card values' },
      },
    ],
    sections: [
      {
        h2: '7 signs a baseball card may be worth money',
        paras: [
          'None of these signs is a sale price. They are a filter so you spend time on the cards that might actually trade, then you check recent sold listings for that exact version.',
        ],
        h3s: [
          {
            h3: '1. Rookie card of a star or Hall of Famer',
            paras: [
              'A rookie card is a player\'s first widely collected licensed issue. Collectors treat it as the version to own, so a star\'s rookie usually outruns later cards of the same player. A rookie of a player who never became a star is still often a common. See <a href="/rookie-card-values">rookie card values</a> for how to name the real rookie. CardSense can flag rookie status from a photo; you still confirm the set line.',
            ],
          },
          {
            h3: '2. Condition (centering, corners, edges, surface)',
            paras: [
              'Condition can multiply or destroy value. Check centering, corners, edges, and surface. A star card that is creased, stained, or badly off-center often sells like a lesser card. Be strict: "looks fine in a toploader" is not a grade.',
            ],
          },
          {
            h3: '3. Era and print run',
            paras: [
              'Older vintage issues, especially from before the hobby\'s mass-production boom, survived in smaller numbers. Cards from the late 1980s and early 1990s, often called the junk wax era, were printed in huge quantities, so most are worth little even when they show a famous name. This page does not invent print-run numbers. Era is a hint, not a price.',
            ],
          },
          {
            h3: '4. Autographs and memorabilia (relic) cards',
            paras: [
              'On-card or sticker autographs and cards with a jersey or relic swatch are a different product from the base photo. They usually need their own sold comps. CardSense lists autographs and memorabilia among the variants it identifies. Confirm the signature or swatch is on the card you are pricing.',
            ],
          },
          {
            h3: '5. Serial-numbered parallels and short prints',
            paras: [
              'A gold foil or /99 stamp can make two cards that share a photo live in different markets. Short prints and numbered parallels need comps for that exact version, not the unnumbered base card. If you skip the parallel, you will look up the wrong sales.',
            ],
          },
          {
            h3: '6. Graded high',
            paras: [
              'A high professional grade (PSA, SGC, CGC, or BGS) can lift a card that already has demand. Grading a common rarely pays. See <a href="/sports-card-grading#grading-cost">how much it costs to get cards graded</a> before you mail anything; this checklist does not repeat those fees.',
            ],
          },
          {
            h3: '7. Demand: recent sales, not asking prices',
            paras: [
              'A listing price is a wish. A sold price is a data point. Demand moves with seasons, awards, and hype, so last year\'s screenshot can be wrong. If nobody is buying that version, the other six signs do not invent a market.',
            ],
          },
        ],
      },
      {
        h2: 'Cards that usually aren\'t worth much',
        paras: [
          'Base commons from the late 1980s and early 1990s junk wax era are the usual miss: famous names, huge print runs, little scarcity. Damaged cards (heavy creases, writing, water stains, missing corners) of even good players often sit at the low end. Reprints and tributes that copy a vintage photo are a different card. When a stack is all of those, treat it as a bulk lot unless a scan flags something else.',
        ],
      },
      {
        h2: 'How to check what your card sold for',
        paras: [
          'Identify the exact card (player, year, set, number, parallel). Judge condition honestly. Then compare recent sold prices for that version, reading the average, median, and range instead of one outlier. <a href="/sports-card-prices">How to check sports card prices</a> walks through those numbers.',
          'To skip the manual identification, <a href="/baseball-card-scanner">scan baseball cards</a> with CardSense. The app reads player, team, year, set, card number, and rarity, including rookies, inserts, parallels, autographs, and memorabilia, then shows an estimated value and active eBay listings to compare.',
        ],
        cta: {
          title: 'Scan the card to see its value and live eBay listings',
          text: 'Photograph a baseball card. CardSense identifies it and shows an estimated value, plus active eBay listings with their price range.',
        },
      },
      {
        h2: 'What about basketball cards?',
        paras: [
          'The same signs apply to NBA cardboard: star rookies, condition, scarce parallels, autographs, high grades, and recent sold demand. Modern basketball sets print the same rookie many ways, so the parallel is often the whole job. This page stays a baseball checklist. For NBA-specific eras and inserts, use the <a href="/basketball-card-values">basketball card values</a> guide. For NFL cards, see <a href="/football-cards-worth-money">football cards worth money</a>.',
        ],
      },
    ],
  },
  {
    slug: 'football-cards-worth-money',
    path: '/football-cards-worth-money',
    tag: 'Football checklist',
    title: 'Football Cards Worth Money: Which Ones, and Is Yours One?',
    metaTitle: 'Football Cards Worth Money: Real Sales and How to Tell',
    description:
      'Which football cards are worth money? See dated sales from about $1 to $4.3 million, the signs to look for, and how to find out what your card is worth.',
    eyebrow: 'Football checklist',
    lede: 'Most football cards are worth very little, and a few are worth a lot. Dated sales show where the line falls, and a short check tells you which side your card is on.',
    directAnswer:
      '<strong>The football cards worth money are mostly star rookie cards in high grade, autographed or low-numbered modern cards, scarce 1990s inserts, and pre-1980 cards of Hall of Famers.</strong> Quarterbacks lead. Most base cards from about 1989 to 1993 sell for a few dollars or less, unless the card is a scarce version or a key rookie graded PSA 10.',
    cardTitle: 'Which football cards are worth money?',
    cardText:
      'Dated sales from about $1 to $4.3 million, what they have in common, and how to check the football card in your hand.',
    featuredOnHome: true,
    featureImage: feat(
      'football-cards-worth-money',
      'Illustration of two football-style trading cards and a scan frame on a dark green and navy field',
    ),
    datePublished: '2026-12-28',
    dateModified: '2026-12-28',
    related: ['/football-card-values', '/football-card-scanner', '/sports-card-worth'],
    sources: [
      {
        name: 'Fox Business: Patrick Mahomes rookie card sells for $4.3 million (July 28, 2021)',
        url: 'https://www.foxbusiness.com/sports/patrick-mahomes-rookie-trading-card-record',
      },
      {
        name: 'CBS Boston: Tom Brady rookie card sells for $3.1 million (June 5, 2021)',
        url: 'https://www.cbsnews.com/amp/boston/news/tom-brady-rookie-card-auction-championship-word-record',
      },
      {
        name: 'Sports Illustrated: top 5 football card sales, Jim Brown and Bronko Nagurski (December 13, 2026)',
        url: 'https://www.si.com/collectibles/jim-brown-s-vintage-football-card-leads-weekly-top-5',
      },
      {
        name: 'Sports Illustrated: top 5 football card sales, Tom Brady and Barry Sanders (October 19, 2026)',
        url: 'https://www.si.com/collectibles/rare-brady-rookie-leads-weekly-top-5-football-card-sales',
      },
      {
        name: 'Sports Illustrated: 2026 Topps Flagship Football rookie sales (August 27, 2026)',
        url: 'https://www.si.com/collectibles/quarterbacks-dominate-highest-rookie-sales-2026-topps-flagship-football',
      },
      {
        name: 'Sports Illustrated: 1991 Wild Card Brett Favre record (February 15, 2026)',
        url: 'https://www.si.com/collectibles/1991-wild-card-brett-favre-1000-stripe-psa-10-rc-sets-new-record',
      },
      {
        name: 'Sports Illustrated: 1980s quarterback rookie card sales by grade (January 26, 2026)',
        url: 'https://www.si.com/collectibles/5-must-own-quarterback-rookie-cards-from-the-1980s',
      },
      {
        name: 'REA auction archive: 1976 Topps Walter Payton, PSA 9 (January 2026)',
        url: 'https://collectrea.com/archives/2026/January/9/1976-topps-football-148-walter-payton-rookie-psa-mint-9',
      },
      {
        name: 'Sports Illustrated: 1990 Topps football cards (August 16, 2025)',
        url: 'https://www.si.com/collectibles/top-1990-topps-football-cards-to-collect',
      },
      {
        name: 'Sports Illustrated: 1989 Topps football cards (July 14, 2025)',
        url: 'https://www.si.com/collectibles/five-1989-topps-football-cards-to-collect',
      },
      { name: 'eBay Price Guide (checked December 28, 2026)', url: 'https://pages.ebay.com/price-guide/' },
      { name: 'CardSense App Store listing (checked December 28, 2026)', url: 'https://apps.apple.com/app/id6757801294' },
    ],
    howto: {
      name: 'How to find out how much a football card is worth',
      description: 'Identify the exact version, judge the condition, then compare recent sales of that same card.',
      steps: [
        {
          name: 'Identify the exact card',
          text: 'Note the player, year, set, card number, and any serial number, autograph, patch, or color variation.',
        },
        {
          name: 'Judge the condition',
          text: 'Check corners, edges, surface, and centering under good light. If the card is graded, use the grade on the label.',
        },
        {
          name: 'Compare recent sales of the same version',
          text: 'Look at completed sales in the same grade or condition, not asking prices. Use the middle of the range, not the highest sale.',
        },
      ],
    },
    faqs: [
      {
        q: 'How much is my football card worth?',
        a: 'Your football card is worth about what buyers recently paid for the same player, year, set, card number, and version in the same condition. Identify the version first, then compare several completed sales. An ungraded card should be compared with other ungraded copies, not with a PSA 10.',
        learnMore: { href: '/sports-card-prices', label: 'How to check sports card prices' },
      },
      {
        q: 'Are 1990 and 1991 football cards worth money?',
        a: 'Most are not. Sports Illustrated reported in August 2025 that 1990 Topps cards of Joe Montana, John Elway, and Dan Marino typically sell for $1 or less. Exceptions are scarce versions and top-graded rookies: a 1991 Wild Card Brett Favre 1000 Stripe in PSA 10 sold for $18,600 on February 8, 2026.',
      },
      {
        q: 'Are old football cards worth anything?',
        a: 'Cards from before about 1980 deserve a closer look, especially rookies of Hall of Famers. A 1976 Topps Walter Payton rookie graded PSA 9 sold for $6,458 in January 2026. Age alone is not enough: a common player in worn condition usually stays inexpensive.',
      },
      {
        q: 'What is the most expensive football card ever sold?',
        a: 'The highest sale we could confirm is a one-of-one 2017 National Treasures Patrick Mahomes rookie autograph with an NFL shield patch. It sold for $4.3 million in July 2021, passing a Tom Brady rookie that sold for $3.1 million the month before.',
      },
      {
        q: 'Should I get my football card graded?',
        a: 'Only when the likely graded price beats the ungraded price plus the grading fee and shipping. The grade matters: in January 2026 a 1987 Topps Jim Kelly rookie sold for $620 in PSA 10 but about $30 in PSA 8. Look up prices for the grade you realistically expect.',
        learnMore: { href: '/card-grading-calculator', label: 'Check a card with the grading calculator' },
      },
    ],
    sections: [
      {
        h2: 'What football cards actually sold for',
        id: 'examples',
        paras: [
          'These are past sales, not price quotes. Each row names the exact version, the date, and a source you can open, plus the grade where the source gives one. Some prices include an auction buyer\'s premium. Your copy can sell for more or less.',
        ],
        table: {
          headers: ['Card and grade', 'Sold for', 'Date and source'],
          rows: [
            [
              '2017 National Treasures Patrick Mahomes rookie autograph, NFL shield, 1 of 1, BGS 8.5',
              '$4.3 million',
              'July 2021, <a href="https://www.foxbusiness.com/sports/patrick-mahomes-rookie-trading-card-record" rel="noopener">Fox Business</a>',
            ],
            [
              '2000 Playoff Contenders Championship Ticket Tom Brady autograph, numbered to 100, PSA 8',
              '$854,000',
              'Oct 14, 2026, <a href="https://www.si.com/collectibles/rare-brady-rookie-leads-weekly-top-5-football-card-sales" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1958 Topps Jim Brown #62, PSA 8.5',
              '$207,400',
              'Dec 6, 2026, <a href="https://www.si.com/collectibles/jim-brown-s-vintage-football-card-leads-weekly-top-5" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1935 National Chicle Bronko Nagurski #34, PSA 4',
              '$116,850',
              'Dec 6, 2026, <a href="https://www.si.com/collectibles/jim-brown-s-vintage-football-card-leads-weekly-top-5" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1998 Metal Universe Precious Metal Gems Barry Sanders, numbered to 50, PSA 9',
              '$96,380',
              'Oct 17, 2026, <a href="https://www.si.com/collectibles/rare-brady-rookie-leads-weekly-top-5-football-card-sales" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1991 Wild Card Brett Favre #119, 1000 Stripe, PSA 10',
              '$18,600',
              'Feb 8, 2026, <a href="https://www.si.com/collectibles/1991-wild-card-brett-favre-1000-stripe-psa-10-rc-sets-new-record" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1976 Topps Walter Payton rookie #148, PSA 9',
              '$6,458',
              'Jan 2026, <a href="https://collectrea.com/archives/2026/January/9/1976-topps-football-148-walter-payton-rookie-psa-mint-9" rel="noopener">REA archive</a>',
            ],
            [
              '2026 Topps Fernando Mendoza First Signature autograph, blue ink',
              '$3,050',
              'Aug 26, 2026, <a href="https://www.si.com/collectibles/quarterbacks-dominate-highest-rookie-sales-2026-topps-flagship-football" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1990 Topps Traded Emmitt Smith rookie #27T, ungraded',
              '$8 to $12',
              'Reported Aug 2025, <a href="https://www.si.com/collectibles/top-1990-topps-football-cards-to-collect" rel="noopener">Sports Illustrated</a>',
            ],
            [
              '1990 Topps Joe Montana, John Elway, or Dan Marino',
              '$1 or less',
              'Reported Aug 2025, <a href="https://www.si.com/collectibles/top-1990-topps-football-cards-to-collect" rel="noopener">Sports Illustrated</a>',
            ],
          ],
        },
      },
      {
        h2: 'What the football cards worth money have in common',
        paras: ['A card does not need every trait below. One strong trait plus real demand is often enough.'],
        list: {
          items: [
            '<strong>A star\'s true rookie card.</strong> It is the version collectors want most, and quarterbacks lead the football market. <a href="/rookie-card-values">Rookie card values</a> explains how to tell a true rookie from a later card.',
            '<strong>A low serial number.</strong> A stamp such as 12/50 means only 50 copies of that version were made. The Barry Sanders card above is one of 50.',
            '<strong>An autograph or a patch.</strong> The Mahomes and Brady cards above are both signed rookies. Compare them only with signed copies.',
            '<strong>Scarce 1990s inserts and parallels.</strong> The Sanders and Favre cards above are rare versions. Ordinary base cards of the same players cost far less.',
            '<strong>Age plus a Hall of Fame name.</strong> The 1935 Nagurski brought six figures in PSA 4, a low grade. Sports Illustrated listed only 23 copies graded PSA 4.',
          ],
        },
      },
      {
        h2: 'Same card, different grade: how much condition changes the price',
        id: 'grades',
        paras: [
          'PSA has graded thousands of copies of each of these four quarterback rookies. The gap between grades shows why a clean-looking copy is not automatically a valuable one. All figures come from sales <a href="https://www.si.com/collectibles/5-must-own-quarterback-rookie-cards-from-the-1980s" rel="noopener">reported by Sports Illustrated on January 26, 2026</a>.',
        ],
        table: {
          headers: ['Card', 'PSA 10', 'PSA 9', 'PSA 8'],
          rows: [
            ['1981 Topps Joe Montana #216', '$62,200', '$2,645', '$390'],
            ['1984 Topps John Elway #63', '$13,000', '$660', '$122.50'],
            ['1984 Topps Dan Marino #123', '$5,100', '$385 to $426.77', '$105.50 to $108.50'],
            ['1987 Topps Jim Kelly #362', '$620', '$63', '$30'],
          ],
        },
      },
      {
        h2: 'How much is my football card worth?',
        id: 'how-much-is-my-football-card-worth',
        answer:
          '<strong>Your football card is worth about what buyers recently paid for the same version in the same condition.</strong> Find the year, set, card number, and any serial number or autograph. Judge the condition. Then compare several completed sales and use the middle of the range, not the highest one.',
        paras: [],
        list: {
          ordered: true,
          items: [
            '<strong>Turn the card over.</strong> The back usually shows the card number and a copyright year. On modern cards it often names the set.',
            '<strong>Look for what makes it different.</strong> Check for a stamped serial number, an autograph, a patch window, or a border or foil color the base card does not have.',
            '<strong>Judge the condition strictly.</strong> Look at corners, edges, surface, and centering. A crease or a soft corner rules out the top grades.',
            '<strong>Compare completed sales.</strong> On eBay, filter search results by Sold Items. The free <a href="https://pages.ebay.com/price-guide/" rel="noopener">eBay Price Guide</a> is built on completed sales. Our guide to <a href="/sports-card-prices">sports card prices</a> explains average, median, and range.',
          ],
        },
        cta: {
          title: 'Not sure which football card you have?',
          text: 'Photograph it with CardSense. The app identifies the player, team, year, set, card number, and rarity, then shows an estimated value and live eBay listings to compare asking prices.',
        },
      },
      {
        h2: 'Are football cards from 1989, 1990, and 1991 worth money?',
        id: 'junk-wax-football-cards',
        paras: [
          'Usually not. Card companies printed far more than collectors needed in these years, so famous names are easy to find. A PSA 10 of a key rookie can still sell for real money, but the same card ungraded often sells for less than a grading fee.',
          'The 1990 Topps Emmitt Smith shows the difference. Sports Illustrated reported $8 to $12 for ungraded copies of his Traded set rookie and $200 for a PSA 10. The 1989 Topps Traded Barry Sanders rookie was about $10 ungraded and $137 in PSA 10. Both reports are from summer 2025.',
          'Watch the words on the front too. 1990 Topps cards of Troy Aikman and Deion Sanders say "Topps Super Rookie", but they are not considered rookie cards.',
        ],
      },
      {
        h2: 'Football cards that usually are not worth much',
        paras: [],
        list: {
          items: [
            '<strong>Base cards of non-stars</strong> from any mass-produced set, old or new.',
            '<strong>Damaged cards</strong> with creases, writing, stains, or trimmed edges, unless the card is truly scarce.',
            '<strong>Reprints and tributes</strong> that copy a famous old card. Look for the word "reprint" and a modern copyright year on the back.',
            '<strong>Complete sets from about 1989 to 1993</strong> with no scarce inserts.',
          ],
        },
      },
      {
        h2: 'What to do with a football card that looks valuable',
        paras: [
          'Put it in a sleeve and a rigid holder, and do not clean it. Then compare the likely graded price with the ungraded price before you pay for grading. The <a href="/card-grading-calculator">card grading calculator</a> runs that comparison.',
          'For the wider market, including why quarterbacks cost more and how a season moves prices, read <a href="/football-card-values">football card values</a>. For help photographing foil and serial numbers, use the <a href="/football-card-scanner">football card scanner</a> guide. If your box also holds baseball, the <a href="/baseball-cards-worth-money">baseball cards worth money</a> checklist covers that side.',
        ],
      },
    ],
  },
  ...rookieGuides,
];

export const relatedByPath: Record<string, string[]> = Object.fromEntries(
  guides.map((g) => [g.path, g.related]),
);

export function guideByPath(path: string) {
  return guides.find((g) => g.path === path);
}

export function homeGuideCards() {
  return guides.filter((g) => g.featuredOnHome);
}
