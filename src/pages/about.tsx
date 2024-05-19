import Content from 'components/common/content'
import Faq from 'components/common/faq'
import KeyVisual from 'components/common/keyVisual'
import SEO from 'components/common/seo'
import Layout from 'components/layout'
import { HeadFC, Link, PageProps } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import * as React from 'react'
import { createFaqStructureData } from 'utils'

const breadcrumbs = [
  { label: 'Home', url: '/' },
  { label: 'About us', url: '/about/' },
]

const faqList = [
  { question: 'Do you have a pen?', answer: 'Yes, I do.' },
  { question: 'What is the weather now?', answer: 'It is rainy' },
]

const AboutPage: React.FC<PageProps> = () => {
  const companyDetailList = [
    { key: '商号', value: 'Test株式会社' },
    { key: '創業', value: '1192年11月12日' },
    { key: '設立', value: '1582年5月12日' },
    { key: '資本金', value: '20兆円' },
    { key: '本社所在地', value: '〒112-0004 東京都文京区後楽１丁目３−６１' },
    { key: '代表者', value: 'Michael J. Fox' },
    { key: '従業員数', value: '1550名' },
  ]

  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main className='text-gray-600 text-opacity-85'>
        {/* key visual */}
        <section>
          <KeyVisual title='会社概要' subtitle='About us'>
            <StaticImage
              src='../images/company.jpg'
              alt='key visual'
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </KeyVisual>
        </section>

        {/* message */}
        <section>
          <Content>
            <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
              <div className='col-span-2 md:col-span-4 lg:col-span-7'>
                <div className='grid grid-flow-row gap-y-8'>
                  <div className='grid grid-flow-row gap-y-5'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <p className='text-sm font-serif uppercase'>
                        Our thoughts
                      </p>
                      <h2 className='text-3xl font-bold'>私たちの思い</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content>
            <div className='col-span-2 pt-10 md:col-span-4 lg:col-span-4 lg:border-t lg:border-color-border lg:pt-12'>
              <div className='grid grid-flow-row gap-y-2'>
                <h2 className='text-3xl font-bold'>Modernizing</h2>
              </div>
            </div>

            <div className='col-span-2 md:col-span-4 lg:col-span-8 lg:border-t lg:border-color-border lg:pt-12'>
              <div className='grid gap-y-3'>
                <p className='max-w-3xl'>
                  Dimitri Dadiomov, Matt Marcus, and Sam Aarons met at Kiavi,
                  formerly LendingHome, where they were responsible for building
                  and scaling Kiavi's payment operations platform. There, they
                  recognized the massive need for modern, scalable payments
                  infrastructure. This offering would serve thousands of
                  companies whose dated payment systems limited their ability to
                  support and connect with users, clients, and employees.
                </p>
              </div>
            </div>
          </Content>

          <Content bottomPadding>
            <div className='col-span-2 pt-10 md:col-span-4 lg:col-span-4 lg:border-t lg:border-color-border lg:pt-12'>
              <div className='grid grid-flow-row gap-y-2'>
                <h2 className='text-3xl font-bold'>Modernizing</h2>
              </div>
            </div>

            <div className='col-span-2 md:col-span-4 lg:col-span-8 lg:border-t lg:border-color-border lg:pt-12'>
              <div className='grid gap-y-3 text-color-default-text text-post-paragraph'>
                <p className='max-w-3xl'>
                  Dimitri Dadiomov, Matt Marcus, and Sam Aarons met at Kiavi,
                  formerly LendingHome, where they were responsible for building
                  and scaling Kiavi's payment operations platform. There, they
                  recognized the massive need for modern, scalable payments
                  infrastructure. This offering would serve thousands of
                  companies whose dated payment systems limited their ability to
                  support and connect with users, clients, and employees.
                </p>
              </div>
            </div>
          </Content>
        </section>

        {/* company details */}
        <section>
          <Content>
            <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
              <div className='col-span-2 md:col-span-4 lg:col-span-7'>
                <div className='grid grid-flow-row gap-y-8'>
                  <div className='grid grid-flow-row gap-y-5'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <p className='text-sm font-serif uppercase'>
                        Company details
                      </p>
                      <h2 className='text-3xl font-bold'>会社概要</h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content bottomPadding>
            <div className='col-span-2 md:col-span-4 lg:col-span-12'>
              <table className='w-full border-t'>
                <tbody>
                  {companyDetailList.map(({ key, value }, index) => (
                    <tr className='border-b' key={index}>
                      <th className='bg-background-light text-left py-4 px-6'>
                        {key}
                      </th>
                      <td className='px-6'>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Content>
        </section>

        <section>
          <Faq headline='よくある質問' faqList={faqList} background='light' />
        </section>
      </main>
    </Layout>
  )
}

export default AboutPage

export const Head: HeadFC = () => {
  const structuredData = []
  structuredData.push(createFaqStructureData(faqList))
  return (
    <SEO
      title='About us'
      description='このページは、会社概要です。'
      breadcrumbs={breadcrumbs}
      structuredData={structuredData}
    />
  )
}
