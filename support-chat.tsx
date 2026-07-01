'use client'

import { useRef, useState, useEffect } from 'react'
import type { CryptoId } from '@/lib/types'
import { CRYPTO_ASSETS } from '@/lib/store'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CryptoSelectorProps {
  selected: CryptoId
  onSelect: (id: CryptoId) => void
}

const cryptoList: CryptoId[] = ['bitcoin', 'ethereum', 'dogecoin']

export function CryptoSelector({ selected, onSelect }: CryptoSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const currentIndex = cryptoList.indexOf(selected)

  const handlePrev = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : cryptoList.length - 1
    onSelect(cryptoList[newIndex])
  }

  const handleNext = () => {
    const newIndex = currentIndex < cryptoList.length - 1 ? currentIndex + 1 : 0
    onSelect(cryptoList[newIndex])
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (containerRef.current?.offsetLeft || 0))
    setScrollLeft(containerRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - (containerRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleMouseUp = () => {
    if (!isDragging) return
    setIsDragging(false)
    
    // Snap to nearest item
    if (containerRef.current) {
      const scrollPosition = containerRef.current.scrollLeft
      const itemWidth = containerRef.current.offsetWidth / 3
      const nearestIndex = Math.round(scrollPosition / itemWidth)
      const clampedIndex = Math.max(0, Math.min(cryptoList.length - 1, nearestIndex))
      onSelect(cryptoList[clampedIndex])
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true)
    setStartX(e.touches[0].pageX - (containerRef.current?.offsetLeft || 0))
    setScrollLeft(containerRef.current?.scrollLeft || 0)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return
    const x = e.touches[0].pageX - (containerRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (containerRef.current) {
      containerRef.current.scrollLeft = scrollLeft - walk
    }
  }

  useEffect(() => {
    // Keyboard navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        const newIndex = currentIndex > 0 ? currentIndex - 1 : cryptoList.length - 1
        onSelect(cryptoList[newIndex])
      }
      if (e.key === 'ArrowRight') {
        const newIndex = currentIndex < cryptoList.length - 1 ? currentIndex + 1 : 0
        onSelect(cryptoList[newIndex])
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex, onSelect])

  return (
    <div className="relative">
      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full bg-card/50 hover:bg-card border border-border/50 transition-all hover:scale-110"
          aria-label="Moeda anterior"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={containerRef}
          className="flex gap-3 overflow-hidden max-w-[320px] cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          {cryptoList.map((id) => {
            const crypto = CRYPTO_ASSETS[id]
            const isSelected = id === selected
            
            return (
              <button
                key={id}
                onClick={() => onSelect(id)}
                className={cn(
                  'flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300',
                  isSelected
                    ? 'bg-gradient-to-r shadow-lg scale-105'
                    : 'bg-card/50 hover:bg-card border border-border/50'
                )}
                style={isSelected ? {
                  background: `linear-gradient(135deg, ${crypto.color}40, ${crypto.color}20)`,
                  borderColor: crypto.color,
                  boxShadow: `0 4px 20px ${crypto.color}30`
                } : undefined}
              >
                <span 
                  className="text-xl font-bold"
                  style={{ color: isSelected ? crypto.color : undefined }}
                >
                  {crypto.icon}
                </span>
                <span className={cn(
                  'font-medium',
                  isSelected ? 'text-foreground' : 'text-muted-foreground'
                )}>
                  {crypto.symbol}
                </span>
              </button>
            )
          })}
        </div>

        <button
          onClick={handleNext}
          className="p-2 rounded-full bg-card/50 hover:bg-card border border-border/50 transition-all hover:scale-110"
          aria-label="Próxima moeda"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Indicator dots */}
      <div className="flex justify-center gap-2 mt-4">
        {cryptoList.map((id, index) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className={cn(
              'w-2 h-2 rounded-full transition-all duration-300',
              index === currentIndex
                ? 'w-6'
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            )}
            style={index === currentIndex ? { backgroundColor: CRYPTO_ASSETS[id].color } : undefined}
            aria-label={`Selecionar ${CRYPTO_ASSETS[id].name}`}
          />
        ))}
      </div>
    </div>
  )
}
