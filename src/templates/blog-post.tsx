import React from 'react'
import { graphql, Link, type HeadProps, type PageProps } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { profile } from 'data/profile'

type Data = {
  markdownRemark: {
    html: string
    excerpt: string
    fields: { slug: string }
    frontmatter: { title: string; date: string | null; summary: string | null; tags: string[] | null }
  }
}

const BlogPostTemplate: React.FC<PageProps<Data>> = ({ data }) => {
  const { html, fields, frontmatter: f } = data.markdownRemark
  return (
    <Layout active='blog'>
      <article className='mx-auto flex max-w-[760px] flex-col gap-5 px-6 pb-24 pt-12 md:px-8'>
        <nav aria-label='パンくず' className='font-mono text-[13px] text-muted'>
          <Link to='/blog/' className='text-accent'>blog</Link> / {fields.slug}
        </nav>
        <div className='flex flex-wrap items-center gap-3 font-mono text-[13px] text-muted'>
          {f.date && <time>{f.date}</time>}
          {f.tags?.map((t) => <span key={t} className='text-accent'>#{t}</span>)}
        </div>
        <h1 className='m-0 text-[30px] font-bold leading-snug md:text-[36px]'>
          <span className='font-mono text-accent'># </span>{f.title}
        </h1>
        <div className='md' dangerouslySetInnerHTML={{ __html: html }} />

        <aside className='mt-10 flex flex-wrap items-center gap-5 rounded-xl border border-line bg-panel p-6'>
          <div className='flex h-14 w-14 items-center justify-center rounded-full bg-panel2 font-mono font-bold text-accent' aria-hidden='true'>KS</div>
          <div className='flex flex-[1_1_240px] flex-col gap-1'>
            <span className='font-bold'>{profile.nameJa}</span>
            <span className='text-[13px] text-muted'>{profile.role}</span>
          </div>
          <Link to='/contact/' className='inline-flex min-h-[44px] items-center rounded-md bg-accent px-4 text-sm font-bold text-on-accent'>お仕事の相談</Link>
        </aside>
        <Link to='/blog/' className='py-3 font-mono text-sm text-accent'>← blog 一覧へ</Link>
      </article>
    </Layout>
  )
}

export default BlogPostTemplate

export const query = graphql`
  query BlogPost($id: String!) {
    markdownRemark(id: { eq: $id }) {
      html
      excerpt(pruneLength: 120)
      fields { slug }
      frontmatter { title date(formatString: "YYYY.MM.DD") summary tags }
    }
  }
`

export const Head = ({ data }: HeadProps<Data>) => (
  <Seo
    title={data.markdownRemark.frontmatter.title}
    description={data.markdownRemark.frontmatter.summary ?? data.markdownRemark.excerpt}
    path={`/blog/${data.markdownRemark.fields.slug}/`}
    type='article'
  />
)
