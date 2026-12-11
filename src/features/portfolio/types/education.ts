export type Education = {
  id: string
  school: string
  degree?: string
  fieldOfStudy?: string
  period?: {
    start: string
    end?: string
  }
  description?: string
  /** One-line remark shown beside the school, e.g. why it was left. */
  note?: string
  skills?: string[]
  isExpanded?: boolean
}
