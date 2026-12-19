# Lentera Nusantara

Game kuis petualangan peta Indonesia dari Sumatra sampai Papua yang dibuat untuk tugas Informatika. Selain menjawab soal pengetahuan umum 5 pilihan ganda, pemain juga mengatur isi ransel di Pos Perbekalan untuk melihat perbandingan strategi **Greedy** dan **Dynamic Programming**.

Ada dua versi di dalam repo ini:
- **Versi Web** (`src/`) — dibangun dengan React, TypeScript, Vite, dan Tailwind CSS.
- **Versi Terminal Python** (`public/lentera_nusantara.py`) — file mandiri tanpa library tambahan.

## Fitur

- Perjalanan 7 pulau: Sumatra, Jawa, Bali, Kalimantan, Sulawesi, Maluku, dan Papua.
- 2 pilihan mode:
  - **Santai**: 5 nyawa, 30 koin awal, 100 poin dasar (+25 koin per jawaban benar).
  - **Tantangan**: 3 nyawa, 20 koin awal, 120 poin dasar (+35 koin per jawaban benar).
- **63 soal** (9 soal per pulau) dengan **5 opsi jawaban** berbeda di tiap soal. Setiap sesi mengambil 3 soal acak per pulau (**21 soal per permainan**).
- Topik soal meliputi Geografi, Budaya, Ipa, Matematika, Informatika, dan Bahasa, lengkap dengan penjelasan singkat setelah menjawab.
- **Bantuan Hapus 2 Opsi** seharga 20 koin untuk menyingkirkan 2 jawaban salah.
- **2 Pos Perbekalan** (Makassar 6 kg dan Ternate 7 kg) dengan perbandingan pilihan pemain, saran Greedy, dan hasil optimal Dynamic Programming.
- Musik latar lokal (`public/assets/backsound.mp3`, sudah dikompres jadi 2,5 MB) dan efek suara dari web audio api, lengkap dengan tombol mute.
- Rekor skor tertinggi dan status mute tersimpan otomatis lewat `localStorage`.

## Kontrol

- Klik pulau yang aktif (yang berlingkaran kuning) atau tekan `Enter` / `Space` untuk masuk ke kuis.
- Gunakan tombol `1`–`5` untuk memilih jawaban.
- Tekan `H` untuk memakai bantuan hapus 2 opsi.
- Tekan `Enter` setelah menjawab untuk lanjut ke soal berikutnya.
- Tekan `Esc` untuk jeda atau lanjut permainan.

## Aturan Skor & Bintang

- **Bonus kombo**: pakai deret fibonacci rekursif `F(min(streak, 7)) × 10`.
- **Bonus Pos Perbekalan**: tambahan `+15` koin kalau kombinasi barangmu sama dengan hasil optimal DP.
  - Pos Makassar (6 kg): Greedy `116`, Optimal DP `126`.
  - Pos Ternate (7 kg): Greedy `142`, Optimal DP `148`.

| Kondisi | Skor Akhir | Bintang |
| :--- | :--- | :---: |
| Sampai Papua | `>= 3000` | 3 |
| Sampai Papua | `1900 - 2999` | 2 |
| Sampai Papua | `< 1900` | 1 |
| Nyawa habis | `>= 900` | 1 |
| Nyawa habis | `< 900` | 0 |

## Konsep Pemrograman yang Dipakai

Semua algoritma utamanya ada di `src/utils/algorithms.ts` dan punya padanan langsung di `public/lentera_nusantara.py`:

| Konsep | Fungsi / Kegunaan |
| :--- | :--- |
| `if / else` | Cek jawaban benar/salah, mode permainan, dan jumlah bintang (`evaluasiJawabanIfElse`, `hitungBintang`). |
| `for` | Acak urutan soal Fisher-Yates, isi tabel DP, dan hitung total berat (`acakArrayDenganFor`). |
| `def` / fungsi | Logika game dipecah jadi fungsi kecil supaya rapi dan gampang dibaca. |
| Greedy | Saran bekal dari rasio nilai/berat tertinggi dan bantuan hapus 2 opsi (`pilihBekalGreedy`, `pilihOpsiBantuanGreedy`). |
| Rekursif | Bonus kombo Fibonacci dan hitung total skor (`bonusFibonacciRekursif`, `hitungTotalSkorRekursif`). |
| Dynamic Programming | Hitung isi tas paling optimal dengan *0/1 Knapsack* (`pilihBekalDinamis`). |

## Struktur Folder

```text
.
├── public/
│   ├── assets/
│   │   └── backsound.mp3          # Musik latar terkompresi (2,5 MB)
│   └── lentera_nusantara.py       # Game versi terminal Python
├── src/
│   ├── components/
│   │   ├── EndModal.tsx           # Dialog jeda, menang, dan kalah
│   │   ├── MapBoard.tsx           # Header status dan peta jalur 7 pulau
│   │   ├── QuizPanel.tsx          # Panel soal 5 pilihan ganda
│   │   ├── SupplyModal.tsx        # Mini-game Pos Perbekalan
│   │   └── TitleScreen.tsx        # Halaman awal & pilih mode
│   ├── data/
│   │   └── gameData.ts            # Data pulau, 63 soal, dan pos bekal
│   ├── utils/
│   │   ├── algorithms.ts          # 6 konsep algoritma inti
│   │   └── audio.ts               # Efek suara & pemutar musik latar
│   ├── App.tsx                    # Alur utama game & shortcut keyboard
│   ├── index.css                  # Konfigurasi tailwind v4 & animasi
│   └── main.tsx                   # Entry point react
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Cara Menjalankan

### Versi Web

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

Perintah lain yang tersedia:
- `npm run lint` — cek tipe TypeScript (`tsc --noEmit`)
- `npm run build` — build produksi ke folder `dist/`
- `npm run preview` — coba hasil build secara lokal
- `npm run clean` — hapus folder hasil build

### Versi Python

```bash
python3 public/lentera_nusantara.py
```

(Di windows biasanya cukup `python public/lentera_nusantara.py`.)

## Deploy ke GitHub & Vercel

1. Push folder ini ke repository github.
2. Buka Vercel, pilih **Add New Project**, lalu import repo tersebut.
3. Vercel otomatis memakai pengaturan vite (`npm run build`, output `dist`). File `vercel.json` sudah disiapkan biar routing aman.
4. Tidak ada environment variable yang perlu diatur.
