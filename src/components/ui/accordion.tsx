import { faMinusCircle, faPlusCircle } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { tv } from 'tailwind-variants'

interface Props {
  label: string
  children: React.ReactNode
}

const Accordion: React.FC<Props> = ({ label, children }) => {
  const [isOpen, setOpen] = useState<Boolean>(false)

  const parentVariant = tv({
    base: 'grid grid-flow-row border-b border-border py-4 overflow-hidden',
  })

  const variant = tv({
    base: 'w-full overflow-hidden pr-12',
    variants: {
      isOpen: {
        true: 'animate-slide-bottom',
        false: 'animate-slide-out-top duration-75',
      },
    },
  })

  return (
    <div className='grid grid-flow-row border-b border-border py-4 overflow-hidden'>
      <button
        type='button'
        className='flex-row items-center group transition-colors duration-150 ease-in-out gap-2 flex w-full justify-between outline-none'
        onClick={() => setOpen(!isOpen)}
      >
        <div className='flex items-center gap-1'>
          <p className='text-left font-semibold'>{label}</p>
        </div>
        <FontAwesomeIcon icon={isOpen ? faMinusCircle : faPlusCircle} />
      </button>

      <div className={variant({ isOpen: !!isOpen })}>{children}</div>
    </div>
  )
}

export default Accordion
