export type PressItem = {
  id: string
  /** Publication name; it is the link text, so keep it short. */
  outlet: string
  /** The headline in English, shown on hover. */
  title: string
  /**
   * Public page for the piece. Required: a name a reader cannot open reads as
   * an unbacked claim, so a piece with no public copy is left out.
   */
  href: string
  /** Set when the piece is not in English. */
  language?: string
  /** "MM.YYYY" or "YYYY". */
  date: string
}
