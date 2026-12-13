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
    skills: ["AI agents", "Research"],
    description: `Persistent identity for AI agents, tested on a benchmark developed with CNRS. The first of six papers on personality in AI agents. [Paper](https://doi.org/10.5281/zenodo.20593641) · [Demo](https://huggingface.co/spaces/hasanmavlonov/stablemind)`,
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
    skills: ["AI", "Education"],
    description: `AI question generation for an education platform with close to 70,000 students.`,
  },
]
