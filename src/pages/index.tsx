import * as React from 'react'
import { Link, type HeadFC, type PageProps } from 'gatsby'
import Layout from 'components/layout'
import SEO from 'components/common/Seo'
import { StaticImage } from 'gatsby-plugin-image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Button from 'components/form/Button'

import IconSaveMoney from 'components/icon/SaveMoney'
import KeyVisual from 'components/common/KeyVisual'
import Content from 'components/common/Content'

/**
 * Page Config
 */
const breadcrumbs = [{ label: 'Home', url: '/' }]

const IndexPage: React.FC<PageProps> = () => {
  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main className='text-gray-600 text-opacity-85'>
        <section>
          <KeyVisual
            title='TOP Page Title'
            subtitle='subtitle'
            description='It became clear to me very quickly that Modern Treasury is more than just a technology service'
            flowLine={{
              link: '#',
              text: 'Talk to us',
              icon: faArrowRight,
            }}
          >
            <StaticImage
              src='../images/kv.jpg'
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
                      our service
                    </p>
                    <h2 className='text-4xl text-bold mb-4'>
                      Semi-oudered Web application
                    </h2>
                  </div>
                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl'>
                      モダンで高機能なWebアプリケーションを低価格で
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content>
            <div className='col-span-2 md:grid-cols-4 lg:col-span-6'>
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
            <div className='col-span-2 lg:col-span-6'>
              <div className='grid grid-flow-row gap-y-8'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase text-sm'>
                      FOR EXAMPLE
                    </p>
                    <h2 className='font-bold text-xl'>
                      Low Price High Performance
                    </h2>
                  </div>
                  <div className='grid gap-y-3 text-color-default-text text-text-l'>
                    <p>
                      Get to 100% reconciled with a granular matching engine,
                      AI-powered exception handling, and a system that learns
                      over time.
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
            <div className='col-span-2 lg:col-span-6 lg:order-1'>
              <div className='grid grid-flow-row gap-y-8'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase text-sm'>
                      FOR EXAMPLE
                    </p>
                    <h2 className='font-bold text-xl'>
                      Low Price High Performance
                    </h2>
                  </div>
                  <div className='grid gap-y-3 text-color-default-text text-text-l'>
                    <p>
                      Get to 100% reconciled with a granular matching engine,
                      AI-powered exception handling, and a system that learns
                      over time.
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
                <IconSaveMoney width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>Enterprise-Grade Security</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC II, and
                      PCI DSS compliant.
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
                    <h2 className='font-semibold'>Enterprise-Grade Security</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC II, and
                      PCI DSS compliant.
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
                    <h2 className='font-semibold'>Enterprise-Grade Security</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC II, and
                      PCI DSS compliant.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-2 lg:col-span-3'>
              <div className='relative grid max-w-2xl content-start bg-color-background gap-4 grid-flow-row'>
                <IconSaveMoney width='48px' height='48px' />
              </div>

              <div className='grid grid-flow-row gap-y-2'>
                <div className='grid grid-flow-row'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <h2 className='font-semibold'>Enterprise-Grade Security</h2>
                  </div>

                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl text-sm'>
                      Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC II, and
                      PCI DSS compliant.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Content>
        </section>

        <section>
          <Content background='dark'>
            <div className='col-span-12'>
              <div className='grid grid-flow-row gap-y-8 justify-items-center text-center'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase'>
                      Our products
                    </p>
                    <h2 className='text-4xl text-bold mb-4'>
                      Implementation results
                    </h2>
                  </div>
                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl opacity-50'></p>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content bottomPadding background='dark'>
            <div className='col-span-2 mb-8 lg:col-span-4'>
              <div className='relative grid max-w-2xl grid-flow-row content-start gap-y-8'>
                <StaticImage
                  src='../images/dummy.png'
                  alt=''
                  className='grid grid-flow-row gap-4'
                />
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-4'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <h2 className='text-lg font-medium'>Sample</h2>
                    </div>
                  </div>

                  <div className='flex flex-wrap gap-6'>
                    <Button>
                      <Link to='/'>
                        <span className='mr-2'>Lern more</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-span-2 mb-8 lg:col-span-4'>
              <div className='relative grid max-w-2xl grid-flow-row content-start gap-y-8'>
                <StaticImage
                  src='../images/dummy.png'
                  alt=''
                  className='grid grid-flow-row gap-4'
                />
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-4'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <h2 className='text-lg font-medium'>Sample</h2>
                    </div>
                  </div>

                  <div className='flex flex-wrap gap-6'>
                    <Button>
                      <Link to='/'>
                        <span className='mr-2'>Lern more</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className='col-span-2 lg:col-span-4'>
              <div className='relative grid max-w-2xl grid-flow-row content-start gap-y-8'>
                <StaticImage
                  src='../images/dummy.png'
                  alt=''
                  className='grid grid-flow-row gap-4'
                />
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-4'>
                    <div className='grid grid-flow-row gap-y-2'>
                      <h2 className='text-lg font-medium'>Sample</h2>
                    </div>
                  </div>

                  <div className='flex flex-wrap gap-6'>
                    <Button>
                      <Link to='/'>
                        <span className='mr-2'>Lern more</span>
                        <FontAwesomeIcon icon={faArrowRight} />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Content>
        </section>

        <section>
          <Content bottomPadding>
            <div className='col-span-2 md:grid-cols-4 lg:col-span-6'>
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

            <div className='col-span-2 lg:col-span-6 grid items-center'>
              <div className='grid grid-flow-row gap-y-8'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='font-serif text-gray-400 uppercase text-sm'>
                      Contact us
                    </p>
                    <h2 className='font-bold text-xl'>
                      ぜひ一度お問合せください！
                    </h2>
                  </div>
                </div>

                <div className='flex flex-wrap gap-6'>
                  <Button visual='primary' size='medium'>
                    <Link to='/'>
                      <span className='mr-2'>お問合せはこちら</span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </Content>
        </section>
      </main>
    </Layout>
  )
}

export default IndexPage

export const Head: HeadFC = () => {
  return (
    <SEO
      title='Home'
      description='TOPページです'
      breadcrumbs={breadcrumbs}
      structuredData={[]}
    />
  )
}
