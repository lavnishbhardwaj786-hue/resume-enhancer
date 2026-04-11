import { Droppable } from '@hello-pangea/dnd'
import { Card, Status } from '../types'
import CardItem from './CardItem'

interface Props {
  status: Status
  cards: Card[]
  onCardClick: (card: Card) => void
}

const statusColors: Record<Status, string> = {
  'Applied': 'bg-sky-400/80',
  'Phone Screen': 'bg-amber-400/80',
  'Interview': 'bg-violet-400/80',
  'Offer': 'bg-emerald-400/80',
  'Rejected': 'bg-rose-400/80'
}

function Column({ status, cards, onCardClick }: Props) {
  return (
    <div className='skew-panel overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem] border border-slate-700 bg-slate-900/85 shadow-[0_24px_60px_rgba(15,23,42,0.35)] w-[85vw] sm:w-72 shrink-0'>
      <div className='content-reset p-4 md:p-5'>
        <div className='flex items-center gap-2 mb-4'>
          <span className={`w-2.5 h-2.5 rounded-full ${statusColors[status]}`} />
          <h2 className='font-semibold text-sm md:text-base text-slate-100'>{status}</h2>
          <span className='ml-auto rounded-full bg-slate-800 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-slate-400'>
            {cards.length}
          </span>
        </div>

        <Droppable droppableId={status}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`min-h-[10rem] md:min-h-32 rounded-[1.25rem] md:rounded-[1.5rem] border border-slate-700/60 p-2 transition-colors ${
                snapshot.isDraggingOver ? 'bg-slate-800/90' : 'bg-slate-950/80'
              }`}
            >
              {cards.length === 0 && !snapshot.isDraggingOver && (
                <div className='flex flex-col items-center justify-center py-8 px-4'>
                  <p className='text-center text-slate-500 text-xs md:text-sm'>
                    No applications yet
                  </p>
                </div>
              )}

              <div className='flex flex-col gap-3'>
                {cards.map((card, index) => (
                  <CardItem
                    key={card._id}
                    card={card}
                    index={index}
                    onClick={onCardClick}
                  />
                ))}
              </div>

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </div>
    </div>
  )
}

export default Column
