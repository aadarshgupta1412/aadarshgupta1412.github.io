/** True for a section and everything under it, e.g. /blog/ and /blog/reading-sleep/. */
export function isCurrentPage(pathname: string, href: string) {
  return `${pathname}/`.startsWith(href);
}
