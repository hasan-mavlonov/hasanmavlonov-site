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

      <header className="plain-header">
        {(USER.photoThumb ?? USER.photo) && (
          // A static export has no image optimizer; the thumbnail is already
          // served at twice its drawn size.
          <img
            className="plain-portrait"
            src={USER.photoThumb ?? USER.photo}
            alt={USER.displayName}
            width={144}
            height={144}
            decoding="async"
          />
        )}
        <div>
          <h1>{USER.displayName}</h1>
          <p className="plain-role">{USER.jobTitle}</p>
        </div>
      </header>

      <div className="plain-lede">
        <Markdown>{keepCompoundsTogether(USER.about)}</Markdown>
      </div>

      <Section title="Work">
        {EXPERIENCES.flatMap((experience) =>
          experience.positions.map((position) => (
            <Row
              key={position.id}
              title={
                <ExternalLink href={experience.companyWebsite}>
                  {experience.companyName}
                </ExternalLink>
              }
              year={formatYearRange(position.employmentPeriod)}
            >
              {[
                position.employmentType
                  ? `${position.title} (${position.employmentType.toLowerCase()})`
                  : position.title,
                ...getAffiliationLines(experience),
              ].join(" · ")}
            </Row>
          ))
        )}
      </Section>

      <Section title="Projects">
        {PROJECTS.map((project) => (
          <Row
            key={project.id}
            title={project.title}
            year={formatYearRange(project.period)}
          >
            <Markdown>{project.description}</Markdown>
          </Row>
        ))}
      </Section>

      <Section title="Education">
        {EDUCATION.map((item) => (
          <Row
            key={item.id}
            title={[item.degree, item.fieldOfStudy].filter(Boolean).join(" ")}
            year={item.period && formatYearRange(item.period)}
          >
            {[item.school, item.note].filter(Boolean).join(" · ")}
          </Row>
        ))}
      </Section>

      <Section title="Recognition">
        {awards.map((award) => (
          <Row key={award.id} title={award.title} year={award.date.slice(0, 4)}>
            {award.prize}
          </Row>
        ))}
      </Section>

      <Section title="Elsewhere">
        <li>
          <ul className="plain-links">
            <li>
              <EmailLink emailB64={USER.emailB64}>Email</EmailLink>
            </li>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <ExternalLink href={link.href}>{link.title}</ExternalLink>
              </li>
            ))}
          </ul>
        </li>
      </Section>

      <footer className="plain-footer">
        <span>
          © {new Date().getFullYear()} {USER.displayName}
        </span>
        <Link href="/timeline">Timeline, year by year</Link>
      </footer>
    </>
  )
}

/**
 * Swaps the hyphen in "co-founder" for a non-breaking one, so a line never
 * ends on "co-". Display only: the data, and the Markdown served to crawlers,
 * keep the plain hyphen so the word stays searchable.
 */
function keepCompoundsTogether(text: string): string {
  return text.replace(/\b(co)-(founder|founded)/gi, "$1\u2011$2")
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="plain-section">
      <h2>{title}</h2>
      <ul className="plain-rows">{children}</ul>
    </section>
  )
}

function Row({
  title,
  year,
  children,
}: {
  title: React.ReactNode
  year?: string
  children?: React.ReactNode
}) {
  return (
    <li className="plain-row">
      <span className="plain-row-title">{title}</span>
      <span className="plain-row-year">{year}</span>
      {children && <div className="plain-row-sub">{children}</div>}
    </li>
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

/** ["Backed by Y Combinator (W27)"], ["Member of NVIDIA Inception Program", ...] */
function getAffiliationLines(experience: Experience): string[] {
  return (experience.affiliations ?? []).map(
    (affiliation) =>
      `${affiliation.relation} ${affiliation.caption ?? affiliation.name}`
  )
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
