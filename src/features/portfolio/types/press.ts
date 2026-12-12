export type PressItem = {
  id: string
  /** Publication or account, plus the language when it is not English. */
  outlet: string
  /** The headline, or what the piece says when it has none. */
  title: string
  href: string
  /** "MM.YYYY" or "YYYY". */
  date: string
}
