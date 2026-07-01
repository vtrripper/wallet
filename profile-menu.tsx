'use client'

import { useEffect, useState } from 'react'
import type { CryptoId, PriceData } from '@/lib/types'
import { CRYPTO_ASSETS } from '@/lib/store'
import { formatCurrency, formatCrypto } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Eye, EyeOff, TrendingUp, TrendingDown, Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BalanceCardProps {
  cryptoId: CryptoId
  balance: number
  price: PriceData | null
}

export function BalanceCard({ cryptoId, balance, price }: BalanceCardProps) {
  const [showBalance, setShowBalance] = useState(true)
  const [displayedValue, setDisplayedValue] = useState(0)
  const crypto = CRYPTO_ASSETS[cryptoId]
  
  const totalValue = price ? balance * price.brl : 0
  const change24h = price?.brl_24h_change || 0
  const isPositive = change24h >= 0

  // Animate value change
  useEffect(() => {
    const duration = 1000
    const steps = 60
    const stepDuration = duration / steps
    const increment = (totalValue - displayedValue) / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      if (currentStep >= steps) {
        setDisplayedValue(totalValue)
        clearInterval(timer)
      } else {
        setDisplayedValue(prev => prev + increment)
      }
    }, stepDuration)

    return () => clearInterval(timer)
  }, [totalValue])

  return (
    <Card 
      className="relative overflow-hidden border-0 shadow-2xl transition-all duration-500"
      style={{ background: crypto.bgGradient }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20 animate-pulse"
          style={{ backgroundColor: crypto.color }}
        />
        <div 
          className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full opacity-10 animate-pulse"
          style={{ backgroundColor: crypto.color, animationDelay: '0.5s' }}
        />
      </div>

      <CardContent className="relative p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg"
              style={{ 
                backgroundColor: `${crypto.color}30`,
                color: crypto.color 
              }}
            >
              {crypto.icon}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Saldo Total</p>
              <p className="font-semibold">{crypto.name}</p>
            </div>
          </div>
          
          <button
            onClick={() => setShowBalance(!showBalance)}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label={showBalance ? 'Ocultar saldo' : 'Mostrar saldo'}
          >
            {showBalance ? (
              <Eye className="w-5 h-5 text-muted-foreground" />
            ) : (
              <EyeOff className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
        </div>

        {/* Balance */}
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tabular-nums tracking-tight">
              {showBalance ? formatCrypto(balance, 5) : '••••••'}
            </span>
            <span className="text-lg text-muted-foreground">{crypto.symbol}</span>
          </div>
          
          <div className="flex items-center gap-3">
            <p className="text-xl text-muted-foreground tabular-nums">
              {showBalance ? formatCurrency(displayedValue) : 'R$ •••••••'}
            </p>
            
            {price && (
              <div className={cn(
                'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium transition-all',
                isPositive 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              )}>
                {isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {isPositive ? '+' : ''}{change24h.toFixed(2)}%
              </div>
            )}
          </div>
        </div>

        {/* Portfolio stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Wallet className="w-3 h-3" />
              Quantidade
            </p>
            <p className="font-semibold tabular-nums">
              {showBalance ? formatCrypto(balance, 5) : '••••'} {crypto.symbol}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Cotação atual</p>
            <p className="font-semibold tabular-nums">
              {price ? formatCurrency(price.brl) : 'Carregando...'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
