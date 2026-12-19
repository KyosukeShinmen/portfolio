import React, { ReactNode } from 'react'
import { Link } from 'gatsby'
import Header, { NavKey } from 'components/Header'

const Layout: React.FC<{ children: ReactNode; active?: NavKey }> = ({ children, active = '' }) => (
  <div className='min-h-screen bg-bg font-sans text-fg'>
    <a href='#main' className='sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-bg focus:p-2'>
      本文へスキップ
    </a>
    <Header active={active} />
    <main id='main'>{children}</main>
    <footer className='border-t border-line'>
      <div className='mx-auto flex max-w-layout flex-wrap items-center justify-between gap-3 px-6 py-7 font-mono text-xs text-muted md:px-8'>
        <span>© {new Date().getFullYear()} Kyosuke Shimmen</span>
        <Link to='/privacy/' className='underline-offset-4 hover:text-fg hover:underline'>プライバシーポリシー</Link>
      </div>
    </footer>
  </div>
)

export default Layout
