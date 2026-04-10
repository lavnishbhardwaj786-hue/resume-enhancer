import mongoose, { Document, Schema } from 'mongoose'

export interface ICard extends Document {
  userId: mongoose.Types.ObjectId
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
  dateApplied: Date
}

const CardSchema = new Schema<ICard>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  jdText: { type: String, required: true },
  company: { type: String, default: '' },
  role: { type: String, default: '' },
  location: { type: String, default: '' },
  seniority: { type: String, default: '' },
  requiredSkills: [{ type: String }],
  niceToHaveSkills: [{ type: String }],
  suggestions: [{ type: String }],
  notes: { type: String, default: '' },
  salaryRange: { type: String },
  jdLink: { type: String },
  status: {
    type: String,
    enum: ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected'],
    default: 'Applied'
  },
  dateApplied: { type: Date, default: Date.now }
}, { timestamps: true })

export default mongoose.model<ICard>('Card', CardSchema)