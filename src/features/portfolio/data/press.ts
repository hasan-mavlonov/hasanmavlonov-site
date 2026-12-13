import type { PressItem } from "@/features/portfolio/types/press"

/**
 * The strongest few pieces that name Hasan, each with a public link; newest
 * first. Prefer an English edition where one exists. The full record is far
 * longer: add a piece only if it is stronger than one already here.
 */
export const PRESS: PressItem[] = [
  {
    id: "daryo",
    outlet: "Daryo, in Uzbek",
    title: "Uzbek brothers turned down $2 million for Y Combinator",
    href: "https://daryo.uz/2026/12/04/ozbekistonlik-aka-uka-y-combinator-uchun-2-mln-dollardan-voz-kechdi/",
    date: "12.2026",
  },
  {
    id: "effect",
    outlet: "Effect.uz",
    title:
      "The President recognized the startups of young Uzbeks accepted into Y Combinator",
    href: "https://effect.uz/en/news/prezident-y-combinatorga-qabul-qilingan-ozbekistonlik-yoslarning-startaplarini-etirof-etdi",
    date: "12.2026",
  },
  {
    id: "uza",
    outlet: "UzA, the national news agency, in Uzbek",
    title:
      "Four startups built by Uzbek youth accepted into Y Combinator for the first time",
    href: "https://uza.uz/oz/posts/yoshlarimiz-yaratgan-4-ta-startap-ilk-bor-dunyoning-nufuzli-akseleratori-y-combinator-dasturiga-qabul-qilindi_950074",
    date: "12.2026",
  },
  {
    id: "dealroom",
    outlet: "Dealroom",
    title:
      "Uzbek robotics startup Defex joins Y Combinator, turning down $2M in term sheets",
    href: "https://dealroom.co/news/170686-uzbek-robotics-startup-defex-joins-y-combinator-turning-down-2m-in-term-/",
    date: "11.2026",
  },
]
