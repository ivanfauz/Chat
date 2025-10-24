import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Menggabungkan class names dengan clsx dan tailwind-merge
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Memformat tanggal ke format Indonesia
 */
export function formatTanggal(tanggal: string | Date): string {
  const date = typeof tanggal === 'string' ? new Date(tanggal) : tanggal
  
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

/**
 * Memformat tanggal relatif (misal: 2 jam yang lalu)
 */
export function formatTanggalRelatif(tanggal: string | Date): string {
  const date = typeof tanggal === 'string' ? new Date(tanggal) : tanggal
  const sekarang = new Date()
  const selisih = sekarang.getTime() - date.getTime()
  
  const detik = Math.floor(selisih / 1000)
  const menit = Math.floor(detik / 60)
  const jam = Math.floor(menit / 60)
  const hari = Math.floor(jam / 24)
  const bulan = Math.floor(hari / 30)
  const tahun = Math.floor(bulan / 12)
  
  if (tahun > 0) {
    return `${tahun} tahun yang lalu`
  } else if (bulan > 0) {
    return `${bulan} bulan yang lalu`
  } else if (hari > 0) {
    return `${hari} hari yang lalu`
  } else if (jam > 0) {
    return `${jam} jam yang lalu`
  } else if (menit > 0) {
    return `${menit} menit yang lalu`
  } else {
    return 'Baru saja'
  }
}

/**
 * Memformat angka ke format yang mudah dibaca (misal: 1.2K, 3.5M)
 */
export function formatAngka(angka: number): string {
  if (angka >= 1000000) {
    return (angka / 1000000).toFixed(1) + 'M'
  } else if (angka >= 1000) {
    return (angka / 1000).toFixed(1) + 'K'
  } else {
    return angka.toString()
  }
}

/**
 * Memvalidasi email
 */
export function validasiEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Memvalidasi nama pengguna
 */
export function validasiNamaPengguna(namaPengguna: string): boolean {
  // Hanya huruf, angka, underscore, dan titik. Panjang 3-30 karakter
  const regex = /^[a-zA-Z0-9_.]{3,30}$/
  return regex.test(namaPengguna)
}

/**
 * Memvalidasi kekuatan kata sandi
 */
export function validasiKataSandi(kataSandi: string): {
  valid: boolean
  pesan: string[]
} {
  const pesan: string[] = []
  let valid = true
  
  if (kataSandi.length < 8) {
    pesan.push('Minimal 8 karakter')
    valid = false
  }
  
  if (!/[A-Z]/.test(kataSandi)) {
    pesan.push('Harus ada huruf besar')
    valid = false
  }
  
  if (!/[a-z]/.test(kataSandi)) {
    pesan.push('Harus ada huruf kecil')
    valid = false
  }
  
  if (!/[0-9]/.test(kataSandi)) {
    pesan.push('Harus ada angka')
    valid = false
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(kataSandi)) {
    pesan.push('Harus ada karakter khusus')
    valid = false
  }
  
  return { valid, pesan }
}

/**
 * Membersihkan HTML dari string
 */
export function bersihkanHTML(html: string): string {
  const div = document.createElement('div')
  div.innerHTML = html
  return div.textContent || div.innerText || ''
}

/**
 * Memotong teks dengan elipsis
 */
export function potongTeks(teks: string, panjangMaks: number): string {
  if (teks.length <= panjangMaks) return teks
  return teks.substring(0, panjangMaks).trim() + '...'
}

/**
 * Mengekstrak hashtag dari teks
 */
export function ekstrakHashtag(teks: string): string[] {
  const regex = /#[\w\u0590-\u05ff]+/g
  const hashtag = teks.match(regex)
  return hashtag ? hashtag.map(tag => tag.toLowerCase()) : []
}

/**
 * Mengekstrak mention dari teks
 */
export function ekstrakMention(teks: string): string[] {
  const regex = /@[\w\u0590-\u05ff]+/g
  const mention = teks.match(regex)
  return mention ? mention.map(m => m.substring(1).toLowerCase()) : []
}

/**
 * Memformat URL untuk preview
 */
export function formatURL(url: string): string {
  try {
    const urlObj = new URL(url)
    return urlObj.hostname
  } catch {
    return url
  }
}

/**
 * Menghasilkan ID unik
 */
export function buatId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

/**
 * Memeriksa apakah file adalah gambar
 */
export function apakahGambar(file: File): boolean {
  return file.type.startsWith('image/')
}

/**
 * Memeriksa apakah file adalah video
 */
export function apakahVideo(file: File): boolean {
  return file.type.startsWith('video/')
}

/**
 * Mengkonversi file ke base64
 */
export function fileKeBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

/**
 * Mengompress gambar
 */
export function kompresGambar(file: File, kualitas: number = 0.8): Promise<File> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      
      ctx.drawImage(img, 0, 0)
      
      canvas.toBlob((blob) => {
        const fileKompres = new File([blob!], file.name, {
          type: file.type,
          lastModified: Date.now()
        })
        resolve(fileKompres)
      }, file.type, kualitas)
    }
    
    img.src = URL.createObjectURL(file)
  })
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let lastFunc: NodeJS.Timeout
  let lastRan: number
  
  return function executedFunction(...args: Parameters<T>) {
    if (!lastRan) {
      func(...args)
      lastRan = Date.now()
    } else {
      clearTimeout(lastFunc)
      lastFunc = setTimeout(() => {
        if ((Date.now() - lastRan) >= limit) {
          func(...args)
          lastRan = Date.now()
        }
      }, limit - (Date.now() - lastRan))
    }
  }
}

/**
 * Menyalin teks ke clipboard
 */
export async function salinKeClipboard(teks: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(teks)
    return true
  } catch (error) {
    console.error('Gagal menyalin ke clipboard:', error)
    return false
  }
}

/**
 * Mendapatkan initials dari nama
 */
export function dapatkanInitial(nama: string): string {
  return nama
    .split(' ')
    .map(kata => kata.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
}

/**
 * Menghasilkan warna avatar berdasarkan nama
 */
export function warnaAvatar(nama: string): string {
  const warna = [
    'bg-red-500',
    'bg-blue-500', 
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-gray-500'
  ]
  
  const index = nama.charCodeAt(0) % warna.length
  return warna[index]
}

/**
 * Memvalidasi ukuran file
 */
export function validasiUkuranFile(file: File, ukuranMaks: number): boolean {
  return file.size <= ukuranMaks
}

/**
 * Memformat ukuran file
 */
export function formatUkuranFile(bytes: number): string {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const ukuran = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + ukuran[i]
}

/**
 * Memeriksa koneksi internet
 */
export function cekKoneksi(): boolean {
  return navigator.onLine
}

/**
 * Scroll ke element dengan smooth behavior
 */
export function scrollKe(elementId: string): void {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}