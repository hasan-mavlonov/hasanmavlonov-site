import type { Education } from "@/features/portfolio/types/education"
import type { Experience } from "@/features/portfolio/types/experiences"

/**
 * One line of the home page's Positions list. Jobs and schools share the list,
 * as on a CV header, so both collapse to the same shape.
 */
export type Position = {
  id: string
  /** "Co-founder & CTO", "AI Engineer Intern", "Student". */
  role: string
  organization: string
  href?: string
  period: { start: string; end?: string }
}

export function getPositions(
  experiences: Experience[],
  education: Education[]
): Position[] {
  const jobs = experiences.flatMap((experience) =>
    experience.positions.map((position) => ({
      id: position.id,
      role:
        position.employmentType === "Internship"
          ? `${position.title} Intern`
          : position.title,
      organization: experience.companyName,
      href: experience.companyWebsite,
      period: position.employmentPeriod,
    }))
  )

  const schools = education.flatMap((item) =>
    item.period
      ? [
          {
            id: item.id,
            role: "Student",
            organization: item.school,
            period: item.period,
          },
        ]
      : []
  )

  return [...jobs, ...schools].sort(byRecency)
}

/**
 * Current roles first, then by end date, then by start date, newest first.
 */
function byRecency(a: Position, b: Position): number {
  return (
    toMonthIndex(b.period.end) - toMonthIndex(a.period.end) ||
    toMonthIndex(b.period.start) - toMonthIndex(a.period.start)
  )
}

/**
 * "MM.YYYY" or "YYYY" as a month count, so the two formats compare. A bare
 * year counts as January; a missing date means ongoing and sorts last-ending
 * of all.
 */
function toMonthIndex(date: string | undefined): number {
  if (!date) return Number.POSITIVE_INFINITY

  const [first, second] = date.split(".")
  return second ? Number(second) * 12 + Number(first) - 1 : Number(first) * 12
}
