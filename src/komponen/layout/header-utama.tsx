'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Tombol } from '../../komponen/ui/tombol'
import { Input } from '../../komponen/ui/input'
import { AvatarLengkap } from '../../komponen/ui/avatar'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../komponen/ui/dropdown-menu'
import { Badge } from '../../komponen/ui/badge'
import { gunakanKonteksAuth } from '../penyedia/penyedia-auth'
import { cn } from '../../pustaka/utils'
import { 
  Menu, 
  Search, 
  Bell, 
  MessageSquare, 
  Settings, 
  User, 
  LogOut,
  Sun,
  Moon,
  Monitor
} from 'lucide-react'
import { useTheme } from 'next-themes'

interface PropsHeaderUtama {
  onToggleSidebar: () => void
  sidebarTerbuka: boolean
}

export function HeaderUtama({ onToggleSidebar, sidebarTerbuka }: PropsHeaderUtama) {
  const router = useRouter()
  const { pengguna, keluar } = gunakanKonteksAuth()
  const { theme, setTheme } = useTheme()
  const [kueryPencarian, setKueryPencarian] = useState('')
  const [jumlahNotifikasi] = useState(3) // Mock notification count

  const handlePencarian = (e: React.FormEvent) => {
    e.preventDefault()
    if (kueryPencarian.trim()) {
      router.push(`/pencarian?q=${encodeURIComponent(kueryPencarian.trim())}`)
    }
  }

  const handleKeluar = () => {
    keluar()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            {/* Mobile Menu Button */}
            <Tombol
              varian="ghost"
              ukuran="icon"
              className="lg:hidden"
              onClick={onToggleSidebar}
              aria-label={sidebarTerbuka ? "Tutup menu" : "Buka menu"}
            >
              <Menu className="h-5 w-5" />
            </Tombol>

            {/* Logo */}
            <Link 
              href="/" 
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 bg-unp-biru-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">U</span>
              </div>
              <span className="font-bold text-xl text-unp-biru-700 hidden sm:block">
                UNP Chat
              </span>
            </Link>
          </div>

          {/* Center Section - Search */}
          <div className="flex-1 max-w-xl mx-4 hidden md:block">
            <form onSubmit={handlePencarian} className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari pengguna, posting, atau hashtag..."
                value={kueryPencarian}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKueryPencarian(e.target.value)}
                className="pl-10 pr-4"
                aria-label="Pencarian"
              />
            </form>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {/* Search Button - Mobile */}
            <Tombol
              varian="ghost"
              ukuran="icon"
              className="md:hidden"
              onClick={() => router.push('/pencarian')}
              aria-label="Pencarian"
            >
              <Search className="h-5 w-5" />
            </Tombol>

            {/* Notifications */}
            <div className="relative">
              <Tombol
                varian="ghost"
                ukuran="icon"
                onClick={() => router.push('/notifikasi')}
                aria-label={`Notifikasi${jumlahNotifikasi > 0 ? ` (${jumlahNotifikasi} baru)` : ''}`}
              >
                <Bell className="h-5 w-5" />
                {jumlahNotifikasi > 0 && (
                  <Badge 
                    className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500 text-white"
                    aria-hidden="true"
                  >
                    {jumlahNotifikasi > 9 ? '9+' : jumlahNotifikasi}
                  </Badge>
                )}
              </Tombol>
            </div>

            {/* Messages */}
            <Tombol
              varian="ghost"
              ukuran="icon"
              onClick={() => router.push('/pesan')}
              aria-label="Pesan"
            >
              <MessageSquare className="h-5 w-5" />
            </Tombol>

            {/* Theme Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Tombol varian="ghost" ukuran="icon" aria-label="Ubah tema">
                  <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                  <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                  <span className="sr-only">Ubah tema</span>
                </Tombol>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  <Sun className="mr-2 h-4 w-4" />
                  <span>Terang</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  <Moon className="mr-2 h-4 w-4" />
                  <span>Gelap</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  <Monitor className="mr-2 h-4 w-4" />
                  <span>Sistem</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Tombol varian="ghost" className="relative h-8 w-8 rounded-full p-0">
                  <AvatarLengkap
                    src={pengguna?.avatar}
                    nama={pengguna?.nama || 'User'}
                    ukuran="sm"
                    statusOnline={true}
                  />
                </Tombol>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {pengguna?.nama}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      @{pengguna?.namapengguna}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => router.push('/profil')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profil</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/pengaturan')}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Pengaturan</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleKeluar}
                  className="text-red-600 focus:text-red-600"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Keluar</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}