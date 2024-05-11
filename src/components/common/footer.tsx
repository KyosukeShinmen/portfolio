import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Button from 'components/form/button'
import SocialInstagram from 'components/icon/socialInstagram'
import SocialLinkedIn from 'components/icon/socialLinkedIn'
import SocialYoutube from 'components/icon/socialYoutube'
import { Link } from 'gatsby'
import React from 'react'
import { menuList } from 'setting-value'

const Footer: React.FC = () => {
  return (
    <footer className='relative bg-background-dark text-gray-400'>
      <div className='relative mx-auto max-w-layout px-5 md:px-6 lg:px-12 pt-12 md:pt-16 lg:pt-20'>
        <div className='mx-auto max-w-content'>
          <div className='grid grid-flow-row gap-10 pb-10'>
            <div className='flex w-full flex-col items-start gap-6 md:flex-row md:items-center'>
              <div className='flex w-full flex-col gap-4 md:flex-row md:gap-5 lg:items-center'>
                <div className='grid grid-flow-row w-full md:items-center'>
                  <h3 className='font-semibold text-white'>Text</h3>
                  <div className='grid gap-y-3'>
                    <p className='max-w-3xl'>
                      Discover product features and get primers on the payments
                      industry.
                    </p>
                  </div>
                </div>
              </div>
              <Button visual='primary' size='medium'>
                <Link to='#'>
                  <span className='mr-2'>Check</span>
                  <FontAwesomeIcon icon={faArrowRight} />
                </Link>
              </Button>
            </div>

            {/* <div className='grid grid-cols-2 gap-x-6 md:grid-cols-4 lg:grid-cols-12 lg:gap-x-12 gap-y-10'>
              <div className='col-span-1 lg:col-span-3'>
                <div className='grid grid-flow-row gap-2'>
                  <ul className='grid grid-cols-2 justify-items-start gap-x-6 gap-y-2 lg:gap-x-12'>
                    {menuList.map((menu) => (
                      <li className='flex-row items-center group transition-colors duration-150 ease-in-out gap-2 hover:text-primary col-span-2'>
                        <Link to={menu.url}>{menu.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div> */}

            <div className='grid grid-flow-col gap-3 border-t border-color-border pt-6 md:gap-4 lg:flex lg:items-center'>
              <div className='col-start-1 col-end-3 row-start-3 row-end-4 mt-1 md:col-start-2 md:row-start-2 md:mt-0 md:justify-self-end lg:ml-auto lg:mr-2.5'>
                <div className='grid grid-flow-row justify-items-start gap-4 md:grid-flow-col md:items-center md:justify-end'>
                  <p>©️ Kyosuke Shimmen</p>
                </div>
              </div>
              <div className='col-start-2 col-end-3 row-start-1 row-end-2 justify-self-end'>
                <ul className='flex items-center gap-5'>
                  <li className='flex-row items-center group transition-colors duration-150 ease-in-out gap-2 flex whitespace-nowrap'>
                    <Link to='#'>
                      <SocialInstagram
                        width='1.5em'
                        height='1.5em'
                        color='#ffffff'
                      />
                    </Link>
                  </li>
                  <li className='flex-row items-center group transition-colors duration-150 ease-in-out gap-2 flex whitespace-nowrap'>
                    <Link to='#'>
                      <SocialLinkedIn
                        width='1.5em'
                        height='1.5em'
                        color='#ffffff'
                      />
                    </Link>
                  </li>
                  <li className='flex-row items-center group transition-colors duration-150 ease-in-out gap-2 flex whitespace-nowrap'>
                    <Link to='#'>
                      <SocialYoutube
                        width='1.5em'
                        height='1.5em'
                        color='#ffffff'
                      />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
