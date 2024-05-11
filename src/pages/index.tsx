import * as React from 'react'
import { Link, type HeadFC, type PageProps } from 'gatsby'
import Layout from 'components/layout'
import SEO from 'components/common/seo'
import { StaticImage } from 'gatsby-plugin-image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import Button from 'components/form/button'

import IconSaveMoney from 'components/icon/saveMoney'

/**
 * Page Config
 */
const breadcrumbs = [{ label: 'Home', url: '/' }]

const IndexPage: React.FC<PageProps> = () => {
  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main className='text-gray-600 text-opacity-85'>
        <section>
          <div className='relative bg-background-dark text-white'>
            <div className='absolute top-0 left-0 w-full h-full overflow-hidden opacity-50 bg-black'>
              <StaticImage
                className='absolute top-50 left-50 max-h-full opacity-100'
                src='../images/kv.jpg'
                alt='key visual'
              />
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
                              The DX Platform for small business
                            </p>
                            <h1 className='font-bold text-2xl lg:text-4xl'>
                              DX・IT化をもっと身近に
                            </h1>
                          </div>
                          <div className='grid gap-y-3'>
                            <p className='max-w-3xl mx-auto'>
                              あなたのビジネスの経営効率化・自動化・Web集客をもっとお手軽に
                            </p>
                          </div>
                          <div className='flex flex-wrap gap-6 justify-center'>
                            <Button visual='primary' size='medium'>
                              <Link to='/'>
                                <span className='mr-2'>Contact us</span>
                                <FontAwesomeIcon icon={faArrowRight} />
                              </Link>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className='relative bg-background'>
            <div className='relative mx-auto max-w-layout px-5 xl:border-x md:px-6 lg:px-12md:pb-16 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-flow-row gap-y-10'>
                  <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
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
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='relative bg-background'>
            <div className='relative mx-auto max-w-layout px-5 xl:border-x md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 items-center gap-y-10'>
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
                            Get to 100% reconciled with a granular matching
                            engine, AI-powered exception handling, and a system
                            that learns over time.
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
                </div>
              </div>
            </div>

            <div className='relative mx-auto max-w-layout px-5 xl:border-x md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 items-center gap-y-10'>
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
                            Get to 100% reconciled with a granular matching
                            engine, AI-powered exception handling, and a system
                            that learns over time.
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
                </div>
              </div>
            </div>

            <div className='relative mx-auto max-w-layout px-5 xl:border-x md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 items-center gap-y-10'>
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
                            Get to 100% reconciled with a granular matching
                            engine, AI-powered exception handling, and a system
                            that learns over time.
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
                </div>
              </div>
            </div>
          </div>

          <div className='relative bg-background'>
            <div className='relative mx-auto max-w-layout xl:border-x px-5 md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-flow-row gap-y-10'>
                  <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 gap-y-6 lg:gap-y-12'>
                    <div className='col-span-2 lg:col-span-3'>
                      <div className='relative grid max-w-2xl content-start bg-background gap-4 grid-flow-row'>
                        <IconSaveMoney width='48px' height='48px' />
                      </div>

                      <div className='grid grid-flow-row gap-y-2'>
                        <div className='grid grid-flow-row'>
                          <div className='grid grid-flow-row gap-y-2'>
                            <h2 className='font-semibold'>
                              Enterprise-Grade Security
                            </h2>
                          </div>

                          <div className='grid gap-y-3'>
                            <p className='max-w-3xl text-sm'>
                              Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC
                              II, and PCI DSS compliant.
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
                            <h2 className='font-semibold'>
                              Enterprise-Grade Security
                            </h2>
                          </div>

                          <div className='grid gap-y-3'>
                            <p className='max-w-3xl text-sm'>
                              Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC
                              II, and PCI DSS compliant.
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
                            <h2 className='font-semibold'>
                              Enterprise-Grade Security
                            </h2>
                          </div>

                          <div className='grid gap-y-3'>
                            <p className='max-w-3xl text-sm'>
                              Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC
                              II, and PCI DSS compliant.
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
                            <h2 className='font-semibold'>
                              Enterprise-Grade Security
                            </h2>
                          </div>

                          <div className='grid gap-y-3'>
                            <p className='max-w-3xl text-sm'>
                              Support for RBAC, SSO, SCIM, and SIEM. SOC I, SOC
                              II, and PCI DSS compliant.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className='relative bg-background-dark text-white'>
            <div className='relative mx-auto max-w-layout px-5 md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-flow-row gap-y-10'>
                  <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12'>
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
                  </div>

                  <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 gap-y-6 lg:gap-y-12'>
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
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className='relative bg-background'>
            <div className='relative mx-auto max-w-layout px-5 xl:border-x md:px-6 lg:px-12 pb-12 md:pb-16 lg:pb-20 pt-12 md:pt-16 lg:pt-20'>
              <div className='mx-auto max-w-content'>
                <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 items-center gap-y-10'>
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
                </div>
              </div>
            </div>
          </div>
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
