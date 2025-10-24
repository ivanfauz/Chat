import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { StateAuth, Pengguna, FormMasuk, FormDaftar } from '../tipe'

interface TokoAuth extends StateAuth {
  // Actions
  masuk: (kredensial: FormMasuk) => Promise<void>
  daftar: (dataDaftar: FormDaftar) => Promise<void>
  keluar: () => void
  perbaruiPengguna: (pengguna: Partial<Pengguna>) => void
  perbaruiProfil: (data: FormData) => Promise<void>
  gantiKataSandi: (kataSandiLama: string, kataSandiBaru: string) => Promise<void>
  resetError: () => void
  setMuat: (sedangMemuat: boolean) => void
}

// Simulasi API calls
const apiMasuk = async (kredensial: FormMasuk): Promise<{ pengguna: Pengguna; token: string }> => {
  // Simulasi delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Mock response
  if (kredensial.email === 'admin@unp.ac.id' && kredensial.kataSandi === 'password123') {
    return {
      pengguna: {
        id: '1',
        nama: 'Ahmad Fadli',
        namapengguna: 'ahmadfadli',
        email: 'ahmad.fadli@unp.ac.id',
        avatar: '/avatar/ahmad.jpg',
        bio: 'Mahasiswa Teknik Informatika UNP',
        lokasi: 'Padang, Indonesia',
        website: 'https://ahmadfadli.dev',
        diverifikasi: true,
        jumlahPengikut: 1250,
        jumlahMengikuti: 340,
        jumlahPosting: 89,
        tanggalGabung: '2024-01-15T00:00:00Z',
        statusAktif: true,
        terakhirAktif: new Date().toISOString()
      },
      token: 'mock-jwt-token-12345'
    }
  }
  
  throw new Error('Email atau kata sandi salah')
}

const apiDaftar = async (dataDaftar: FormDaftar): Promise<{ pengguna: Pengguna; token: string }> => {
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  return {
    pengguna: {
      id: Date.now().toString(),
      nama: dataDaftar.nama,
      namapengguna: dataDaftar.namapengguna,
      email: dataDaftar.email,
      diverifikasi: false,
      jumlahPengikut: 0,
      jumlahMengikuti: 0,
      jumlahPosting: 0,
      tanggalGabung: new Date().toISOString(),
      statusAktif: true
    },
    token: 'mock-jwt-token-' + Date.now()
  }
}

const apiPerbaruiProfil = async (data: FormData): Promise<Pengguna> => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Mock response - dalam aplikasi nyata, data akan dikirim ke server
  return {
    id: '1',
    nama: data.get('nama') as string || 'Ahmad Fadli',
    namapengguna: 'ahmadfadli',
    email: 'ahmad.fadli@unp.ac.id',
    bio: data.get('bio') as string,
    lokasi: data.get('lokasi') as string,
    website: data.get('website') as string,
    diverifikasi: true,
    jumlahPengikut: 1250,
    jumlahMengikuti: 340,
    jumlahPosting: 89,
    tanggalGabung: '2024-01-15T00:00:00Z',
    statusAktif: true,
    terakhirAktif: new Date().toISOString()
  }
}

export const gunakanAuth = create<TokoAuth>()(
  persist(
    (set, get) => ({
      // State awal
      pengguna: null,
      token: null,
      sudahMasuk: false,
      sedangMemuat: false,
      error: undefined,

      // Actions
      masuk: async (kredensial) => {
        set({ sedangMemuat: true, error: undefined })
        
        try {
          const { pengguna, token } = await apiMasuk(kredensial)
          
          set({
            pengguna,
            token,
            sudahMasuk: true,
            sedangMemuat: false,
            error: undefined
          })
        } catch (error) {
          set({
            sedangMemuat: false,
            error: error instanceof Error ? error.message : 'Terjadi kesalahan'
          })
          throw error
        }
      },

      daftar: async (dataDaftar) => {
        set({ sedangMemuat: true, error: undefined })
        
        try {
          const { pengguna, token } = await apiDaftar(dataDaftar)
          
          set({
            pengguna,
            token,
            sudahMasuk: true,
            sedangMemuat: false,
            error: undefined
          })
        } catch (error) {
          set({
            sedangMemuat: false,
            error: error instanceof Error ? error.message : 'Terjadi kesalahan'
          })
          throw error
        }
      },

      keluar: () => {
        set({
          pengguna: null,
          token: null,
          sudahMasuk: false,
          sedangMemuat: false,
          error: undefined
        })
      },

      perbaruiPengguna: (dataPengguna) => {
        const { pengguna } = get()
        if (pengguna) {
          set({
            pengguna: { ...pengguna, ...dataPengguna }
          })
        }
      },

      perbaruiProfil: async (data) => {
        set({ sedangMemuat: true, error: undefined })
        
        try {
          const penggunaUpdated = await apiPerbaruiProfil(data)
          
          set({
            pengguna: penggunaUpdated,
            sedangMemuat: false,
            error: undefined
          })
        } catch (error) {
          set({
            sedangMemuat: false,
            error: error instanceof Error ? error.message : 'Gagal memperbarui profil'
          })
          throw error
        }
      },

      gantiKataSandi: async (kataSandiLama, kataSandiBaru) => {
        set({ sedangMemuat: true, error: undefined })
        
        try {
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Mock validation
          if (kataSandiLama !== 'password123') {
            throw new Error('Kata sandi lama tidak benar')
          }
          
          set({
            sedangMemuat: false,
            error: undefined
          })
        } catch (error) {
          set({
            sedangMemuat: false,
            error: error instanceof Error ? error.message : 'Gagal mengubah kata sandi'
          })
          throw error
        }
      },

      resetError: () => {
        set({ error: undefined })
      },

      setMuat: (sedangMemuat) => {
        set({ sedangMemuat })
      }
    }),
    {
      name: 'unp-chat-auth',
      partialize: (state) => ({
        pengguna: state.pengguna,
        token: state.token,
        sudahMasuk: state.sudahMasuk
      })
    }
  )
)