'use client'

import { useState, useRef } from 'react'
import { Tombol } from '../../../komponen/ui/tombol'
import { Textarea } from '../../../komponen/ui/textarea'
import { AvatarLengkap } from '../../../komponen/ui/avatar'
import { Kartu, KontenKartu } from '../../../komponen/ui/kartu'
import { Badge } from '../../../komponen/ui/badge'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../../komponen/ui/dropdown-menu'
import { gunakanKonteksAuth } from '../../../komponen/penyedia/penyedia-auth'
import { gunakanPosting } from '../.../../../../toko/posting'
import { toast } from '../../../komponen/ui/sonner'
import { cn, ekstrakHashtag, potongTeks } from '../../..//pustaka/utils'
import { 
  Image, 
  Video, 
  Smile, 
  MapPin, 
  Calendar,
  Globe,
  Users,
  Lock,
  X,
  Camera
} from 'lucide-react'

const MAKS_PANJANG_POSTING = 280

export function FormBuatPosting() {
  const { pengguna } = gunakanKonteksAuth()
  const { buatPosting, sedangMemuat } = gunakanPosting()
  
  const [konten, setKonten] = useState('')
  const [privasi, setPrivasi] = useState<'publik' | 'teman' | 'pribadi'>('publik')
  const [lokasi, setLokasi] = useState('')
  const [gambar, setGambar] = useState<File[]>([])
  const [video, setVideo] = useState<File | null>(null)
  const [previewGambar, setPreviewGambar] = useState<string[]>([])
  const [previewVideo, setPreviewVideo] = useState<string | null>(null)
  
  const inputGambarRef = useRef<HTMLInputElement>(null)
  const inputVideoRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const karakterTersisa = MAKS_PANJANG_POSTING - konten.length
  const hashtag = ekstrakHashtag(konten)
  const bisaPosting = konten.trim().length > 0 && karakterTersisa >= 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!bisaPosting) return

    try {
      const fileListGambar = new DataTransfer()
      gambar.forEach(file => fileListGambar.items.add(file))

      await buatPosting({
        konten: konten.trim(),
        gambar: fileListGambar.files,
        video: video || undefined,
        privasi,
        lokasi: lokasi || undefined,
        tagar: hashtag
      })

      // Reset form
      setKonten('')
      setLokasi('')
      setGambar([])
      setVideo(null)
      setPreviewGambar([])
      setPreviewVideo(null)
      
      toast.success('Posting berhasil dibuat!')
    } catch (error) {
      toast.error('Gagal membuat posting. Silakan coba lagi.')
    }
  }

  const handlePilihGambar = () => {
    inputGambarRef.current?.click()
  }

  const handlePilihVideo = () => {
    inputVideoRef.current?.click()
  }

  const handleGambarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    // Validasi ukuran dan format
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} bukan file gambar yang valid`)
        return false
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB
        toast.error(`${file.name} terlalu besar (maks 5MB)`)
        return false
      }
      return true
    })

    setGambar(prev => [...prev, ...validFiles].slice(0, 4)) // Maksimal 4 gambar

    // Buat preview
    validFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreviewGambar(prev => [...prev, e.target?.result as string])
      }
      reader.readAsDataURL(file)
    })
  }

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('video/')) {
      toast.error('File harus berupa video')
      return
    }
    
    if (file.size > 50 * 1024 * 1024) { // 50MB
      toast.error('Video terlalu besar (maks 50MB)')
      return
    }

    setVideo(file)
    
    // Buat preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviewVideo(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const hapusGambar = (index: number) => {
    setGambar(prev => prev.filter((_, i) => i !== index))
    setPreviewGambar(prev => prev.filter((_, i) => i !== index))
  }

  const hapusVideo = () => {
    setVideo(null)
    setPreviewVideo(null)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      if (bisaPosting) {
        handleSubmit(e as any)
      }
    }
  }

  const iconPrivasi = {
    publik: Globe,
    teman: Users,
    pribadi: Lock
  }

  const PrivacyIcon = iconPrivasi[privasi]

  return (
    <Kartu className="w-full">
      <KontenKartu className="p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Header dengan avatar */}
          <div className="flex gap-3">
            <AvatarLengkap
              src={pengguna?.avatar}
              nama={pengguna?.nama || 'User'}
              ukuran="md"
            />
            <div className="flex-1">
              <h3 className="font-medium text-sm text-foreground">
                {pengguna?.nama}
              </h3>
              <p className="text-xs text-muted-foreground">
                @{pengguna?.namapengguna}
              </p>
            </div>
          </div>

          {/* Textarea konten */}
          <div className="relative">
            <Textarea
              ref={textareaRef}
              placeholder="Apa yang sedang Anda pikirkan?"
              value={konten}
              onChange={(e) => setKonten(e.target.value)}
              onKeyDown={handleKeyDown}
              className="min-h-[120px] resize-none border-0 p-0 text-lg placeholder:text-muted-foreground focus-visible:ring-0"
              maxLength={MAKS_PANJANG_POSTING}
              aria-label="Konten posting"
            />
            
            {/* Counter karakter */}
            <div className="absolute bottom-2 right-2">
              <span 
                className={cn(
                  "text-xs font-medium",
                  karakterTersisa < 20 
                    ? "text-red-500" 
                    : karakterTersisa < 50 
                      ? "text-yellow-500" 
                      : "text-muted-foreground"
                )}
              >
                {karakterTersisa}
              </span>
            </div>
          </div>

          {/* Hashtag preview */}
          {hashtag.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {hashtag.map((tag: string, index: number) => (
                <Badge key={index} varian="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Preview gambar */}
          {previewGambar.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {previewGambar.map((src, index) => (
                <div key={index} className="relative group">
                  <img
                    src={src}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg border"
                  />
                  <Tombol
                    type="button"
                    varian="destructive"
                    ukuran="icon"
                    className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => hapusGambar(index)}
                    aria-label={`Hapus gambar ${index + 1}`}
                  >
                    <X className="h-3 w-3" />
                  </Tombol>
                </div>
              ))}
            </div>
          )}

          {/* Preview video */}
          {previewVideo && (
            <div className="relative group">
              <video
                src={previewVideo}
                className="w-full h-48 object-cover rounded-lg border"
                controls
              />
              <Tombol
                type="button"
                varian="destructive"
                ukuran="icon"
                className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={hapusVideo}
                aria-label="Hapus video"
              >
                <X className="h-3 w-3" />
              </Tombol>
            </div>
          )}

          {/* Input lokasi */}
          {lokasi && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{lokasi}</span>
              <Tombol
                type="button"
                varian="ghost"
                ukuran="icon"
                className="h-4 w-4 p-0"
                onClick={() => setLokasi('')}
                aria-label="Hapus lokasi"
              >
                <X className="h-3 w-3" />
              </Tombol>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex items-center justify-between pt-2 border-t">
            <div className="flex items-center gap-1">
              {/* Upload gambar */}
              <Tombol
                type="button"
                varian="ghost"
                ukuran="icon"
                onClick={handlePilihGambar}
                disabled={video !== null || gambar.length >= 4}
                aria-label="Tambah gambar"
              >
                <Image className="h-4 w-4" />
              </Tombol>

              {/* Upload video */}
              <Tombol
                type="button"
                varian="ghost"
                ukuran="icon"
                onClick={handlePilihVideo}
                disabled={gambar.length > 0 || video !== null}
                aria-label="Tambah video"
              >
                <Video className="h-4 w-4" />
              </Tombol>

              {/* Emoji (placeholder) */}
              <Tombol
                type="button"
                varian="ghost"
                ukuran="icon"
                disabled
                aria-label="Tambah emoji"
              >
                <Smile className="h-4 w-4" />
              </Tombol>

              {/* Lokasi (placeholder) */}
              <Tombol
                type="button"
                varian="ghost"
                ukuran="icon"
                onClick={() => setLokasi('Padang, Indonesia')}
                disabled={!!lokasi}
                aria-label="Tambah lokasi"
              >
                <MapPin className="h-4 w-4" />
              </Tombol>
            </div>

            <div className="flex items-center gap-2">
              {/* Pengaturan privasi */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Tombol varian="ghost" ukuran="sm" className="gap-1">
                    <PrivacyIcon className="h-3 w-3" />
                    <span className="capitalize text-xs">{privasi}</span>
                  </Tombol>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setPrivasi('publik')}>
                    <Globe className="mr-2 h-4 w-4" />
                    Publik
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPrivasi('teman')}>
                    <Users className="mr-2 h-4 w-4" />
                    Teman
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setPrivasi('pribadi')}>
                    <Lock className="mr-2 h-4 w-4" />
                    Pribadi
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Tombol submit */}
              <Tombol
                type="submit"
                disabled={!bisaPosting || sedangMemuat}
                ukuran="sm"
              >
                {sedangMemuat ? 'Memposting...' : 'Posting'}
              </Tombol>
            </div>
          </div>

          {/* Hidden file inputs */}
          <input
            ref={inputGambarRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleGambarChange}
            aria-label="Pilih gambar"
          />
          <input
            ref={inputVideoRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handleVideoChange}
            aria-label="Pilih video"
          />
        </form>
      </KontenKartu>
    </Kartu>
  )
}