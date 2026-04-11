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
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onClick(card)}
          className={`relative overflow-hidden rounded-[1.5rem] border border-slate-700/60 bg-slate-900/90 shadow-lg cursor-pointer transition-all duration-200 hover:border-sky-500/40 hover:shadow-sky-500/10 ${
            snapshot.isDragging ? 'scale-105 rotate-2 shadow-2xl border-sky-500/60 z-50' : 'hover:-translate-y-1'
          }`}
        >
          {/* Decorative Gradient Strip */}
          <div className='absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-sky-500 to-violet-500 opacity-60' />
          
          <div className='p-4 pl-5'>
            <div className='flex justify-between items-start mb-1'>
              <h3 className='font-bold text-slate-100 truncate text-sm md:text-base'>
                {card.company || 'Unknown Company'}
              </h3>
              <span className='text-[10px] text-slate-500 font-medium'>
                {new Date(card.dateApplied).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
            </div>
            
            <p className='text-xs md:text-sm text-slate-400 truncate mb-3 font-medium'>
              {card.role || 'Unknown Role'}
            </p>

            {card.requiredSkills.length > 0 && (
              <div className='flex flex-wrap gap-1.5 mb-3'>
                {card.requiredSkills.slice(0, 2).map((skill, i) => (
                  <span
                    key={i}
                    className='rounded-md border border-slate-700/50 bg-slate-800/50 px-2 py-0.5 text-[10px] font-semibold text-sky-300/90'
                  >
                    {skill}
                  </span>
                ))}
                {card.requiredSkills.length > 2 && (
                  <span className='text-[10px] text-slate-500 font-bold self-center'>
                    +{card.requiredSkills.length - 2}
                  </span>
                )}
              </div>
            )}

            <div className='flex items-center gap-2'>
              <div className='h-1 flex-1 bg-slate-800 rounded-full overflow-hidden'>
                <div 
                  className='h-full bg-gradient-to-r from-sky-500 to-violet-500' 
                  style={{ width: card.status === 'Offer' ? '100%' : card.status === 'Rejected' ? '100%' : '40%' }}
                />
              </div>
              <span className='text-[9px] uppercase tracking-widest font-black text-slate-500'>
                {card.status}
              </span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  )
}

export default CardItem
