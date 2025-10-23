import React from 'react'
import Button from './Button'

export default function EmptyState({icon, title, description, actionLabel, onAction}){
  return (
    <div className="card text-center py-12">
      <div className="text-6xl mb-4">{icon || '📦'}</div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="text-sm text-text-secondary mb-4">{description}</div>
      {actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  )
}
