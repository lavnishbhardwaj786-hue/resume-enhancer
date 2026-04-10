import { useState } from 'react'
import axios from 'axios'
import { createCard } from '../services/api'
import { Card } from '../types'

interface Props {
  onClose: () => void
  onCardCreated: (card: Card) => void
}

function AddCardModal({ onClose, onCardCreated }: Props) {
  const [jdText, setJdText] = useState('')
  const [notes, setNotes] = useState('')
  const [salaryRange, setSalaryRange] = useState('')
  const [jdLink, setJdLink] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleCreate = async () => {
    if (!jdText.trim()) {
      setError('Please paste a job description')
      return
    }

    try {
      setError('')
      setLoading(true)
      const res = await createCard({ jdText, notes, salaryRange, jdLink })
      onCardCreated(res.data)
      onClose()
    } catch (err: unknown) {
      let message = 'Failed to parse JD. Try again.'
      if (axios.isAxiosError(err) && err.response?.data && typeof err.response.data === 'object' && 'message' in err.response.data) {
        message = String((err.response.data as any).message)
      } else if (err instanceof Error) {
        message = err.message
      }
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
      <div className='form-glass w-full max-w-2xl rounded-[2rem] border border-slate-700 p-6 shadow-[0_40px_100px_rgba(15,23,42,0.4)]'>
        <div className='mb-6 flex items-center justify-between gap-4'>
          <div>
            <p className='text-sm uppercase tracking-[0.2em] text-sky-200/70'>New application</p>
            <h2 className='text-3xl font-semibold text-slate-100'>Parse your JD</h2>
          </div>
          <button
            onClick={onClose}
            className='rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-900'
          >
            Close
          </button>
        </div>

        {error && (
          <p className='text-rose-300 text-sm mb-4'>{error}</p>
        )}

        <textarea
          placeholder='Paste job description here...'
          value={jdText}
          onChange={(e) => setJdText(e.target.value)}
          rows={6}
          className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 resize-none mb-4'
        />

        <div className='grid gap-4 md:grid-cols-2 mb-4'>
          <input
            type='text'
            placeholder='JD Link (optional)'
            value={jdLink}
            onChange={(e) => setJdLink(e.target.value)}
            className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20'
          />
          <input
            type='text'
            placeholder='Salary Range (optional)'
            value={salaryRange}
            onChange={(e) => setSalaryRange(e.target.value)}
            className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20'
          />
        </div>

        <textarea
          placeholder='Notes (optional)'
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className='w-full rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 resize-none mb-4'
        />

        {loading && (
          <p className='text-sky-300 text-sm mb-3 text-center'>
            AI is parsing your JD, please wait...
          </p>
        )}

        <div className='flex flex-col gap-3 sm:flex-row'>
          <button
            onClick={onClose}
            disabled={loading}
            className='w-full rounded-3xl border border-slate-700 bg-slate-950/80 px-5 py-4 text-sm font-semibold text-slate-200 transition hover:bg-slate-900 disabled:opacity-50'
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className='w-full rounded-3xl bg-gradient-to-r from-sky-500 to-violet-500 px-5 py-4 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50'
          >
            {loading ? 'Parsing...' : 'Parse & Save'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddCardModal