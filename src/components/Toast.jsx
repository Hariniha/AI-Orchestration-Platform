import React, { useEffect } from 'react'
import { CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, InformationCircleIcon, XMarkIcon } from '@heroicons/react/24/outline'

export default function Toast({type='info', message, onClose, duration=5000}){
  const icons = {
    success: <CheckCircleIcon className="w-5 h-5 text-[color:#15803D]" />,
    error: <XCircleIcon className="w-5 h-5 text-[color:#DC2626]" />,
    warning: <ExclamationTriangleIcon className="w-5 h-5 text-[color:#D97706]" />,
    info: <InformationCircleIcon className="w-5 h-5 text-text-secondary" />,
  }

  useEffect(()=> {
    if(duration>0){
      const timer = setTimeout(onClose, duration)
      return ()=> clearTimeout(timer)
    }
  }, [duration, onClose])

  return (
    <div className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-warm p-4 flex items-start gap-3 max-w-sm">
      {icons[type]}
      <div className="flex-1 text-sm">{message}</div>
      <button onClick={onClose} className="p-1 rounded hover:bg-bg-cream">
        <XMarkIcon className="w-4 h-4" />
      </button>
    </div>
  )
}
