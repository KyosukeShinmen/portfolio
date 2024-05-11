import { graphql, useStaticQuery } from 'gatsby'
import React from 'react'

interface Props {
  breadcrumbs: Array<Breadcrumb>
  title?: string
  description?: string
  structuredData?: object[]
}

type MetaDataType = {
  title: string
  description: string
  siteUrl: string
}

const SEO: React.FC<Props> = ({
  breadcrumbs,
  title,
  description,
  structuredData,
}) => {
  const defaultValue = useStaticQuery<MetaDataType>(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          siteUrl
        }
      }
    }
  `)
  /**
   * 構造化マークアップデータ - BreadcrumbList
   */
  const breadCrumbStructureData = {
    '@id': 'Breadcrumb',
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((b, index) => {
      return {
        '@id': `Item${index}`,
        '@type': 'ListItem',
        position: index,
        name: b.label,
        item: `${defaultValue.siteUrl}${b.url}`,
      }
    }),
  }
  if (structuredData !== undefined) {
    structuredData.push(breadCrumbStructureData)
  } else {
    structuredData = [breadCrumbStructureData]
  }

  return (
    <>
      <title>{title ?? defaultValue.title}</title>
      <meta
        name='description'
        content={description ?? defaultValue.description}
      />
      <meta name='og:title' content={`${title} | ${defaultValue.title}`} />
      <link rel='icon' href='/favicon.ico' />
      <meta
        property='og:image'
        content={`https://og-image.vercel.app/${encodeURI(
          title ?? defaultValue.title
        )}.png?theme=light&md=0&fontSize=75px&images=https%3A%2F%2Fassets.zeit.co%2Fimage%2Fupload%2Ffront%2Fassets%2Fdesign%2Fnextjs-black-logo.svg`}
      />
      {structuredData !== undefined && (
        <script type='application/ld+json'>
          {JSON.stringify(structuredData)}
        </script>
      )}
    </>
  )
}

export default SEO
