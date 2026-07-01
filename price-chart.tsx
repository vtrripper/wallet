'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  MessageCircle, 
  History,
  X,
  Copy,
  QrCode,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface ActionButtonsProps {
  onHistoryClick: () => void
  onSupportClick: () => void
}

export function ActionButtons({ onHistoryClick, onSupportClick }: ActionButtonsProps) {
  const [activeModal, setActiveModal] = useState<'deposit' | 'withdraw' | null>(null)
  const [copied, setCopied] = useState(false)

  const actions = [
    { 
      id: 'deposit' as const, 
      label: 'Depositar', 
      icon: ArrowDownToLine, 
      color: 'from-green-500 to-emerald-600',
      onClick: () => setActiveModal('deposit')
    },
    { 
      id: 'withdraw' as const, 
      label: 'Sacar', 
      icon: ArrowUpFromLine, 
      color: 'from-blue-500 to-indigo-600',
      onClick: () => setActiveModal('withdraw')
    },
    { 
      id: 'support' as const, 
      label: 'Suporte', 
      icon: MessageCircle, 
      color: 'from-purple-500 to-pink-600',
      onClick: onSupportClick
    },
    { 
      id: 'history' as const, 
      label: 'Extrato', 
      icon: History, 
      color: 'from-amber-500 to-orange-600',
      onClick: onHistoryClick
    },
  ]

  const handleCopy = () => {
    navigator.clipboard.writeText('bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={action.onClick}
            className="group flex flex-col items-center gap-2 p-4 rounded-2xl bg-card/50 hover:bg-card border border-border/50 hover:border-border transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            <div className={cn(
              'w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br shadow-lg transition-transform group-hover:scale-110',
              action.color
            )}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {action.label}
            </span>
          </button>
        ))}
      </div>

      {/* Deposit Modal */}
      {activeModal === 'deposit' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          />
          <div className="relative w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border animate-scale-in overflow-hidden">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Depositar</h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center">
                <div className="w-48 h-48 bg-white rounded-xl flex items-center justify-center p-4">
                  <QrCode className="w-full h-full text-black" />
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-muted-foreground text-center">
                  Escaneie o QR Code ou copie o endereço abaixo
                </p>
                
                <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                  <code className="flex-1 text-xs truncate font-mono">
                    bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                  </code>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    {copied ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-200">
                    Envie apenas Bitcoin para este endereço. Transações podem levar até 30 minutos para confirmar.
                  </p>
                </div>
              </div>

              <Button
                onClick={() => setActiveModal(null)}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
              >
                Fechar
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {activeModal === 'withdraw' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveModal(null)}
          />
          <div className="relative w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border animate-scale-in overflow-hidden">
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">Sacar</h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-2 rounded-lg hover:bg-muted transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Endereço de destino</label>
                  <input
                    type="text"
                    placeholder="Cole o endereço da carteira"
                    className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Quantidade</label>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="0.00000000"
                      className="w-full px-4 py-3 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors pr-16"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10 rounded transition-colors">
                      MAX
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-200">
                    Verifique o endereço com atenção. Transações não podem ser revertidas.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setActiveModal(null)}
                  className="flex-1"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={() => setActiveModal(null)}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700"
                >
                  Continuar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
