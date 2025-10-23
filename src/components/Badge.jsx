import React from 'react'

export default function Badge({children, variant='default'}){
  const styles = {
    default: 'bg-[color:#F3F2F2] text-text-secondary',
    success: 'bg-[color:#15803D]/10 text-[color:#15803D]',
    warning: 'bg-[color:#D97706]/10 text-[color:#D97706]',
    danger: 'bg-[color:#DC2626]/10 text-[color:#DC2626]',
  }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[variant] || styles.default}`}>
      {children}
    </span>
  )
}
