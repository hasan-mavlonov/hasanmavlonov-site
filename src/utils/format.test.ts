import {
  formatCompactNumber,
  formatDuration,
  formatMonthYear,
  formatNumber,
  formatYearRange,
} from "@/utils/format"
import { describe, expect, it } from "vitest"

describe("formatNumber", () => {
  it("groups thousands with commas", () => {
    expect(formatNumber(1234)).toBe("1,234")
    expect(formatNumber(1234567)).toBe("1,234,567")
  })

  it("uses a dot as the decimal separator", () => {
    expect(formatNumber(1234.5)).toBe("1,234.5")
  })

  it("leaves numbers below a thousand ungrouped", () => {
    expect(formatNumber(0)).toBe("0")
    expect(formatNumber(999)).toBe("999")
  })

  it("keeps the sign on negative numbers", () => {
    expect(formatNumber(-1234)).toBe("-1,234")
  })
})

describe("formatCompactNumber", () => {
  it("abbreviates thousands and millions", () => {
    expect(formatCompactNumber(1234)).toBe("1.2K")
    expect(formatCompactNumber(1234567)).toBe("1.2M")
  })

  it("leaves small numbers as-is", () => {
    expect(formatCompactNumber(999)).toBe("999")
  })
})

describe("formatDuration", () => {
  it("formats minutes and seconds", () => {
    expect(formatDuration(323)).toBe("5m 23s")
  })

  it("formats hours, minutes and seconds", () => {
    expect(formatDuration(3661)).toBe("1h 1m 1s")
  })

  it("omits zero-valued units", () => {
    expect(formatDuration(3600)).toBe("1h")
    expect(formatDuration(360)).toBe("6m")
    expect(formatDuration(45)).toBe("45s")
  })

  it("skips intermediate zero units", () => {
    expect(formatDuration(3605)).toBe("1h 5s")
  })

  it("rounds fractional seconds", () => {
    expect(formatDuration(323.6)).toBe("5m 24s")
  })

  it("rounds up across the minute boundary", () => {
    expect(formatDuration(59.6)).toBe("1m")
  })

  it("handles zero", () => {
    expect(formatDuration(0)).toBe("0s")
  })
})

describe("formatYearRange", () => {
  it("spans the start and end years", () => {
    expect(formatYearRange({ start: "10.2025", end: "01.2026" })).toBe(
      "2025–2026"
    )
  })

  it("collapses a period inside one year", () => {
    expect(formatYearRange({ start: "11.2025", end: "12.2025" })).toBe("2025")
  })

  it("marks a period without an end as ongoing", () => {
    expect(formatYearRange({ start: "03.2026" })).toBe("2026–present")
  })

  it("accepts a bare year", () => {
    expect(formatYearRange({ start: "2025" })).toBe("2025–present")
  })
})

describe("formatMonthYear", () => {
  it("names the month when there is one", () => {
    expect(formatMonthYear("12.2026")).toBe("Dec 2026")
    expect(formatMonthYear("01.2025")).toBe("Jan 2025")
  })

  it("keeps a bare year as it is", () => {
    expect(formatMonthYear("2026")).toBe("2026")
  })

  it("falls back to the year for an impossible month", () => {
    expect(formatMonthYear("13.2026")).toBe("2026")
  })
})
