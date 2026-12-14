import React from 'react'
import { Link, type HeadFC } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { MdTitle, Chip } from 'components/Heading'
import { profile } from 'data/profile'

const ProfilePage: React.FC = () => {
  const workStyle = profile.workStyle.filter((w) => w.value)
  return (
    <Layout active='profile'>
      <div className='mx-auto flex max-w-layout flex-col gap-[72px] px-6 pb-24 pt-16 md:px-8'>
        <section className='flex flex-wrap items-start gap-12'>
          <StaticImage
            src='../images/avatar.jpg'
            alt={`${profile.nameJa}のイラスト`}
            width={200}
            height={200}
            formats={['auto', 'webp', 'avif']}
            quality={80}
            placeholder='blurred'
            className='w-[200px] flex-none overflow-hidden rounded-full border border-line bg-panel2'
            imgClassName='rounded-full'
          />
          <div className='flex min-w-0 flex-[999_1_480px] flex-col gap-4'>
            <p className='m-0 font-mono text-sm text-accent'>// profile</p>
            <h1 className='m-0 text-[36px] font-bold md:text-[40px]'>
              {profile.nameJa}
              <span className='ml-3 align-middle text-lg font-medium text-muted'>{profile.nameEn}</span>
            </h1>
            <p className='m-0 text-[15px] text-muted'>{profile.role}</p>
            {profile.intro.map((p, i) => (
              <p key={i} className='m-0 max-w-[760px] text-base leading-loose'>{p}</p>
            ))}
          </div>
        </section>

        <section className='flex flex-col gap-6'>
          <MdTitle>できること</MdTitle>
          <div className='grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4'>
            {profile.strengths.map((s) => (
              <div key={s.title} className='flex flex-col gap-2.5 rounded-xl border border-line bg-panel p-6'>
                <h3 className='m-0 text-[17px] font-bold'>{s.title}</h3>
                <p className='m-0 text-sm leading-relaxed text-muted'>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className='flex flex-col gap-6'>
          <MdTitle>経歴</MdTitle>
          <ol className='m-0 flex list-none flex-col gap-7 border-l-2 border-line p-0'>
            {profile.career.map((c) => (
              <li key={c.title} className='flex flex-col gap-1.5 pl-6'>
                <span className='font-mono text-[13px] text-accent'>{c.period}</span>
                {c.slug ? (
                  <Link to={`/works/${c.slug}/`} className='text-[17px] font-bold underline-offset-4 hover:underline'>{c.title}</Link>
                ) : (
                  <span className='text-[17px] font-bold'>{c.title}</span>
                )}
                <span className='text-sm text-muted'>{c.role}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className='flex flex-col gap-6'>
          <MdTitle>スキル</MdTitle>
          <div className='grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-7'>
            {profile.skills.map((g) => (
              <div key={g.name} className='flex flex-col gap-3'>
                <h3 className='m-0 font-mono text-sm text-muted'>{g.name}</h3>
                <div className='flex flex-wrap gap-2'>
                  {g.items.map((i) => <Chip key={i}>{i}</Chip>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {workStyle.length > 0 && (
          <section className='flex flex-col gap-6'>
            <MdTitle>働き方</MdTitle>
            <dl className='m-0 grid grid-cols-[140px_minmax(0,1fr)] border-t border-line text-[15px]'>
              {workStyle.map((w) => (
                <React.Fragment key={w.label}>
                  <dt className='border-b border-line py-4 text-muted'>{w.label}</dt>
                  <dd className='m-0 border-b border-line py-4'>{w.value}</dd>
                </React.Fragment>
              ))}
            </dl>
          </section>
        )}

        <Link to='/contact/' className='inline-flex min-h-[52px] items-center self-start rounded-md bg-accent px-6 font-bold text-on-accent'>
          お仕事の相談をする
        </Link>
      </div>
    </Layout>
  )
}

export default ProfilePage

export const Head: HeadFC = () => (
  <Seo title='Profile' path='/profile/' type='profile' description={`${profile.nameJa}(${profile.nameEn})のプロフィール・経歴・スキル。`} />
)
