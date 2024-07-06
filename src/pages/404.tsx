import * as React from 'react'
import { Link, HeadFC, PageProps } from 'gatsby'
import SEO from 'components/common/Seo'
import Button from 'components/form/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'

const breadcrumbs = [
  { label: 'Home', url: '/' },
  { label: 'Not Found', url: '/404/' },
]

const pageStyles = {
  color: '#232129',
  padding: '96px',
  fontFamily: '-apple-system, Roboto, sans-serif, serif',
}
const headingStyles = {
  marginTop: 0,
  marginBottom: 64,
  maxWidth: 320,
}

const paragraphStyles = {
  marginBottom: 48,
}
const codeStyles = {
  color: '#8A6534',
  padding: 4,
  backgroundColor: '#FFF4DB',
  fontSize: '1.25rem',
  borderRadius: 4,
}

const NotFoundPage: React.FC<PageProps> = () => {
  return (
    <main style={pageStyles}>
      <h1 style={headingStyles}>Page not found</h1>
      <p style={paragraphStyles}>
        申し訳ありません。お探しのページが見つかりませんでした。
        <br />
        <br />
        <Button visual='alert' size='large'>
          <Link to='/'>
            <FontAwesomeIcon icon={faHouse} />
            <span className='ml-2'>TOPページへ戻る</span>
          </Link>
        </Button>
      </p>
    </main>
  )
}

export default NotFoundPage

export const Head: HeadFC = () => {
  return (
    <SEO
      title='404 Not Found'
      description='お探しのページが見つかりませんでした。'
      breadcrumbs={breadcrumbs}
      structuredData={[]}
    />
  )
}
