import React, { ReactNode } from 'react'
import Header from 'components/common/heder'

interface Props {
  children: ReactNode
  breadcrumbs: Array<Breadcrumb>
}

const Layout: React.FC<Props> = ({ children }) => {
  return (
    <>
      <Header />
      <article>{children}</article>
    </>
  )
}

export default Layout
