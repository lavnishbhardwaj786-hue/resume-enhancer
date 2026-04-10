import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DragDropContext, DropResult } from '@hello-pangea/dnd'
import { getAllCards, updateCardStatus } from '../services/api'
import { Card, Status } from '../types'
import Column from '../components/Column'
import AddCardModal from '../components/AddCardModal'
import CardDetailModal from '../components/CardDetailModal'

const STATUSES: Status[] = ['Applied', 'Phone Screen', 'Interview', 'Offer', 'Rejected']

function Board() {
  const navigate = useNavigate()
  const [cards, setCards] = useState<Card[]>([])
  const [filteredCards, setFilteredCards] = useState<Card[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedCard, setSelectedCard] = useState<Card | null>(null)

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    fetchCards()
  }, [])

  const fetchCards = async () => {
    try {
      setLoading(true)
      const res = await getAllCards()
      setCards(res.data)
      setFilteredCards(res.data)
    } catch (err: unknown) {
      console.error('Failed to fetch cards')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const term = searchQuery.trim().toLowerCase()
    if (!term) {
      setFilteredCards(cards)
      return
    }

    setFilteredCards(
      cards.filter(card => {
        const fields = [
          card.company,
          card.role,
          card.location,
          card.seniority,
          card.notes,
          card.jdText,
          card.salaryRange
        ]
        return fields.some(value => value?.toLowerCase().includes(term))
      })
    )
  }, [cards, searchQuery])

  const handleDragEnd = async (result: DropResult) => {
    const { destination, source, draggableId } = result

    // Dropped outside or same place
    if (!destination) return
    if (destination.droppableId === source.droppableId) return

    const newStatus = destination.droppableId as Status

    // Optimistic update — update UI first
    setCards(prev =>
      prev.map(card =>
        card._id === draggableId ? { ...card, status: newStatus } : card
      )
    )

    // Then update in backend
    try {
      await updateCardStatus(draggableId, newStatus)
    } catch (err: unknown) {
      console.error('Failed to update status')
      // Revert if failed
      fetchCards()
    }
  }

  const handleCardCreated = (card: Card) => {
    setCards(prev => [card, ...prev])
  }

  const handleCardDeleted = (id: string) => {
    setCards(prev => prev.filter(card => card._id !== id))
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const getCardsByStatus = (status: Status) =>
    filteredCards.filter(card => card.status === status)

  return (
    <div className='min-h-screen bg-slate-950 text-slate-100 pb-10'>
      <div className='relative overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-900/80 p-6 shadow-[0_30px_90px_rgba(15,23,42,0.6)] mx-4 mt-6 lg:mx-10'>
        <div className='absolute -top-10 -right-10 h-44 w-44 rounded-full bg-sky-500/20 blur-3xl' />
        <div className='absolute -bottom-12 left-8 h-60 w-60 rounded-full bg-violet-500/15 blur-3xl' />
        <div className='relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between'>
          <div>
            <p className='uppercase tracking-[0.35em] text-xs text-sky-300/70 mb-2'>Resume AI tracker</p>
            <h1 className='text-4xl font-semibold tracking-tight'>Your application pipeline</h1>
            <p className='mt-3 max-w-2xl text-slate-300'>A slick skewed workspace for every role you apply to. Drag cards across stages with confidence.</p>
          </div>

          <div className='flex flex-col gap-3 sm:flex-row sm:items-center'>
            <div className='rounded-[2rem] border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-slate-300 shadow-[0_20px_50px_rgba(15,23,42,0.25)]'>
              {cards.length} applications tracked
            </div>
            <div className='flex gap-3'>
              <button
                onClick={() => setShowAddModal(true)}
                className='button-surface rounded-[2rem] px-5 py-3 text-sm font-semibold text-sky-100 transition hover:bg-sky-500/20'
              >
                + Add application
              </button>
              <button
                onClick={handleLogout}
                className='rounded-[2rem] border border-slate-700 bg-slate-950/90 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800'
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className='mx-4 mt-6 rounded-[2rem] border border-slate-700 bg-slate-900/85 px-6 py-5 shadow-[0_30px_90px_rgba(15,23,42,0.4)] lg:mx-10'>
        <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
          <div>
            <p className='text-sm text-slate-400'>Search across your job cards instantly.</p>
            <h2 className='text-2xl font-semibold text-slate-100'>Find the role you need right now</h2>
          </div>
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder='Search company, title, notes or JD text…'
            className='w-full rounded-[1.75rem] border border-slate-700 bg-slate-950/90 px-5 py-4 text-slate-100 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 md:w-80'
          />
        </div>
      </div>

      <div className='px-4 pt-8 lg:px-10'>
        {loading ? (
          <div className='flex items-center justify-center h-[28rem]'>
            <p className='text-slate-400'>Loading your applications...</p>
          </div>
        ) : filteredCards.length === 0 ? (
          <div className='flex min-h-[24rem] flex-col items-center justify-center rounded-[2rem] border border-slate-700 bg-slate-900/80 p-10 text-center text-slate-300 shadow-[0_30px_90px_rgba(15,23,42,0.2)]'>
            <p className='text-2xl font-semibold text-slate-100'>No matches yet</p>
            <p className='mt-3 max-w-xl text-sm text-slate-400'>Try a different keyword or clear the search to see all your tracked applications.</p>
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className='flex gap-4 overflow-x-auto pb-4 pr-2'>
              {STATUSES.map(status => (
                <Column
                  key={status}
                  status={status}
                  cards={getCardsByStatus(status)}
                  onCardClick={setSelectedCard}
                />
              ))}
            </div>
          </DragDropContext>
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddCardModal
          onClose={() => setShowAddModal(false)}
          onCardCreated={handleCardCreated}
        />
      )}

      {selectedCard && (
        <CardDetailModal
          card={selectedCard}
          onClose={() => setSelectedCard(null)}
          onDeleted={handleCardDeleted}
        />
      )}

    </div>
  )
}

export default Board