import { APP } from './app';
import type { FaqEntry, Screenshot } from './types';

export const home = {
  dateModified: '2026-12-28',
  title: 'Sports Card Scanner App for iPhone | CardSense',
  description:
    'Free sports card scanner for iPhone. Snap a baseball, basketball, football, hockey or soccer card to identify it, see its value and compare eBay listings.',
  ogImage: '/og/home.png',
  hero: {
    eyebrow: 'iPhone app for card collectors',
    h1: 'Sports Card Scanner App: Identify Any Card and Its Value',
    lede: 'Snap a photo of any baseball, basketball, football, hockey, or soccer card. CardSense reads the player, team, year, set, card number, and rarity, then shows an estimated value and active eBay listings to compare.',
    note: 'Free · iPhone · iOS 18.2+',
    stats: [
      { value: '1 photo', label: 'to identify a card' },
      { value: `${APP.languageCount} languages`, label: 'in the app' },
      { value: '5 sports', label: 'baseball to soccer' },
    ],
  },
  what: {
    eyebrow: 'Sports card scanner',
    h2: 'What a sports card scanner does',
    answer:
      'A sports card scanner is an app that identifies a trading card from a photo and estimates its value. CardSense, a free iPhone app, reads the player, team, year, set and card number, then shows an estimated value. It also lists active eBay listings of comparable cards, with an indicative asking price and the price range. You can save each card to a collection.',
  },
  download: {
    eyebrow: 'Download',
    h2: 'Get the sports card scanner app',
    text: 'CardSense is free on the App Store. A premium upgrade inside the app adds unlimited scans and your full collection.',
    note: `iPhone · iOS 18.2 or later · about ${APP.fileSize}`,
  },
  how: {
    eyebrow: 'How it works',
    h2: 'How the scanner works',
    lede: 'No manual set lookup. Point the camera, confirm the crop, and read the result.',
    steps: [
      {
        h3: 'Snap a photo',
        p: 'Use the camera or pick a picture from your library. Line the card up in the scan frame. Retake or choose another if the crop is off.',
      },
      {
        h3: 'Confirm, then identify',
        p: 'The confirm screen shows the card before Start Identification. CardSense reads player, team, year, set, card number, and rarity, including rookies, inserts, parallels, autographs, and memorabilia cards.',
      },
      {
        h3: 'See the market value',
        p: 'You get an estimated value first. The market section then lists active eBay listings with an indicative asking price and the range. Save the card to your collection when you want a running total.',
      },
    ],
  },
  prices: {
    eyebrow: 'Sports card prices',
    h2: 'An estimated value, with live eBay listings beside it',
    lede: 'CardSense estimates what a card is worth, then shows active eBay listings of comparable cards. Those are asking prices, so check sold listings on eBay before you buy or sell.',
    bullets: [
      'Estimated value for the card you scanned',
      'Indicative asking price and price range from active eBay listings',
      'Number of matches and match quality, so you know how much to trust the range',
      'Comparable listings you can sort from high to low',
    ],
    moreHref: '/sports-card-prices',
    moreLabel: 'guide to checking sports card prices',
  },
  collection: {
    eyebrow: 'Collection and value tracking',
    h2: 'A digital card vault with a live total',
    lede: 'Every scan can go into your collection. The total adds up the values of your saved cards, so you are not maintaining a stale spreadsheet.',
    bullets: [
      'An automatic collection total, with a chart of its value over time',
      'Folders by team, sport, player, or rarity. One card can sit in more than one folder',
      'Notes and condition labels per card',
      'Search by player, team, or year, and filter by sport',
    ],
  },
  screenshots: {
    eyebrow: 'Inside the app',
    h2: 'The sports card scanner app, screen by screen',
    lede: 'These are the App Store screenshots: scan frame, card result, collection value, market data, folders, card details, share image, and sports.',
  },
  features: {
    eyebrow: 'Features',
    h2: 'Identification, prices, and a collection in one scan',
    lede: 'The listing groups the product into identification, eBay market data, and collection management. That is the whole job.',
    items: [
      {
        h3: 'Smart identification',
        p: `Scan cards from ${APP.brands.join(', ')}, and more. One photo returns player, team, year, set, and card number.`,
      },
      {
        h3: 'Rookies, parallels, and autos',
        p: 'Recognizes rookies, inserts, parallels, autographs, and memorabilia cards, plus variants and serial numbers.',
      },
      {
        h3: 'Real-time market data',
        p: 'Active eBay listings of comparable cards, with an indicative asking price, the range, and the number of matches.',
      },
      {
        h3: 'Collection value chart',
        p: 'See how the total value of your collection moves over time, and which cards carry it.',
      },
      {
        h3: 'Folders and collection vault',
        p: 'Organize by team, sport, player, or rarity. See the value of every folder.',
      },
      {
        h3: 'Share a find',
        p: 'Turn a pull into a social card with details and value, ready for Instagram or X.',
      },
    ],
  },
  sports: {
    eyebrow: 'Supported sports',
    h2: 'Scanner by sport',
    lede: 'One scanner for baseball, basketball, football, hockey, and soccer. Mix them in a single vault.',
    items: [
      {
        emoji: '⚾',
        h3: 'Baseball cards',
        html: 'The classic of the hobby. <a href="/baseball-card-scanner">Scan baseball cards</a> to identify Topps, Bowman, and Fleer issues, then check <a href="/baseball-card-values">baseball card values</a>, the <a href="/baseball-cards-worth-money">what baseball cards are worth money</a> checklist, or <a href="/rookie-card-values">rookie card values</a>.',
      },
      {
        emoji: '🏀',
        h3: 'Basketball cards',
        html: 'Scan NBA rookies, inserts, and parallels. <a href="/basketball-card-scanner">Basketball card scanner</a> notes, plus <a href="/basketball-card-values">basketball card values</a> and the <a href="/rookie-card-values/michael-jordan">Michael Jordan rookie card</a> guide.',
      },
      {
        emoji: '🏈',
        h3: 'Football cards',
        html: 'Identify NFL cards, including autographs and numbered parallels. <a href="/football-card-scanner">Football card scanner</a> walkthrough, <a href="/football-card-values">football card values</a>, and <a href="/football-cards-worth-money">football cards worth money</a>.',
      },
      {
        emoji: '🏒',
        h3: 'Hockey cards',
        html: 'Young Guns and vintage NHL cardboard. Scan any card and check <a href="/hockey-card-values">hockey card values</a>.',
      },
      {
        emoji: '⚽',
        h3: 'Soccer cards',
        html: 'Identify club and national-team issues, then check <a href="/soccer-card-values">soccer card values</a> as the market moves.',
      },
      {
        emoji: '📈',
        h3: 'One collection',
        html: 'Keep all five sports in one vault, folder them by sport, and watch the combined total.',
      },
    ],
  },
  guides: {
    eyebrow: 'Collector guides',
    h2: 'How to check value, prices, and which scanner to use',
    lede: 'Plain guides for the searches collectors actually type, written so the method stands even if you never install the app.',
  },
  faqTitle: 'Questions collectors ask before they download',
  cta: {
    title: 'Point the camera at a card. Know what it is and what it\'s worth.',
    text: 'CardSense identifies the player, team, year, set, card number, and rarity, then shows an estimated value.',
    points: [
      'Baseball, basketball, football, hockey, and soccer',
      'Live eBay listings to compare asking prices',
      'Folders and a total value for your collection',
    ],
    note: 'Free to download. Premium unlocks unlimited scans and your full collection.',
  },
};

/** App Store display order, same numbering as src/assets. Alts name the pixels. */
export const screenshots: Screenshot[] = [
  {
    id: 1,
    file: 'screenshot-1.png',
    alt: 'Sports card scanner camera screen with a scan frame around a hockey card and a Card identified label',
    caption: 'Scan frame around a card',
  },
  {
    id: 2,
    file: 'screenshot-2.png',
    alt: 'Sports card scanner result for a 2023 Prizm Silver basketball card with an estimated value of $248 and 12 eBay listings',
    caption: 'Estimated value after a scan',
  },
  {
    id: 3,
    file: 'screenshot-3.png',
    alt: 'Sports card scanner home screen with a collection value of $12,480, 47 cards, and a value chart',
    caption: 'Collection value over time',
  },
  {
    id: 4,
    file: 'screenshot-4.png',
    alt: 'Sports card scanner Market data screen with an indicative asking price of $252, 12 matches, a $210 to $290 range, and comparable eBay listings',
    caption: 'Active eBay listings and a price range',
  },
  {
    id: 5,
    file: 'screenshot-5.png',
    alt: 'Sports card scanner collection screen with 47 cards, search, filters, and folders for rookies, football, and basketball',
    caption: 'Digital card vault with folders',
  },
  {
    id: 6,
    file: 'screenshot-6.png',
    alt: 'Sports card scanner details with year, brand, card number, parallel, sport, team, and a rarity score',
    caption: 'Specifications, player, and rarity',
  },
  {
    id: 7,
    file: 'screenshot-7.png',
    alt: 'Sports card scanner share image of a trading card with its estimated value',
    caption: 'Share image for a pull',
  },
  {
    id: 8,
    file: 'screenshot-8.png',
    alt: 'Sports card scanner sport picker with baseball, basketball, football, hockey, and soccer',
    caption: 'Pick the sports you collect',
  },
];

export const homeFaqs: FaqEntry[] = [
  {
    q: 'How do I scan a sports card?',
    a: 'Open CardSense on iPhone, photograph the card or pick a photo from your library, confirm the crop, then start identification. The app returns the player, team, year, set, card number, and rarity, plus an estimated value and active eBay listings to compare.',
  },
  {
    q: 'Is the sports card scanner free?',
    a: 'CardSense is free to download on the App Store. The free version includes a limited number of scans. A premium upgrade inside the app adds unlimited scans and your full collection.',
  },
  {
    q: 'Does it work on Android?',
    a: 'No. CardSense is an iPhone app and requires iOS 18.2 or later. There is no Google Play listing for the CardSense bundle ID.',
  },
  {
    q: 'Where do the prices come from?',
    a: 'After a scan, CardSense shows an AI estimate of the card value. The market section lists active eBay listings of comparable cards, with an indicative asking price, the range, and the number of matches. Those are asking prices, not recent eBay sales, so check sold listings before you buy or sell. Treat the estimate as a market snapshot, not an appraisal certificate.',
    learnMore: { href: '/sports-card-prices', label: 'How to check sports card prices' },
  },
  {
    q: 'Does it identify parallels and autographs?',
    a: 'Yes. CardSense recognizes rookies, inserts, parallels, autographs, numbered cards, and memorabilia cards. Always confirm the set line against the physical card.',
  },
  {
    q: 'Which sports does it support?',
    a: 'Baseball, basketball, football, hockey, and soccer. That is the five-sport list on the App Store listing, from vintage cardboard to modern parallels.',
  },
];
