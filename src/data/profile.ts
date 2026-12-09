// プロフィール情報。サイト全体で使う文言はここにまとめています。
// 値が null の項目は、サイト上に表示されません。

export const profile = {
  nameJa: '新免 杏輔',
  nameEn: 'Kyosuke Shimmen',
  role: 'Webアプリケーションエンジニア',
  location: '東京都',
  // 例: '新規案件受付中' / '2027年4月から参画可能'。null で非表示
  availability: null as string | null,
  links: [{ label: 'GitHub', url: 'https://github.com/KyosukeShinmen' }],

  // トップページのプロフィール文
  bio: '金融・基幹系の業務システムから、大手ECモールや物件検索サイトなどのtoCサービス、オウンドメディアのSEOまで。フロントエンド・バックエンド・インフラを横断しながら、要件定義から設計・実装・テストまで幅広く担当してきました。リードやサブリーダーとして、設計方針づくりやレビュー体制の整備にも取り組んでいます。',

  // Profile ページの自己紹介(段落ごと)
  intro: [
    '東京を拠点に活動するWebアプリケーションエンジニアです。TypeScriptを中心に、フロントエンド・バックエンド・インフラ、そしてSEOやコンテンツ企画まで、領域をまたいでプロダクト開発に携わってきました。',
    '強みは、要件が固まっていない状況でも課題を構造化し、設計・ドキュメント整備・レビューを通じて開発を前に進められることです。設計・実装・テストを受け身でこなすのではなく、顧客との調整や設計方針づくりにも自分から踏み込む姿勢を、これまでのお客様に評価していただいてきました。',
    '今後は技術とチーム運営の経験を活かし、プロジェクト全体を見渡すマネジメント領域にも挑戦していきます。',
  ],

  domains: ['業務システム', 'toC Webサービス', 'SEO', 'Frontend', 'Backend'],

  strengths: [
    {
      title: '曖昧な要件を、動く設計に',
      body: '要件や資料が不十分な状況でも、既存システムの挙動を読み解いて全体像を整理し、チームが迷わず実装できる設計方針に落とし込みます。',
    },
    {
      title: 'フロントからインフラまで横断',
      body: 'Vue.js / React のフロントエンドから、Java・PHP・Python のバックエンド、DB設計、AWS や Kubernetes 上の運用まで。レイヤーをまたぐ不具合調査も得意です。',
    },
    {
      title: 'チームの品質を底上げ',
      body: 'リード・サブリーダーとして、設計方針の共有やレビュー体制づくりを担当。AIを活用した設計レビュー支援の仕組みづくりにも取り組んでいます。',
    },
    {
      title: '事業に効くWebづくり',
      body: '大手ECモールや物件・中古車検索などのtoCサービス開発に加え、オウンドメディアのSEO・コンテンツ企画まで。技術と集客の両面から貢献します。',
    },
  ],

  skills: [
    { name: 'languages', items: ['TypeScript (7年)', 'Java (5年)', 'PHP (5年)', 'Python (1年)'] },
    { name: 'frontend', items: ['Vue.js', 'Nuxt.js', 'React', 'Next.js', 'Gatsby'] },
    { name: 'backend', items: ['Spring Boot', 'Laravel', 'FuelPHP', 'FastAPI'] },
    { name: 'database', items: ['MySQL', 'PostgreSQL', 'SQL Server', 'Oracle'] },
    { name: 'infra / tools', items: ['AWS', 'Kubernetes', 'Argo CD', 'Jenkins', 'nginx', 'Elasticsearch', 'GitHub', 'Swagger'] },
    { name: 'marketing', items: ['SEO', 'コンテンツ企画', 'SEOライティング'] },
  ],

  // 経歴(新しい順)。slug は content/works/ のファイル名
  career: [
    { period: '2026.04 – 現在', title: '金融機関向けドキュメント管理システムのクラウド移行', role: 'アプリチーム サブリーダー', slug: 'finance-document-cloud-migration' },
    { period: '2025.09 – 2026.02', title: '申込みシステムの新規開発', role: '設計リード', slug: 'application-system' },
    { period: '2023.06 – 2025.08', title: '中古車販売事業者向け 基幹システムの保守・周辺システム開発', role: 'リードエンジニア', slug: 'used-car-core-system' },
    { period: '2023.06 – 2025.08', title: '大手ECモールのコア基盤開発', role: 'サブリーダー', slug: 'ec-mall-core' },
    { period: 'それ以前', title: '物件・中古車検索サイト、人材マッチングサイト、オウンドメディア、勤怠管理システムなど', role: 'フロントエンド / リードエンジニア / PMO', slug: null },
  ],

  // 働き方。null の項目は非表示
  workStyle: [
    { label: '拠点', value: '東京都' as string | null },
    { label: '稼働', value: null as string | null },
    { label: '働き方', value: null as string | null },
    { label: '契約形態', value: null as string | null },
  ],
}
