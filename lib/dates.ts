/** "2026-01-15" -> "January 2026" */
export function formatMonth(isoDate: string) {
  return new Date(isoDate).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
