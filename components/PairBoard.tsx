'use client';

import { useState } from 'react';

const numbers = [2, 7, 11, 15];
const narration = [
  'Ada sederet angka. Urutannya tetap, dan setiap angka punya posisi sendiri.',
  'Posisi dihitung dari 0. Nilai 7 berada di indeks 1.',
  'Targetnya 9. Pilih satu angka, lalu prediksi angka kedua yang kamu perlukan.',
  'Dua nilai yang cocok memberi kita dua indeks. Coba pasangan lain untuk menguji hubungan itu.',
  'Kedua indeks harus berbeda. Coba pilih angka yang sama dua kali.',
];

export default function PairBoard({ step, equation = false }: { step: number; equation?: boolean }) {
  const [target, setTarget] = useState(9);
  const [selection, setSelection] = useState<number[] | null>(null);
  const [repeat, setRepeat] = useState(false);
  const [showNeed, setShowNeed] = useState(false);
  const chosen = selection ?? (equation ? [0] : step >= 3 ? [0, 1] : step === 1 ? [1] : []);
  const [i, j] = chosen;
  const sum = j === undefined ? undefined : numbers[i] + numbers[j];
  const valid = sum === target;
  function pick(index: number) {
    const duplicate = chosen.length === 1 && i === index;
    setRepeat(duplicate);
    if (!duplicate) setSelection(chosen.length === 1 ? [i, index] : [index]);
  }
  const message = repeat ? 'Indeks ini sudah dipilih. Cari kartu dengan indeks berbeda.'
    : sum !== undefined ? valid ? `Cocok. Kembalikan indeks [${i}, ${j}].` : `Jumlahnya ${sum}, sedangkan targetnya ${target}. Pilih pasangan lain.`
    : i !== undefined ? `Kamu memegang ${numbers[i]} di indeks ${i}. Angka berapa yang perlu ditambahkan agar hasilnya ${target}?`
    : 'Pilih satu kartu untuk mulai.';
  return <div className="pair-lesson">
    <figure><figcaption>nums</figcaption>
      <div className="pair-arc">{j !== undefined && <svg viewBox="0 0 400 58" preserveAspectRatio="none" aria-hidden="true"><path d={`M${50+i*100},58 Q${50+(i+j)*50},-24 ${50+j*100},58`} stroke={valid?'var(--green)':'var(--orange)'} fill="none" vectorEffect="non-scaling-stroke"/></svg>}</div>
      <div className="pair-tiles">{numbers.map((value,index)=><div key={index}><button aria-label={`${value}, indeks ${index}`} aria-pressed={chosen.includes(index)} data-valid={valid && chosen.includes(index)} onClick={()=>pick(index)}>{value}</button><small>{index}</small></div>)}</div>
      {(selection!==null || step>=2 || equation) && <output>{sum===undefined ? `target = ${target}` : `${numbers[i]} + ${numbers[j]} = ${sum} ${valid?'✓':'≠ '+target}`}</output>}
    </figure>
    <div className="pair-narration"><p>{equation?'Kalau satu angka sudah dipilih, bagaimana menemukan angka yang masih kurang?':narration[step]}</p>
      <p aria-live="polite">{message}</p>
      {equation && <><label>Target <input type="range" min="-5" max="30" value={target} onChange={e=>setTarget(Number(e.target.value))}/> {target}</label>
        <button className="text-button" onClick={()=>setShowNeed(!showNeed)}>{showNeed?'Tutup persamaan':'Periksa prediksiku'}</button>
        {showNeed && <output>b = {target} − {numbers[i]} = {target-numbers[i]}</output>}</>}
    </div>
  </div>;
}
