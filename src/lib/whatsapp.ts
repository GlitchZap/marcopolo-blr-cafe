// Builds the table-enquiry message from the booking form. Shared by the browser script and the self-check.

export type Enquiry = { date?: string; time?: string; guests?: string; notes?: string };

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-12-19" -> "Sat, 19 Dec 2026". Built by hand, not toLocaleDateString, so every browser gives the same text;
// parsed as a local date so it never shifts a day across timezones.
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return '';
  return `${DAYS[new Date(y, m - 1, d).getDay()]}, ${d} ${MONTHS[m - 1]} ${y}`;
}

// "20:30" -> "8:30 PM"
export function formatTime(hhmm: string): string {
  const [h, min] = hhmm.split(':').map(Number);
  if (Number.isNaN(h) || Number.isNaN(min)) return '';
  return `${h % 12 || 12}:${String(min).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

export function buildEnquiry(e: Enquiry): string {
  return [
    "Hi Marcopolo Cafe! I'd like to enquire about a table reservation.",
    '',
    `Date: ${e.date ? formatDate(e.date) : ''}`,
    `Preferred time: ${e.time ? formatTime(e.time) : ''}`,
    `Number of guests: ${e.guests?.trim() ?? ''}`,
    `Additional requests: ${e.notes?.trim() ?? ''}`,
    '',
    'Please let me know the availability. Thank you!',
  ].join('\n');
}
