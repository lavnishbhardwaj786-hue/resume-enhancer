import { Droppable } from '@hello-pangea/dnd'
import { Card, Status } from '../types'
import CardItem from './CardItem'

interface Props {
  status: Status
  cards: Card[]
  onCardClick: (card: Card) => void
}

const statusConfig: Record<Status, { color: string; bg: string; border: string; icon: string }> = {
  'Applied': { 
    color: 'text-sky-400', 
    bg: 'bg-sky-500/10', 
    border: 'border-sky-500/20',
    icon: '📝'
  },
  'Phone Screen': { 
    color: 'text-amber-400', 
    bg: 'bg-amber-500/10', 
    border: 'border-amber-500/20',
    icon: '📞'
  },
  'Interview': { 
    color: 'text-violet-400', 
    bg: 'bg-violet-500/10', 
    border: 'border-violet-500/20',
    icon: '🤝'
  },
  'Offer': { 
    color: 'text-emerald-400', 
    bg: 'bg-emerald-500/10', 
    border: 'border-emerald-500/20',
    icon: '🎉'
  },
  'Rejected': { 
    color: 'text-rose-400', 
    bg: 'bg-rose-500/10', 
    border: 'border-rose-500/20',
    icon: '❌'
  }
}

function Column({ status, cards, onCardClick }: Props) {
  const config = statusConfig[status];

  return (
    <div className={`skew-panel overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem] border ${config.border} ${config.bg} shadow-[0_24px_60px_rgba(15,23,42,0.35)] w-[85vw] sm:w-72 shrink-0 transition-all duration-300`}>
      <div className='content-reset p-4 md:p-5'>
        <div className='flex items-center gap-3 mb-5'>
          <span className='text-lg'>{config.icon}</span>
          <h2 className={`font-bold text-sm md:text-base uppercase tracking-wider ${config.color}`}>{status}</h2>
          <span className={`ml-auto rounded-full ${config.bg} border ${config.border} px-2.5 py-0.5 text-[10px] font-bold text-slate-300`}>
            {cards.length}
          </span>
        </div>

        <Droppable droppableId={status}>
          {(provided, snapshot) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className={`min-h-[12rem] md:min-h-32 rounded-[1.25rem] md:rounded-[1.5rem] border border-slate-700/40 p-2 transition-all duration-200 ${
                snapshot.isDraggingOver ? 'bg-slate-800/60 scale-[1.02]' : 'bg-slate-950/40'
              }`}
            >
              {cards.length === 0 && !snapshot.isDraggingOver && (
                <div className='flex flex-col items-center justify-center py-10 px-4 opacity-40'>
                  <span className='text-2xl mb-2'>📭</span>
                  <p className='text-center text-slate-400 text-xs md:text-sm italic'>
                    Empty stage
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
