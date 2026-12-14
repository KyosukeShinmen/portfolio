import React from 'react'
import { graphql, Link, type HeadFC, type PageProps } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { SectionTitle, Chip } from 'components/Heading'
import WorkFilter, { WorkItem } from 'components/WorkFilter'
import { profile } from 'data/profile'

type Data = {
  works: { nodes: Array<{ fields: { slug: string }; frontmatter: Omit<WorkItem, 'slug'> }> }
  posts: { nodes: Array<{ fields: { slug: string }; frontmatter: { title: string; date: string | null; tags: string[] | null } }> }
}

const IndexPage: React.FC<PageProps<Data>> = ({ data }) => {
  const works: WorkItem[] = data.works.nodes.map((n) => ({ slug: n.fields.slug, ...n.frontmatter }))
  const posts = data.posts.nodes

  return (
    <Layout>
      {/* キービジュアル + プロフィール */}
      <section className='mx-auto max-w-layout px-4 pt-6 md:px-8'>
        <div className='relative h-[220px] overflow-hidden rounded-xl border border-line bg-[#0b1a2c] md:h-[340px]' aria-hidden='true'>
          <StaticImage
            src='../images/kv.jpg'
            alt=''
            layout='fullWidth'
            breakpoints={[640, 960, 1280, 1920, 2560]}
            formats={['auto', 'webp', 'avif']}
            quality={80}
            placeholder='none'
            loading='eager'
            className='!absolute inset-0 h-full w-full'
            objectFit='cover'
            objectPosition='65% 50%'
          />
          <div className='absolute bottom-6 right-6 font-mono text-xs text-slate-300 md:bottom-8 md:right-8 md:text-sm'>
            <span className='text-sky-400'>$</span> build --products web
          </div>
        </div>
        <div className='relative z-10 -mt-16 flex flex-wrap items-end justify-between gap-6 px-4 md:px-6'>
          <div className='flex flex-wrap items-end gap-6'>
            <StaticImage
              src='../images/avatar.jpg'
              alt={`${profile.nameJa}のイラスト`}
              width={136}
              height={136}
              formats={['auto', 'webp', 'avif']}
              quality={80}
              placeholder='blurred'
              loading='eager'
              className='h-[136px] w-[136px] flex-none overflow-hidden rounded-full border-4 border-bg bg-panel2'
              imgClassName='rounded-full'
            />
            <div className='flex flex-col gap-1.5 pb-1.5'>
              <p className='m-0 font-mono text-[13px] text-accent'>Web Application Engineer</p>
              <h1 className='m-0 text-[32px] font-bold leading-tight md:text-[36px]'>
                {profile.nameEn}
                <span className='ml-3 align-middle text-base font-medium text-muted'>{profile.nameJa}</span>
              </h1>
            </div>
          </div>
          <div className='flex flex-wrap gap-3 pb-1.5'>
            <Link to='/contact/' className='inline-flex min-h-[48px] items-center rounded-md bg-accent px-5 text-[15px] font-bold text-on-accent'>
              お仕事の相談をする
            </Link>
            <Link to='/profile/' className='inline-flex min-h-[48px] items-center rounded-md border border-line px-5 text-[15px]'>
              プロフィール詳細
            </Link>
          </div>
        </div>
      </section>

      <section className='mx-auto flex max-w-layout flex-col gap-5 px-8 pb-16 pt-7 md:px-14'>
        <div className='flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[13px] text-muted'>
          {profile.availability && (
            <span className='rounded-full bg-accent-soft px-3 py-1.5 font-bold text-accent'>● {profile.availability}</span>
          )}
          <span>{profile.location}</span>
          {profile.links.map((l) => (
            <a key={l.url} href={l.url} target='_blank' rel='noopener noreferrer' className='text-fg underline underline-offset-4'>
              {l.label}
            </a>
          ))}
        </div>
        <p className='m-0 max-w-[980px] text-base leading-loose text-muted'>{profile.bio}</p>
        <div className='flex flex-wrap gap-2'>
          {profile.domains.map((d) => (
            <Chip key={d}>{d}</Chip>
          ))}
        </div>
      </section>

      {/* 実績 */}
      <section className='border-t border-line'>
        <div className='mx-auto flex max-w-layout flex-col gap-7 px-6 py-16 md:px-8'>
          <div className='flex flex-wrap items-baseline justify-between gap-3'>
            <SectionTitle>works</SectionTitle>
            <Link to='/works/' className='py-3 font-mono text-sm text-accent'>すべて見る →</Link>
          </div>
          <WorkFilter works={works}>
            {(items) => (
              <div className='grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5'>
                {items.map((w) => (
                  <Link key={w.slug} to={`/works/${w.slug}/`} className='flex flex-col gap-2.5 rounded-xl border border-line bg-panel p-6 transition-colors hover:border-accent'>
                    <span className='font-mono text-xs text-accent'>{w.categoryLabel}</span>
                    <h3 className='m-0 text-lg font-bold leading-snug'>{w.title}</h3>
                    {w.summary && <p className='m-0 text-sm leading-relaxed text-muted'>{w.summary}</p>}
                    <span className='mt-auto pt-2 font-mono text-xs text-muted'>
                      {[w.period, w.role].filter(Boolean).join(' · ')}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </WorkFilter>
        </div>
      </section>

      {/* ブログ */}
      {posts.length > 0 && (
        <section className='border-t border-line'>
          <div className='mx-auto flex max-w-layout flex-col gap-5 px-6 py-16 md:px-8'>
            <div className='flex flex-wrap items-baseline justify-between gap-3'>
              <SectionTitle>blog</SectionTitle>
              <Link to='/blog/' className='py-3 font-mono text-sm text-accent'>記事一覧 →</Link>
            </div>
            <ul className='m-0 list-none border-t border-line p-0'>
              {posts.map((p) => (
                <li key={p.fields.slug} className='border-b border-line'>
                  <Link to={`/blog/${p.fields.slug}/`} className='flex flex-wrap items-baseline gap-x-6 gap-y-2 px-1 py-5'>
                    <span className='w-[110px] font-mono text-[13px] text-muted'>{p.frontmatter.date}</span>
                    <span className='flex-[1_1_360px] text-base font-medium'>{p.frontmatter.title}</span>
                    {p.frontmatter.tags?.[0] && <span className='font-mono text-xs text-accent'>#{p.frontmatter.tags[0]}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* お問い合わせ */}
      <section className='border-t border-line bg-panel'>
        <div className='mx-auto flex max-w-layout flex-wrap items-center justify-between gap-6 px-6 py-20 md:px-8'>
          <div className='flex flex-col gap-2.5'>
            <p className='m-0 font-mono text-sm text-accent'>$ contact --new-project</p>
            <h2 className='m-0 text-[28px] font-bold md:text-[32px]'>お仕事のご相談、お待ちしています。</h2>
          </div>
          <Link to='/contact/' className='inline-flex min-h-[52px] items-center rounded-md bg-accent px-6 font-bold text-on-accent'>
            お問い合わせへ
          </Link>
        </div>
      </section>
    </Layout>
  )
}

export default IndexPage

export const query = graphql`
  query HomePage {
    works: allMarkdownRemark(
      filter: { fields: { collection: { eq: "works" } }, frontmatter: { featured: { eq: true }, draft: { ne: true } } }
      sort: { frontmatter: { order: ASC } }
    ) {
      nodes {
        fields { slug }
        frontmatter { title summary period role category categoryLabel stack }
      }
    }
    posts: allMarkdownRemark(
      filter: { fields: { collection: { eq: "blog" } }, frontmatter: { draft: { ne: true } } }
      sort: { frontmatter: { date: DESC } }
      limit: 3
    ) {
      nodes {
        fields { slug }
        frontmatter { title date(formatString: "YYYY.MM.DD") tags }
      }
    }
  }
`

export const Head: HeadFC = () => (
  <Seo
    path='/'
    structuredData={{
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.nameJa,
      alternateName: profile.nameEn,
      jobTitle: profile.role,
      sameAs: profile.links.map((l) => l.url),
    }}
  />
)
