'use client'

import { ThemeProvider } from 'next-themes'
import { TooltipProvider } from '../../komponen/ui/tooltip'
import { Toaster } from '../../komponen/ui/sonner'
import { PenyediaAuth } from './penyedia-auth'

interface PropsPenyediaRootLayout {
  children: React.ReactNode
}

export function PenyediaRootLayout({ children }: PropsPenyediaRootLayout) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <PenyediaAuth>
        <TooltipProvider>
          {children}
          <Toaster
            position="top-right"
            expand={false}
            richColors
            closeButton
          />
        </TooltipProvider>
      </PenyediaAuth>
    </ThemeProvider>
  )
}