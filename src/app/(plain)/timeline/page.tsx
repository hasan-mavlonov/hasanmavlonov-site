import type { Metadata } from "next"
import Link from "next/link"

import { getOgImageUrl, PAGE_OG_IMAGES } from "@/config/og-images"
import { jsonLdBreadcrumbList, JsonLdScript } from "@/lib/json-ld"
import { Markdown } from "@/components/markdown"
import { TIMELINE_MILESTONES } from "@/features/portfolio/data/timeline"

const { title, description } = PAGE_OG_IMAGES.timeline

const ogImage = getOgImageUrl("timeline")

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/timeline",
  },
  openGraph: {
    url: "/timeline",
    type: "website",
    images: {
      url: ogImage,
      width: 1200,
      height: 630,
      alt: title,
    },
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
}

export default function TimelinePage() {
  const milestones = [...TIMELINE_MILESTONES].sort((a, b) => b.year - a.year)

  return (
    <>
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Timeline",
            href: "/timeline",
          },
        ])}
      />

      <header className="plain-header">
        <div>
          <h1>Timeline</h1>
          <p className="plain-role">
            <Link href="/">Hasan Mavlonov</Link>, year by year
          </p>
        </div>
      </header>

      {milestones.map((milestone) => (
        <section
          key={milestone.year}
          className="plain-section plain-section-year"
        >
          <h2>{milestone.year}</h2>
          <ul className="plain-rows">
            {(milestone.content ?? "").split(/\n{2,}/).map((entry) => (
              <li key={entry} className="plain-row-sub plain-entry">
                <Markdown>{entry}</Markdown>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="plain-footer">
        <Link href="/">Back to the home page</Link>
      </footer>
    </>
  )
}
