import React, { ReactNode } from 'react'
import Header from 'components/common/header'

interface Props {
  children: ReactNode
  breadcrumbs: Array<Breadcrumb>
}

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <>
      <Header />
      <article className='font-sans'>{children}</article>
    </>
  )
}

export default Layout
