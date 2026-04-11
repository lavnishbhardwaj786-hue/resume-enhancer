import { Draggable } from '@hello-pangea/dnd'
import { Card } from '../types'

interface Props {
  card: Card
  index: number
  onClick: (card: Card) => void
}

function CardItem({ card, index, onClick }: Props) {
  return (
    <Draggable draggableId={card._id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onClick(card)}
          className='relative overflow-hidden rounded-[1.5rem] md:rounded-[1.75rem] border border-slate-700 bg-slate-950/95 shadow-[0_24px_64px_rgba(15,23,42,0.4)] mb-4 cursor-pointer transition-transform duration-200 hover:-translate-y-1'
        >
          <div className='absolute inset-x-0 -top-6 h-16 bg-gradient-to-r from-sky-500/20 via-slate-900/0 to-violet-500/20 skew-y-3' />
          <div className='relative p-4 md:p-5'>
            <h3 className='font-semibold text-slate-100 truncate text-sm md:text-base'>
              {card.company || 'Unknown Company'}
            </h3>
            <p className='text-xs md:text-sm text-slate-400 truncate mb-3'>
              {card.role || 'Unknown Role'}
            </p>

            {card.requiredSkills.length > 0 && (
              <div className='flex flex-wrap gap-2 mb-3'>
                {card.requiredSkills.slice(0, 3).map((skill, i) => (
                  <span
                    key={i}
                    className='rounded-full border border-slate-700 bg-slate-950/80 px-2.5 py-1 text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-sky-100'
                  >
                    {skill}
                  </span>
                ))}
                {card.requiredSkills.length > 3 && (
                  <span className='text-[10px] md:text-[11px] text-slate-500'>
                    +{card.requiredSkills.length - 3} more
                  </span>
                )}
              </div>
            )}

            <div className='flex justify-between items-center text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-slate-500'>
              <span>{card.status}</span>
              <span>{new Date(card.dateApplied).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default CardItem
