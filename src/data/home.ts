/**
 * Homepage numbers and lists. Edit this file to update the homepage.
 *
 * A `value` of null shows a clearly marked placeholder until the number is
 * chosen. Counts were read from the report sites on 2026-12-19.
 */

export interface Stat {
  label: string;
  value: string | null;
  note: string;
  href?: string;
  tag?: string;
}

export interface Row {
  label: string;
  meta: string;
  href: string;
}

const GH = 'https://dmgerbino.github.io';

/** The scoreboard at the top of the page. */
export const scoreboard: Stat[] = [
  { label: 'Bank failures', value: '7', note: '2026 · FDIC data', href: `${GH}/us-bank-failures/2026/` },
  { label: 'Credit union failures', value: '17', note: '2025–26 · NCUA data', href: `${GH}/us-credit-union-failures/` },
  { label: 'Bank earnings reports', value: '13', note: 'Q3 2026 · vs consensus', href: `${GH}/bank-earnings-reports/` },
  { label: 'Unemployment, U-3', value: '4.0%', note: 'Nov 2026 · BLS data', href: `${GH}/us-unemployment-reports/` },
];

/**
 * Publishing activity, one entry per month for the last 12 months.
 * `added` counts each new report, recap, guide or site once.
 * `updates` counts each day a live report was updated.
 * null means the month hasn't been counted yet.
 */
export const activity: { month: string; added: number | null; updates: number | null }[] = [
  { month: '2026-01', added: null, updates: null },
  { month: '2026-02', added: null, updates: null },
  { month: '2026-03', added: null, updates: null },
  { month: '2026-04', added: null, updates: null },
  { month: '2026-05', added: null, updates: null },
  { month: '2026-06', added: null, updates: null },
  { month: '2026-07', added: null, updates: null },
  { month: '2026-08', added: null, updates: null },
  { month: '2026-09', added: null, updates: null },
  { month: '2026-10', added: null, updates: null },
  { month: '2026-11', added: 21, updates: 5 },
  { month: '2026-12', added: 27, updates: 9 },
];

export const births = {
  value: '58',
  note: 'OCC charter filings · Jan 2025 to Dec 2026',
  rows: [
    { label: 'Charter applications tracker', meta: '12-18', href: `${GH}/us-bank-charter-applications/` },
    { label: 'Dave Bank, N.A. filing', meta: '12-18', href: `${GH}/us-bank-charter-applications/2026/dave-bank-na/` },
    { label: 'Charter guide: every type', meta: '12-18', href: `${GH}/us-bank-charter-applications/charter-types/` },
  ] as Row[],
};

export const deaths = {
  value: '26',
  note: '9 banks, 17 credit unions · 2025–26',
  rows: [
    { label: '2026 recap and 2027 watch', meta: '12-17', href: `${GH}/us-bank-failures/recap/2026/` },
    { label: 'Banks, 2026', meta: '7', href: `${GH}/us-bank-failures/2026/` },
    { label: 'Banks, 2025', meta: '2', href: `${GH}/us-bank-failures/2025/` },
    { label: 'Credit unions, 2026', meta: '8', href: `${GH}/us-credit-union-failures/2026/` },
    { label: 'Credit unions, 2025', meta: '9', href: `${GH}/us-credit-union-failures/2025/` },
  ] as Row[],
};

export const earnings: Stat[] = [
  { label: 'Bank earnings reports', value: '13', note: 'Q3 2026 · newest 2026-12-12', href: `${GH}/bank-earnings-reports/` },
  {
    label: 'NVIDIA: Jensen Huang is back, and every reaction to it',
    value: null,
    tag: 'Special project',
    note: 'Since 2026-11-23 · hearings tracker added 12-18',
    href: `${GH}/nvidia-jensen-huang-is-back/`,
  },
];

/** Economy tiles. Fill `value` and `href` as each report goes live. */
export const economy: Stat[] = [
  { label: 'Unemployment, U-3', value: '4.0%', note: 'The Unemployment Ladder · Nov 2026', href: `${GH}/us-unemployment-reports/` },
  { label: 'Inflation, CPI 12-month', value: null, note: 'The Inflation Ladder · coming soon' },
  { label: 'Job openings, JOLTS', value: null, note: 'The Job Market Ladder · coming soon' },
  { label: 'Real wages, 12-month', value: null, note: 'Real wages report · coming soon' },
  { label: 'Real GDP, annual rate', value: null, note: 'GDP report · quarterly · coming soon' },
];

/** Research tiles. David picks each top-line number. */
export const research: Stat[] = [
  { label: 'DMARC adoption', value: null, note: 'Banks, credit unions, neobanks · in progress' },
  { label: 'GEO: banks in AI answers', value: null, note: 'In progress' },
  { label: 'SEO visibility', value: null, note: 'Companion series · planned' },
];

/** Web apps (progressive web apps). */
export const webApps: Stat[] = [
  { label: 'Fintech Newsletters', value: '86', note: 'newsletters indexed', tag: 'Web app · live', href: 'https://fintechnewsletters.com' },
  { label: 'NDFI Tracker', value: null, note: '4,500+ banks tracked', tag: 'Web app · prototype', href: 'https://ndfi-tracker.com' },
];

/** Android apps, added only once each is live on Google Play. */
export const androidApps: Stat[] = [];

/** Unshipped speed-run builds for the "In the lab" strip. Screenshots go in public/lab/. */
export const lab: { name: string; line: string; image?: string }[] = [];

/**
 * Report sites hosted on GitHub Pages, listed in the RSS feed so
 * dmgerbino.com stays the hub for everything published.
 */
export const reportFeed: { title: string; description: string; pubDate: string; link: string }[] = [
  { title: 'U.S. Credit Union Failures', description: 'Every federally insured U.S. credit union that failed in 2025 and 2026, from call report data: 17 failures.', pubDate: '2026-12-18', link: `${GH}/us-credit-union-failures/` },
  { title: 'U.S. Bank Charter Applications', description: 'New bank charter filings with the OCC: 58 from January 2025 to mid-December 2026, twice as many in 2026 as in 2025.', pubDate: '2026-12-18', link: `${GH}/us-bank-charter-applications/` },
  { title: 'The Unemployment Ladder: November 2026', description: 'The six official U.S. unemployment rates, U-1 to U-6, for November 2026. U-3 was 4.0%.', pubDate: '2026-12-18', link: `${GH}/us-unemployment-reports/` },
  { title: '2026 banking failures recap and 2027 watch', description: '9 banks and 17 credit unions failed in 2025 and 2026, and 50 banks and 17 credit unions share their profile.', pubDate: '2026-12-17', link: `${GH}/us-bank-failures/recap/2026/` },
  { title: 'Five more Q3 2026 bank earnings reports', description: 'Q3 2026 results for SVBT, BCTF, UBCP, BSFO and OAKV against estimates and peers.', pubDate: '2026-12-12', link: `${GH}/bank-earnings-reports/` },
  { title: 'U.S. Bank Failures', description: 'Every U.S. bank closed by regulators in 2025 and 2026, each charted from five years of call report data: 7 failures in 2026.', pubDate: '2026-11-28', link: `${GH}/us-bank-failures/` },
  { title: 'NVIDIA: Jensen Huang is back, and every reaction to it', description: 'A running record of reactions, prices and congressional hearings after Jensen Huang returned to NVIDIA.', pubDate: '2026-11-23', link: `${GH}/nvidia-jensen-huang-is-back/` },
  { title: 'Bank Earnings Reports', description: 'Quarterly results from U.S. banks, compared with estimates and peers, with an infographic and a short narrated video.', pubDate: '2026-11-13', link: `${GH}/bank-earnings-reports/` },
];

/**
 * Clarkson Golden Knights men's hockey (ECAC Hockey). Update after each game.
 *
 * Rank nomenclature, NCAA-website style: a ranked team shows a plain number
 * before its name, "11 Quinnipiac", never "No. 11" or "#11". That applies to
 * Clarkson too: set `rank` to its national poll rank whenever it is ranked,
 * and the tile title becomes "{rank} Clarkson". Leave it null when unranked.
 * `opponentRank` works the same way for the last opponent.
 */
export const clarkson = {
  rank: null as number | null,
  poll: 'USCHO',
  lastGame: {
    date: '2026-12-05',
    result: 'L',
    score: '2–8',
    site: 'at',
    opponent: 'Quinnipiac',
    opponentRank: 11 as number | null,
  },
  overall: '7-8-1',
  ecac: '3-3-0',
  next: 'Jan 1–2 at North Dakota',
};
