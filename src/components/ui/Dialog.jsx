import React from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'

export const Dialog = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-lg glass-premium rounded-2xl overflow-hidden shadow-2xl transform transition-all scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white tracking-wide">{title}</h3>
          <Button variant="ghost" size="sm" onClick={onClose} className="p-1 hover:bg-slate-800 rounded-lg">
            <X className="w-5 h-5 text-slate-400 hover:text-white" />
          </Button>
        </div>
        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto text-slate-300">
          {children}
        </div>
      </div>
    </div>
  )
}
export default Dialog;
