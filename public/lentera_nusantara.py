# Lentera Nusantara - Game kuis petualangan peta Indonesia
# Versi terminal python untuk proyek informatika
#
# Konsep yang dipakai:
# 1. if / else  -> cek jawaban, status menang/kalah, dan rating bintang
# 2. for        -> loop daftar pulau, pilihan ganda, dan tabel bekal
# 3. def        -> pisahkan logika game ke beberapa fungsi
# 4. greedy     -> pilih bekal dari rasio nilai/berat tertinggi
# 5. rekursif   -> bonus kombo Fibonacci dan hitung total skor akhir
# 6. dinamis    -> optimasi isi tas (0/1 Knapsack)

import random

DAFTAR_PULAU = [
    "Sumatra",
    "Jawa",
    "Bali",
    "Kalimantan",
    "Sulawesi",
    "Maluku",
    "Papua",
]

BANK_SOAL = {
    "Sumatra": [
        {
            "pertanyaan": "Danau vulkanik terbesar di Indonesia yang berada di Sumatra Utara adalah...",
            "opsi": ["Danau Singkarak", "Danau Toba", "Danau Maninjau", "Danau Poso"],
            "benar": 1,
            "fakta": "Danau Toba terbentuk dari letusan supervulkan sekitar 74.000 tahun lalu.",
        },
        {
            "pertanyaan": "Dalam barisan bilangan 2, 4, 8, 16, ... angka berikutnya adalah...",
            "opsi": ["24", "30", "32", "36"],
            "benar": 2,
            "fakta": "Tiap suku dikali 2 (barisan geometri), jadi 16 x 2 = 32.",
        },
    ],
    "Jawa": [
        {
            "pertanyaan": "Candi Buddha terbesar di dunia yang terletak di Magelang, Jawa Tengah adalah...",
            "opsi": ["Candi Prambanan", "Candi Borobudur", "Candi Mendut", "Candi Penataran"],
            "benar": 1,
            "fakta": "Borobudur dibangun pada abad ke-8 oleh Dinasti Syailendra.",
        },
        {
            "pertanyaan": "Gas utama yang dibutuhkan tumbuhan untuk fotosintesis di siang hari adalah...",
            "opsi": ["Oksigen", "Nitrogen", "Karbon dioksida", "Helium"],
            "benar": 2,
            "fakta": "Tumbuhan menyerap karbon dioksida dan melepaskan oksigen.",
        },
    ],
    "Bali": [
        {
            "pertanyaan": "Sistem pengairan sawah tradisional di Bali yang diakui UNESCO bernama...",
            "opsi": ["Sengkedan", "Subak", "Terasering", "Tanggul"],
            "benar": 1,
            "fakta": "Subak memadukan pengelolaan air dengan nilai kebersamaan masyarakat.",
        },
        {
            "pertanyaan": "Jika sebuah persegi memiliki keliling 36 cm, panjang sisinya adalah...",
            "opsi": ["6 cm", "8 cm", "9 cm", "12 cm"],
            "benar": 2,
            "fakta": "Keliling persegi adalah 4 x sisi, sehingga sisinya 36 / 4 = 9 cm.",
        },
    ],
    "Kalimantan": [
        {
            "pertanyaan": "Sungai terpanjang di Indonesia yang berada di Kalimantan Barat adalah...",
            "opsi": ["Sungai Musi", "Sungai Mahakam", "Sungai Kapuas", "Sungai Barito"],
            "benar": 2,
            "fakta": "Panjang Sungai Kapuas mencapai sekitar 1.143 kilometer.",
        },
        {
            "pertanyaan": "Struktur kode yang memanggil dirinya sendiri sampai kondisi dasar disebut...",
            "opsi": ["Perulangan for", "Percabangan", "Rekursif", "Variabel"],
            "benar": 2,
            "fakta": "Fungsi rekursif wajib punya base case supaya tidak berjalan tanpa henti.",
        },
    ],
    "Sulawesi": [
        {
            "pertanyaan": "Bentuk rumah adat khas masyarakat Toraja di Sulawesi Selatan adalah...",
            "opsi": ["Tongkonan", "Honai", "Joglo", "Gadang"],
            "benar": 0,
            "fakta": "Atap Tongkonan melengkung menyerupai perahu sebagai lambang leluhur.",
        },
        {
            "pertanyaan": "Pendekatan algoritma yang selalu memilih untung terbesar sesaat disebut...",
            "opsi": ["Greedy", "Bubble Sort", "Queue", "Binary Search"],
            "benar": 0,
            "fakta": "Greedy cepat dihitung, tapi belum tentu selalu memberi hasil paling optimal.",
        },
    ],
    "Maluku": [
        {
            "pertanyaan": "Rempah berharga dari Kepulauan Maluku yang jadi tujuan pelayaran dunia adalah...",
            "opsi": ["Lada dan Kemiri", "Pala dan Cengkeh", "Kunyit dan Jahe", "Kayu Manis"],
            "benar": 1,
            "fakta": "Maluku dijuluki Kepulauan Rempah karena hasil pala dan cengkehnya.",
        },
        {
            "pertanyaan": "Bilangan desimal 10 jika diubah menjadi biner menjadi...",
            "opsi": ["1001", "1010", "1100", "1110"],
            "benar": 1,
            "fakta": "10 = 8 + 2, jadi representasi binernya adalah 1010.",
        },
    ],
    "Papua": [
        {
            "pertanyaan": "Puncak tertinggi di Indonesia yang berada di pegunungan Papua adalah...",
            "opsi": ["Puncak Mahameru", "Puncak Jaya", "Puncak Rinjani", "Puncak Kerinci"],
            "benar": 1,
            "fakta": "Puncak Jaya (Carstensz Pyramid) punya ketinggian sekitar 4.884 mdpl.",
        },
        {
            "pertanyaan": "Teknik menyimpan hasil sub-masalah agar tidak dihitung berulang disebut...",
            "opsi": ["Pemrograman Dinamis", "Linear Search", "Enkripsi", "Stack"],
            "benar": 0,
            "fakta": "Dynamic Programming sangat ampuh untuk masalah optimasi seperti Knapsack.",
        },
    ],
}

# Item buat simulasi Pos Perbekalan (Greedy vs Dynamic Programming)
BEKAL_PERJALANAN = [
    {"nama": "Peta Laut", "berat": 4, "nilai": 88},
    {"nama": "Teh Rempah", "berat": 3, "nilai": 64},
    {"nama": "Lentera Mini", "berat": 3, "nilai": 62},
    {"nama": "Buku Saku", "berat": 2, "nilai": 28},
]


def tampilkan_peta(indeks_sekarang):
    jejak = []
    for i in range(len(DAFTAR_PULAU)):
        nama = DAFTAR_PULAU[i]
        if i < indeks_sekarang:
            jejak.append(f"[Selesai: {nama}]")
        elif i == indeks_sekarang:
            jejak.append(f"[>> {nama} <<]")
        else:
            jejak.append(f"({nama})")
    print(" -> ".join(jejak))


# Acak urutan soal pakai Fisher-Yates
def acak_soal(daftar_soal):
    hasil = list(daftar_soal)
    for i in range(len(hasil) - 1, 0, -1):
        j = random.randint(0, i)
        hasil[i], hasil[j] = hasil[j], hasil[i]
    return hasil


# Rekursi Fibonacci untuk bonus jawaban benar beruntun
def bonus_fibonacci_rekursif(n):
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        return bonus_fibonacci_rekursif(n - 1) + bonus_fibonacci_rekursif(n - 2)


# Jumlahkan seluruh riwayat skor pakai rekursi
def hitung_total_skor_rekursif(daftar_poin, indeks=0):
    if indeks >= len(daftar_poin):
        return 0
    return daftar_poin[indeks] + hitung_total_skor_rekursif(daftar_poin, indeks + 1)


# Greedy: urutkan dari rasio nilai/berat terbesar lalu ambil selama muat
def pilih_bekal_greedy(daftar_bekal, kapasitas):
    urut = sorted(daftar_bekal, key=lambda b: b["nilai"] / b["berat"], reverse=True)
    dipilih = []
    sisa = kapasitas
    total_nilai = 0

    for item in urut:
        if item["berat"] <= sisa:
            dipilih.append(item["nama"])
            sisa -= item["berat"]
            total_nilai += item["nilai"]

    return dipilih, total_nilai


# Dynamic Programming (0/1 Knapsack bottom-up) untuk hasil optimal
def pilih_bekal_dinamis(daftar_bekal, kapasitas):
    jumlah = len(daftar_bekal)
    dp = [[0] * (kapasitas + 1) for _ in range(jumlah + 1)]

    for i in range(1, jumlah + 1):
        berat = daftar_bekal[i - 1]["berat"]
        nilai = daftar_bekal[i - 1]["nilai"]
        for w in range(kapasitas + 1):
            if berat <= w:
                ambil = nilai + dp[i - 1][w - berat]
                lewati = dp[i - 1][w]
                dp[i][w] = ambil if ambil > lewati else lewati
            else:
                dp[i][w] = dp[i - 1][w]

    # Telusuri balik tabel biar tahu barang apa saja yang diambil
    dipilih = []
    w = kapasitas
    for i in range(jumlah, 0, -1):
        if dp[i][w] != dp[i - 1][w]:
            dipilih.append(daftar_bekal[i - 1]["nama"])
            w -= daftar_bekal[i - 1]["berat"]

    dipilih.reverse()
    return dipilih, dp[jumlah][kapasitas]


def hitung_bintang(skor_akhir):
    if skor_akhir >= 950:
        return 3
    elif skor_akhir >= 550:
        return 2
    else:
        return 1


def main():
    print("=" * 56)
    print("              LENTERA NUSANTARA (CLI)")
    print("=" * 56)
    print("Jawab kuis di 7 pulau dari Sumatra sampai Papua.\n")

    energi = 5
    streak = 0
    poin_per_pulau = []

    for indeks, pulau in enumerate(DAFTAR_PULAU):
        if energi <= 0:
            print("\nNyawa habis. Perjalanan berhenti di sini.")
            break

        print(f"\n--- Pulau {indeks + 1}/7: {pulau} ---")
        tampilkan_peta(indeks)
        soal = acak_soal(BANK_SOAL[pulau])[0]

        print(f"\n{soal['pertanyaan']}")
        for idx_opsi, teks_opsi in enumerate(soal["opsi"]):
            print(f"  {idx_opsi + 1}. {teks_opsi}")

        jawaban_user = -1
        while jawaban_user not in [1, 2, 3, 4]:
            teks = input("Jawaban (1-4): ").strip()
            if teks.isdigit() and 1 <= int(teks) <= 4:
                jawaban_user = int(teks)
            else:
                print("Isi angka 1 sampai 4 ya.")

        if jawaban_user - 1 == soal["benar"]:
            streak += 1
            bonus_fibo = bonus_fibonacci_rekursif(streak) * 10
            poin_didapat = 100 + bonus_fibo
            poin_per_pulau.append(poin_didapat)
            print(f"Benar! +{poin_didapat} poin (bonus kombo +{bonus_fibo}).")
        else:
            streak = 0
            energi -= 1
            poin_per_pulau.append(0)
            kunci = soal["opsi"][soal["benar"]]
            print(f"Kurang tepat. Jawaban yang benar: {kunci}. Sisa nyawa: {energi}.")

        print(f"Info: {soal['fakta']}")

        # Pos Perbekalan setelah pulau Bali
        if indeks == 2 and energi > 0:
            print("\n--- Pos Perbekalan (Kapasitas 6 kg) ---")
            barang_greedy, nilai_greedy = pilih_bekal_greedy(BEKAL_PERJALANAN, 6)
            barang_dp, nilai_dp = pilih_bekal_dinamis(BEKAL_PERJALANAN, 6)
            print(f"Greedy : {barang_greedy} -> {nilai_greedy} poin")
            print(f"Optimal: {barang_dp} -> {nilai_dp} poin")
            poin_per_pulau.append(nilai_dp)

    total_skor = hitung_total_skor_rekursif(poin_per_pulau)
    bintang = hitung_bintang(total_skor)

    print("\n" + "=" * 56)
    if energi > 0:
        print("Berhasil sampai di Papua!")
    else:
        print("Coba lagi biar bisa sampai di Papua.")
    print(f"Total Skor : {total_skor}")
    print(f"Bintang    : {'*' * bintang} ({bintang}/3)")
    print("=" * 56)


if __name__ == "__main__":
    main()
