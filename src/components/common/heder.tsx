import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBars } from '@fortawesome/free-solid-svg-icons'
import { tv } from 'tailwind-variants'
import { menuList } from 'setting-value'
import { Link } from 'gatsby'

const Header: React.FC = () => {
  const [isOpen, setOpen] = useState(false)
  const mobileMenuVatriant = tv({
    base: '',
    variants: {
      isOpen: {
        true: '',
        false: 'hidden',
      },
    },
  })
  return (
    <header className='sticky top-0 z-50 flex flex-none flex-wrap items-center justify-between bg-gray-100 px-4 py-5 shadow-md shadow-slate-900/5 transition duration-500 sm:px-6 lg:px-8 dark:shadow-none dark:bg-transparent'>
      <section className='mr-6 lg:hidden'>
        <button type='button' onClick={() => setOpen(!isOpen)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </section>
      {/* mobile menu */}
      <section
        className={mobileMenuVatriant({
          isOpen,
        })}
      >
        <ul>
          {menuList.map((menu) => (
            <li>
              <Link to={menu.url}>{menu.label}</Link>
            </li>
          ))}
        </ul>
      </section>

      {/* pc menu */}
      <section>
        <ul>
          {menuList.map((menu) => (
            <li>
              <Link to={menu.url}>{menu.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </header>
  )
}

export default Header
