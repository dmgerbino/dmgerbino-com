/**
 * Clarkson Golden Knights men's hockey, 2026-27 (ECAC Hockey).
 * Source: College Hockey News schedule, read 2026-12-19.
 *
 * Rank nomenclature, NCAA-website style: a ranked team shows a plain number
 * before its name ("11 Quinnipiac"), never "No. 11" or "#11". Use the USCHO
 * poll in effect at game time. Set `rank` to null for an unranked team, and
 * leave it undefined where the poll at game time hasn't been checked yet.
 */

export interface Game {
  date: string;            // YYYY-MM-DD
  site: 'home' | 'at' | 'vs';
  opponent: string;
  rank?: number | null;    // opponent's USCHO rank at game time
  ecac: boolean;
  result?: 'W' | 'L' | 'T';
  score?: string;          // Clarkson first
  note?: string;           // OT, tournament, start time
}

export const season = '2026-27';

export const games: Game[] = [
  { date: '2026-10-09', site: 'at', opponent: 'Mass.-Lowell', ecac: false, result: 'W', score: '3-2' },
  { date: '2026-10-10', site: 'at', opponent: 'Providence', ecac: false, result: 'L', score: '0-4' },
  { date: '2026-10-16', site: 'home', opponent: 'Canisius', ecac: false, result: 'L', score: '3-4', note: 'OT' },
  { date: '2026-10-17', site: 'home', opponent: 'Canisius', ecac: false, result: 'W', score: '5-0' },
  { date: '2026-10-23', site: 'at', opponent: 'Vermont', ecac: false, result: 'L', score: '1-2' },
  { date: '2026-10-25', site: 'home', opponent: 'Vermont', ecac: false, result: 'W', score: '2-1', note: 'OT' },
  { date: '2026-10-30', site: 'home', opponent: 'Niagara', ecac: false, result: 'T', score: '2-2', note: 'OT' },
  { date: '2026-10-31', site: 'home', opponent: 'Niagara', ecac: false, result: 'L', score: '2-6' },
  { date: '2026-11-06', site: 'home', opponent: 'Union', ecac: true, result: 'W', score: '6-2' },
  { date: '2026-11-07', site: 'home', opponent: 'RPI', ecac: true, result: 'W', score: '4-0' },
  { date: '2026-11-20', site: 'at', opponent: 'Cornell', ecac: true, result: 'W', score: '4-2' },
  { date: '2026-11-21', site: 'at', opponent: 'Colgate', ecac: true, result: 'L', score: '3-6' },
  { date: '2026-11-27', site: 'vs', opponent: 'RIT', ecac: false, result: 'W', score: '6-3', note: 'Lake Placid' },
  { date: '2026-11-28', site: 'vs', opponent: 'Merrimack', ecac: false, result: 'L', score: '1-4', note: 'Lake Placid' },
  { date: '2026-12-04', site: 'at', opponent: 'Princeton', ecac: true, result: 'L', score: '2-3' },
  { date: '2026-12-05', site: 'at', opponent: 'Quinnipiac', rank: 11, ecac: true, result: 'L', score: '2-8' },
  { date: '2027-01-01', site: 'at', opponent: 'North Dakota', ecac: false, note: '8:07 PM ET' },
  { date: '2027-01-02', site: 'at', opponent: 'North Dakota', ecac: false, note: '7:07 PM ET' },
  { date: '2027-01-08', site: 'home', opponent: 'Brown', ecac: true, note: '7 PM' },
  { date: '2027-01-09', site: 'home', opponent: 'Yale', ecac: true, note: '4 PM' },
  { date: '2027-01-15', site: 'at', opponent: 'Harvard', ecac: true, note: '7 PM' },
  { date: '2027-01-16', site: 'at', opponent: 'Dartmouth', ecac: true, note: '7 PM' },
  { date: '2027-01-22', site: 'at', opponent: 'St. Lawrence', ecac: true, note: '7 PM' },
  { date: '2027-01-23', site: 'home', opponent: 'St. Lawrence', ecac: true, note: '7 PM' },
  { date: '2027-01-29', site: 'at', opponent: 'RPI', ecac: true, note: '7 PM' },
  { date: '2027-01-30', site: 'at', opponent: 'Union', ecac: true, note: '7 PM' },
  { date: '2027-02-05', site: 'home', opponent: 'Colgate', ecac: true, note: '7 PM' },
  { date: '2027-02-06', site: 'home', opponent: 'Cornell', ecac: true, note: '7 PM' },
  { date: '2027-02-12', site: 'home', opponent: 'Quinnipiac', ecac: true, note: '7 PM' },
  { date: '2027-02-13', site: 'home', opponent: 'Princeton', ecac: true, note: '7 PM' },
  { date: '2027-02-19', site: 'at', opponent: 'Yale', ecac: true, note: '7 PM' },
  { date: '2027-02-20', site: 'at', opponent: 'Brown', ecac: true, note: '5 PM' },
  { date: '2027-02-26', site: 'home', opponent: 'Dartmouth', ecac: true, note: '7 PM' },
  { date: '2027-02-27', site: 'home', opponent: 'Harvard', ecac: true, note: '7 PM' },
];

/** Game recaps David has made with his clarkson-recap skill, newest first. */
export interface Recap {
  date: string;
  title: string;
  lines: string[];
  /** Graphics go in public/clarkson/<slug>/; list file names and alt text. */
  slug: string;
  graphics: { file: string; alt: string }[];
  videos: { file: string; label: string }[];
}

export const recaps: Recap[] = [
  {
    date: '2026-12-05',
    slug: 'clarkson-princeton-quinnipiac-20261204',
    title: 'Weekend recap: at Princeton and at 11 Quinnipiac',
    lines: [
      'Princeton 3, Clarkson 2. Clarkson outshot Princeton 16-3 in the third and still lost by one.',
      'Quinnipiac 8, Clarkson 2. It was 2-2 after 40 minutes in Hamden, then Quinnipiac scored five in the third.',
      'The Knights went 0 for 7 on the power play over the weekend.',
      'Record after the weekend: 7-8-1 overall, 3-3-0 in ECAC Hockey.',
    ],
    graphics: [],
    videos: [],
  },
  {
    date: '2026-11-20',
    slug: 'clarkson-cornell-20261120',
    title: 'Clarkson 4, Cornell 2: Knights win at Lynah',
    lines: [
      'Two goals in 3:42 in the second period broke it open.',
      'Talon Sigurdson scored twice, opening and closing the scoring.',
      'Outshot 10-1 in the third, Clarkson still won, and Shane Soderwall made 18 saves.',
      'Clarkson stayed perfect in ECAC Hockey at 3-0-0.',
    ],
    graphics: [],
    videos: [],
  },
];

/** Explainers that go with the recaps. */
export const explainers: { title: string; line: string; video?: string }[] = [
  {
    title: 'Division I men\'s college hockey conferences',
    line: 'The six Division I conferences, from Atlantic Hockey America to the NCHC, plus the independents, in under a minute.',
  },
];
