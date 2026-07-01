'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/logo'
import { BalanceCard } from '@/components/balance-card'
import { PriceChart } from '@/components/price-chart'
import { CryptoSelector } from '@/components/crypto-selector'
import { ActionButtons } from '@/components/action-buttons'
import { SupportChat } from '@/components/support-chat'
import { TransactionHistory } from '@/components/transaction-history'
import { ProfileMenu } from '@/components/profile-menu'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  getStoredUser, 
  getWalletData, 
  setWalletData, 
  CRYPTO_ASSETS 
} from '@/lib/store'
import { fetchPrices, fetchPriceHistory } from '@/lib/api'
import type { CryptoId, PriceData, ChartPoint, User, WalletData } from '@/lib/types'
import { RefreshCw, TrendingUp, Wallet, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [walletData, setWalletDataState] = useState<WalletData | null>(null)
  const [prices, setPrices] = useState<Record<CryptoId, PriceData> | null>(null)
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showSupport, setShowSupport] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const storedUser = getStoredUser()
    if (!storedUser) {
      router.push('/')
      return
    }
    if (storedUser.isAdmin) {
      router.push('/admin')
      return
    }
    setUser(storedUser)
    setWalletDataState(getWalletData())
  }, [router])

  const selectedCrypto = walletData?.selectedCrypto || 'bitcoin'

  const loadPrices = useCallback(async () => {
    setIsRefreshing(true)
    try {
      const priceData = await fetchPrices()
      setPrices(priceData)
    } finally {
      setIsRefreshing(false)
    }
  }, [])

  const loadChartData = useCallback(async () => {
    const data = await fetchPriceHistory(selectedCrypto)
    setChartData(data)
  }, [selectedCrypto])

  useEffect(() => {
    if (!mounted || !user) return
    
    const init = async () => {
      setIsLoading(true)
      await Promise.all([loadPrices(), loadChartData()])
      setIsLoading(false)
      
      // Hide welcome after 3 seconds
      setTimeout(() => setShowWelcome(false), 3000)
    }
    
    init()
  }, [mounted, user, loadPrices, loadChartData])

  // Auto refresh prices every 30 seconds
  useEffect(() => {
    if (!mounted || !user) return
    
    const interval = setInterval(() => {
      loadPrices()
    }, 30000)
    
    return () => clearInterval(interval)
  }, [mounted, user, loadPrices])

  // Reload chart when crypto changes
  useEffect(() => {
    if (!mounted || !user || isLoading) return
    loadChartData()
  }, [selectedCrypto, mounted, user, isLoading, loadChartData])

  const handleCryptoChange = (crypto: CryptoId) => {
    if (!walletData) return
    const newData = { ...walletData, selectedCrypto: crypto }
    setWalletDataState(newData)
    setWalletData(newData)
  }

  const crypto = CRYPTO_ASSETS[selectedCrypto]
  const balance = walletData?.balances[selectedCrypto] || 0

  if (!mounted || !user || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Logo size="lg" />
          <div className="flex items-center gap-2 text-muted-foreground">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span>Carregando...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div 
      className="min-h-screen transition-all duration-700"
      style={{ 
        background: `linear-gradient(135deg, rgba(10,10,15,1) 0%, ${crypto.color}10 50%, rgba(10,10,15,1) 100%)` 
      }}
    >
      {/* Welcome overlay */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm animate-fade-in-up">
          <div className="text-center space-y-6 max-w-md px-6">
            <Logo size="xl" className="justify-center" />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">
                Bem-vindo, {user.displayName}
              </h1>
              <p className="text-muted-foreground">
                Seu painel seguro para monitoramento de ativos digitais.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Logo size="sm" />
          
          <div className="flex items-center gap-3">
            <button
              onClick={loadPrices}
              disabled={isRefreshing}
              className={cn(
                'p-2 rounded-lg hover:bg-muted/50 transition-all',
                isRefreshing && 'animate-spin'
              )}
              aria-label="Atualizar preços"
            >
              <RefreshCw className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <ProfileMenu user={user} />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Crypto Selector */}
        <div className="animate-fade-in-up">
          <CryptoSelector 
            selected={selectedCrypto} 
            onSelect={handleCryptoChange} 
          />
        </div>

        {/* Balance Card */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <BalanceCard
            cryptoId={selectedCrypto}
            balance={balance}
            price={prices?.[selectedCrypto] || null}
          />
        </div>

        {/* Action Buttons */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <ActionButtons
            onHistoryClick={() => setShowHistory(true)}
            onSupportClick={() => setShowSupport(true)}
          />
        </div>

        {/* Price Chart */}
        <Card className="glass-card border-border/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" style={{ color: crypto.color }} />
                Gráfico de Preços
              </CardTitle>
              <span className="text-xs text-muted-foreground">Últimas 24h</span>
            </div>
          </CardHeader>
          <CardContent>
            <PriceChart
              data={chartData}
              cryptoId={selectedCrypto}
              currentPrice={prices?.[selectedCrypto]?.brl || 0}
              change24h={prices?.[selectedCrypto]?.brl_24h_change || 0}
            />
          </CardContent>
        </Card>

        {/* Portfolio Summary */}
        <Card className="glass-card border-border/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2">
              <Wallet className="w-5 h-5" style={{ color: crypto.color }} />
              Resumo do Portfólio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {(['bitcoin', 'ethereum', 'dogecoin'] as CryptoId[]).map((cryptoId) => {
                const asset = CRYPTO_ASSETS[cryptoId]
                const assetBalance = walletData?.balances[cryptoId] || 0
                const price = prices?.[cryptoId]
                const value = price ? assetBalance * price.brl : 0
                const change = price?.brl_24h_change || 0
                const isPositive = change >= 0

                return (
                  <div 
                    key={cryptoId}
                    className={cn(
                      'flex items-center gap-4 p-3 rounded-xl transition-all cursor-pointer hover:bg-muted/30',
                      selectedCrypto === cryptoId && 'bg-muted/30 ring-1 ring-border'
                    )}
                    onClick={() => handleCryptoChange(cryptoId)}
                  >
                    <div 
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold"
                      style={{ 
                        backgroundColor: `${asset.color}20`,
                        color: asset.color 
                      }}
                    >
                      {asset.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">{asset.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {assetBalance.toLocaleString('pt-BR', { maximumFractionDigits: 5 })} {asset.symbol}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-semibold tabular-nums">
                        {value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </p>
                      <div className={cn(
                        'flex items-center justify-end gap-1 text-xs',
                        isPositive ? 'text-green-400' : 'text-red-400'
                      )}>
                        <TrendingUp className={cn('w-3 h-3', !isPositive && 'rotate-180')} />
                        {isPositive ? '+' : ''}{change.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Modals */}
      <SupportChat isOpen={showSupport} onClose={() => setShowSupport(false)} />
      <TransactionHistory
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        transactions={walletData?.transactions || []}
        prices={prices}
        selectedCrypto={selectedCrypto}
      />
    </div>
  )
}
