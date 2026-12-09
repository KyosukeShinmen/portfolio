import React from 'react'
import { graphql, Link, type HeadFC, type PageProps } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { SectionTitle } from 'components/Heading'

type Data = {
  allMarkdownRemark: {
    nodes: Array<{ fields: { slug: string }; excerpt: string; frontmatter: { title: string; date: string | null; summary: string | null; tags: string[] | null } }>
  }
}

const BlogPage: React.FC<PageProps<Data>> = ({ data }) => {
  const posts = data.allMarkdownRemark.nodes
  return (
    <Layout active='blog'>
      <div className='mx-auto flex max-w-[900px] flex-col gap-8 px-6 pb-24 pt-16 md:px-8'>
        <div className='flex flex-col gap-3'>
          <SectionTitle as='h1'>blog</SectionTitle>
          <p className='m-0 text-[15px] text-muted'>開発のこと、SEOのこと、働き方のことなど、気が向いたときに書いています。</p>
        </div>
        {posts.length === 0 ? (
          <p className='text-muted'>まだ記事はありません。</p>
        ) : (
          <ul className='m-0 list-none border-t border-line p-0'>
            {posts.map((p) => (
              <li key={p.fields.slug} className='border-b border-line'>
                <Link to={`/blog/${p.fields.slug}/`} className='group flex flex-col gap-2 px-1 py-6'>
                  <span className='font-mono text-[13px] text-muted'>{p.frontmatter.date}</span>
                  <h2 className='m-0 text-xl font-bold group-hover:text-accent'>{p.frontmatter.title}</h2>
                  <p className='m-0 text-sm leading-relaxed text-muted'>{p.frontmatter.summary ?? p.excerpt}</p>
                  {p.frontmatter.tags && (
                    <span className='flex flex-wrap gap-3 font-mono text-xs text-accent'>
                      {p.frontmatter.tags.map((t) => <span key={t}>#{t}</span>)}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  )
}

export default BlogPage

export const query = graphql`
  query BlogPage {
    allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } }, frontmatter: { draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        fields { slug }
        excerpt(pruneLength: 100, truncate: true)
        frontmatter { title date(formatString: "YYYY.MM.DD") summary tags }
      }
    }
  }
`

export const Head: HeadFC = () => <Seo title='Blog' path='/blog/' description='開発・SEO・働き方についてのブログ。' />
