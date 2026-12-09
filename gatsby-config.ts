import type { GatsbyConfig } from 'gatsby'
import path from 'path'

// 公開URL。GitHub の Variables(SITE_URL)で上書きできます。
const siteUrl = process.env.SITE_URL || 'https://portfolio.kyo-apps.com'

const config: GatsbyConfig = {
  siteMetadata: {
    title: 'Kyosuke Shimmen',
    titleTemplate: '%s | Kyosuke Shimmen',
    description:
      'Webアプリケーションエンジニア 新免杏輔(Kyosuke Shimmen)のポートフォリオ。業務システムからtoCサービス、SEOまで、フロントエンド・バックエンドを横断した実績を紹介しています。',
    siteUrl,
  },
  graphqlTypegen: true,
  trailingSlash: 'always',
  plugins: [
    'gatsby-plugin-postcss',
    'gatsby-plugin-image',
    'gatsby-plugin-sitemap',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Kyosuke Shimmen',
        short_name: 'K.Shimmen',
        start_url: '/',
        background_color: '#0a0f14',
        theme_color: '#0a0f14',
        display: 'minimal-ui',
        icon: 'src/images/icon.png',
      },
    },
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-source-filesystem',
      options: { name: 'images', path: './src/images/' },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: { name: 'works', path: './content/works/' },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: { name: 'blog', path: './content/blog/' },
    },
    'gatsby-transformer-remark',
    {
      resolve: 'gatsby-plugin-root-import',
      options: { resolveModules: [path.join(__dirname, 'src')] },
    },
  ],
}

export default config
