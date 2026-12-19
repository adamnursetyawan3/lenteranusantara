// Logika algoritma inti buat game Lentera Nusantara.
// Versi Python-nya ada di public/lentera_nusantara.py.

export interface SupplyItem {
  id: string;
  name: string;
  weight: number;
  value: number;
  note: string;
}

interface KnapsackResult {
  items: SupplyItem[];
  totalWeight: number;
  totalValue: number;
}

export interface AnswerEvaluation {
  isCorrect: boolean;
  basePoints: number;
  fibBonus: number;
  totalPoints: number;
  coinReward: number;
  nextStreak: number;
}

// Rekursi Fibonacci buat bonus jawaban benar beruntun
function bonusFibonacciRekursif(n: number): number {
  if (n <= 0) {
    return 0;
  } else if (n === 1) {
    return 1;
  } else {
    return bonusFibonacciRekursif(n - 1) + bonusFibonacciRekursif(n - 2);
  }
}

// Cek jawaban pemain pakai percabangan if/else
export function evaluasiJawabanIfElse(
  selectedIndex: number,
  correctIndex: number,
  currentStreak: number,
  mode: 'santai' | 'tantangan'
): AnswerEvaluation {
  if (selectedIndex === correctIndex) {
    const nextStreak = currentStreak + 1;
    // Mode tantangan dapet poin dan koin lebih besar karena nyawa cuma 3
    const basePoints = mode === 'tantangan' ? 120 : 100;
    const fibBonus = bonusFibonacciRekursif(Math.min(nextStreak, 7)) * 10;
    const coinReward = mode === 'tantangan' ? 35 : 25;

    return {
      isCorrect: true,
      basePoints,
      fibBonus,
      totalPoints: basePoints + fibBonus,
      coinReward,
      nextStreak,
    };
  } else {
    return {
      isCorrect: false,
      basePoints: 0,
      fibBonus: 0,
      totalPoints: 0,
      coinReward: 0,
      nextStreak: 0,
    };
  }
}

// Acak urutan array pakai Fisher-Yates dengan loop for
export function acakArrayDenganFor<T>(items: T[]): T[] {
  const salinan = [...items];
  for (let i = salinan.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const sementara = salinan[i];
    salinan[i] = salinan[j];
    salinan[j] = sementara;
  }
  return salinan;
}

// Jumlahkan semua poin dari awal sampai akhir pakai rekursi
export function hitungTotalSkorRekursif(daftarPoin: number[], indeks = 0): number {
  if (indeks >= daftarPoin.length) {
    return 0;
  }
  return daftarPoin[indeks] + hitungTotalSkorRekursif(daftarPoin, indeks + 1);
}

// Greedy: ambil bekal dari rasio nilai/berat paling gede dulu
export function pilihBekalGreedy(
  daftarBekal: SupplyItem[],
  kapasitas: number
): KnapsackResult {
  const urutRasio = [...daftarBekal].sort(
    (a, b) => b.value / b.weight - a.value / a.weight
  );

  const dipilih: SupplyItem[] = [];
  let sisa = kapasitas;
  let totalWeight = 0;
  let totalValue = 0;

  for (let i = 0; i < urutRasio.length; i++) {
    const barang = urutRasio[i];
    if (barang.weight <= sisa) {
      dipilih.push(barang);
      sisa -= barang.weight;
      totalWeight += barang.weight;
      totalValue += barang.value;
    }
  }

  return {
    items: dipilih,
    totalWeight,
    totalValue,
  };
}

// Bantuan kuis: buang 2 pilihan salah secara acak
export function pilihOpsiBantuanGreedy(
  totalOpsi: number,
  indeksBenar: number
): number[] {
  const kandidatSalah: number[] = [];
  for (let i = 0; i < totalOpsi; i++) {
    if (i !== indeksBenar) {
      kandidatSalah.push(i);
    }
  }
  return acakArrayDenganFor(kandidatSalah).slice(0, 2);
}

// Dynamic Programming (0/1 Knapsack bottom-up) buat cari kombinasi bekal paling optimal
export function pilihBekalDinamis(
  daftarBekal: SupplyItem[],
  kapasitas: number
): KnapsackResult {
  const n = daftarBekal.length;
  const dp: number[][] = [];
  for (let i = 0; i <= n; i++) {
    dp.push(new Array(kapasitas + 1).fill(0));
  }

  for (let i = 1; i <= n; i++) {
    const { weight, value } = daftarBekal[i - 1];
    for (let w = 0; w <= kapasitas; w++) {
      if (weight <= w) {
        const ambil = value + dp[i - 1][w - weight];
        const lewati = dp[i - 1][w];
        dp[i][w] = ambil > lewati ? ambil : lewati;
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

  // Lacak balik isi tabel buat dapetin daftar barangnya
  const dipilih: SupplyItem[] = [];
  let sisaBerat = kapasitas;
  for (let i = n; i > 0; i--) {
    if (dp[i][sisaBerat] !== dp[i - 1][sisaBerat]) {
      const barang = daftarBekal[i - 1];
      dipilih.push(barang);
      sisaBerat -= barang.weight;
    }
  }
  dipilih.reverse();

  let totalWeight = 0;
  for (let i = 0; i < dipilih.length; i++) {
    totalWeight += dipilih[i].weight;
  }

  return {
    items: dipilih,
    totalWeight,
    totalValue: dp[n][kapasitas],
  };
}

// Hitung bintang akhir berdasarkan skor dan status sampai Papua
export function hitungBintang(skorAkhir: number, sampaiTujuan: boolean): number {
  if (!sampaiTujuan) {
    return skorAkhir >= 900 ? 1 : 0;
  }
  if (skorAkhir >= 3000) {
    return 3;
  } else if (skorAkhir >= 1900) {
    return 2;
  } else {
    return 1;
  }
}
