// Loads the JSON in src/content and works out the season.
// Set the season in src/content/site.json, or preview another one with
// SEASON=burn-is-near npm run build

import { readFileSync, readdirSync } from 'node:fs';

const load = (name) => JSON.parse(readFileSync(new URL(`./content/${name}.json`, import.meta.url), 'utf8'));
// Every .json file in a folder of src/content, in file-name order.
const loadAll = (dir) => readdirSync(new URL(`./content/${dir}/`, import.meta.url))
  .filter((f) => f.endsWith('.json')).sort()
  .map((f) => load(`${dir}/${f.slice(0, -5)}`));

export const site = load('site');
export const donate = load('donate');
export const story = load('story');
export const legal = load('legal');
// The pictures shown when a link to the site is shared (src/lib/share.js).
export const share = load('share');
// Copy a page leaves out until the camp has written it (src/lib/tbd.js).
export const teahouse = load('teahouse');
export const camp = load('camp');
// The privacy policy, membership terms, refunds and the health data notice:
// one file per policy, shown in the order of each file's `order`.
export const policies = loadAll('policies').sort((a, b) => a.order - b.order);
export const programs = { 2026: load('program-2026') };

// The Guide: the hub (sections, starting points, what's on now), one file per
// page, and the past newsletters.
export const guide = load('guide');
export const guidePages = loadAll('guide');
export const dispatches = loadAll('dispatches');

export const SEASONS = ['off-season', 'applications-open', 'burn-is-near'];
export const season = process.env.SEASON || site.season;
if (!SEASONS.includes(season)) {
  throw new Error(`Unknown season "${season}". Use one of: ${SEASONS.join(', ')}`);
}

export const is = {
  offSeason: season === 'off-season',
  appsOpen: season === 'applications-open',
  burnNear: season === 'burn-is-near'
};

// The program shown as "this year's" once the burn is near, and as
// "last year's" the rest of the time.
export const currentProgram = programs[site.programYear];
if (!currentProgram) throw new Error(`site.json programYear ${site.programYear} has no program file`);

// Only the program for the coming burn can be added to a calendar or saved
// for offline. Past programs are an archive.
export const isUpcoming = (program) => is.burnNear && program.year === site.programYear;

// The camp's address is "TBD" in site.json until placement. These word it for
// a chip and for the end of a sentence.
const placed = site.address !== 'TBD';
export const addressLabel = placed ? site.address : 'Address TBD';
export const atAddress = placed ? ` at ${site.address}` : '. Address TBD';

export const membersUrl = site.membersUrl;
export const mail = (key) => `mailto:${site.email[key]}`;
