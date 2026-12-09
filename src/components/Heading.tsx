import React, { ReactNode } from 'react'

// 「// works」のような見出し
export const SectionTitle: React.FC<{ children: ReactNode; as?: 'h1' | 'h2' }> = ({ children, as = 'h2' }) => {
  const Tag = as
  return (
    <Tag className={`m-0 font-mono font-bold ${as === 'h1' ? 'text-[32px]' : 'text-[26px]'}`}>
      <span className='text-accent'>//</span> {children}
    </Tag>
  )
}

// 「## 経歴」のようなマークダウン風の見出し
export const MdTitle: React.FC<{ children: ReactNode }> = ({ children }) => (
  <h2 className='m-0 font-mono text-[22px] font-bold'>
    <span className='text-accent'>##</span> {children}
  </h2>
)

export const Chip: React.FC<{ children: ReactNode }> = ({ children }) => (
  <span className='rounded-md border border-line bg-panel px-2.5 py-1.5 font-mono text-[13px]'>{children}</span>
)
