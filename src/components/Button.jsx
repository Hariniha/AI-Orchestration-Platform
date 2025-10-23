import React from 'react'

export default function Button({children, variant='primary', className='', ...rest}){
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium'
  const styles = variant === 'primary' ? 'bg-[color:#15803D] text-white hover:opacity-95' : 'border border-[color:#D6D3D1] bg-white text-text-primary'
  return <button className={`${base} ${styles} ${className}`} {...rest}>{children}</button>
}
