import React from 'react'
import { tv } from 'tailwind-variants'

interface Props {
  children: React.ReactNode
  bottomPadding?: boolean
  background?: 'dark' | 'light' | 'default'
}

const Content: React.FC<Props> = ({
  children,
  bottomPadding = false,
  background = 'default',
}) => {
  const wrapperVariant = tv({
    base: 'relative',
    variants: {
      background: {
        dark: 'bg-background-dark text-white border-border-dark',
        light: 'bg-background-light border-border-light',
        default: 'bg-background border-border',
      },
    },
  })
  const variant = tv({
    base: 'relative mx-auto max-w-layout px-5 md:px-6 lg:px-12 pt-12 md:pt-16 lg:pt-20',
    variants: {
      bottomPadding: {
        true: 'pb-12 md:pb-16 lg:pb-20',
      },
    },
  })
  return (
    <div className={wrapperVariant({ background })}>
      <div className={variant({ bottomPadding })}>
        <div className='mx-auto max-w-content'>
          <div className='grid grid-flow-row gap-y-10'>
            <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Content
