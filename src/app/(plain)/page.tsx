import { Fragment } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { formatYearRange } from "@/utils/format"
import type { ProfilePage, WithContext } from "schema-dts"

import { JSON_LD_ID } from "@/config/json-ld"
import { JsonLdScript } from "@/lib/json-ld"
import { absoluteUrl } from "@/lib/utils"
import { Markdown } from "@/components/markdown"
import { EmailLink } from "@/features/portfolio/components/plain/email-link"
import { AWARDS } from "@/features/portfolio/data/awards"
import { EDUCATION } from "@/features/portfolio/data/education"
import { EXPERIENCES } from "@/features/portfolio/data/experiences"
import { PROJECTS } from "@/features/portfolio/data/projects"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"
import type { Experience } from "@/features/portfolio/types/experiences"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  const awards = [...AWARDS].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <JsonLdScript data={getProfilePageJsonLd()} />

      {USER.photo && (
        // A static export has no image optimizer, and the portrait is already
        // served at its final size.
        <img
          className="plain-portrait"
          src={USER.photo}
          alt={USER.displayName}
          width={240}
          height={240}
          decoding="async"
        />
      )}

      <h1>{USER.displayName}</h1>
      <Markdown>{USER.about}</Markdown>

      <h2>Positions</h2>
      <ul>
        {EXPERIENCES.flatMap((experience) =>
          experience.positions.map((position) => (
            <li key={position.id}>
              <strong>{position.title}</strong>,{" "}
              <ExternalLink href={experience.companyWebsite}>
                {experience.companyName}
              </ExternalLink>{" "}
              (
              {[
                position.employmentType?.toLowerCase(),
                formatYearRange(position.employmentPeriod),
              ]
                .filter(Boolean)
                .join(", ")}
              ){getAffiliationSummary(experience)}
            </li>
          ))
        )}
      </ul>

      <h2>Research</h2>
      <ul>
        {PROJECTS.map((project) => (
          <li key={project.id}>
            <strong>{project.title}</strong> ({formatYearRange(project.period)}
            ). <Markdown>{project.description}</Markdown>
          </li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul>
        {EDUCATION.map((item) => (
          <li key={item.id}>
            <strong>
              {[item.degree, item.fieldOfStudy].filter(Boolean).join(" ")}
            </strong>
            , {item.school}
            {item.period && ` (${formatYearRange(item.period)})`}
          </li>
        ))}
      </ul>

      <h2>Recognition</h2>
      <ul>
        {awards.map((award) => (
          <li key={award.id}>
            <strong>{award.prize}</strong>, {award.title} (
            {award.date.slice(0, 4)})
          </li>
        ))}
      </ul>
      <p>
        More in the <Link href="/timeline">timeline</Link>.
      </p>

      <h2>Profiles</h2>
      <p>
        <EmailLink emailB64={USER.emailB64}>Email</EmailLink>
        {SOCIAL_LINKS.map((link) => (
          <Fragment key={link.name}>
            {" · "}
            <ExternalLink href={link.href}>{link.title}</ExternalLink>
          </Fragment>
        ))}
      </p>
    </>
  )
}

function ExternalLink({
  href,
  children,
}: {
  href?: string
  children: React.ReactNode
}) {
  if (!href) return children

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

/** ", backed by Y Combinator · W27, in collaboration with CNRS" */
function getAffiliationSummary(experience: Experience): string {
  return (experience.affiliations ?? [])
    .map(
      (affiliation) =>
        `, ${affiliation.relation.toLowerCase()} ${affiliation.caption ?? affiliation.name}`
    )
    .join("")
}

function getProfilePageJsonLd(): WithContext<ProfilePage> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": absoluteUrl("/"),
    dateCreated: new Date(USER.dateCreated).toISOString(),
    dateModified: new Date().toISOString(),
    // Reference the Person defined in the WebSite node (rendered globally in
    // the root layout) so both blocks resolve to the same entity.
    mainEntity: { "@id": JSON_LD_ID.person },
  }
}
