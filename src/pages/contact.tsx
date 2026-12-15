import React, { useState } from 'react'
import { type HeadFC } from 'gatsby'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Layout from 'components/Layout'
import Seo from 'components/Seo'
import { profile } from 'data/profile'

// フォームの送信先(Formspree)。GitHub の Variables に GATSBY_FORMSPREE_ID を設定すると有効になります。
const formId = process.env.GATSBY_FORMSPREE_ID

const schema = z.object({
  name: z.string().min(1, 'お名前を入力してください'),
  company: z.string().optional(),
  email: z.string().min(1, 'メールアドレスを入力してください').email('メールアドレスの形式が正しくありません'),
  kind: z.string().min(1),
  message: z.string().min(1, 'ご相談内容を入力してください'),
})
type FormValues = z.infer<typeof schema>

const field = 'min-h-[48px] w-full rounded-md border border-line bg-bg px-3.5 text-[15px] text-fg focus:border-accent focus:outline-none'

const Required = () => <span className='ml-1.5 text-xs text-accent'>必須</span>
const ErrorText: React.FC<{ msg?: string }> = ({ msg }) => (msg ? <span role='alert' className='text-[13px] text-red-500'>{msg}</span> : null)

const ContactPage: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { kind: 'Webサイト・システムの新しい開発' },
  })

  const onSubmit = async (values: FormValues) => {
    if (!formId) return
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('done')
      reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <Layout active='contact'>
      <div className='mx-auto flex max-w-layout flex-wrap gap-14 px-6 pb-24 pt-16 md:px-8'>
        <section className='flex min-w-0 flex-[1_1_320px] flex-col gap-5'>
          <p className='m-0 font-mono text-sm text-accent'>$ contact --new-project</p>
          <h1 className='m-0 text-[36px] font-bold leading-snug'>お仕事のご相談</h1>
          <p className='m-0 text-[15px] leading-loose text-muted'>
            「こんなものを作りたい」「いまのシステムで困っている」といった、まだ形になっていない段階のご相談から歓迎しています。小規模なプロジェクトやスポット対応のご依頼も、お気軽にどうぞ。
          </p>
          <p className='m-0 text-[15px] leading-loose text-muted'>
            いただいた内容を読んだうえで、私からご連絡します。進め方や期間は、お話をうかがいながら一緒に決めていきます。
          </p>
          {profile.availability && (
            <div className='flex flex-col gap-3 rounded-xl border border-line bg-panel p-6 text-sm'>
              <span className='font-mono text-muted'>info</span>
              <span>稼働状況:{profile.availability}</span>
            </div>
          )}
        </section>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className='flex min-w-0 flex-[999_1_520px] flex-col gap-5 rounded-xl border border-line bg-panel p-6 md:p-9'
        >
          {!formId && (
            <p className='m-0 rounded-md border border-line bg-bg p-4 text-sm text-muted'>
              お問い合わせフォームは現在準備中です。
            </p>
          )}
          <div className='grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5'>
            <label className='flex flex-col gap-2 text-sm font-medium'>
              <span>お名前<Required /></span>
              <input type='text' autoComplete='name' className={field} aria-invalid={!!errors.name} {...register('name')} />
              <ErrorText msg={errors.name?.message} />
            </label>
            <label className='flex flex-col gap-2 text-sm font-medium'>
              <span>会社名<span className='ml-1.5 text-xs font-normal text-muted'>個人の方は空欄で大丈夫です</span></span>
              <input type='text' autoComplete='organization' className={field} {...register('company')} />
            </label>
          </div>
          <label className='flex flex-col gap-2 text-sm font-medium'>
            <span>メールアドレス<Required /></span>
            <input type='email' autoComplete='email' className={field} aria-invalid={!!errors.email} {...register('email')} />
            <ErrorText msg={errors.email?.message} />
          </label>
          <label className='flex flex-col gap-2 text-sm font-medium'>
            <span>ご相談の種類<Required /></span>
            <select className={field} {...register('kind')}>
              <option>Webサイト・システムの新しい開発</option>
              <option>いまあるシステムの改修・不具合のご相談</option>
              <option>検索からの集客(SEO)・記事づくり</option>
              <option>その他・まだ決まっていない</option>
            </select>
          </label>
          <label className='flex flex-col gap-2 text-sm font-medium'>
            <span>ご相談内容<Required /></span>
            <span className='text-[13px] font-normal text-muted'>いま困っていること、やりたいこと、ご希望の時期などを、わかる範囲で書いてください。</span>
            <textarea rows={7} className={`${field} resize-y py-3 leading-relaxed`} aria-invalid={!!errors.message} {...register('message')} />
            <ErrorText msg={errors.message?.message} />
          </label>
          <button
            type='submit'
            disabled={!formId || status === 'sending'}
            className='min-h-[52px] self-start rounded-md bg-accent px-8 text-[15px] font-bold text-on-accent disabled:cursor-not-allowed disabled:opacity-50'
          >
            {status === 'sending' ? '送信中…' : '送信する'}
          </button>
          <div aria-live='polite' className='text-sm'>
            {status === 'done' && <p className='m-0 text-accent'>送信しました。内容を確認のうえ、ご連絡いたします。</p>}
            {status === 'error' && <p className='m-0 text-red-500'>送信できませんでした。時間をおいて、もう一度お試しください。</p>}
          </div>
        </form>
      </div>
    </Layout>
  )
}

export default ContactPage

export const Head: HeadFC = () => <Seo title='Contact' path='/contact/' description='お仕事のご依頼・ご相談はこちらから。' />
