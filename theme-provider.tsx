import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  className?: string
}

export function Logo({ size = 'md', showText = true, className }: LogoProps) {
  const sizes = {
    sm: { icon: 24, text: 'text-lg' },
    md: { icon: 32, text: 'text-xl' },
    lg: { icon: 48, text: 'text-3xl' },
    xl: { icon: 64, text: 'text-4xl' },
  }

  const { icon, text } = sizes[size]

  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        className="relative flex items-center justify-center"
        style={{ width: icon, height: icon }}
      >
        <div 
          className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-600 opacity-50 blur-md"
          style={{ transform: 'scale(1.2)' }}
        />
        
        <div className="relative flex items-center justify-center w-full h-full rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-yellow-600 shadow-lg">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-3/4 h-3/4"
          >
            <path
              d="M16 4L28 24H4L16 4Z"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M16 10L22 20H10L16 10Z"
              fill="rgba(255,255,255,0.3)"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="16" r="2" fill="white" />
            <path d="M16 18V21" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className={cn('font-bold tracking-tight bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent', text)}>
            ApexVault
          </span>
          {(size === 'lg' || size === 'xl') && (
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              Crypto Wallet
            </span>
          )}
        </div>
      )}
    </div>
  )
}
