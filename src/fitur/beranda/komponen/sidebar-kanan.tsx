'use client'

import Link from 'next/link'
import { Kartu, HeaderKartu, JudulKartu, KontenKartu } from '../../../komponen/ui/kartu'
import { AvatarLengkap } from '../../../komponen/ui/avatar'
import { Tombol } from '../../../komponen/ui/tombol'
import { Badge } from '../../../komponen/ui/badge'
import { TrendingUp, Users, Calendar, ExternalLink } from 'lucide-react'

// Mock data untuk sidebar
const trendingTopik = [
  { tag: '#UNPChat', jumlah: 1234 },
  { tag: '#UniversitasNegeriPadang', jumlah: 987 },
  { tag: '#Mahasiswa', jumlah: 756 },
  { tag: '#Pendidikan', jumlah: 543 },
  { tag: '#Teknologi', jumlah: 321 }
]

const saranMengikuti = [
  {
    id: '1',
    nama: 'Dr. Ahmad Rahman',
    namapengguna: 'ahmad.rahman',
    avatar: '/avatar/dosen1.jpg',
    bio: 'Dosen Fakultas MIPA UNP',
    diverifikasi: true,
    pengikut: 2340
  },
  {
    id: '2',
    nama: 'Sarah Aulia',
    namapengguna: 'sarah.aulia',
    avatar: '/avatar/mahasiswa1.jpg',
    bio: 'Mahasiswa Fakultas Bahasa',
    diverifikasi: false,
    pengikut: 567
  },
  {
    id: '3',
    nama: 'UNP Official',
    namapengguna: 'unp.official',
    avatar: '/avatar/unp.jpg',
    bio: 'Akun resmi Universitas Negeri Padang',
    diverifikasi: true,
    pengikut: 15420
  }
]

const acaraMendatang = [
  {
    id: '1',
    judul: 'Seminar Teknologi Pendidikan',
    tanggal: '2024-02-15',
    waktu: '09:00 WIB',
    lokasi: 'Auditorium UNP'
  },
  {
    id: '2',
    judul: 'Workshop React & Next.js',
    tanggal: '2024-02-18',
    waktu: '13:00 WIB',
    lokasi: 'Lab Komputer FTIK'
  },
  {
    id: '3',
    judul: 'Dies Natalis UNP ke-71',
    tanggal: '2024-03-01',
    waktu: '08:00 WIB',
    lokasi: 'Lapangan UNP'
  }
]

export function SidebarKanan() {
  return (
    <div className="space-y-4 sticky top-20">
      {/* Trending Topics */}
      <Kartu>
        <HeaderKartu className="pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-unp-biru-600" />
            <JudulKartu className="text-lg">Trending untuk Anda</JudulKartu>
          </div>
        </HeaderKartu>
        <KontenKartu className="pt-0 space-y-3">
          {trendingTopik.map((topik, index) => (
            <Link
              key={index}
              href={`/pencarian?q=${encodeURIComponent(topik.tag)}`}
              className="block p-2 rounded-md hover:bg-accent transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-unp-biru-600 text-sm">
                    {topik.tag}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {topik.jumlah.toLocaleString('id-ID')} posting
                  </p>
                </div>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </div>
            </Link>
          ))}
          
          <Link
            href="/trending"
            className="block text-center text-sm text-unp-biru-600 hover:underline pt-2"
          >
            Lihat semua trending
          </Link>
        </KontenKartu>
      </Kartu>

      {/* Saran Mengikuti */}
      <Kartu>
        <HeaderKartu className="pb-3">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-unp-biru-600" />
            <JudulKartu className="text-lg">Siapa yang harus diikuti</JudulKartu>
          </div>
        </HeaderKartu>
        <KontenKartu className="pt-0 space-y-4">
          {saranMengikuti.map((pengguna) => (
            <div key={pengguna.id} className="flex items-start gap-3">
              <Link href={`/profil/${pengguna.namapengguna}`}>
                <AvatarLengkap
                  src={pengguna.avatar}
                  nama={pengguna.nama}
                  ukuran="sm"
                />
              </Link>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1 mb-1">
                  <Link
                    href={`/profil/${pengguna.namapengguna}`}
                    className="font-medium text-sm hover:underline truncate"
                  >
                    {pengguna.nama}
                  </Link>
                  
                  {pengguna.diverifikasi && (
                    <Badge varian="secondary" className="text-xs px-1 py-0">
                      ✓
                    </Badge>
                  )}
                </div>
                
                <p className="text-xs text-muted-foreground mb-1 line-clamp-2">
                  {pengguna.bio}
                </p>
                
                <p className="text-xs text-muted-foreground">
                  {pengguna.pengikut.toLocaleString('id-ID')} pengikut
                </p>
              </div>

              <Tombol varian="outline" ukuran="sm" className="text-xs">
                Ikuti
              </Tombol>
            </div>
          ))}
          
          <Link
            href="/pencarian/pengguna"
            className="block text-center text-sm text-unp-biru-600 hover:underline pt-2"
          >
            Temukan lebih banyak orang
          </Link>
        </KontenKartu>
      </Kartu>

      {/* Acara Mendatang */}
      <Kartu>
        <HeaderKartu className="pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-unp-biru-600" />
            <JudulKartu className="text-lg">Acara Mendatang</JudulKartu>
          </div>
        </HeaderKartu>
        <KontenKartu className="pt-0 space-y-3">
          {acaraMendatang.map((acara) => (
            <div
              key={acara.id}
              className="p-3 rounded-md border bg-gradient-to-r from-unp-biru-50 to-blue-50 dark:from-unp-biru-900/20 dark:to-blue-900/20"
            >
              <h4 className="font-medium text-sm mb-2 line-clamp-2">
                {acara.judul}
              </h4>
              
              <div className="space-y-1 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {new Date(acara.tanggal).toLocaleDateString('id-ID', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="flex items-center gap-1">
                  <span>🕘</span>
                  <span>{acara.waktu}</span>
                </div>
                
                <div className="flex items-center gap-1">
                  <span>📍</span>
                  <span>{acara.lokasi}</span>
                </div>
              </div>
            </div>
          ))}
          
          <Link
            href="/acara"
            className="block text-center text-sm text-unp-biru-600 hover:underline pt-2"
          >
            Lihat semua acara
          </Link>
        </KontenKartu>
      </Kartu>

      {/* Info UNP */}
      <Kartu className="bg-gradient-to-br from-unp-biru-50 to-blue-100 dark:from-unp-biru-900/30 dark:to-blue-900/30">
        <KontenKartu className="text-center">
          <div className="mb-3">
            <div className="w-16 h-16 bg-unp-biru-600 rounded-full mx-auto flex items-center justify-center mb-3">
              <span className="text-white font-bold text-xl">UNP</span>
            </div>
            <h3 className="font-bold text-unp-biru-700 mb-1">
              Universitas Negeri Padang
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Terdepan dan Terpercaya
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-3 text-center mb-4">
            <div>
              <p className="font-bold text-lg text-unp-biru-600">15K+</p>
              <p className="text-xs text-muted-foreground">Mahasiswa</p>
            </div>
            <div>
              <p className="font-bold text-lg text-unp-biru-600">1.2K+</p>
              <p className="text-xs text-muted-foreground">Dosen</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <Link
              href="https://unp.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs text-unp-biru-600 hover:underline"
            >
              🌐 www.unp.ac.id
            </Link>
            <Link
              href="mailto:info@unp.ac.id"
              className="block text-xs text-unp-biru-600 hover:underline"
            >
              ✉️ info@unp.ac.id
            </Link>
            <p className="text-xs text-muted-foreground">
              📍 Jl. Prof. Dr. Hamka, Air Tawar, Padang
            </p>
          </div>
        </KontenKartu>
      </Kartu>
    </div>
  )
}