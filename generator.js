// Seeded PRNG berdasarkan tanggal hari ini (YYYYMMDD) agar soal konsisten seharian & ganti tiap hari
function getTodaySeed() {
  const d = new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function createRNG(seed) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Generate 5 soal dinamis (Matematika Kelas 10 + Fisika + Olimpiade)
function buildProceduralSet(customSeed = getTodaySeed()) {
  const rand = createRNG(customSeed);
  const ri = (min, max) => Math.floor(rand() * (max - min + 1)) + min;

  // 1. Soal Vieta Derajat 3 (Akar Aritmetika)
  const mid = ri(2, 6);
  const diff = ri(1, 3);
  const r1 = mid - diff, r2 = mid, r3 = mid + diff;
  const b = -(r1 + r2 + r3);
  const c = r1 * r2 + r1 * r3 + r2 * r3;
  const d = -(r1 * r2 * r3);
  const q1 = {
    sub: "Olimpiade • Vieta",
    q: `Akar-akar persamaan x³ ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x² ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}x ${d >= 0 ? '+ ' + d : '- ' + Math.abs(d)} = 0 membentuk barisan aritmetika. Salah satu akarnya adalah...`,
    opts: [`${mid}`, `${mid + 4}`, `${mid + 5}`, `${mid + 7}`].sort(() => rand() - 0.5),
    ansText: `${mid}`,
    exp: `Gunakan Vieta: jumlah 3 akar = -b/a = ${-b}. Karena aritmetika, akar tengah = ${-b} / 3 = ${mid}.`
  };
  q1.ans = q1.opts.indexOf(q1.ansText);

  // 2. Soal Logaritma Kelas 10
  const base = ri(2, 5);
  const p1 = ri(1, 3), p2 = ri(2, 4);
  const ansLog = p1 + p2;
  const q2 = {
    sub: "Matematika X",
    q: `Nilai dari ⁽${base}⁾log ${Math.pow(base, p1)} + ⁽${base}⁾log ${Math.pow(base, p2)} adalah...`,
    opts: [`${ansLog}`, `${ansLog + 1}`, `${ansLog - 1}`, `${ansLog + 2}`].sort(() => rand() - 0.5),
    ansText: `${ansLog}`,
    exp: `${p1} + ${p2} = ${ansLog}.`
  };
  q2.ans = q2.opts.indexOf(q2.ansText);

  // 3. Soal Teori Bilangan / Modulo
  const mod = 7;
  const expYear = 2026 + ri(0, 5);
  const rem = Math.pow(2, expYear % 3) % mod;
  const q3 = {
    sub: "Olimpiade • Modulo",
    q: `Sisa pembagian 2^${expYear} jika dibagi 7 adalah...`,
    opts: ["1", "2", "4", "6"],
    ans: ["1", "2", "4", "6"].indexOf(`${rem}`),
    exp: `2³ = 8 ≡ 1 (mod 7). Karena ${expYear} = 3(${Math.floor(expYear / 3)}) + ${expYear % 3}, maka 2^${expYear} ≡ 2^${expYear % 3} ≡ ${rem} (mod 7).`
  };

  // 4. Soal Fisika GLBB / Jatuh Bebas
  const tFall = ri(2, 5);
  const h = 5 * tFall * tFall;
  const vFinal = 10 * tFall;
  const q4 = {
    sub: "Fisika X",
    q: `Sebuah bola dijatuhkan tanpa kecepatan awal dari ketinggian ${h} meter (g = 10 m/s²). Kecepatan bola saat menyentuh tanah adalah...`,
    opts: [`${vFinal} m/s`, `${vFinal + 10} m/s`, `${vFinal - 5} m/s`, `${vFinal * 2} m/s`].sort(() => rand() - 0.5),
    ansText: `${vFinal} m/s`,
    exp: `v = √(2·g·h) = √(2 × 10 × ${h}) = ${vFinal} m/s.`
  };
  q4.ans = q4.opts.indexOf(q4.ansText);

  // 5. Soal Kombinatorika Stars and Bars
  const totalBalls = ri(4, 7);
  // C(n + 3 - 1, 2) = (n+2)(n+1)/2
  const ways = ((totalBalls + 2) * (totalBalls + 1)) / 2;
  const q5 = {
    sub: "Olimpiade • Kombinatorika",
    q: `Banyaknya solusi bilangan bulat non-negatif dari persamaan x + y + z = ${totalBalls} adalah...`,
    opts: [`${ways}`, `${ways + 3}`, `${ways - 2}`, `${ways + 6}`].sort(() => rand() - 0.5),
    ansText: `${ways}`,
    exp: `Rumus Stars and Bars: C(${totalBalls} + 3 - 1, 3 - 1) = C(${totalBalls + 2}, 2) = ${ways}.`
  };
  q5.ans = q5.opts.indexOf(q5.ansText);

  return [q1, q2, q3, q4, q5];
}
