'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '../../pustaka/utils'
import { Badge } from '../../komponen/ui/badge'
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  User
} from 'lucide-react'

const itemNavigasiMobile = [
  {
    nama: 'Beranda',
    href: '/',
    icon: Home,
    badge: 0
  },
  {
    nama: 'Pencarian',
    href: '/pencarian',
    icon: Search,
    badge: 0
  },
  {
    nama: 'Notifikasi',
    href: '/notifikasi',
    icon: Bell,
    badge: 3
  },
  {
    nama: 'Pesan',
    href: '/pesan',
    icon: Mail,
    badge: 2
  },
  {
    nama: 'Profil',
    href: '/profil',
    icon: User,
    badge: 0
  }
]

export function NavigasiMobile() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t lg:hidden">
      <div className="flex items-center justify-around py-2">
        {itemNavigasiMobile.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                isActive 
                  ? "text-unp-biru-600" 
                  : "text-muted-foreground hover:text-foreground"
              )}
              aria-label={item.nama}
            >
              <div className="relative">
                <Icon 
                  className={cn(
                    "h-5 w-5",
                    isActive && "fill-current"
                  )} 
                  aria-hidden="true" 
                />
                {item.badge > 0 && (
                  <Badge 
                    className="absolute -top-2 -right-2 h-4 w-4 flex items-center justify-center p-0 text-xs bg-red-500 text-white"
                    aria-label={`${item.badge} notifikasi baru`}
                  >
                    {item.badge > 9 ? '9+' : item.badge}
                  </Badge>
                )}
              </div>
              <span className="text-xs font-medium truncate">
                {item.nama}
              </span>
              {isActive && (
                <span className="sr-only">(halaman aktif)</span>
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}