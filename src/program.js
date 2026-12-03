// Turns a Palenque Norte program file (src/content/program-YYYY.json) into
// items the pages can render, and into an .ics calendar.

const KIND = { Talk: 'Talk', Practice: 'Ceremony and movement', Workshop: 'Workshop', Music: 'Music', Show: 'Show', Party: 'Party' };
const GROUP = { Talk: 'talks', Practice: 'practice', Workshop: 'practice', Music: 'music', Show: 'music', Party: 'music' };
// The line icon a row shows when nobody in particular is on stage.
const ICON = { Talk: 'practice', Practice: 'practice', Workshop: 'practice', Music: 'music', Show: 'show', Party: 'music' };
export const FILTERS = [['all', 'Everything'], ['talks', 'Talks'], ['practice', 'Ceremony and movement'], ['music', 'Music and shows']];
const TONES = 5;

export function clock(t) {
  return t === '12p' ? 'noon' : t.replace(/a$/, ' am').replace(/p$/, ' pm');
}

function minutes(t) {
  const m = t.match(/^(\d{1,2})(?::(\d{2}))?([ap])$/);
  if (!m) throw new Error(`Program time "${t}" should look like 9:30a or 12p`);
  let h = Number(m[1]) % 12;
  if (m[3] === 'p') h += 12;
  return h * 60 + Number(m[2] || 0);
}

const splitPeople = (who) => who.split(/\s*(?:&|,)\s*/).filter(Boolean);
const clean = (name) => name.replace(/\(.*?\)/g, '').replace(/"[^"]*"/g, '').replace(/\bPhD\b/g, '').replace(/\s+/g, ' ').trim();

export function initials(name) {
  const words = clean(name).replace(/\bDr\.\s*/g, '').split(' ').filter(Boolean);
  if (!words.length) return '';
  return (words.length === 1 ? words[0][0] : words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export function tone(name) {
  let h = 7;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 1009;
  return h % TONES;
}

function firstName(name) {
  const c = name.replace(/\(.*?\)/g, '').replace(/"[^"]*"/g, '').trim();
  return c.startsWith('Dr.') ? c : c.split(/\s+/)[0];
}

// Where one item's own calendar file is published.
export const talkIcs = (program, id) => `/palenque-norte/${program.year}/talks/${id}.ics`;

export function items(program) {
  const out = [];
  program.days.forEach((d) => {
    d.rows.forEach(([t, title, who, kind], i) => {
      if (!KIND[kind]) throw new Error(`Program ${program.year} ${d.day}: unknown kind "${kind}"`);
      const person = !(who in program.notPeople);
      const people = person ? splitPeople(who) : [];
      const isTalk = kind === 'Talk';
      const id = `${d.day.toLowerCase()}-${i}`;
      out.push({
        id, dayKey: d.day.toLowerCase(),
        day: d.day, dayName: d.name, date: d.date, t, time: clock(t), start: minutes(t),
        title, who, kind, kindLabel: KIND[kind], group: GROUP[kind], icon: ICON[kind],
        person, people, whoLine: person ? who : program.notPeople[who],
        // What the talk dialog shows. Bios and abstracts come from the speaker form.
        detail: {
          day: d.day.toLowerCase(),
          icon: ICON[kind],
          ics: talkIcs(program, id),
          recorded: isTalk,
          eyebrow: `${d.name} · ${clock(t)} · ${KIND[kind]}`,
          title,
          speakers: person
            ? people.map((p) => ({ name: p, role: '[Role or organisation]', ini: initials(p), tone: tone(p) }))
            : [{ name: program.notPeople[who], role: '', ini: '', tone: tone(title) }],
          aboutLabel: isTalk ? 'About the talk' : 'What to expect',
          about: isTalk
            ? '[Two or three sentences from the speaker form: the question, and why it matters out here.]'
            : '[What happens, what to bring, and whether to come early. No experience needed.]',
          bioLabel: people.length > 1 ? 'About the speakers' : person ? `About ${firstName(people[0])}` : 'Hosted by',
          bio: person
            ? people.length > 1 ? '[One line on each speaker, in their own words, with a link.]' : '[Short bio in their own words, with one link to their work.]'
            : 'The Palenque Norte crew and friends of camp.'
        }
      });
    });
  });
  return out;
}

export function talkCount(program) {
  return items(program).filter((x) => x.kind === 'Talk').length;
}

export function featured(program) {
  const all = items(program);
  return program.featured.map((title) => {
    const found = all.find((x) => x.title === title);
    if (!found) throw new Error(`Featured talk "${title}" is not in the ${program.year} program`);
    return found;
  });
}

// An iCalendar file for the week, or for just the items with the given ids
// (one per talk, for "Add to my calendar"). Talks run an hour unless the next
// item on the same day starts sooner; parties run until 4am.
export function ics(program, origin, only = null) {
  const all = items(program);
  const pad = (n) => String(n).padStart(2, '0');
  const offsetMin = (() => {
    const m = program.utcOffset.match(/^([+-])(\d{2}):(\d{2})$/);
    const v = Number(m[2]) * 60 + Number(m[3]);
    return m[1] === '-' ? -v : v;
  })();
  const stamp = (date, mins) => {
    const [y, mo, d] = date.split('-').map(Number);
    const utc = new Date(Date.UTC(y, mo - 1, d, 0, mins - offsetMin));
    return `${utc.getUTCFullYear()}${pad(utc.getUTCMonth() + 1)}${pad(utc.getUTCDate())}T${pad(utc.getUTCHours())}${pad(utc.getUTCMinutes())}00Z`;
  };
  const text = (s) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, '\\n');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Camp Soft Landing//Palenque Norte//EN', 'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${text(`Palenque Norte ${program.year}`)}`];
  all.filter((x) => !only || only.includes(x.id)).forEach((x) => {
    const sameDay = all.filter((y) => y.day === x.day && y.start > x.start);
    const next = sameDay.length ? Math.min(...sameDay.map((y) => y.start)) : null;
    let end = x.start + 60;
    if (x.kind === 'Party') end = 28 * 60;
    else if (next !== null && next < end) end = next;
    lines.push('BEGIN:VEVENT',
      `UID:pn-${program.year}-${x.id}@campsoftlanding.co`,
      `DTSTAMP:${stamp(program.days[0].date, 0)}`,
      `DTSTART:${stamp(x.date, x.start)}`,
      `DTEND:${stamp(x.date, end)}`,
      `SUMMARY:${text(x.title)}`,
      `DESCRIPTION:${text(`${x.whoLine}. ${x.kindLabel} at Palenque Norte, Camp Soft Landing.`)}`,
      `LOCATION:${text(`Camp Soft Landing, ${program.where}, Black Rock City`)}`,
      `URL:${origin}/palenque-norte/${program.year}/`,
      'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  // iCalendar wants CRLF line endings and lines no longer than 75 octets.
  return lines.map((l) => {
    const parts = [];
    let rest = l;
    while (Buffer.byteLength(rest) > 75) {
      let cut = 75;
      while (Buffer.byteLength(rest.slice(0, cut)) > 75) cut--;
      parts.push(rest.slice(0, cut));
      rest = ' ' + rest.slice(cut);
    }
    parts.push(rest);
    return parts.join('\r\n');
  }).join('\r\n') + '\r\n';
}
