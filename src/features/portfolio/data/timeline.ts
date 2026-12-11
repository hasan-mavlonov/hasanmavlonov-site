import type { TimelineMilestone } from "../types/timeline"

/**
 * Drives the Age column. Leave `null` to render the timeline by year only.
 */
export const TIMELINE_BIRTH_YEAR: number | null = 2005

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: 2024,
    content: `Started Software Engineering at New Uzbekistan University.

Interdisciplinary STEAM coursework at the University of Wisconsin-Madison.

Ranked 8th of 4,000 participants in the RUCODE programming contest.

Scored 1490 on the SAT (Math 790, English 700).`,
  },
  {
    year: 2025,
    content: `Completed the first year at New Uzbekistan University in May, then moved to Shanghai.

Started a B.Sc. in Artificial Intelligence at East China University of Science and Technology, in Shanghai, and became class leader for the AI major.

Joined Elev8 in Shanghai as an AI engineer intern, working on Stable Diffusion XL training pipelines.

Completed Machine Learning and Neural Networks at the University of Cambridge, building an EfficientNetB0 classifier for breast cancer histopathology images.

Won a 50,000 RUB Yandex Cloud award for a research proposal.

Mentored 250+ developers at Google DevFest '25 and Build With AI '25 in Shanghai.`,
  },
  {
    year: 2026,
    content: `Co-founded MindForm AI in January as CTO, building StableMind: persistent personality and identity infrastructure for AI agents.

Co-founded Defex Robotics in March as CTO, with twin brother Husan Mavlonov as CEO: industrial robots for connectors.

Defex Robotics joined Y Combinator's W27 batch.

Published StableMind, a preprint on a two-timescale architecture for persistent personality in LLM agents.

Partnered with CNRS in France on a benchmark for measuring agent identity.

Recognized in the 2026 Shanghai University Computer Application Competition for an AI-powered ancient engineering simulation system.

Reached the semifinals of the Google Gemma 4 Competition.

Built an AI-powered student profile platform, and presented it to Ren Youqun, a Vice Minister of the Ministry of Education of China.

Built an AI question-generation pipeline for EduX, under contract from August to November, for a platform with close to 70,000 students.

Left MindForm AI in November.

Left East China University of Science and Technology in November to build Defex Robotics full time.`,
  },
]
