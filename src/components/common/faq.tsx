import React from 'react'
import Content from './content'
import Accordion from 'components/ui/accordion'

type faq = {
  question: string
  answer: string
}
interface Props {
  headline: string
  faqList: Array<faq>
  background?: 'dark' | 'light' | 'default'
}

const Faq: React.FC<Props> = ({
  headline,
  faqList,
  background = 'default',
}) => {
  return (
    <Content bottomPadding background={background}>
      <div className='col-span-2 md:col-span-4 lg:col-span-6'>
        <div className='grid grid-flow-row gap-y-8'>
          <div className='grid grid-flow-row gap-y-5'>
            <div className='grid grid-flow-row gap-y-2'>
              <p className='text-sm font-serif uppercase'>Lern more</p>
              <h2 className='text-3xl font-bold'>{headline}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className='col-span-2 md:col-span-4 lg:col-span-6'>
        <div className='grid grid-flow-row'>
          {faqList.map((faq) => (
            <Accordion label={faq.question}>
              <div className='grid grid-flow-row my-2 max-w-2xl justify-items-start gap-2'>
                <div className='grid gap-y-3'>
                  <p className='max-w-3xl'>{faq.answer}</p>
                </div>
              </div>
            </Accordion>
          ))}
        </div>
      </div>
    </Content>
  )
}

export default Faq
