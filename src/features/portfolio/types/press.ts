export type PressItem = {
  id: string
  /** Publication or broadcaster, plus the language when it is not English. */
  outlet: string
  /** The headline in English, or what the piece is when it has none. */
  title: string
  /**
   * Public page for the piece. Omitted for print and broadcast pieces with no
   * public copy online, which are listed as plain text.
   */
  href?: string
  /** "MM.YYYY" or "YYYY". */
  date: string
}
