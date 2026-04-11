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
    <div className='fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-3 md:p-6'>
      <div className='form-glass w-full max-w-2xl rounded-[1.5rem] md:rounded-[2rem] border border-slate-700 p-5 md:p-8 shadow-[0_40px_100px_rgba(15,23,42,0.4)] max-h-[95vh] overflow-y-auto'>
        <div className='mb-6 flex items-center justify-between gap-4'>
          <div>
            <p className='text-[10px] md:text-xs uppercase tracking-[0.2em] text-sky-200/70'>New application</p>
            <h2 className='text-2xl md:text-3xl font-semibold text-slate-100'>Parse your JD</h2>
          </div>
          <button
            onClick={onClose}
            className='rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2 text-xs md:text-sm text-slate-300 transition hover:bg-slate-900'
          >
            ✕
          </button>
        </div>

        {error && (
          <div className='bg-rose-500/10 border border-rose-500/20 rounded-xl p-3 mb-4'>
            <p className='text-rose-300 text-xs md:text-sm'>{error}</p>
          </div>
        )}

        <div className='space-y-4'>
          <div>
            <label className='block text-xs text-slate-400 mb-2 ml-1'>Job Description (Required)</label>
            <textarea
              placeholder='Paste job description here...'
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              rows={6}
              className='w-full rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 resize-none'
            />
          </div>

          <div className='grid gap-4 md:grid-cols-2'>
            <div>
              <label className='block text-xs text-slate-400 mb-2 ml-1'>JD Link</label>
              <input
                type='text'
                placeholder='https://...'
                value={jdLink}
                onChange={(e) => setJdLink(e.target.value)}
                className='w-full rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20'
              />
            </div>
            <div>
              <label className='block text-xs text-slate-400 mb-2 ml-1'>Salary Range</label>
              <input
                type='text'
                placeholder='e.g. $100k - $120k'
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                className='w-full rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20'
              />
            </div>
          </div>

          <div>
            <label className='block text-xs text-slate-400 mb-2 ml-1'>Notes</label>
            <textarea
              placeholder='Any extra details...'
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className='w-full rounded-2xl md:rounded-3xl border border-slate-700 bg-slate-950/90 p-4 text-sm text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 resize-none'
            />
          </div>
        </div>

        {loading && (
          <div className='flex items-center justify-center gap-3 my-4'>
            <div className='h-4 w-4 animate-spin rounded-full border-2 border-sky-500 border-t-transparent' />
            <p className='text-sky-300 text-xs md:text-sm'>
              AI is parsing your JD, please wait...
            </p>
          </div>
        )}

        <div className='flex flex-col gap-3 sm:flex-row mt-6'>
          <button
            onClick={onClose}
            disabled={loading}
            className='w-full rounded-full border border-slate-700 bg-slate-950/80 px-5 py-4 text-sm font-semibold text-slate-200 transition hover:bg-slate-900 disabled:opacity-50'
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className='w-full rounded-full bg-gradient-to-r from-sky-500 to-violet-500 px-5 py-4 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-50 shadow-lg shadow-sky-500/20'
          >
            {loading ? 'Parsing...' : 'Parse & Save'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddCardModal
