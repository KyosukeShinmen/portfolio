import type { GatsbyConfig } from 'gatsby'
import path from 'path'

// 公開URL。GitHub の Variables(SITE_URL)で上書きできます。
const siteUrl = process.env.SITE_URL || 'https://kyo-apps.com'

// Google Analytics 4 の測定ID(G-XXXXXXXXXX)。GitHub の Variables(GATSBY_GA_MEASUREMENT_ID)で設定します。
// 未設定のときは計測タグを出しません。
const gaMeasurementId = process.env.GATSBY_GA_MEASUREMENT_ID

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
    ...(gaMeasurementId
      ? [
          {
            resolve: 'gatsby-plugin-google-gtag',
            options: {
              trackingIds: [gaMeasurementId],
              pluginConfig: { head: true, respectDNT: true },
            },
          },
        ]
      : []),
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
    {
      // Work/Blog 記事の画像。Obsidian の Vault 直下 assets/ と同じ構成
      resolve: 'gatsby-source-filesystem',
      options: { name: 'assets', path: './content/assets/' },
    },
    {
      resolve: 'gatsby-transformer-remark',
      options: {
        plugins: [
          'gatsby-remark-decode-image-urls',
          {
            resolve: 'gatsby-remark-images',
            options: {
              maxWidth: 960,
              linkImagesToOriginal: false,
              backgroundColor: 'transparent',
              withWebp: true,
              withAvif: true,
            },
          },
          // GIF・SVG など gatsby-remark-images が扱わないファイルはそのままコピーする
          'gatsby-remark-copy-linked-files',
        ],
      },
    },
    {
      resolve: 'gatsby-plugin-root-import',
      options: { resolveModules: [path.join(__dirname, 'src')] },
    },
  ],
}

export default config
