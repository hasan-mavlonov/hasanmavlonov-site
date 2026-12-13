import { getOgImageUrl } from "@/config/og-images"
import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Hasan",
  lastName: "Mavlonov",
  displayName: "Hasan Mavlonov",
  username: "hasan-mavlonov",
  bio: "Hasan Mavlonov is the co-founder and CTO of Defex Robotics (YC W27), which builds industrial robots for connectors.",
  flipSentences: ["Co-founder and CTO, Defex Robotics (YC W27)."],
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
  ],
  about: `At [Defex Robotics](https://defexrobotics.com), Hasan builds industrial robots that plug in connectors, test every connection and learn from each attempt. He started the company with his twin brother, [Husan Mavlonov](https://husanmavlonov.com), its CEO.

Before Defex he co-founded MindForm AI, where he wrote six papers on personality in AI agents, among them [StableMind](https://doi.org/10.5281/zenodo.20593641), benchmarked with CNRS. He built the AI question generation behind EduX, an education platform with close to 70,000 students, and left East China University of Science and Technology to build Defex.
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
    "y combinator",
    "mindform ai",
    "stablemind",
    "defex",
    "defex robotics",
    "cto",
    "founder",
    "ai agents",
  ],
  timeZone: "Asia/Shanghai",
  dateCreated: "2026-09-13", // YYYY-MM-DD
}
