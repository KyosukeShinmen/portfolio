import React from 'react'
import { graphql, Link, type HeadFC, type PageProps } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { SectionTitle } from 'components/Heading'
import WorkFilter, { WorkItem } from 'components/WorkFilter'

type Data = { allMarkdownRemark: { nodes: Array<{ fields: { slug: string }; frontmatter: Omit<WorkItem, 'slug'> }> } }

const WorksPage: React.FC<PageProps<Data>> = ({ data }) => {
  const works: WorkItem[] = data.allMarkdownRemark.nodes.map((n) => ({ slug: n.fields.slug, ...n.frontmatter }))
  return (
    <Layout active='works'>
      <div className='mx-auto flex max-w-layout flex-col gap-8 px-6 pb-24 pt-16 md:px-8'>
        <div className='flex flex-col gap-3'>
          <SectionTitle as='h1'>works</SectionTitle>
          <p className='m-0 text-[15px] text-muted'>これまでに携わった主な開発です。それぞれ、どんな困りごとがあり、私が何をして、どうなったかをまとめています。</p>
        </div>
        <WorkFilter works={works}>
          {(items) => (
            <ul className='m-0 list-none border-t border-line p-0'>
              {items.map((w) => (
                <li key={w.slug} className='border-b border-line'>
                  <Link to={`/works/${w.slug}/`} className='group flex flex-wrap items-start gap-x-8 gap-y-3 px-1 py-6'>
                    <div className='flex min-w-0 flex-[999_1_420px] flex-col gap-2'>
                      <span className='font-mono text-xs text-accent'>{w.categoryLabel}</span>
                      <h2 className='m-0 text-xl font-bold group-hover:text-accent'>{w.title}</h2>
                      {w.summary && <p className='m-0 text-sm leading-relaxed text-muted'>{w.summary}</p>}
                    </div>
                    <div className='flex flex-[1_1_220px] flex-col gap-1.5 font-mono text-xs text-muted'>
                      {w.period && <span>{w.period}</span>}
                      {w.role && <span>{w.role}</span>}
                      {w.stack && <span>{w.stack.filter(Boolean).slice(0, 5).join(' / ')}</span>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </WorkFilter>
      </div>
    </Layout>
  )
}

export default WorksPage

export const query = graphql`
  query WorksPage {
    allMarkdownRemark(
      filter: { fields: { collection: { eq: "works" } }, frontmatter: { draft: { ne: true } } }
      sort: { frontmatter: { order: ASC } }
    ) {
      nodes {
        fields { slug }
        frontmatter { title summary period role category categoryLabel stack }
      }
    }
  }
`

export const Head: HeadFC = () => <Seo title='Works' path='/works/' description='これまでに携わった主なプロジェクトの実績一覧。' />
