import { create } from 'zustand'
import { StatePosting, Posting, FormPosting, Komentar } from '../tipe'

interface TokoPosting extends StatePosting {
  // Actions
  muatPosting: (halaman?: number) => Promise<void>
  buatPosting: (data: FormPosting) => Promise<void>
  hapusPosting: (id: string) => Promise<void>
  editPosting: (id: string, konten: string) => Promise<void>
  sukaPosting: (id: string) => Promise<void>
  bagikanPosting: (id: string) => Promise<void>
  muatKomentar: (postingId: string) => Promise<Komentar[]>
  tambahKomentar: (postingId: string, konten: string) => Promise<void>
  muatPostingPengguna: (namapengguna: string, halaman?: number) => Promise<void>
  cariPosting: (query: string) => Promise<void>
  resetState: () => void
}

// Mock API functions
const apiMuatPosting = async (halaman: number = 1): Promise<{ posting: Posting[], total: number }> => {
  await new Promise(resolve => setTimeout(resolve, 800))
  
  const mockPosting: Posting[] = Array.from({ length: 10 }, (_, i) => ({
    id: `${halaman}-${i + 1}`,
    pengguna: {
      id: `user-${i + 1}`,
      nama: `Pengguna ${i + 1}`,
      namapengguna: `user${i + 1}`,
      email: `user${i + 1}@unp.ac.id`,
      avatar: `/avatar/user${i + 1}.jpg`,
      diverifikasi: Math.random() > 0.5,
      jumlahPengikut: Math.floor(Math.random() * 1000),
      jumlahMengikuti: Math.floor(Math.random() * 500),
      jumlahPosting: Math.floor(Math.random() * 100),
      tanggalGabung: '2024-01-01T00:00:00Z',
      statusAktif: true
    },
    konten: `Ini adalah posting mock nomor ${(halaman - 1) * 10 + i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. #UNP #UniversitasNegeriPadang`,
    gambar: Math.random() > 0.7 ? [`/images/post${i + 1}.jpg`] : undefined,
    jumlahSuka: Math.floor(Math.random() * 500),
    jumlahKomentar: Math.floor(Math.random() * 50),
    jumlahBagikan: Math.floor(Math.random() * 20),
    tanggalBuat: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    sudahDisukai: Math.random() > 0.5,
    sudahDibagikan: false,
    disematkan: false,
    tagar: ['#UNP', '#UniversitasNegeriPadang'],
    privasi: 'publik'
  }))
  
  return { posting: mockPosting, total: 100 }
}

const apiBuatPosting = async (data: FormPosting): Promise<Posting> => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  return {
    id: Date.now().toString(),
    pengguna: {
      id: '1',
      nama: 'Ahmad Fadli',
      namapengguna: 'ahmadfadli',
      email: 'ahmad.fadli@unp.ac.id',
      avatar: '/avatar/ahmad.jpg',
      diverifikasi: true,
      jumlahPengikut: 1250,
      jumlahMengikuti: 340,
      jumlahPosting: 90,
      tanggalGabung: '2024-01-15T00:00:00Z',
      statusAktif: true
    },
    konten: data.konten,
    gambar: data.gambar ? Array.from(data.gambar).map((_, i) => `/uploads/temp-${Date.now()}-${i}.jpg`) : undefined,
    jumlahSuka: 0,
    jumlahKomentar: 0,
    jumlahBagikan: 0,
    tanggalBuat: new Date().toISOString(),
    sudahDisukai: false,
    sudahDibagikan: false,
    disematkan: false,
    tagar: data.tagar,
    lokasi: data.lokasi,
    privasi: data.privasi
  }
}

const apiMuatKomentar = async (postingId: string): Promise<Komentar[]> => {
  await new Promise(resolve => setTimeout(resolve, 500))
  
  return Array.from({ length: 5 }, (_, i) => ({
    id: `komentar-${postingId}-${i + 1}`,
    pengguna: {
      id: `user-${i + 1}`,
      nama: `Pengguna ${i + 1}`,
      namapengguna: `user${i + 1}`,
      email: `user${i + 1}@unp.ac.id`,
      diverifikasi: Math.random() > 0.5,
      jumlahPengikut: Math.floor(Math.random() * 1000),
      jumlahMengikuti: Math.floor(Math.random() * 500),
      jumlahPosting: Math.floor(Math.random() * 100),
      tanggalGabung: '2024-01-01T00:00:00Z',
      statusAktif: true
    },
    posting: postingId,
    konten: `Ini adalah komentar mock nomor ${i + 1}. Sangat menarik sekali postingannya!`,
    jumlahSuka: Math.floor(Math.random() * 20),
    tanggalBuat: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
    sudahDisukai: Math.random() > 0.5
  }))
}

export const gunakanPosting = create<TokoPosting>((set, get) => ({
  // State awal
  daftarPosting: [],
  postingTerpilih: null,
  sedangMemuat: false,
  sedangMemuatLebih: false,
  halamanSekarang: 1,
  masihAdaData: true,
  error: undefined,

  // Actions
  muatPosting: async (halaman = 1) => {
    const isLoadMore = halaman > 1
    
    set({ 
      sedangMemuat: !isLoadMore,
      sedangMemuatLebih: isLoadMore,
      error: undefined 
    })
    
    try {
      const { posting, total } = await apiMuatPosting(halaman)
      const { daftarPosting } = get()
      
      const postingBaru = halaman === 1 ? posting : [...daftarPosting, ...posting]
      const masihAdaData = postingBaru.length < total
      
      set({
        daftarPosting: postingBaru,
        halamanSekarang: halaman,
        masihAdaData,
        sedangMemuat: false,
        sedangMemuatLebih: false
      })
    } catch (error) {
      set({
        sedangMemuat: false,
        sedangMemuatLebih: false,
        error: error instanceof Error ? error.message : 'Gagal memuat posting'
      })
    }
  },

  buatPosting: async (data) => {
    set({ sedangMemuat: true, error: undefined })
    
    try {
      const postingBaru = await apiBuatPosting(data)
      const { daftarPosting } = get()
      
      set({
        daftarPosting: [postingBaru, ...daftarPosting],
        sedangMemuat: false
      })
    } catch (error) {
      set({
        sedangMemuat: false,
        error: error instanceof Error ? error.message : 'Gagal membuat posting'
      })
      throw error
    }
  },

  hapusPosting: async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const { daftarPosting } = get()
      set({
        daftarPosting: daftarPosting.filter(posting => posting.id !== id)
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal menghapus posting'
      })
      throw error
    }
  },

  editPosting: async (id, konten) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const { daftarPosting } = get()
      set({
        daftarPosting: daftarPosting.map(posting =>
          posting.id === id
            ? { ...posting, konten, tanggalUpdate: new Date().toISOString() }
            : posting
        )
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal mengedit posting'
      })
      throw error
    }
  },

  sukaPosting: async (id) => {
    try {
      const { daftarPosting } = get()
      const posting = daftarPosting.find(p => p.id === id)
      
      if (posting) {
        const sudahDisukai = !posting.sudahDisukai
        const jumlahSuka = posting.jumlahSuka + (sudahDisukai ? 1 : -1)
        
        set({
          daftarPosting: daftarPosting.map(p =>
            p.id === id ? { ...p, sudahDisukai, jumlahSuka } : p
          )
        })
        
        // Simulasi API call
        await new Promise(resolve => setTimeout(resolve, 200))
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal menyukai posting'
      })
    }
  },

  bagikanPosting: async (id) => {
    try {
      const { daftarPosting } = get()
      const posting = daftarPosting.find(p => p.id === id)
      
      if (posting) {
        const jumlahBagikan = posting.jumlahBagikan + 1
        
        set({
          daftarPosting: daftarPosting.map(p =>
            p.id === id ? { ...p, jumlahBagikan, sudahDibagikan: true } : p
          )
        })
        
        await new Promise(resolve => setTimeout(resolve, 200))
      }
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal membagikan posting'
      })
    }
  },

  muatKomentar: async (postingId) => {
    try {
      return await apiMuatKomentar(postingId)
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal memuat komentar'
      })
      return []
    }
  },

  tambahKomentar: async (postingId, konten) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500))
      
      const { daftarPosting } = get()
      set({
        daftarPosting: daftarPosting.map(posting =>
          posting.id === postingId
            ? { ...posting, jumlahKomentar: posting.jumlahKomentar + 1 }
            : posting
        )
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Gagal menambah komentar'
      })
      throw error
    }
  },

  muatPostingPengguna: async (namapengguna, halaman = 1) => {
    set({ sedangMemuat: true, error: undefined })
    
    try {
      // Mock API call untuk posting pengguna tertentu
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const postingPengguna = Array.from({ length: 5 }, (_, i) => ({
        id: `user-post-${halaman}-${i + 1}`,
        pengguna: {
          id: 'user-1',
          nama: 'Ahmad Fadli',
          namapengguna: namapengguna,
          email: 'ahmad.fadli@unp.ac.id',
          avatar: '/avatar/ahmad.jpg',
          diverifikasi: true,
          jumlahPengikut: 1250,
          jumlahMengikuti: 340,
          jumlahPosting: 89,
          tanggalGabung: '2024-01-15T00:00:00Z',
          statusAktif: true
        },
        konten: `Posting pribadi dari ${namapengguna} nomor ${i + 1}`,
        jumlahSuka: Math.floor(Math.random() * 100),
        jumlahKomentar: Math.floor(Math.random() * 20),
        jumlahBagikan: Math.floor(Math.random() * 10),
        tanggalBuat: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
        sudahDisukai: Math.random() > 0.5,
        sudahDibagikan: false,
        disematkan: false,
        privasi: 'publik' as const
      }))
      
      set({
        daftarPosting: halaman === 1 ? postingPengguna : [...get().daftarPosting, ...postingPengguna],
        halamanSekarang: halaman,
        masihAdaData: postingPengguna.length === 5,
        sedangMemuat: false
      })
    } catch (error) {
      set({
        sedangMemuat: false,
        error: error instanceof Error ? error.message : 'Gagal memuat posting pengguna'
      })
    }
  },

  cariPosting: async (query) => {
    set({ sedangMemuat: true, error: undefined })
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Mock search results
      const hasilPencarian = Array.from({ length: 3 }, (_, i) => ({
        id: `search-${Date.now()}-${i}`,
        pengguna: {
          id: `user-${i + 1}`,
          nama: `Hasil Pencarian ${i + 1}`,
          namapengguna: `search${i + 1}`,
          email: `search${i + 1}@unp.ac.id`,
          diverifikasi: Math.random() > 0.5,
          jumlahPengikut: Math.floor(Math.random() * 1000),
          jumlahMengikuti: Math.floor(Math.random() * 500),
          jumlahPosting: Math.floor(Math.random() * 100),
          tanggalGabung: '2024-01-01T00:00:00Z',
          statusAktif: true
        },
        konten: `Hasil pencarian untuk "${query}" - posting nomor ${i + 1}`,
        jumlahSuka: Math.floor(Math.random() * 50),
        jumlahKomentar: Math.floor(Math.random() * 10),
        jumlahBagikan: Math.floor(Math.random() * 5),
        tanggalBuat: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
        sudahDisukai: false,
        sudahDibagikan: false,
        disematkan: false,
        privasi: 'publik' as const
      }))
      
      set({
        daftarPosting: hasilPencarian,
        halamanSekarang: 1,
        masihAdaData: false,
        sedangMemuat: false
      })
    } catch (error) {
      set({
        sedangMemuat: false,
        error: error instanceof Error ? error.message : 'Gagal mencari posting'
      })
    }
  },

  resetState: () => {
    set({
      daftarPosting: [],
      postingTerpilih: null,
      sedangMemuat: false,
      sedangMemuatLebih: false,
      halamanSekarang: 1,
      masihAdaData: true,
      error: undefined
    })
  }
}))