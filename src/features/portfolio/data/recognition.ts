import type { Recognition } from "@/features/portfolio/types/recognition"

export const RECOGNITION: Recognition[] = [
  {
    id: "president-of-uzbekistan",
    title:
      "Met the President of Uzbekistan, Shavkat Mirziyoyev, and presented Defex Robotics",
    // The President's official site, not a social post, so it stays up.
    href: "https://president.uz/en/lists/view/9912",
    date: "12.2026",
  },
  {
    id: "neurips-iab-reviewer",
    // The page lists "Program Committee & Reviewers" together, so claim only
    // the role it proves; the year sits in the date column, not the title.
    title: "Reviewer, IAB workshop at NeurIPS",
    href: "https://iab-agents.github.io/committee/",
    date: "2026",
  },
]
