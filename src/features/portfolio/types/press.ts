export type PressItem = {
  id: string
  /** Publication, plus the language when it is not English. */
  outlet: string
  /** The headline in English. */
  title: string
  /**
   * Public page for the piece. Required: a headline a reader cannot open
   * reads as an unbacked claim, so a piece with no public copy is left out.
   */
  href: string
  /** "MM.YYYY" or "YYYY". */
  date: string
}
