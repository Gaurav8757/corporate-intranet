import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from './Button'

export const Carousel = ({ items = [], renderItem, autoPlay = true, interval = 5000 }) => {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length)
  }

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length)
  }

  useEffect(() => {
    if (!autoPlay || items.length <= 1) return
    const timer = setInterval(handleNext, interval)
    return () => clearInterval(timer)
  }, [items.length, autoPlay, interval])

  if (items.length === 0) return null

  return (
    <div className="relative group overflow-hidden rounded-xl bg-slate-800/40 border border-slate-700 p-6 flex flex-col items-center justify-center min-h-[220px]">
      <div className="w-full h-full transition-all duration-500 ease-in-out transform">
        {renderItem(items[activeIndex])}
      </div>

      {items.length > 1 && (
        <>
          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 rounded-full hover:bg-slate-900 text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-slate-900/60 rounded-full hover:bg-slate-900 text-slate-400 hover:text-white transition-all opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicator Dots */}
          <div className="flex gap-1.5 mt-4">
            {items.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  activeIndex === i ? 'bg-brand-500 w-4' : 'bg-slate-600 hover:bg-slate-500'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
export default Carousel;
