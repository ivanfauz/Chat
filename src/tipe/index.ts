// Tipe data untuk Pengguna
export interface Pengguna {
  id: string;
  nama: string;
  namapengguna: string;
  email: string;
  avatar?: string;
  bio?: string;
  tanggalLahir?: string;
  lokasi?: string;
  website?: string;
  diverifikasi: boolean;
  jumlahPengikut: number;
  jumlahMengikuti: number;
  jumlahPosting: number;
  tanggalGabung: string;
  statusAktif: boolean;
  terakhirAktif?: string;
}

// Tipe data untuk Posting
export interface Posting {
  id: string;
  pengguna: Pengguna;
  konten: string;
  gambar?: string[];
  video?: string;
  jumlahSuka: number;
  jumlahKomentar: number;
  jumlahBagikan: number;
  tanggalBuat: string;
  tanggalUpdate?: string;
  sudahDisukai: boolean;
  sudahDibagikan: boolean;
  disematkan: boolean;
  tagar?: string[];
  lokasi?: string;
  privasi: 'publik' | 'teman' | 'pribadi';
}

// Tipe data untuk Komentar
export interface Komentar {
  id: string;
  pengguna: Pengguna;
  posting: string;
  konten: string;
  jumlahSuka: number;
  tanggalBuat: string;
  balasan?: Komentar[];
  parentId?: string;
  sudahDisukai: boolean;
}

// Tipe data untuk Pesan
export interface Pesan {
  id: string;
  pengirim: Pengguna;
  penerima: Pengguna;
  konten: string;
  tipePesan: 'teks' | 'gambar' | 'file' | 'audio' | 'video';
  filePath?: string;
  tanggalKirim: string;
  sudahDibaca: boolean;
  tanggalBaca?: string;
  dibalas?: string;
  dihapus: boolean;
}

// Tipe data untuk Percakapan
export interface Percakapan {
  id: string;
  peserta: Pengguna[];
  pesanTerakhir?: Pesan;
  tanggalUpdate: string;
  pesanBelumBaca: number;
  diarsipkan: boolean;
  dibisukan: boolean;
  tipePercakapan: 'pribadi' | 'grup';
  namaGrup?: string;
  avatarGrup?: string;
  admin?: string[];
}

// Tipe data untuk Notifikasi
export interface Notifikasi {
  id: string;
  penerima: string;
  pengirim: Pengguna;
  tipe: 'suka' | 'komentar' | 'ikuti' | 'sebutan' | 'pesan' | 'bagikan';
  konten: string;
  referensi?: string; // ID posting/komentar terkait
  sudahDibaca: boolean;
  tanggalBuat: string;
  actionUrl?: string;
}

// Tipe data untuk Pencarian
export interface HasilPencarian {
  pengguna: Pengguna[];
  posting: Posting[];
  tagar: string[];
  total: number;
  halaman: number;
  totalHalaman: number;
}

// Tipe data untuk Pengaturan Pengguna
export interface PengaturanPengguna {
  id: string;
  pengguna: string;
  tema: 'terang' | 'gelap' | 'sistem';
  bahasa: string;
  notifikasi: {
    email: boolean;
    push: boolean;
    suka: boolean;
    komentar: boolean;
    ikuti: boolean;
    pesan: boolean;
  };
  privasi: {
    profilPublik: boolean;
    tampilkanEmail: boolean;
    tampilkanTanggalLahir: boolean;
    izinkanPesan: 'semua' | 'teman' | 'tidak';
  };
  keamanan: {
    otentikasiDuaFaktor: boolean;
    emailVerifikasi: boolean;
  };
}

// Tipe data untuk Respons API
export interface ResponsAPI<T = any> {
  sukses: boolean;
  data?: T;
  pesan?: string;
  error?: string;
  kode?: number;
}

// Tipe data untuk Pagination
export interface DataPaginasi {
  halaman: number;
  ukuranHalaman: number;
  total: number;
  totalHalaman: number;
}

// Tipe data untuk Filter dan Sort
export interface FilterPosting {
  pengguna?: string;
  tanggalMulai?: string;
  tanggalAkhir?: string;
  tagar?: string[];
  lokasi?: string;
  tipe?: 'teks' | 'gambar' | 'video';
}

export interface UrutanPosting {
  field: 'tanggalBuat' | 'jumlahSuka' | 'jumlahKomentar';
  arah: 'asc' | 'desc';
}

// Tipe data untuk Form
export interface FormMasuk {
  email: string;
  kataSandi: string;
  ingatSaya: boolean;
}

export interface FormDaftar {
  nama: string;
  namapengguna: string;
  email: string;
  kataSandi: string;
  konfirmasiKataSandi: string;
  setujuiSyarat: boolean;
}

export interface FormPosting {
  konten: string;
  gambar?: FileList;
  video?: File;
  privasi: 'publik' | 'teman' | 'pribadi';
  lokasi?: string;
  tagar?: string[];
}

export interface FormProfil {
  nama: string;
  bio?: string;
  lokasi?: string;
  website?: string;
  tanggalLahir?: string;
  avatar?: File;
}

// Tipe data untuk Status Loading
export interface StatusMuat {
  sedangMemuat: boolean;
  error?: string;
  sukses?: boolean;
}

// Tipe data untuk State Management
export interface StateAuth {
  pengguna: Pengguna | null;
  token: string | null;
  sudahMasuk: boolean;
  sedangMemuat: boolean;
  error?: string;
}

export interface StatePosting {
  daftarPosting: Posting[];
  postingTerpilih: Posting | null;
  sedangMemuat: boolean;
  sedangMemuatLebih: boolean;
  halamanSekarang: number;
  masihAdaData: boolean;
  error?: string;
}

export interface StatePesan {
  daftarPercakapan: Percakapan[];
  percakapanAktif: Percakapan | null;
  daftarPesan: Pesan[];
  sedangMemuat: boolean;
  sedangMenulis: { [key: string]: boolean };
  error?: string;
}

export interface StateNotifikasi {
  daftarNotifikasi: Notifikasi[];
  jumlahBelumBaca: number;
  sedangMemuat: boolean;
  error?: string;
}

// Tipe untuk Event Handler
export interface EventPosting {
  onSuka: (postingId: string) => void;
  onKomentar: (postingId: string, konten: string) => void;
  onBagikan: (postingId: string) => void;
  onHapus: (postingId: string) => void;
  onEdit: (postingId: string, konten: string) => void;
}

export interface EventPesan {
  onKirim: (percakapanId: string, konten: string) => void;
  onBaca: (pesanId: string) => void;
  onHapus: (pesanId: string) => void;
  onEdit: (pesanId: string, konten: string) => void;
}

// Tipe untuk Konstanta
export const UKURAN_HALAMAN = 20;
export const MAKS_PANJANG_POSTING = 280;
export const MAKS_UKURAN_GAMBAR = 5 * 1024 * 1024; // 5MB
export const MAKS_UKURAN_VIDEO = 50 * 1024 * 1024; // 50MB
export const FORMAT_GAMBAR_DITERIMA = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
export const FORMAT_VIDEO_DITERIMA = ['video/mp4', 'video/webm', 'video/ogg'];