'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Logo } from '@/components/logo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { validateLogin, setStoredUser, getStoredUser } from '@/lib/store'
import { Eye, EyeOff, Lock, User, ArrowRight, Shield, Sparkles, TrendingUp } from 'lucide-react'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [checking, setChecking] = useState(true)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const checkUser = () => {
      try {
        const user = getStoredUser()
        if (user) {
          router.push(user.isAdmin ? '/admin' : '/dashboard')
        } else {
          setChecking(false)
        }
      } catch {
        setChecking(false)
      }
    }
    checkUser()
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800))

    const user = validateLogin(username, password)
    
    if (user) {
      setStoredUser(user)
      router.push(user.isAdmin ? '/admin' : '/dashboard')
    } else {
      setError('Usuário ou senha inválidos')
      setIsLoading(false)
    }
  }

  if (!mounted || checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-amber-500/5 to-transparent rounded-full" />
        </div>
      </div>

      {/* Left side - Branding */}
      <div className="hidden lg:flex flex-1 flex-col justify-center items-center p-12 relative">
        <div className="max-w-md space-y-8 animate-fade-in-up">
          <Logo size="xl" />
          
          <h1 className="text-4xl font-bold text-foreground leading-tight">
            Seu portal seguro para o{' '}
            <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent">
              futuro financeiro
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground leading-relaxed">
            Gerencie seus ativos digitais com tecnologia de ponta e segurança institucional.
          </p>

          <div className="grid gap-4 pt-4">
            {[
              { icon: Shield, text: 'Segurança de nível bancário' },
              { icon: TrendingUp, text: 'Cotações em tempo real' },
              { icon: Sparkles, text: 'Interface intuitiva e moderna' },
            ].map((item, i) => (
              <div 
                key={i} 
                className="flex items-center gap-3 text-muted-foreground animate-slide-in-right"
                style={{ animationDelay: `${0.2 + i * 0.1}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-amber-500" />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-12 relative">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex justify-center mb-8 animate-fade-in-up">
            <Logo size="lg" />
          </div>

          <Card className="glass-card border-0 shadow-2xl animate-scale-in">
            <CardHeader className="space-y-1 pb-4">
              <h2 className="text-2xl font-bold text-center">Bem-vindo de volta</h2>
              <p className="text-sm text-muted-foreground text-center">
                Entre com suas credenciais para acessar sua conta
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <Field>
                  <FieldLabel htmlFor="username">Usuário</FieldLabel>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="username"
                      type="text"
                      placeholder="Digite seu usuário"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="pl-10 h-12 bg-input/50 border-border/50 focus:border-primary/50 transition-colors"
                      required
                    />
                  </div>
                </Field>

                <Field>
                  <FieldLabel htmlFor="password">Senha</FieldLabel>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Digite sua senha"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-12 h-12 bg-input/50 border-border/50 focus:border-primary/50 transition-colors"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </Field>

                {error && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm animate-scale-in">
                    {error}
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full h-12 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 hover:from-amber-600 hover:via-orange-600 hover:to-yellow-700 text-black font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Entrar
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>

                <p className="text-center text-sm text-muted-foreground pt-2">
                  Não tem uma conta?{' '}
                  <button 
                    type="button"
                    className="text-primary hover:underline font-medium"
                  >
                    Clique aqui para criar
                  </button>
                </p>
              </form>
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground">
            Ao entrar, você concorda com nossos{' '}
            <span className="text-primary hover:underline cursor-pointer">Termos de Uso</span>
            {' '}e{' '}
            <span className="text-primary hover:underline cursor-pointer">Política de Privacidade</span>
          </p>
        </div>
      </div>
    </div>
  )
}
