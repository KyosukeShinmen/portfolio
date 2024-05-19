import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Content from 'components/common/content'
import KeyVisual from 'components/common/keyVisual'
import SEO from 'components/common/seo'
import Button from 'components/form/button'
import IconConnect from 'components/icon/connect'
import IconListCheck from 'components/icon/listCheck'
import IconSaveMoney from 'components/icon/saveMoney'
import IconSetting from 'components/icon/setting'
import Layout from 'components/layout'
import { HeadFC, Link, PageProps } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import React from 'react'
import { createFaqStructureData } from 'utils'

const breadcrumbs = [
  { label: 'Home', url: '/' },
  { label: 'About us', url: '/about/' },
]

const faqList = [
  { question: 'Do you have a pen?', answer: 'Yes, I do.' },
  { question: 'What is the weather now?', answer: 'It is rainy' },
]

const ServicePage: React.FC<PageProps> = () => {
  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main className='text-gray-600 text-opacity-85'>
        <section>
          <KeyVisual title='サービス内容' subtitle='Services'>
            <StaticImage
              src='../images/service.jpg'
              alt='key visual'
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </KeyVisual>
        </section>

        <section>
          <Content>
            <div className='col-span-12'>
              <div className='grid grid-flow-row gap-y-8 justify-items-center text-center'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase'>
                      Semi-ordered
                    </p>
                    <h2 className='text-4xl text-bold mb-4'>セミオーダー</h2>
                  </div>
                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl'>
                      費用を抑えながら高機能なホームページを作成したいとお考えの方におすすめのプランです。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content>
            <div className='col-span-2 md:grid-cols-4 lg:col-span-6 lg:order-2'>
              <div className='grid grid-flow-row w-full gap-4 overflow-hidden'>
                <div className='w-full overflow-hidden max-h-80'>
                  <div className='relative h-full w-full object-cover flex justify-center items-center'>
                    <StaticImage
                      className='w-full'
                      src='../images/dummy.png'
                      alt=''
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='col-span-2 lg:col-span-6 grid items-center lg:order-1'>
              <div className='grid grid-flow-row gap-y-8'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase text-sm'>
                      High Speed and High Performance
                    </p>
                    <h2 className='font-bold text-xl'>
                      高機能なホームページを素早く提供します
                    </h2>
                  </div>
                  <div className='grid gap-y-3'>
                    <p>
                      テンプレートから必要な箇所だけを修正することで、低コストでのページ製作を実現しています。
                    </p>
                  </div>
                </div>

                <div className='flex flex-wrap gap-6'>
                  <Button visual='primary' size='medium'>
                    <Link to='/'>
                      <span className='mr-2'>Check Details</span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Content>

          <Content bottomPadding>
            <div className='col-span-2 lg:col-span-3'>
              <div className='relative grid max-w-2xl content-start bg-background gap-4 grid-flow-row'>
                <IconListCheck width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>SEO対策済</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      構造化データや画像遅延読み込みなど、SEO対策がされた状態のテンプレートだから、即座に効果を最大化できます。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-2 lg:col-span-3'>
              <div className='relative grid max-w-2xl content-start bg-background gap-4 grid-flow-row'>
                <IconConnect width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>外部サービスとの連携支援</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      WordPressのようなブログサービスとの連携も可能な限り支援させていただきます。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-2 lg:col-span-3'>
              <div className='relative grid max-w-2xl content-start bg-background gap-4 grid-flow-row'>
                <IconSaveMoney width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>最適なランニングコスト</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      あなたのビジネスに必要な機能を必要なときに開発するので、他サービスに見られるような月額料金は一切発生しません。
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-2 lg:col-span-3'>
              <div className='relative grid max-w-2xl content-start bg-color-background gap-4 grid-flow-row'>
                <IconSetting width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>アフターサポートも充実</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      今後もテンプレートのの機能追加は実施してまいりますので、機能追加ののご提案や追加のご要望についても可能な限りご対応させていただきます。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Content>
        </section>
      </main>
    </Layout>
  )
}

export default ServicePage

export const Head: HeadFC = () => {
  const structuredData = []
  structuredData.push(createFaqStructureData(faqList))
  return (
    <SEO
      title='Service'
      description='サービス内容に関するページです。'
      breadcrumbs={breadcrumbs}
      structuredData={structuredData}
    />
  )
}
