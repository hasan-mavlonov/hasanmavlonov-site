import type { PressItem } from "@/features/portfolio/types/press"

/**
 * Outlets that published a piece naming Hasan, each linked to that piece and
 * drawn as one row of names. Ordered by how recognizable the outlet is, most
 * first. Link the English edition where one exists.
 */
export const PRESS: PressItem[] = [
  {
    id: "dealroom",
    outlet: "Dealroom",
    title:
      "Uzbek robotics startup Defex joins Y Combinator, turning down $2M in term sheets",
    href: "https://dealroom.co/news/170686-uzbek-robotics-startup-defex-joins-y-combinator-turning-down-2m-in-term-/",
    date: "11.2026",
  },
  {
    id: "daryo",
    outlet: "Daryo",
    title: "Uzbek brothers turned down $2 million for Y Combinator",
    href: "https://daryo.uz/2026/12/04/ozbekistonlik-aka-uka-y-combinator-uchun-2-mln-dollardan-voz-kechdi/",
    language: "Uzbek",
    date: "12.2026",
  },
  {
    id: "uza",
    outlet: "UzA",
    title:
      "Four startups built by Uzbek youth accepted into Y Combinator for the first time",
    href: "https://uza.uz/oz/posts/yoshlarimiz-yaratgan-4-ta-startap-ilk-bor-dunyoning-nufuzli-akseleratori-y-combinator-dasturiga-qabul-qilindi_950074",
    language: "Uzbek",
    date: "12.2026",
  },
  {
    id: "pravda-vostoka",
    outlet: "Pravda Vostoka",
    title:
      "From idea to the world market: Uzbek startups reach the international stage",
    href: "https://yuz.uz/ru/news/ot-idei---k-mirovomu-rnku-otechestvenne-startap-vxodyat--na-mejdunarodny-uroven",
    language: "Russian",
    date: "12.2026",
  },
  {
    id: "the-tech",
    outlet: "The Tech",
    title:
      "Turned down $2 million for Y Combinator: how brothers from Uzbekistan build robots for factories",
    href: "https://the-tech.media/en/articles/otkazalis-ot-2-millionov-radi-y-combinator-kak-bratya-iz-uzbekistana-sozdayut-robotov-dlya-zavodov",
    date: "11.2026",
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
    id: "tribune",
    outlet: "Tribune",
    title: "21-year-old brothers from Uzbekistan found a startup in the US",
    href: "https://tribune.uz/en/gorod/news-10069/",
    date: "11.2026",
  },
  {
    id: "digitalbusiness-kz",
    outlet: "DigitalBusiness.kz",
    title: "Twin brothers from Uzbekistan get into Y Combinator",
    href: "https://digitalbusiness.kz/2026-11-11/bratya-bliznetsi-iz-uzbekistana-proshli-v-y-combinator-i-privlekut-500-tisyach/",
    language: "Russian",
    date: "11.2026",
  },
]
