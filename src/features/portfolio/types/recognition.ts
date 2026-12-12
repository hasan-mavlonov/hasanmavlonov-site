export type Recognition = {
  id: string
  /** One line, written as the achievement itself. */
  title: string
  /** Primary source, so the claim can be checked. */
  href: string
  /** "MM.YYYY" or "YYYY". */
  date: string
}
