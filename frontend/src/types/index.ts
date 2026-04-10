export interface User {
  id: string
  name: string
  email: string
}

export interface Card {
  _id: string
  userId: string
  jdText: string
  company: string
  role: string
  location: string
  seniority: string
  requiredSkills: string[]
  niceToHaveSkills: string[]
  suggestions: string[]
  notes: string
  salaryRange?: string
  jdLink?: string
  status: 'Applied' | 'Phone Screen' | 'Interview' | 'Offer' | 'Rejected'
  dateApplied: string
}

export type Status = 'Applied' | 'Phone Screen' | 'Interview' | 'Offer' | 'Rejected'