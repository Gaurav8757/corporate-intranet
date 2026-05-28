import React from 'react'

export const Card = ({ children, className = '', hoverEffect = true }) => {
  return (
    <div className={`glass rounded-xl p-5 transition-all duration-300 ${hoverEffect ? 'hover:border-slate-700 hover:shadow-xl hover:shadow-brand-500/5 hover:-translate-y-0.5' : ''} ${className}`}>
      {children}
    </div>
  )
}
export default Card;
