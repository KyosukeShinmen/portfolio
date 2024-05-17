import { IconProp } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from 'components/form/button'
import { Link } from 'gatsby'
import React from 'react'

interface Props {
  children: React.ReactNode
  title: string
  subtitle: string
  description?: string
  flowLine?: {
    link: string
    text: string
    icon: IconProp
  }
}

const KeyVisual: React.FC<Props> = ({
  children,
  title,
  subtitle,
  description,
  flowLine,
}) => {
  return (
    <section className='relative bg-background-dark text-white'>
      <div className='absolute top-0 left-0 w-full h-full overflow-hidden opacity-50 bg-black'>
        {children}
      </div>
      <div className='relative bg-none'>
        <div className='relative mx-auto max-w-layout px-5 md:px-6 lg:px-12 pt-12 pb-12 md:pt-16 lg:pt-20 lg:pb-32'>
          <div className='mx-auto max-w-content'>
            <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
              <div className='col-span-2 md:col-span-4 lg:col-span-12'>
                <div className='grid grid-flow-row gap-y-8 justify-items-center text-center'>
                  <div className='grid grid-flow-row gap-y-5'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <p className='font-serif text-gray-400 uppercase text-xs lg:text-sm'>
                        {subtitle}
                      </p>
                      <h1 className='font-bold text-2xl lg:text-4xl'>
                        {title}
                      </h1>
                    </div>

                    <div className='grid gap-y-3'>
                      <p className='max-w-3xl mx-auto'>{description}</p>
                    </div>
                  </div>
                  {flowLine && (
                    <div className='flex justify-center'>
                      <Button>
                        <Link to={flowLine.link}>
                          <span className='mr-2'>{flowLine.text}</span>
                          <FontAwesomeIcon icon={flowLine.icon} />
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default KeyVisual
