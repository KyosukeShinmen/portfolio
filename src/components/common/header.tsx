import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons'
import { tv } from 'tailwind-variants'
import { menuList } from 'setting-value'
import { Link } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'

type MenuOpenStatus = 'default' | 'open' | 'close'

const Header: React.FC = () => {
  const [isOpen, setOpen] = useState<MenuOpenStatus>('default')
  const mobileMenuVatriant = tv({
    base: 'fixed z-50 right-0 top-0 flex flex-col items-start overflow-y-auto text-slate-900 translate-x-0 bg-gray-50 h-screen w-[66%] translate-x-full',
    variants: {
      isOpen: {
        default: '',
        open: 'animate-slide-left',
        close: 'animate-slide-out-right',
      },
    },
    defaultVariants: {
      isOpen: 'default',
    },
  })
  return (
    <header className='sticky top-0 z-50 flex flex-none flex-wrap items-center justify-between bg-white px-3 py-3 shadow-md shadow-slate-900/5 transition duration-500 border-b sm:px-3 lg:px-4 dark:shadow-none dark:bg-transparent'>
      {/* logo */}
      <section className='mr-6'>
        <div className='w-16'>
          <StaticImage src='../../images/icon.png' alt='logo' />
        </div>
      </section>

      {/* mobile menu */}
      <section className='mr-6 sm:hidden'>
        <button type='button' onClick={() => setOpen('open')}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </section>

      {isOpen === 'open' && (
        <section className='fixed inset-0 overflow-hidden lg:hidden'>
          <div className='absolute inset-0 bg-slate-900/25  backdrop-blur-sm transition-opacity opacity-100'></div>
        </section>
      )}

      <nav className={mobileMenuVatriant({ isOpen })}>
        <div className='w-full'>
          {/* nav header */}
          <div className='px-8 py-6 flex justify-between border-b border-gray-300'>
            <div className='w-16'>
              <Link to='/'>
                <StaticImage
                  src='../../images/icon.png'
                  alt='logo'
                ></StaticImage>
              </Link>
            </div>

            <button
              className='text-lg'
              type='button'
              onClick={() => setOpen('close')}
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          {/* nav body */}
          <div className='px-8 py-6 border-b border-gray-300'>
            <ul className='grid grid-cols-1'>
              {menuList.map((menu, key) => (
                <li className='mb-4 text-lg' key={key}>
                  <Link className='text-gray-700' to={menu.url}>
                    {menu.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* nav footer */}
          <div className='px-8 py-6 tex-sm'>
            <button
              type='button'
              className='inline-flex justify-center rounded-lg text-sm font-semibold py-3 px-4 bg-primary text-white w-full'
            >
              Contact Us
            </button>
          </div>
        </div>
      </nav>

      {/* pc menu */}
      <section className='hidden sm:grid'>
        <nav>
          <ul className='flex flex-none flex-wrap items-center'>
            {menuList.map((menu, key) => (
              <li key={key} className='mr-4'>
                <Link
                  className='text-gray-700 font-semibold hover:text-primary'
                  to={menu.url}
                >
                  {menu.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </section>
    </header>
  )
}

export default Header
