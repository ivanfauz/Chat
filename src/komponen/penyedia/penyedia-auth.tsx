'use client'

import { createContext, useContext, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { gunakanAuth } from '../../toko/auth'
import { Pengguna } from '../../tipe/index'

interface KonteksAuth {
  pengguna: Pengguna | null
  sudahMasuk: boolean
  sedangMemuat: boolean
  error?: string
  masuk: (kredensial: any) => Promise<void>
  daftar: (dataDaftar: any) => Promise<void>
  keluar: () => void
  perbaruiPengguna: (pengguna: Partial<Pengguna>) => void
}

const KonteksAuth = createContext<KonteksAuth | undefined>(undefined)

interface PropsPenyediaAuth {
  children: ReactNode
}

export function PenyediaAuth({ children }: PropsPenyediaAuth) {
  const router = useRouter()
  const {
    pengguna,
    sudahMasuk,
    sedangMemuat,
    error,
    masuk,
    daftar,
    keluar: keluarStore,
    perbaruiPengguna,
  } = gunakanAuth()

  const handleKeluar = () => {
    keluarStore()
    router.push('/masuk')
  }

  const nilaiKonteks: KonteksAuth = {
    pengguna,
    sudahMasuk,
    sedangMemuat,
    error,
    masuk,
    daftar,
    keluar: handleKeluar,
    perbaruiPengguna,
  }

  return (
    <KonteksAuth.Provider value={nilaiKonteks}>
      {children}
    </KonteksAuth.Provider>
  )
}

export function gunakanKonteksAuth() {
  const konteks = useContext(KonteksAuth)
  if (konteks === undefined) {
    throw new Error('gunakanKonteksAuth harus digunakan dalam PenyediaAuth')
  }
  return konteks
}