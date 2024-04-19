import * as React from 'react'
import type { HeadFC, PageProps } from 'gatsby'
import Layout from 'components/layout'
import SEO from 'components/common/seo'

/**
 * Page Config
 */
const breadcrumbs = [{ label: 'Home', url: '/' }]

const IndexPage: React.FC<PageProps> = () => {
  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main>
        <h1>My Home Page</h1>
      </main>
    </Layout>
  )
}

export default IndexPage

export const Head: HeadFC = () => {
  return (
    <SEO
      title='Home'
      description={undefined}
      breadcrumbs={breadcrumbs}
      structuredData={[]}
    />
  )
}
