import Content from 'components/common/Content'
import KeyVisual from 'components/common/KeyVisual'
import SEO from 'components/common/Seo'
import Button from 'components/form/Button'
import InputText from 'components/form/InputText'
import Layout from 'components/layout'
import { HeadFC, PageProps } from 'gatsby'
import { StaticImage } from 'gatsby-plugin-image'
import React from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import TextBox from 'components/form/TextBox'

type ContactFormItem = {
  firstName: string
  lastName: string
  email: string
  content: string
}

const breadcrumbs = [
  { label: 'Home', url: '/' },
  { label: 'Contact us', url: '/contact/' },
]

const Contact: React.FC<PageProps> = () => {
  /**
   * form validator
   */
  const formSchema = z.object({
    firstName: z.string().min(1, {
      message: '必須',
    }),
    lastName: z.string().min(1, {
      message: '必須',
    }),
    email: z
      .string({
        required_error: 'メールアドレスは必須です',
      })
      .email({
        message: '正しいメールアドレスを入力してください',
      })
      .min(1, {
        message: '必須',
      }),
    content: z.string(),
  })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormItem>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit: SubmitHandler<ContactFormItem> = (data) => {
    const result = formSchema.safeParse(data)
    if (result.success) {
      // API呼び出し処理の追記
    }
  }

  return (
    <Layout breadcrumbs={breadcrumbs}>
      <main className='text-gray-600 text-opacity-85 pb-8'>
        <section>
          <KeyVisual title='お問合せ' subtitle='contact'>
            <StaticImage
              src='../images/contact.jpg'
              alt='key visual'
              style={{
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          </KeyVisual>
        </section>

        <section>
          <Content>
            <div className='col-span-full'>
              <div className='grid grid-flow-row gap-y-8'>
                <div className='grid grid-flow-row gap-y-5'>
                  <div className='grid grid-flow-row gap-y-2'>
                    <p className='text-sm font-serif uppercase'>Contact Us</p>
                    <h2 className='text-3xl font-bold'>お問合せ</h2>
                  </div>
                  <div className='grid grid-flow-row gap-y-3'>
                    <p>
                      以下のフォームを入力してください。確認次第ご連絡させていただきます。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Content>

          <Content>
            <form
              className='col-span-2 md:col-span-4 lg:col-span-8'
              onSubmit={handleSubmit(onSubmit)}
            >
              <div className='grid grid-cols-2 gap-2'>
                <dl>
                  <dt className='required'>氏</dt>
                  <dd>
                    <InputText
                      hasError={!!errors.lastName}
                      errorMessage={errors.lastName?.message}
                      placeholder='田中'
                      {...register('lastName', {
                        required: true,
                      })}
                    />
                  </dd>
                </dl>
                <dl>
                  <dt className='required'>名</dt>
                  <dd>
                    <InputText
                      hasError={!!errors.firstName}
                      errorMessage={errors.firstName?.message}
                      placeholder='太郎'
                      {...register('firstName', {
                        required: true,
                      })}
                    />
                  </dd>
                </dl>
              </div>
              <div className='grid'>
                <dl>
                  <dt className='required'>メールアドレス</dt>
                  <dd>
                    <InputText
                      hasError={!!errors.email}
                      errorMessage={errors.email?.message}
                      placeholder='xxxx@email.com'
                      {...register('email', {
                        required: true,
                      })}
                    />
                  </dd>
                </dl>
              </div>
              <div className='grid'>
                <dl>
                  <dt>お問合せ内容</dt>
                  <dd>
                    <TextBox
                      hasError={!!errors.content}
                      errorMessage={errors.content?.message}
                      placeholder='ご意見・ご質問など'
                      aria-rowcount={5}
                      {...register('content', {
                        required: true,
                      })}
                    />
                  </dd>
                </dl>
              </div>
              <Button type='submit'>送信</Button>
            </form>
          </Content>
        </section>
      </main>
    </Layout>
  )
}

export default Contact

export const Head: HeadFC = () => {
  return (
    <SEO
      title='お問合せ'
      description='ご意見・ご要望についてはこのページからお願いします。'
      breadcrumbs={breadcrumbs}
    />
  )
}
