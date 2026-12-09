import React from 'react'
import type { GatsbySSR } from 'gatsby'

// 画面のちらつきを防ぐため、描画前にライト/ダークを決めます。
// 保存された設定がなければ OS の設定に合わせます。
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.add('dark')}})();`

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
  ])
}
