'use client'

import { useEffect } from 'react'
import { LayoutUtama } from '../../komponen/layout/layout-utama'
import { DaftarPosting } from '../beranda/komponen/daftar-posting'
import { FormBuatPosting } from '../beranda/komponen/form-buat-posting'
import { SidebarKanan } from '../beranda/komponen/sidebar-kanan'
import { gunakanPosting } from '../../toko/posting'
import { Tombol } from '../../komponen/ui/tombol'
import { Plus, RefreshCw } from 'lucide-react'

export function HalamanBeranda() {
  const { 
    daftarPosting, 
    sedangMemuat, 
    sedangMemuatLebih,
    masihAdaData,
    halamanSekarang,
    error,
    muatPosting 
  } = gunakanPosting()

  useEffect(() => {
    if (daftarPosting.length === 0) {
      muatPosting(1)
    }
  }, [daftarPosting.length, muatPosting])

  const handleMuatLebih = () => {
    if (masihAdaData && !sedangMemuatLebih) {
      muatPosting(halamanSekarang + 1)
    }
  }

  const handleRefresh = () => {
    muatPosting(1)
  }

  return (
    <LayoutUtama>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
          <div className="container flex h-14 items-center justify-between">
            <h1 className="text-xl font-bold text-unp-biru-700">
              Beranda
            </h1>
            <div className="flex items-center gap-2">
              <Tombol
                varian="ghost"
                ukuran="icon"
                onClick={handleRefresh}
                disabled={sedangMemuat}
                aria-label="Refresh posting"
              >
                <RefreshCw className={`h-4 w-4 ${sedangMemuat ? 'animate-spin' : ''}`} />
              </Tombol>
            </div>
          </div>
        </header>

        {/* Konten Utama */}
        <main id="konten-utama" className="container py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Kolom Utama */}
            <div className="lg:col-span-3 space-y-6">
              {/* Form Buat Posting */}
              <section aria-label="Buat posting baru">
                <FormBuatPosting />
              </section>

              {/* Daftar Posting */}
              <section aria-label="Timeline posting">
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-red-700 text-sm font-medium">
                      Terjadi kesalahan: {error}
                    </p>
                    <Tombol
                      varian="outline"
                      ukuran="sm"
                      className="mt-2"
                      onClick={handleRefresh}
                    >
                      Coba Lagi
                    </Tombol>
                  </div>
                )}

                {sedangMemuat && daftarPosting.length === 0 ? (
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-white rounded-lg border p-4 space-y-3">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                            <div className="space-y-2">
                              <div className="h-4 bg-gray-200 rounded w-32" />
                              <div className="h-3 bg-gray-200 rounded w-24" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded w-full" />
                            <div className="h-4 bg-gray-200 rounded w-3/4" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <DaftarPosting posting={daftarPosting} />
                    
                    {masihAdaData && (
                      <div className="flex justify-center pt-6">
                        <Tombol
                          varian="outline"
                          onClick={handleMuatLebih}
                          disabled={sedangMemuatLebih}
                          className="w-full max-w-xs"
                        >
                          {sedangMemuatLebih ? (
                            <>
                              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                              Memuat...
                            </>
                          ) : (
                            'Muat Lebih Banyak'
                          )}
                        </Tombol>
                      </div>
                    )}
                    
                    {!masihAdaData && daftarPosting.length > 0 && (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground">
                          Anda telah melihat semua posting
                        </p>
                      </div>
                    )}
                  </>
                )}

                {!sedangMemuat && daftarPosting.length === 0 && !error && (
                  <div className="text-center py-12">
                    <div className="mb-4">
                      <Plus className="mx-auto h-12 w-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      Belum ada posting
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      Jadilah yang pertama membuat posting di timeline
                    </p>
                  </div>
                )}
              </section>
            </div>

            {/* Sidebar Kanan */}
            <aside className="hidden lg:block">
              <SidebarKanan />
            </aside>
          </div>
        </main>
      </div>
    </LayoutUtama>
  )
}