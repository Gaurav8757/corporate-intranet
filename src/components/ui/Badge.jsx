import React from 'react'

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const baseStyle = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide transition-all'
  const variants = {
    primary: 'bg-brand-500/10 text-brand-400 border border-brand-500/20',
    secondary: 'bg-slate-700 text-slate-300 border border-slate-600',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
    gold: 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30 shadow-[0_0_10px_rgba(234,179,8,0.15)]',
  }

  return (
    <span className={`${baseStyle} ${variants[variant] || variants.primary} ${className}`}>
      {children}
    </span>
  )
}
