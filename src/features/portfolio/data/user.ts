import { getOgImageUrl } from "@/config/og-images"
import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Hasan",
  lastName: "Mavlonov",
  displayName: "Hasan Mavlonov",
  username: "hasan-mavlonov",
  bio: "Hasan Mavlonov is the co-founder and CTO of Defex Robotics (YC W27), which builds industrial robots for connectors, and the co-founder and CTO of MindForm AI.",
  flipSentences: [
    "Co-founder and CTO, Defex Robotics (YC W27).",
    "Co-founder and CTO, MindForm AI.",
    "Trying to integrate personality into AI.",
    "B.Sc. in Artificial Intelligence at ECUST.",
  ],
  address: "Shanghai, China",
  emailB64: "aG1hdmxhbm92NzlAZ21haWwuY29t", // base64 encoded
  website: "https://hasanmavlonov.com",
  jobTitle: "Co-founder & CTO, Defex Robotics (YC W27)",
  jobs: [
    {
      title: "Co-founder & CTO",
      company: "Defex Robotics",
      experienceId: "defex",
    },
    {
      title: "Co-founder & CTO",
      company: "MindForm AI",
      experienceId: "mindform-ai",
    },
    {
      title: "B.Sc. Artificial Intelligence",
      company: "East China University of Science and Technology",
      experienceId: "ecust",
    },
  ],
  about: `Hasan Mavlonov is an engineer and founder based in Shanghai. He is the co-founder and CTO of [Defex Robotics](https://defexrobotics.com) (YC W27), which builds industrial robots for connectors: the robot plugs each connector in, physically tests the connection and learns from the result. He started the company with his twin brother, [Husan Mavlonov](https://husanmavlonov.com), its CEO.

He is also the co-founder and CTO of [MindForm AI](https://mindform-ai.com), a member of the NVIDIA Inception Program, where he built StableMind, a persistence layer that gives an AI agent a measurable Big Five identity it keeps across sessions, models and restarts. MindForm AI is working with CNRS in France on a benchmark for whether that identity holds.

He is studying for a B.Sc. in Artificial Intelligence at East China University of Science and Technology.
`,
  avatar: "/monogram.svg",
  photo: "/hasan-mavlonov-portrait.jpg",
  photoThumb: "/hasan-mavlonov-portrait-288.jpg",
  ogImage: getOgImageUrl("home"),
  keywords: [
    "hasan mavlonov",
    "hasanmavlonov",
    "hasan-mavlonov",
    "mavlonov",
    "mindform ai",
    "stablemind",
    "y combinator",
    "cnrs",
    "defex",
    "defex robotics",
    "cto",
    "founder",
    "ai agents",
    "ecust",
    "shanghai",
  ],
  timeZone: "Asia/Shanghai",
  dateCreated: "2026-09-13", // YYYY-MM-DD
}
