import data from '../data/events.json';

export type ClubEvent = (typeof data.events)[number];

const TZ = 'America/Chicago';

export function allEvents(): ClubEvent[] {
  return [...data.events].sort((a, b) => a.date.localeCompare(b.date));
}

/** Parse YYYY-MM-DD as a local calendar date (no timezone shift). */
export function parseDate(d: string) {
  const [y, m, day] = d.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, day, 12));
}

export function formatDate(d: string, opts: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) {
  return parseDate(d).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}

export function monthShort(d: string) {
  return parseDate(d).toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
}
export function dayNum(d: string) {
  return parseDate(d).getUTCDate();
}

export function formatTime(t?: string) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hh = ((h + 11) % 12) + 1;
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function timeRange(e: ClubEvent) {
  const s = formatTime(e.startTime);
  const f = formatTime(e.endTime);
  return s && f ? `${s} – ${f}` : s;
}

function stamp(date: string, time?: string) {
  return date.replaceAll('-', '') + (time ? 'T' + time.replace(':', '') + '00' : '');
}

function locationText(e: ClubEvent) {
  return [e.location, e.address].filter((x) => x && x !== 'To be announced').join(', ');
}

export function googleCalendarUrl(e: ClubEvent) {
  const dates = e.startTime ? `${stamp(e.date, e.startTime)}/${stamp(e.date, e.endTime || e.startTime)}` : `${stamp(e.date)}/${stamp(e.date)}`;
  const p = new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates, details: e.description, location: locationText(e), ctz: TZ });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
}

export function icsDataUrl(e: ClubEvent) {
  const esc = (s: string) => s.replace(/[,;\\]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Island Lake Lions Club//Events//EN', 'BEGIN:VEVENT',
    `UID:${e.id}@islandlakelionsclub.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    e.startTime ? `DTSTART;TZID=${TZ}:${stamp(e.date, e.startTime)}` : `DTSTART;VALUE=DATE:${stamp(e.date)}`,
    e.startTime ? `DTEND;TZID=${TZ}:${stamp(e.date, e.endTime || e.startTime)}` : '',
    `SUMMARY:${esc(e.title)}`, `DESCRIPTION:${esc(e.description)}`, `LOCATION:${esc(locationText(e))}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].filter(Boolean);
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(lines.join('\r\n'));
}

export function mapsUrl(e: ClubEvent) {
  const q = locationText(e);
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + (e.address ? '' : ', Island Lake, IL'))}` : '';
}
