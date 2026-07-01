'use client'

import type { Transaction, CryptoId, PriceData } from '@/lib/types'
import { CRYPTO_ASSETS } from '@/lib/store'
import { formatCrypto, formatCurrency, formatDate } from '@/lib/api'
import { X, ArrowDownLeft, ArrowUpRight, Download, Upload, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useState } from 'react'

interface TransactionHistoryProps {
  isOpen: boolean
  onClose: () => void
  transactions: Transaction[]
  prices: Record<CryptoId, PriceData> | null
  selectedCrypto: CryptoId
}

const TYPE_CONFIG = {
  deposit: { 
    label: 'Depósito', 
    icon: Download, 
    color: 'text-green-400',
    bg: 'bg-green-500/20'
  },
  withdraw: { 
    label: 'Saque', 
    icon: Upload, 
    color: 'text-red-400',
    bg: 'bg-red-500/20'
  },
  received: { 
    label: 'Recebido', 
    icon: ArrowDownLeft, 
    color: 'text-blue-400',
    bg: 'bg-blue-500/20'
  },
  sent: { 
    label: 'Enviado', 
    icon: ArrowUpRight, 
    color: 'text-orange-400',
    bg: 'bg-orange-500/20'
  },
}

export function TransactionHistory({ 
  isOpen, 
  onClose, 
  transactions, 
  prices,
  selectedCrypto 
}: TransactionHistoryProps) {
  const [filter, setFilter] = useState<'all' | CryptoId>('all')

  if (!isOpen) return null

  const filteredTransactions = transactions
    .filter(t => filter === 'all' || t.crypto === filter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg max-h-[80vh] bg-card rounded-2xl shadow-2xl border border-border animate-scale-in overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-xl font-bold">Histórico de Transações</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-muted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 p-4 border-b border-border overflow-x-auto">
          <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <button
            onClick={() => setFilter('all')}
            className={cn(
              'px-3 py-1.5 rounded-full text-sm font-medium transition-all',
              filter === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted hover:bg-muted/80'
            )}
          >
            Todas
          </button>
          {(['bitcoin', 'ethereum', 'dogecoin'] as CryptoId[]).map(crypto => {
            const asset = CRYPTO_ASSETS[crypto]
            return (
              <button
                key={crypto}
                onClick={() => setFilter(crypto)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap',
                  filter === crypto
                    ? 'text-black'
                    : 'bg-muted hover:bg-muted/80'
                )}
                style={filter === crypto ? { backgroundColor: asset.color } : undefined}
              >
                <span>{asset.icon}</span>
                {asset.symbol}
              </button>
            )
          })}
        </div>

        {/* Transactions List */}
        <div className="flex-1 overflow-y-auto">
          {filteredTransactions.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
              <p>Nenhuma transação encontrada</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {filteredTransactions.map((transaction, index) => {
                const config = TYPE_CONFIG[transaction.type]
                const crypto = CRYPTO_ASSETS[transaction.crypto]
                const price = prices?.[transaction.crypto]
                const valueInBrl = price ? transaction.amount * price.brl : 0
                const isIncoming = transaction.type === 'deposit' || transaction.type === 'received'

                return (
                  <div
                    key={transaction.id}
                    className="p-4 hover:bg-muted/30 transition-colors animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center',
                        config.bg
                      )}>
                        <config.icon className={cn('w-5 h-5', config.color)} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium">{config.label}</p>
                          <span 
                            className="text-xs px-1.5 py-0.5 rounded"
                            style={{ 
                              backgroundColor: `${crypto.color}20`,
                              color: crypto.color
                            }}
                          >
                            {crypto.symbol}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {transaction.description}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(transaction.date)}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className={cn(
                          'font-semibold tabular-nums',
                          isIncoming ? 'text-green-400' : 'text-red-400'
                        )}>
                          {isIncoming ? '+' : '-'}{formatCrypto(transaction.amount, 5)}
                        </p>
                        <p className="text-sm text-muted-foreground tabular-nums">
                          {price ? formatCurrency(valueInBrl) : '---'}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border bg-muted/30">
          <p className="text-center text-xs text-muted-foreground">
            Mostrando {filteredTransactions.length} transações
          </p>
        </div>
      </div>
    </div>
  )
}
