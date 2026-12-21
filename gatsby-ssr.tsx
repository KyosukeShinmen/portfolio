import React from 'react'
import type { GatsbySSR } from 'gatsby'

// 画面のちらつきを防ぐため、描画前にライト/ダークを決めます。
// 保存された設定がなければ OS の設定に合わせます。
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.add('dark')}})();`

// Google Analytics 4 の測定ID(G-XXXXXXXXXX)。GitHub の Variables(GATSBY_GA_MEASUREMENT_ID)で設定します。
// 未設定のとき・本番ビルド以外では計測タグを出しません。
// ページビューは GA4 の拡張計測機能(ページの読み込み+ブラウザの履歴イベント)に任せます。
const gaId = process.env.NODE_ENV === 'production' ? process.env.GATSBY_GA_MEASUREMENT_ID : undefined
const gaScript = `if(!(navigator.doNotTrack=='1'||window.doNotTrack=='1')){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${gaId}';document.head.appendChild(s)}`

export const onRenderBody: GatsbySSR['onRenderBody'] = ({ setHtmlAttributes, setHeadComponents }) => {
  setHtmlAttributes({ lang: 'ja' })
  setHeadComponents([
    <script key='theme' dangerouslySetInnerHTML={{ __html: themeScript }} />,
    <link key='gf-pre' rel='preconnect' href='https://fonts.googleapis.com' />,
    <link key='gf-pre2' rel='preconnect' href='https://fonts.gstatic.com' crossOrigin='anonymous' />,
    <link
      key='gf'
      rel='stylesheet'
      href='https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&family=Noto+Sans+JP:wght@400;500;700&display=swap'
    />,
    ...(gaId ? [<script key='ga' dangerouslySetInnerHTML={{ __html: gaScript }} />] : []),
  ])
}
