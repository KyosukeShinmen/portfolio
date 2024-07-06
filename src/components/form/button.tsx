import React, { ButtonHTMLAttributes } from 'react'
import { tv } from 'tailwind-variants'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'small' | 'medium' | 'large'
  visual?: 'primary' | 'secondary' | 'alert'
  type?: 'submit' | 'button'
}

const Button: React.FC<Props> = ({
  children,
  size = 'medium',
  visual = 'primary',
  type = 'button',
  disabled = false,
}) => {
  const variant = tv({
    base: 'flex-row items-center group duration-150 ease-in-out gap-1 flex font-semibold whitespace-nowrap rounded-sm',
    variants: {
      size: {
        small: 'py-1 px-2 text-sm',
        medium: 'py-2 px-4',
        large: 'py-4 px-8 text-lg',
      },
      visual: {
        primary: 'bg-primary text-white',
        secondary:
          'border-primary border text-primary hover:bg-primary hover:text-white',
        alert: 'bg-red-600 text-white',
      },
      disabled: {
        true: 'bg-grey-400 text-white',
      },
    },
  })
  return (
    <button className={variant({ size, visual, disabled })} type={type}>
      {children}
    </button>
  )
}

export default Button
