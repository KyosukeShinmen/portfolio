import React, { ReactNode } from 'react'
import { Link, type HeadFC } from 'gatsby'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { MdTitle } from 'components/Heading'
import { profile } from 'data/profile'

// 制定日・改定日。内容を変えたら更新してください。
const enactedAt = '2026年12月19日'

const Section: React.FC<{ title: string; children: ReactNode }> = ({ title, children }) => (
  <section className='flex flex-col gap-4'>
    <MdTitle>{title}</MdTitle>
    <div className='flex flex-col gap-3 text-[15px] leading-loose'>{children}</div>
  </section>
)

const ext = 'text-accent underline underline-offset-4'

const PrivacyPage: React.FC = () => (
  <Layout>
    <div className='mx-auto flex max-w-[860px] flex-col gap-12 px-6 pb-24 pt-16 md:px-8'>
      <header className='flex flex-col gap-4'>
        <p className='m-0 font-mono text-sm text-accent'>// privacy</p>
        <h1 className='m-0 text-[36px] font-bold leading-snug'>プライバシーポリシー</h1>
        <p className='m-0 text-[15px] leading-loose text-muted'>
          {profile.nameJa}(以下「私」といいます)は、このサイト(https://kyo-apps.com)で取得する情報を、以下のとおり取り扱います。
        </p>
      </header>

      <Section title='アクセス解析ツールについて'>
        <p className='m-0'>
          このサイトでは、Google LLC が提供するアクセス解析ツール「Google アナリティクス」を利用しています。Google アナリティクスは Cookie を使って、閲覧したページ、滞在時間、おおよその地域、ブラウザや端末の種類などの情報を集めます。この情報に、お名前やメールアドレスなど個人を特定する情報は含まれません。
        </p>
        <p className='m-0'>集めた情報は、サイトの利用状況を把握し、内容を改善するためだけに使います。</p>
        <p className='m-0'>
          Google によるデータの扱いは、
          <a href='https://policies.google.com/technologies/partner-sites?hl=ja' target='_blank' rel='noopener noreferrer' className={ext}>
            Google のサービスを使用するサイトやアプリから収集した情報の Google による使用
          </a>
          をご覧ください。
        </p>
        <p className='m-0'>
          計測を望まない場合は、ブラウザの設定で Cookie を無効にするか、
          <a href='https://tools.google.com/dlpage/gaoptout?hl=ja' target='_blank' rel='noopener noreferrer' className={ext}>
            Google アナリティクス オプトアウト アドオン
          </a>
          を使うと止められます。ブラウザの「トラッキング拒否(Do Not Track)」を有効にしている場合も、計測しません。
        </p>
      </Section>

      <Section title='お問い合わせで受け取る情報について'>
        <p className='m-0'>
          <Link to='/contact/' className={ext}>お問い合わせフォーム</Link>
          では、お名前、会社名、メールアドレス、ご相談内容を受け取ります。これらは、ご相談への返信とお仕事のやり取りのためだけに使います。
        </p>
        <p className='m-0'>
          フォームの送信には、Formspree, Inc. のサービス「Formspree」を利用しています。送信された内容は Formspree を経由して私に届きます。詳しくは
          <a href='https://formspree.io/legal/privacy-policy/' target='_blank' rel='noopener noreferrer' className={ext}>
            Formspree のプライバシーポリシー(英語)
          </a>
          をご覧ください。
        </p>
      </Section>

      <Section title='第三者への提供'>
        <p className='m-0'>受け取った個人情報は、法令で求められる場合を除き、ご本人の同意なく第三者に提供しません。</p>
      </Section>

      <Section title='このポリシーの変更'>
        <p className='m-0'>内容は必要に応じて見直します。変更したときは、このページでお知らせします。</p>
      </Section>

      <Section title='お問い合わせ先'>
        <p className='m-0'>
          このポリシーについてのご質問は、<Link to='/contact/' className={ext}>お問い合わせページ</Link>からご連絡ください。
        </p>
      </Section>

      <p className='m-0 font-mono text-sm text-muted'>制定日: {enactedAt}</p>
    </div>
  </Layout>
)

export default PrivacyPage

export const Head: HeadFC = () => (
  <Seo title='プライバシーポリシー' path='/privacy/' description='このサイトで取得する情報(アクセス解析・お問い合わせ)の取り扱いについて。' />
)
