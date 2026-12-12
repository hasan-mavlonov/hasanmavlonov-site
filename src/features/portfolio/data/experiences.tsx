import { BotIcon, BrainCircuitIcon } from "lucide-react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "defex",
    companyName: "Defex Robotics",
    companyWebsite: "https://defexrobotics.com",
    // hasanmavlonov@defexrobotics.com
    emailB64: "aGFzYW5tYXZsb25vdkBkZWZleHJvYm90aWNzLmNvbQ==",
    location: "San Francisco, USA",
    locationType: "Remote",
    positions: [
      {
        id: "defex-cto",
        title: "Co-founder & CTO",
        employmentPeriod: {
          start: "03.2026",
        },
        icon: <BotIcon />,
        description: `Industrial robots that plug in connectors, test every connection and learn from each attempt.`,
        skills: ["Robotics", "Reinforcement learning", "Manufacturing"],
        isExpanded: true,
      },
    ],
    affiliations: [
      {
        relation: "Backed by",
        name: "Y Combinator",
        src: "/affiliations/y-combinator.svg",
        width: 24,
        height: 24,
        caption: "Y Combinator (W27)",
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "mindform-ai",
    companyName: "MindForm AI",
    companyWebsite: "https://mindform-ai.com",
    // hasan@mindform-ai.com
    emailB64: "aGFzYW5AbWluZGZvcm0tYWkuY29t",
    positions: [
      {
        id: "mindform-ai-cto",
        title: "Co-founder & CTO",
        employmentPeriod: {
          start: "01.2026",
          end: "11.2026",
        },
        icon: <BrainCircuitIcon />,
        description: `Wrote StableMind, a paper on giving AI agents an identity that persists.`,
        skills: ["AI agents", "Research"],
      },
    ],
    isCurrentEmployer: false,
  },
]
