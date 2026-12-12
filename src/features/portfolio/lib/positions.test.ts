import { describe, expect, it } from "vitest"

import type { Education } from "@/features/portfolio/types/education"
import type { Experience } from "@/features/portfolio/types/experiences"

import { getPositions } from "./positions"

const experiences: Experience[] = [
  {
    id: "past",
    companyName: "Past Co",
    positions: [
      {
        id: "past-intern",
        title: "Engineer",
        employmentType: "Internship",
        employmentPeriod: { start: "10.2025", end: "01.2026" },
      },
    ],
  },
  {
    id: "now",
    companyName: "Now Co",
    companyWebsite: "https://now.example",
    positions: [
      { id: "now-cto", title: "CTO", employmentPeriod: { start: "03.2026" } },
    ],
  },
]

const education: Education[] = [
  {
    id: "old-school",
    school: "Old U",
    period: { start: "2024", end: "05.2025" },
  },
  { id: "no-dates", school: "Undated U" },
  {
    id: "new-school",
    school: "New U",
    period: { start: "09.2025", end: "11.2026" },
  },
]

describe("getPositions", () => {
  const positions = getPositions(experiences, education)

  it("puts current roles first, then sorts by end date", () => {
    expect(positions.map((p) => p.id)).toEqual([
      "now-cto",
      "new-school",
      "past-intern",
      "old-school",
    ])
  })

  it("labels internships and schools", () => {
    expect(positions.find((p) => p.id === "past-intern")?.role).toBe(
      "Engineer Intern"
    )
    expect(positions.find((p) => p.id === "new-school")?.role).toBe("Student")
  })

  it("carries the company website as the link", () => {
    expect(positions[0].href).toBe("https://now.example")
  })

  it("leaves out schools without dates", () => {
    expect(positions.some((p) => p.id === "no-dates")).toBe(false)
  })
})
