import { BotIcon, BrainCircuitIcon, CodeXmlIcon } from "lucide-react"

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
        description: `Industrial robots for connectors: the robot plugs each connector in, physically tests the connection and learns from the result.`,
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
        },
        icon: <BrainCircuitIcon />,
        description: `Building StableMind, the persistence layer that gives an agent a measurable Big Five identity it keeps across sessions, models and restarts. Working with CNRS in France on a benchmark for whether that identity actually holds.`,
        skills: ["AI agents", "Personality modelling", "Infrastructure"],
        isExpanded: true,
      },
    ],
    affiliations: [
      {
        // Inception is a programme, not an investor, so it is not "backed by".
        relation: "Member of",
        name: "NVIDIA Inception Program",
        src: "/affiliations/nvidia-inception.svg",
        width: 500,
        height: 216,
      },
      {
        relation: "In collaboration with",
        name: "CNRS",
        src: "/affiliations/cnrs.svg",
        width: 55,
        height: 55,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "elev8",
    companyName: "Elev8",
    positions: [
      {
        id: "elev8-ai-engineer-intern",
        title: "AI Engineer",
        employmentPeriod: {
          start: "10.2025",
          end: "01.2026",
        },
        employmentType: "Internship",
        icon: <CodeXmlIcon />,
        description: `Built the training and image-generation pipeline for Stable Diffusion XL models.`,
        skills: ["Stable Diffusion XL", "Generative AI"],
      },
    ],
  },
]
