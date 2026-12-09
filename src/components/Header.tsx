import React from 'react'
import { Link } from 'gatsby'
import ThemeToggle from 'components/ThemeToggle'

export type NavKey = 'profile' | 'works' | 'blog' | 'contact' | ''

const nav: Array<{ key: NavKey; label: string; to: string }> = [
  { key: 'profile', label: 'profile', to: '/profile/' },
  { key: 'works', label: 'works', to: '/works/' },
  { key: 'blog', label: 'blog', to: '/blog/' },
  { key: 'contact', label: 'contact', to: '/contact/' },
]

const Header: React.FC<{ active: NavKey }> = ({ active }) => (
  <header className='border-b border-line'>
    <div className='mx-auto flex max-w-layout flex-wrap items-center justify-between gap-4 px-6 py-4 font-mono text-sm md:px-8'>
      <Link to='/' className='font-bold'>
        <span className='text-accent'>~/</span>kyosuke-shimmen
      </Link>
      <nav aria-label='メインメニュー' className='flex flex-wrap items-center gap-x-6 gap-y-2'>
        {nav.map((n) => (
          <Link
            key={n.key}
            to={n.to}
            aria-current={n.key === active ? 'page' : undefined}
            className={`py-3 ${n.key === active ? 'text-accent' : 'text-muted hover:text-fg'}`}
          >
            {n.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </div>
  </header>
)

export default Header
