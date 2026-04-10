import { useState } from 'react'
import { deleteCard } from '../services/api'
import { Card } from '../types'

interface Props {
  card: Card
  onClose: () => void
  onDeleted: (id: string) => void
}

function CardDetailModal({ card, onClose, onDeleted }: Props) {
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)

  const handleDelete = async () => {
    try {
      setLoading(true)
      await deleteCard(card._id)
      onDeleted(card._id)
      onClose()
    } catch (err: unknown) {
      console.error('Failed to delete card')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className='fixed inset-0 bg-slate-950/90 backdrop-blur-lg flex items-center justify-center z-50 p-4'>
      <div className='form-glass w-full max-w-2xl rounded-[2rem] border border-slate-600/60 p-6 max-h-[90vh] overflow-y-auto shadow-[0_40px_120px_rgba(15,23,42,0.55)]'>
        <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
          <div>
            <p className='text-sm uppercase tracking-[0.25em] text-sky-200/70 mb-2'>Application detail</p>
            <h2 className='text-3xl font-semibold text-slate-100'>{card.company || 'Unknown Company'}</h2>
            <p className='mt-2 text-slate-300'>{card.role || 'Unknown Role'}</p>
          </div>
          <button
            onClick={onClose}
            className='rounded-full border border-slate-500/60 bg-slate-950/70 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-900/90'
          >
            ✕ Close
          </button>
        </div>

        <div className='grid grid-cols-2 gap-4 mb-6'>
          <div className='card-surface p-4 rounded-3xl backdrop-blur-xl'>
            <p className='text-xs text-slate-400 mb-1'>Location</p>
            <p className='font-medium text-slate-100'>{card.location || 'N/A'}</p>
          </div>
          <div className='card-surface p-4 rounded-3xl backdrop-blur-xl'>
            <p className='text-xs text-slate-400 mb-1'>Seniority</p>
            <p className='font-medium text-slate-100'>{card.seniority || 'N/A'}</p>
          </div>
          <div className='card-surface p-4 rounded-3xl backdrop-blur-xl'>
            <p className='text-xs text-slate-400 mb-1'>Status</p>
            <p className='font-medium text-slate-100'>{card.status}</p>
          </div>
          <div className='card-surface p-4 rounded-3xl backdrop-blur-xl'>
            <p className='text-xs text-slate-400 mb-1'>Date Applied</p>
            <p className='font-medium text-slate-100'>{new Date(card.dateApplied).toLocaleDateString()}</p>
          </div>
          {card.salaryRange && (
            <div className='card-surface p-4 rounded-3xl'>
              <p className='text-xs text-slate-500 mb-1'>Salary Range</p>
              <p className='font-medium text-slate-100'>{card.salaryRange}</p>
            </div>
          )}
          {card.jdLink && (
            <div className='card-surface p-4 rounded-3xl'>
              <p className='text-xs text-slate-500 mb-1'>JD Link</p>
              <a
                href={card.jdLink}
                target='_blank'
                rel='noreferrer'
                className='text-sky-300 hover:text-sky-100 font-medium'
              >
                View JD
              </a>
            </div>
          )}
        </div>
        {/* Required Skills */}
        {card.requiredSkills.length > 0 && (
          <div className='mb-4'>
            <h3 className='font-semibold mb-2 text-slate-100'>Required Skills</h3>
            <div className='flex flex-wrap gap-2'>
              {card.requiredSkills.map((skill, i) => (
                <span key={i} className='rounded-full border border-slate-600/50 bg-slate-950/60 px-3 py-1 text-sm text-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.25)]'>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {card.niceToHaveSkills.length > 0 && (
          <div className='mb-4'>
            <h3 className='font-semibold mb-2 text-slate-100'>Nice to Have</h3>
            <div className='flex flex-wrap gap-2'>
              {card.niceToHaveSkills.map((skill, i) => (
                <span key={i} className='rounded-full border border-slate-600/50 bg-slate-950/60 px-3 py-1 text-sm text-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.25)]'>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {card.notes && (
          <div className='mb-4'>
            <h3 className='font-semibold mb-2 text-slate-100'>Notes</h3>
            <p className='text-slate-300 text-sm leading-7'>{card.notes}</p>
          </div>
        )}

        {card.suggestions.length > 0 && (
          <div className='mb-6'>
            <h3 className='font-semibold mb-3 text-slate-100'>AI Resume Suggestions</h3>
            <div className='grid gap-3 sm:grid-cols-2'>
              {card.suggestions.map((suggestion, i) => (
                <div key={i} className='rounded-3xl border border-slate-600/50 bg-slate-950/70 p-4 shadow-[0_18px_45px_rgba(15,23,42,0.22)]'>
                  <p className='text-sm text-slate-200 leading-6'>{suggestion}</p>
                  <button
                    onClick={() => handleCopy(suggestion, i)}
                    className='mt-4 inline-flex items-center justify-center rounded-full border border-slate-500/60 bg-slate-900/80 px-3 py-2 text-xs font-semibold text-slate-100 transition hover:bg-slate-800'
                  >
                    {copied === i ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          disabled={loading}
          className='w-full bg-red-500 text-white p-3 rounded-lg font-semibold hover:bg-red-600 disabled:opacity-50'
        >
          {loading ? 'Deleting...' : 'Delete Application'}
        </button>

      </div>
    </div>
  )
}

export default CardDetailModal