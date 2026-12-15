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
  bio: '社内の業務を支えるシステムから、一般の方が使うWebサービス、検索から人を集めるSEOまで。「何を作ればいいか」を一緒に整理するところから、設計・開発・公開後の運用まで、まとめてお任せいただけるWebアプリケーションエンジニアです。金融や中古車販売の業務システム、大手ECモールや物件検索サイトなど、さまざまな規模の開発に携わってきました。AIを活用したチーム開発を効率化や、品質強化にも取り組んでいます。',

  // Profile ページの自己紹介(段落ごと)
  intro: [
    '東京を拠点に、フリーランスのWebアプリケーションエンジニアとして活動しています。社内の業務を支えるシステムから、一般の方が使うWebサービス、検索から人を集めるためのSEOや記事づくりまで、画面の見た目から裏側の仕組み、サーバーの運用まで幅広く手がけてきました。',
    '得意なのは、やりたいことがまだ言葉になっていない段階から、一緒に整理して形にすることです。いまの業務や既存のシステムを読み解き、「何を作るか」「どこまでやるか」を図や文書にまとめてから開発に入るので、作ってみたら思っていたものと違った、という手戻りを減らせます。言われたことをこなすだけでなく、自分から提案して前に進める姿勢を、これまでのお客さまに評価していただいてきました。',
    '新しいWebサービスや業務システムの立ち上げはもちろん、古くなったシステムの作り直し、原因のわからない不具合の調査、検索からの集客の改善といったご相談もお受けしています。',
  ],

  domains: ['業務システム', 'Webサービス', 'SEO・集客', 'フロントエンド', 'バックエンド'],

  strengths: [
    {
      title: 'やりたいことを、作れる形に',
      body: '要望や資料がまだ固まっていなくても大丈夫です。いまの業務や既存のシステムの動きを調べて全体を整理し、何を作るかを図や文書で見える形にしてから開発に入ります。',
    },
    {
      title: '画面から裏側、サーバーまでまとめて',
      body: '画面のつくり(フロントエンド)から、データの処理や保存(バックエンド・データベース)、サーバーの準備や運用まで対応できます。担当が分かれていないので、どこに原因があるかわからない不具合もまとめて調べられます。',
    },
    {
      title: '進み具合が見えて、品質がそろう',
      body: 'リーダーとしてチームの設計やチェックの進め方を整えてきた経験を活かし、どこまで進んだか、何が決まっていないかを共有しながら進めます。AIを使ったチェックの仕組みも取り入れ、品質のばらつきを抑えています。',
    },
    {
      title: '作って終わりにしない、集客まで',
      body: '大手ECモールや物件・中古車検索などのWebサービス開発に加え、自社メディアの記事の企画やSEOも手がけてきました。作ったサイトに人が来るところまで、技術と集客の両面からお手伝いします。',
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
    { period: '2026.04 – 現在', title: '金融機関の文書管理システムを、クラウドのWebアプリへ作り直す', role: 'アプリチーム アーキテクト', slug: 'finance-document-cloud-migration' },
    { period: '2025.09 – 2026.02', title: '申込みシステムの新規開発', role: '設計リード', slug: 'application-system' },
    { period: '2023.06 – 2025.08', title: '中古車販売会社の基幹システムの保守と、周辺システムの開発', role: 'リードエンジニア', slug: 'used-car-core-system' },
    { period: '2023.06 – 2025.08', title: '大手ECモールの中心となる仕組みの開発', role: 'サブリーダー', slug: 'ec-mall-core' },
    { period: 'それ以前', title: '物件・中古車検索サイト、人材マッチングサイト、自社メディア、勤怠管理システムなど', role: 'フロントエンド / バックエンド / PMO', slug: null },
  ],

  // 働き方。null の項目は非表示
  workStyle: [
    { label: '拠点', value: '東京都' as string | null },
    { label: '稼働', value: 'リモート・出社' as string | null },
    { label: '働き方', value: 'フルリモート・ハイブリッド' as string | null },
    { label: '契約形態', value: 'フリーランス' as string | null },
  ],
}
