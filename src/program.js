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

// "3–4 pm", "noon–1 pm", "9:30 pm–3:30 am".
export function span(t, end) {
  if (!end) return clock(t);
  const from = clock(t);
  const to = clock(end);
  const half = (x) => x.slice(-1);
  if (from !== 'noon' && to !== 'noon' && half(t) === half(end)) return `${from.replace(/ [ap]m$/, '')}–${to}`;
  return `${from}–${to}`;
}

// "Monday to Friday": the first and last day of a program.
export const dayRange = (program) => `${program.days[0].name} to ${program.days[program.days.length - 1].name}`;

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

// A speaker's name without the nickname in quotes or brackets, for "About …".
function plainName(name) {
  return name.replace(/\(.*?\)/g, '').replace(/"[^"]*"|“[^”]*”/g, '').replace(/\s+/g, ' ').trim();
}

// Where one item's own calendar file is published.
export const talkIcs = (program, id) => `/palenque-norte/${program.year}/talks/${id}.ics`;

// A speaker's face: a square photo stored at 200 and 400 px, when the
// program has one for them.
const facePhoto = (program, name) => {
  const slug = program.people?.[name]?.photo;
  return slug ? { photo: slug, src: `/assets/img/${slug}-200.jpg` } : {};
};

// Each row is [start, title, who, kind, details]. details is optional and
// holds the end time, the people on stage (keys into program.people) and
// "about", the description the speaker wrote.
export function items(program) {
  const out = [];
  program.days.forEach((d) => {
    d.rows.forEach(([t, title, who, kind, extra = {}], i) => {
      if (!KIND[kind]) throw new Error(`Program ${program.year} ${d.day}: unknown kind "${kind}"`);
      const person = !(who in program.notPeople);
      const people = person ? extra.people || splitPeople(who) : [];
      for (const p of extra.people || []) {
        if (!program.people?.[p]) throw new Error(`Program ${program.year} ${d.day}: "${p}" is not in "people"`);
      }
      const isTalk = kind === 'Talk';
      const id = `${d.day.toLowerCase()}-${i}`;
      const speakers = people.map((p) => ({ name: p, ini: initials(p), tone: tone(p), ...facePhoto(program, p) }));
      // Two people in one photo show one face.
      const faces = speakers.filter((s, k) => !s.photo || speakers.findIndex((o) => o.photo === s.photo) === k);
      const bios = people.filter((p) => program.people?.[p]?.bio).map((p) => ({
        name: p, text: program.people[p].bio, credit: program.people[p].photoCredit || ''
      }));
      out.push({
        id, dayKey: d.day.toLowerCase(),
        day: d.day, dayName: d.name, date: d.date, t, end: extra.end || null, time: span(t, extra.end), start: minutes(t),
        title, who, kind, kindLabel: KIND[kind], group: GROUP[kind], icon: ICON[kind],
        person, people, faces, whoLine: person ? who : program.notPeople[who],
        // What the talk details show, from the official program.
        detail: {
          day: d.day.toLowerCase(),
          icon: ICON[kind],
          ics: talkIcs(program, id),
          recorded: isTalk,
          eyebrow: `${d.name} · ${span(t, extra.end)} · ${KIND[kind]}`,
          title,
          speakers: person ? speakers : [{ name: program.notPeople[who], ini: '', tone: tone(title) }],
          faces: person ? faces : [],
          aboutLabel: isTalk ? 'About the talk' : 'What to expect',
          about: extra.about || '',
          bioLabel: bios.length > 1 ? 'About the speakers' : bios.length ? `About ${plainName(bios[0].name)}` : '',
          bios: bios.map((b) => ({ ...b, name: bios.length > 1 ? b.name : '' }))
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
// (one per talk, for "Add to my calendar"). Items end when the program says;
// without an end time a talk runs an hour, or until the next item.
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
    if (x.end) {
      end = minutes(x.end);
      if (end <= x.start) end += 24 * 60;
    } else if (x.kind === 'Party') end = 28 * 60;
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
