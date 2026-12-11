import type { Education } from "@/features/portfolio/types/education"

export const EDUCATION: Education[] = [
  {
    id: "ecust",
    school: "East China University of Science and Technology",
    degree: "B.Sc.",
    fieldOfStudy: "Artificial Intelligence",
    period: {
      start: "09.2025",
      end: "11.2026",
    },
    note: "Left in November 2026 to build Defex Robotics full time",
  },
  {
    id: "cambridge",
    school: "University of Cambridge",
    fieldOfStudy: "Machine Learning and Neural Networks",
    period: {
      start: "11.2025",
      end: "12.2025",
    },
    description: `- Built an EfficientNetB0-based CNN for binary classification of breast cancer histopathology images (BreaKHis 400x), achieving robust feature extraction on high-resolution medical data.`,
  },
  {
    id: "newuu",
    school: "New Uzbekistan University",
    fieldOfStudy: "Software Engineering",
    period: {
      start: "2024",
      end: "05.2025",
    },
    note: "Completed the first year",
  },
]
