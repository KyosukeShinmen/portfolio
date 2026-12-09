import React, { useState } from 'react'

export type WorkItem = {
  slug: string
  title: string
  summary: string | null
  period: string | null
  role: string | null
  category: string | null
  categoryLabel: string | null
  stack: Array<string | null> | null
}

const tabs = [
  { key: 'all', label: 'all' },
  { key: 'biz', label: '業務システム' },
  { key: 'toc', label: 'toC' },
  { key: 'seo', label: 'SEO' },
]

// カテゴリのタブで実績を絞り込む
const WorkFilter: React.FC<{ works: WorkItem[]; children: (items: WorkItem[]) => React.ReactNode }> = ({ works, children }) => {
  const [cat, setCat] = useState('all')
  const visible = tabs.filter((t) => t.key === 'all' || works.some((w) => w.category === t.key))
  const items = works.filter((w) => cat === 'all' || w.category === cat)
  return (
    <>
      <div className='flex flex-wrap gap-2' role='group' aria-label='カテゴリで絞り込み'>
        {visible.map((t) => (
          <button
            key={t.key}
            type='button'
            onClick={() => setCat(t.key)}
            aria-pressed={cat === t.key}
            className={`min-h-[40px] rounded-full border px-4 font-mono text-[13px] ${
              cat === t.key ? 'border-accent bg-accent text-on-accent' : 'border-line text-fg'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {children(items)}
    </>
  )
}

export default WorkFilter
