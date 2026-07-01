'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  User, 
  Settings, 
  Shield, 
  Lock, 
  LogOut, 
  ChevronRight,
  Camera,
  X,
  Check,
  Moon,
  Bell
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { setStoredUser, getProfileData, setProfileData } from '@/lib/store'
import type { User as UserType } from '@/lib/types'
import { cn } from '@/lib/utils'

interface ProfileMenuProps {
  user: UserType
  onProfileUpdate?: () => void
}

export function ProfileMenu({ user, onProfileUpdate }: ProfileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [avatar, setAvatar] = useState<string | null>(null)
  const [displayName, setDisplayName] = useState(user.displayName)
  const [editingName, setEditingName] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  useEffect(() => {
    const profile = getProfileData()
    setAvatar(profile.avatar)
    setDisplayName(profile.displayName || user.displayName)
  }, [user.displayName])

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setAvatar(base64)
        setProfileData({ avatar: base64, displayName })
        onProfileUpdate?.()
      }
      reader.readAsDataURL(file)
    }
  }

  const handleNameSave = () => {
    setProfileData({ avatar, displayName })
    setEditingName(false)
    onProfileUpdate?.()
  }

  const handleLogout = () => {
    setStoredUser(null)
    router.push('/')
  }

  const menuItems = [
    { icon: Settings, label: 'Configurações', onClick: () => setShowSettings(true) },
    { icon: Shield, label: 'Privacidade', onClick: () => {} },
    { icon: Lock, label: 'Segurança', onClick: () => {} },
    { icon: Moon, label: 'Tema Escuro', onClick: () => {}, toggle: true },
    { icon: Bell, label: 'Notificações', onClick: () => {}, toggle: true },
  ]

  return (
    <>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 hover:border-primary transition-colors"
      >
        {avatar ? (
          <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
            <span className="text-white font-bold">
              {displayName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </button>

      {/* Profile Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-end p-4">
          <div 
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          />
          
          <div className="relative w-full max-w-xs mt-16 mr-4 bg-card rounded-2xl shadow-2xl border border-border animate-slide-in-right overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-border bg-gradient-to-r from-amber-500/10 to-orange-500/10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30 group"
                  >
                    {avatar ? (
                      <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                        <span className="text-white text-2xl font-bold">
                          {displayName.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-5 h-5 text-white" />
                    </div>
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  {editingName ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="flex-1 px-2 py-1 bg-input rounded border border-border focus:border-primary focus:outline-none text-sm"
                        autoFocus
                      />
                      <button
                        onClick={handleNameSave}
                        className="p-1 rounded bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setEditingName(true)}
                      className="text-left group"
                    >
                      <p className="font-semibold group-hover:text-primary transition-colors">
                        {displayName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        @{user.username}
                      </p>
                    </button>
                  )}
                  {user.isAdmin && (
                    <span className="inline-block mt-1 px-2 py-0.5 bg-amber-500/20 text-amber-400 text-xs rounded-full">
                      Admin
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <div className="p-2">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {item.toggle ? (
                    <div className="w-8 h-5 bg-muted rounded-full relative">
                      <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform" />
                    </div>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              ))}
            </div>

            {/* Logout */}
            <div className="p-2 border-t border-border">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Sair</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSettings(false)}
          />
          
          <div className="relative w-full max-w-md bg-card rounded-2xl shadow-2xl border border-border animate-scale-in overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-xl font-bold">Configurações</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">
                  Conta
                </h4>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nome de exibição</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-input rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <input
                    type="email"
                    value={`${user.username.toLowerCase()}@apexvault.com`}
                    disabled
                    className="w-full px-4 py-2.5 bg-muted rounded-lg border border-border text-muted-foreground"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">
                  Preferências
                </h4>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm">Moeda padrão</span>
                  <select className="px-3 py-1.5 bg-input rounded-lg border border-border focus:border-primary focus:outline-none text-sm">
                    <option>BRL - Real</option>
                    <option>USD - Dólar</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm">Idioma</span>
                  <select className="px-3 py-1.5 bg-input rounded-lg border border-border focus:border-primary focus:outline-none text-sm">
                    <option>Português</option>
                    <option>English</option>
                  </select>
                </div>
              </div>

              <Button 
                onClick={() => {
                  handleNameSave()
                  setShowSettings(false)
                }}
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700"
              >
                Salvar alterações
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
