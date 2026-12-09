import React from 'react'
import { Link, type HeadFC } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'

const NotFoundPage: React.FC = () => (
  <Layout>
    <div className='mx-auto flex max-w-layout flex-col items-start gap-5 px-6 py-32 md:px-8'>
      <p className='m-0 font-mono text-sm text-accent'>404 Not Found</p>
      <h1 className='m-0 text-3xl font-bold'>ページが見つかりませんでした</h1>
      <p className='m-0 text-muted'>URLが変わったか、ページが削除された可能性があります。</p>
      <Link to='/' className='py-3 font-mono text-sm text-accent'>← トップへ戻る</Link>
    </div>
  </Layout>
)

export default NotFoundPage

export const Head: HeadFC = () => <Seo title='ページが見つかりません' path='/404/' />
