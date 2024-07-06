import React, { forwardRef, InputHTMLAttributes } from 'react'
import { tv } from 'tailwind-variants'

interface Props extends InputHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
  errorMessage?: string
  rows?: number
}

const TextBox = forwardRef<HTMLTextAreaElement, Props>(
  ({ hasError = false, errorMessage, rows = 5, ...props }, ref) => {
    const variant = tv({
      base: 'block w-full bg-gray-200 text-gray-700 border rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white',
      variants: {
        hasError: {
          true: 'bg-red-100 border-red-400',
        },
      },
    })
    return (
      <div className='w-full mb-6'>
        <textarea
          ref={ref}
          rows={rows}
          className={variant({ hasError })}
          {...props}
        />
        {hasError && (
          <p className='text-red-500 text-xs italic'>{errorMessage}</p>
        )}
      </div>
    )
  }
)

export default TextBox
