import { redirect } from 'next/navigation'
import { HalamanBeranda } from '@/fitur/beranda/halaman-beranda'

export default function Page() {
  // Dalam implementasi nyata, periksa autentikasi di sini
  // Untuk demo, langsung tampilkan halaman beranda
  
  return <HalamanBeranda />
}