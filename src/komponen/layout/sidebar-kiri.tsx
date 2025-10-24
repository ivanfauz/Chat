'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '../../pustaka/utils'
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  User, 
  Settings,
  Users,
  Bookmark,
  TrendingUp,
  Calendar
} from 'lucide-react'

interface PropsSidebarKiri {
  onItemClick?: () => void
}

const itemNavigasi = [
  {
    nama: 'Beranda',
    href: '/',
    icon: Home,
    deskripsi: 'Timeline utama'
  },
  {
    nama: 'Pencarian',
    href: '/pencarian',
    icon: Search,
    deskripsi: 'Cari pengguna dan konten'
  },
  {
    nama: 'Notifikasi',
    href: '/notifikasi',
    icon: Bell,
    deskripsi: 'Aktivitas terbaru'
  },
  {
    nama: 'Pesan',
    href: '/pesan',
    icon: Mail,
    deskripsi: 'Chat dan percakapan'
  },
  {
    nama: 'Bookmark',
    href: '/bookmark',
    icon: Bookmark,
    deskripsi: 'Posting tersimpan'
  },
  {
    nama: 'Profil',
    href: '/profil',
    icon: User,
    deskripsi: 'Profil pengguna'
  },
  {
    nama: 'Komunitas',
    href: '/komunitas',
    icon: Users,
    deskripsi: 'Grup dan komunitas'
  },
  {
    nama: 'Trending',
    href: '/trending',
    icon: TrendingUp,
    deskripsi: 'Topik populer'
  },
  {
    nama: 'Acara',
    href: '/acara',
    icon: Calendar,
    deskripsi: 'Event kampus'
  },
  {
    nama: 'Pengaturan',
    href: '/pengaturan',
    icon: Settings,
    deskripsi: 'Konfigurasi akun'
  }
]

export function SidebarKiri({ onItemClick }: PropsSidebarKiri) {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col h-full bg-background border-r">
      <div className="flex-1 py-4">
        <div className="px-3 space-y-1">
          {itemNavigasi.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onItemClick}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  "hover:bg-accent hover:text-accent-foreground",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isActive 
                    ? "bg-unp-biru-50 text-unp-biru-700 border border-unp-biru-200 dark:bg-unp-biru-900/20 dark:text-unp-biru-300 dark:border-unp-biru-800" 
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label={item.deskripsi}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="truncate">{item.nama}</span>
                {isActive && (
                  <span className="sr-only">(halaman aktif)</span>
                )}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Footer dengan informasi UNP */}
      <div className="p-4 border-t bg-muted/30">
        <div className="text-center">
          <div className="mb-2">
            <div className="w-12 h-12 bg-unp-biru-600 rounded-lg mx-auto flex items-center justify-center">
              <span className="text-white font-bold text-lg">UNP</span>
            </div>
          </div>
          <h4 className="font-semibold text-sm text-foreground">
            Universitas Negeri Padang
          </h4>
          <p className="text-xs text-muted-foreground mt-1">
            Terdepan dan Terpercaya
          </p>
        </div>
      </div>
    </nav>
  )
}