import React from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'

export default function Modal({isOpen, onClose, title, children, footer}){
  if(!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg shadow-warm max-w-lg w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-bg-cream">
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-2 p-6 border-t">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
