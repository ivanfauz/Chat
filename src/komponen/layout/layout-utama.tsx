'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { HeaderUtama } from './header-utama'
import { SidebarKiri } from './sidebar-kiri'
import { NavigasiMobile } from './navigasi-mobile'
import { cn } from '../../pustaka/utils'

interface PropsLayoutUtama {
  children: React.ReactNode
}

export function LayoutUtama({ children }: PropsLayoutUtama) {
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()

  // Detect mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
      if (window.innerWidth >= 1024) {
        setSidebarTerbuka(false)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close sidebar when route changes on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarTerbuka(false)
    }
  }, [pathname, isMobile])

  const toggleSidebar = () => {
    setSidebarTerbuka(!sidebarTerbuka)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <HeaderUtama 
        onToggleSidebar={toggleSidebar}
        sidebarTerbuka={sidebarTerbuka}
      />

      <div className="flex">
        {/* Sidebar Kiri - Desktop */}
        <aside 
          className={cn(
            "hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16 lg:border-r",
            "bg-background z-20"
          )}
        >
          <SidebarKiri />
        </aside>

        {/* Sidebar Kiri - Mobile Overlay */}
        {isMobile && (
          <>
            {/* Backdrop */}
            {sidebarTerbuka && (
              <div
                className="fixed inset-0 bg-black/50 z-30 lg:hidden"
                onClick={() => setSidebarTerbuka(false)}
                aria-hidden="true"
              />
            )}
            
            {/* Mobile Sidebar */}
            <aside
              className={cn(
                "fixed inset-y-0 left-0 w-64 bg-background border-r z-40 lg:hidden",
                "transform transition-transform duration-300 ease-in-out pt-16",
                sidebarTerbuka ? "translate-x-0" : "-translate-x-full"
              )}
            >
              <SidebarKiri onItemClick={() => setSidebarTerbuka(false)} />
            </aside>
          </>
        )}

        {/* Konten Utama */}
        <main 
          className={cn(
            "flex-1 lg:ml-64",
            "pt-16" // Space for fixed header
          )}
        >
          {children}
        </main>
      </div>

      {/* Navigasi Mobile Bottom */}
      {isMobile && (
        <NavigasiMobile />
      )}
    </div>
  )
}