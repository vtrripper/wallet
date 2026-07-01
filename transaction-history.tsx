'use client'

import { useEffect, useRef, useState } from 'react'
import type { ChartPoint, CryptoId } from '@/lib/types'
import { CRYPTO_ASSETS } from '@/lib/store'
import { formatCurrency } from '@/lib/api'

interface PriceChartProps {
  data: ChartPoint[]
  cryptoId: CryptoId
  currentPrice: number
  change24h: number
}

export function PriceChart({ data, cryptoId, currentPrice, change24h }: PriceChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; value: number; time: string } | null>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  const crypto = CRYPTO_ASSETS[cryptoId]
  const isPositive = change24h >= 0

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const resizeObserver = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setDimensions({ width, height })
    })

    resizeObserver.observe(container)
    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || data.length === 0 || dimensions.width === 0) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const { width, height } = dimensions

    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Calculate bounds
    const padding = { top: 20, right: 20, bottom: 30, left: 20 }
    const chartWidth = width - padding.left - padding.right
    const chartHeight = height - padding.top - padding.bottom

    const values = data.map(d => d.value)
    const minValue = Math.min(...values) * 0.998
    const maxValue = Math.max(...values) * 1.002

    const getX = (i: number) => padding.left + (i / (data.length - 1)) * chartWidth
    const getY = (v: number) => padding.top + (1 - (v - minValue) / (maxValue - minValue)) * chartHeight

    // Draw gradient fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom)
    const color = crypto.color
    gradient.addColorStop(0, `${color}40`)
    gradient.addColorStop(1, `${color}00`)

    ctx.beginPath()
    ctx.moveTo(getX(0), height - padding.bottom)
    data.forEach((point, i) => {
      ctx.lineTo(getX(i), getY(point.value))
    })
    ctx.lineTo(getX(data.length - 1), height - padding.bottom)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Draw line
    ctx.beginPath()
    ctx.moveTo(getX(0), getY(data[0].value))
    
    // Smooth curve using quadratic bezier
    for (let i = 1; i < data.length; i++) {
      const xc = (getX(i - 1) + getX(i)) / 2
      const yc = (getY(data[i - 1].value) + getY(data[i].value)) / 2
      ctx.quadraticCurveTo(getX(i - 1), getY(data[i - 1].value), xc, yc)
    }
    ctx.lineTo(getX(data.length - 1), getY(data[data.length - 1].value))
    
    ctx.strokeStyle = color
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke()

    // Draw glow effect
    ctx.shadowColor = color
    ctx.shadowBlur = 10
    ctx.stroke()
    ctx.shadowBlur = 0

    // Draw current price line
    const currentY = getY(data[data.length - 1].value)
    ctx.beginPath()
    ctx.setLineDash([4, 4])
    ctx.moveTo(padding.left, currentY)
    ctx.lineTo(width - padding.right, currentY)
    ctx.strokeStyle = `${color}40`
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.setLineDash([])

    // Draw end point with pulse effect
    const endX = getX(data.length - 1)
    const endY = getY(data[data.length - 1].value)
    
    // Outer glow
    ctx.beginPath()
    ctx.arc(endX, endY, 8, 0, Math.PI * 2)
    ctx.fillStyle = `${color}30`
    ctx.fill()
    
    // Inner dot
    ctx.beginPath()
    ctx.arc(endX, endY, 4, 0, Math.PI * 2)
    ctx.fillStyle = color
    ctx.fill()

  }, [data, dimensions, crypto.color])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || data.length === 0) return
    
    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const padding = { left: 20, right: 20 }
    const chartWidth = dimensions.width - padding.left - padding.right
    
    const index = Math.round(((x - padding.left) / chartWidth) * (data.length - 1))
    const clampedIndex = Math.max(0, Math.min(data.length - 1, index))
    const point = data[clampedIndex]
    
    if (point) {
      const pointX = padding.left + (clampedIndex / (data.length - 1)) * chartWidth
      const values = data.map(d => d.value)
      const minValue = Math.min(...values) * 0.998
      const maxValue = Math.max(...values) * 1.002
      const chartHeight = dimensions.height - 50
      const pointY = 20 + (1 - (point.value - minValue) / (maxValue - minValue)) * chartHeight
      
      setHoveredPoint({
        x: pointX,
        y: pointY,
        value: point.value,
        time: new Date(point.time).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      })
    }
  }

  const handleMouseLeave = () => {
    setHoveredPoint(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Preço atual</p>
          <p className="text-2xl font-bold tabular-nums">{formatCurrency(currentPrice)}</p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium ${
          isPositive 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-red-500/20 text-red-400'
        }`}>
          <svg 
            className={`w-4 h-4 ${isPositive ? '' : 'rotate-180'}`}
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          {isPositive ? '+' : ''}{change24h.toFixed(2)}%
        </div>
      </div>

      <div ref={containerRef} className="relative h-48 w-full">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        />
        
        {hoveredPoint && (
          <div
            className="absolute pointer-events-none z-10 transition-all duration-75"
            style={{ left: hoveredPoint.x, top: hoveredPoint.y }}
          >
            <div className="relative -translate-x-1/2 -translate-y-full mb-2">
              <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-xl">
                <p className="text-xs text-muted-foreground">{hoveredPoint.time}</p>
                <p className="text-sm font-semibold">{formatCurrency(hoveredPoint.value)}</p>
              </div>
            </div>
            <div 
              className="w-3 h-3 rounded-full border-2 -translate-x-1/2 -translate-y-1/2"
              style={{ 
                backgroundColor: crypto.color,
                borderColor: 'white',
                boxShadow: `0 0 10px ${crypto.color}`
              }}
            />
          </div>
        )}
      </div>

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>24h atrás</span>
        <span>Agora</span>
      </div>
    </div>
  )
}
