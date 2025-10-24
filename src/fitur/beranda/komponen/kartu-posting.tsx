'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Tombol } from '../../../komponen/ui/tombol'
import { AvatarLengkap } from '../../../komponen/ui/avatar'
import { Kartu, KontenKartu } from '../../../komponen/ui/kartu'
import { Badge } from '../../../komponen/ui/badge'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../komponen/ui/dropdown-menu'
import { gunakanPosting } from '../../../toko/posting'
import { gunakanKonteksAuth } from '../../../komponen/penyedia/penyedia-auth'
import { formatTanggalRelatif, formatAngka, cn } from '../../../pustaka/utils'
import { Posting } from '../../../tipe'
import { 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark,
  MoreHorizontal,
  Edit,
  Trash,
  Flag,
  ExternalLink,
  Globe,
  Users,
  Lock
} from 'lucide-react'

interface PropsKartuPosting {
  posting: Posting
}

export function KartuPosting({ posting }: PropsKartuPosting) {
  const { pengguna } = gunakanKonteksAuth()
  const { sukaPosting, bagikanPosting, hapusPosting } = gunakanPosting()
  const [sedangMenyukai, setSedangMenyukai] = useState(false)
  const [sedangMembagikan, setSedangMembagikan] = useState(false)

  // Check if this is user's own post
  const milikSendiri = pengguna?.id === posting.pengguna.id

  const handleSuka = async () => {
    if (sedangMenyukai) return
    
    setSedangMenyukai(true)
    try {
      await sukaPosting(posting.id)
    } catch (error) {
      console.error('Gagal menyukai posting')
    } finally {
      setSedangMenyukai(false)
    }
  }

  const handleBagikan = async () => {
    if (sedangMembagikan) return
    
    setSedangMembagikan(true)
    try {
      await bagikanPosting(posting.id)
      console.log('Posting berhasil dibagikan')
    } catch (error) {
      console.error('Gagal membagikan posting')
    } finally {
      setSedangMembagikan(false)
    }
  }

  const handleHapus = async () => {
    if (confirm('Apakah Anda yakin ingin menghapus posting ini?')) {
      try {
        await hapusPosting(posting.id)
        console.log('Posting berhasil dihapus')
      } catch (error) {
        console.error('Gagal menghapus posting')
      }
    }
  }

  const handleSalinLink = () => {
    const url = `${window.location.origin}/posting/${posting.id}`
    navigator.clipboard.writeText(url)
    console.log('Link posting disalin')
  }

  const iconPrivasi = {
    publik: Globe,
    teman: Users,
    pribadi: Lock
  }

  const PrivacyIcon = iconPrivasi[posting.privasi as keyof typeof iconPrivasi]

  return (
    <Kartu className="w-full hover:shadow-md transition-shadow">
      <KontenKartu className="p-4">
        <article>
          {/* Header */}
          <header className="flex items-start gap-3 mb-3">
            <Link 
              href={`/profil/${posting.pengguna.namapengguna}`}
              className="flex-shrink-0"
            >
              <AvatarLengkap
                src={posting.pengguna.avatar}
                nama={posting.pengguna.nama}
                ukuran="md"
                statusOnline={posting.pengguna.statusAktif}
              />
            </Link>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Link 
                  href={`/profil/${posting.pengguna.namapengguna}`}
                  className="font-semibold hover:underline truncate"
                >
                  {posting.pengguna.nama}
                </Link>
                
                {posting.pengguna.diverifikasi && (
                  <Badge varian="secondary" className="text-xs">
                    ✓ Terverifikasi
                  </Badge>
                )}
                
                <span className="text-muted-foreground text-sm">
                  @{posting.pengguna.namapengguna}
                </span>
                
                <span className="text-muted-foreground text-sm">·</span>
                
                <time 
                  className="text-muted-foreground text-sm"
                  dateTime={posting.tanggalBuat}
                  title={new Date(posting.tanggalBuat).toLocaleString('id-ID')}
                >
                  {formatTanggalRelatif(posting.tanggalBuat)}
                </time>

                <div className="flex items-center gap-1">
                  <PrivacyIcon className="h-3 w-3 text-muted-foreground" />
                  <span className="sr-only">
                    Privasi: {posting.privasi}
                  </span>
                </div>
              </div>

              {posting.lokasi && (
                <p className="text-xs text-muted-foreground mt-1">
                  📍 {posting.lokasi}
                </p>
              )}
            </div>

            {/* Menu dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Tombol
                  varian="ghost"
                  ukuran="icon"
                  className="h-8 w-8 flex-shrink-0"
                  aria-label="Menu posting"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Tombol>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={handleSalinLink}>
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Salin Link
                </DropdownMenuItem>
                
                {milikSendiri ? (
                  <>
                    <DropdownMenuItem>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={handleHapus}
                      className="text-red-600 focus:text-red-600"
                    >
                      <Trash className="h-4 w-4 mr-2" />
                      Hapus
                    </DropdownMenuItem>
                  </>
                ) : (
                  <DropdownMenuItem className="text-red-600 focus:text-red-600">
                    <Flag className="h-4 w-4 mr-2" />
                    Laporkan
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </header>

          {/* Konten */}
          <div className="mb-3">
            <p className="text-gray-900 leading-relaxed whitespace-pre-wrap">
              {posting.konten}
            </p>

            {/* Hashtag */}
            {posting.tagar && posting.tagar.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {posting.tagar.map((tag: string, index: number) => (
                  <Link
                    key={index}
                    href={`/pencarian?q=${encodeURIComponent(tag)}`}
                    className="text-unp-biru-600 hover:underline text-sm"
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Media */}
          {posting.gambar && posting.gambar.length > 0 && (
            <div className={cn(
              "mb-3 rounded-lg overflow-hidden border",
              posting.gambar.length === 1 ? "grid grid-cols-1" : 
              posting.gambar.length === 2 ? "grid grid-cols-2 gap-1" :
              "grid grid-cols-2 gap-1"
            )}>
              {posting.gambar.slice(0, 4).map((src: string, index: number) => (
                <div key={index} className="relative aspect-square bg-gray-100">
                  <img
                    src={src}
                    alt={`Gambar ${index + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {posting.gambar && posting.gambar.length > 4 && index === 3 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <span className="text-white font-semibold">
                        +{posting.gambar.length - 4}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Video */}
          {posting.video && (
            <div className="mb-3 rounded-lg overflow-hidden border">
              <video
                src={posting.video}
                controls
                className="w-full"
                preload="metadata"
              >
                Browser Anda tidak mendukung video.
              </video>
            </div>
          )}

          {/* Statistik & Actions */}
          <footer className="pt-3 border-t border-gray-100">
            <div className="flex items-center justify-between">
              {/* Aksi utama */}
              <div className="flex items-center gap-2">
                <Tombol
                  varian="ghost"
                  ukuran="sm"
                  className={cn(
                    "flex items-center gap-2 group",
                    posting.sudahDisukai && "text-red-500"
                  )}
                  onClick={handleSuka}
                  disabled={sedangMenyukai}
                  aria-label={posting.sudahDisukai ? "Batal suka" : "Suka posting"}
                >
                  <Heart 
                    className={cn(
                      "h-4 w-4 transition-colors group-hover:text-red-500",
                      posting.sudahDisukai && "fill-current"
                    )} 
                  />
                  <span className="text-sm">{formatAngka(posting.jumlahSuka)}</span>
                </Tombol>

                <Tombol
                  varian="ghost"
                  ukuran="sm"
                  className="flex items-center gap-2 group"
                  aria-label="Komentar"
                >
                  <MessageCircle className="h-4 w-4 transition-colors group-hover:text-unp-biru-500" />
                  <span className="text-sm">{formatAngka(posting.jumlahKomentar)}</span>
                </Tombol>

                <Tombol
                  varian="ghost"
                  ukuran="sm"
                  className="flex items-center gap-2 group"
                  onClick={handleBagikan}
                  disabled={sedangMembagikan}
                  aria-label="Bagikan posting"
                >
                  <Share className="h-4 w-4 transition-colors group-hover:text-green-500" />
                  <span className="text-sm">{formatAngka(posting.jumlahBagikan)}</span>
                </Tombol>
              </div>

              {/* Bookmark */}
              <Tombol
                varian="ghost"
                ukuran="icon"
                className="group"
                aria-label="Simpan posting"
              >
                <Bookmark className="h-4 w-4 transition-colors group-hover:text-yellow-500" />
              </Tombol>
            </div>
          </footer>
        </article>
      </KontenKartu>
    </Kartu>
  )
}