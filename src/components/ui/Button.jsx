import React from 'react'
import clsx from 'clsx'

const VARIANTS = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500',
  secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-100',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-50 dark:text-gray-200',
}

export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }){
  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-3 text-base'
  }

  return (
    <button
      {...props}
      className={clsx('inline-flex items-center justify-center rounded focus:outline-none focus:ring-2 focus:ring-offset-1', VARIANTS[variant], sizes[size], className)}
    >
      {children}
    </button>
  )
}
