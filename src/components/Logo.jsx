import React from 'react'

export default function Logo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="8" fill="#15803D"/>
      <path d="M12 28V12L16 20L20 12L24 20L28 12V28" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="16" cy="20" r="1.5" fill="white"/>
      <circle cx="24" cy="20" r="1.5" fill="white"/>
    </svg>
  )
}
