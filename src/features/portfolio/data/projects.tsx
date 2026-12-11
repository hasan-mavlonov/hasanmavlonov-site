import { BrainIcon } from "lucide-react"

import type { Project } from "../types/projects"

export const PROJECTS: Project[] = [
  {
    id: "stablemind",
    title: "StableMind",
    // A published preprint, so it carries its publication year, not a range.
    period: {
      start: "2026",
      end: "2026",
    },
    link: "https://huggingface.co/spaces/hasanmavlonov/stablemind",
    skills: ["MindForm AI", "AI agents", "Research"],
    description: `Persistent personality for AI agents. An agent gets a measurable Big Five identity that is anchored and restored across sessions, models and restarts, so it stays the same entity every time. [Read the paper](https://doi.org/10.5281/zenodo.20593641) or [try the demo](https://huggingface.co/spaces/hasanmavlonov/stablemind).`,
    icon: <BrainIcon />,
    isExpanded: true,
  },
  {
    id: "edux",
    title: "EduX",
    period: {
      start: "08.2026",
      end: "11.2026",
    },
    skills: ["Contract", "AI", "Education"],
    description: `Built an AI question-generation pipeline under contract for EduX, an education platform with close to 70,000 students. Questions adapt to each student's progress, and an independent verification step re-solves every AI-generated math problem before it enters the training data.`,
  },
]
