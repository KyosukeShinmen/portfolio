import React, { ReactNode } from 'react'
import { graphql, useStaticQuery } from 'gatsby'

type Props = {
  title?: string
  description?: string
  path: string
  type?: 'website' | 'article' | 'profile'
  structuredData?: object
  children?: ReactNode
}

const Seo: React.FC<Props> = ({ title, description, path, type = 'website', structuredData, children }) => {
  const { site } = useStaticQuery<{
    site: { siteMetadata: { title: string; titleTemplate: string; description: string; siteUrl: string } }
  }>(graphql`
    query SeoMeta {
      site {
        siteMetadata { title titleTemplate description siteUrl }
      }
    }
  `)
  const meta = site.siteMetadata
  const fullTitle = title ? meta.titleTemplate.replace('%s', title) : `${meta.title} | Webアプリケーションエンジニア`
  const desc = description ?? meta.description
  const url = `${meta.siteUrl}${path}`

  return (
    <>
      <title>{fullTitle}</title>
      <meta name='description' content={desc} />
      <link rel='canonical' href={url} />
      <meta property='og:title' content={fullTitle} />
      <meta property='og:description' content={desc} />
      <meta property='og:type' content={type} />
      <meta property='og:url' content={url} />
      <meta property='og:site_name' content={meta.title} />
      <meta name='twitter:card' content='summary' />
      {structuredData && <script type='application/ld+json'>{JSON.stringify(structuredData)}</script>}
      {children}
    </>
  )
}

export default Seo
