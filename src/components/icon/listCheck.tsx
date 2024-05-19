import React, { CSSProperties } from 'react'

interface Props {
  style?: CSSProperties
  color?: string
  width: string
  height: string
}

const IconListCheck: React.FC<Props> = (props) => (
  <svg
    fill={props.color ? props.color : 'currentColor'}
    strokeLinecap='round'
    strokeLinejoin='round'
    viewBox='0 0 24 24'
    width={props.width}
    height={props.height}
    style={props.style}
  >
    <path
      fill='currentColor'
      d='M15 6H3v2h12V6zM15 10H3v2h12v-2zM3 14h8v2H3v-2zM11.99 15.025l1.415-1.414 2.121 2.121 4.243-4.242 1.414 1.414-5.657 5.657-3.535-3.536z'
    />
  </svg>
)

export default IconListCheck
