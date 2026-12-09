import React from 'react'
import { graphql, Link, type HeadProps, type PageProps } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'

type Neighbor = { fields: { slug: string }; frontmatter: { title: string } } | null
type Data = {
  markdownRemark: {
    html: string
    excerpt: string
    fields: { slug: string }
    frontmatter: {
      title: string
      summary: string | null
      period: string | null
      role: string | null
      team: string | null
      categoryLabel: string | null
      stack: string[] | null
    }
  }
  prev: Neighbor
  next: Neighbor
}

const WorkTemplate: React.FC<PageProps<Data>> = ({ data }) => {
  const { html, fields, frontmatter: f } = data.markdownRemark
  const rows = [
    ['期間', f.period],
    ['役割', f.role],
    ['チーム', f.team],
  ].filter(([, v]) => v) as Array<[string, string]>

  return (
    <Layout active='works'>
      <article className='mx-auto flex max-w-[800px] flex-col gap-5 px-6 pb-24 pt-12 md:px-8'>
        <nav aria-label='パンくず' className='font-mono text-[13px] text-muted'>
          <Link to='/works/' className='text-accent'>works</Link> / {fields.slug}
        </nav>
        {f.categoryLabel && <span className='font-mono text-[13px] text-accent'>{f.categoryLabel}</span>}
        <h1 className='m-0 text-[30px] font-bold leading-snug md:text-[36px]'>
          <span className='font-mono text-accent'># </span>{f.title}
        </h1>
        {f.summary && <p className='m-0 text-base leading-loose text-muted'>{f.summary}</p>}

        <div className='overflow-x-auto'>
          <table className='w-full border-collapse text-[15px]'>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k}>
                  <th className='w-[120px] border border-line bg-panel px-4 py-3 text-left font-medium'>{k}</th>
                  <td className='border border-line px-4 py-3'>{v}</td>
                </tr>
              ))}
              {f.stack && f.stack.length > 0 && (
                <tr>
                  <th className='w-[120px] border border-line bg-panel px-4 py-3 text-left font-medium'>技術</th>
                  <td className='border border-line px-4 py-3'>
                    <div className='flex flex-wrap gap-2'>
                      {f.stack.map((s) => (
                        <code key={s} className='rounded bg-panel2 px-2 py-0.5 font-mono text-[13px]'>{s}</code>
                      ))}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className='md' dangerouslySetInnerHTML={{ __html: html }} />

        <nav aria-label='前後の実績' className='mt-10 flex flex-wrap justify-between gap-4 border-t border-line pt-6 font-mono text-sm'>
          {data.prev ? (
            <Link to={`/works/${data.prev.fields.slug}/`} className='py-3 text-accent'>← {data.prev.frontmatter.title}</Link>
          ) : (
            <Link to='/works/' className='py-3 text-accent'>← works 一覧へ</Link>
          )}
          {data.next && (
            <Link to={`/works/${data.next.fields.slug}/`} className='py-3 text-right text-accent'>{data.next.frontmatter.title} →</Link>
          )}
        </nav>
      </article>
    </Layout>
  )
}

export default WorkTemplate

export const query = graphql`
  query WorkDetail($id: String!, $prevId: String, $nextId: String) {
    markdownRemark(id: { eq: $id }) {
      html
      excerpt(pruneLength: 120)
      fields { slug }
      frontmatter { title summary period role team categoryLabel stack }
    }
    prev: markdownRemark(id: { eq: $prevId }) { fields { slug } frontmatter { title } }
    next: markdownRemark(id: { eq: $nextId }) { fields { slug } frontmatter { title } }
  }
`

export const Head = ({ data }: HeadProps<Data>) => (
  <Seo
    title={data.markdownRemark.frontmatter.title}
    description={data.markdownRemark.frontmatter.summary ?? data.markdownRemark.excerpt}
    path={`/works/${data.markdownRemark.fields.slug}/`}
    type='article'
  />
)
