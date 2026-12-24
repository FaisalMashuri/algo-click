// Definisi lab kompleksitas. Pseudocode di sini yang dijalankan dan dihitung, bukan sekadar ditampilkan.
// `exact` adalah rumus jumlah operasi `measure`; tes membandingkannya dengan hasil eksekusi.
import type {Category,Inputs} from '../engine/complexity/run';

export const classes=['1','\\log n','n','n+m','n\\log n','n\\cdot m','n^2','2^n','3^n','n!'];
export type Scenario={id:string; label:string; exact:string; setup?:(n:number)=>Inputs};
export type Lab={
  id:string; group:string; title:string; problem:string; code:string;
  measure:Category; unit:string; sizes:number[]; scenarios:Scenario[];
  derivation:[tex:string,why:string][]; theta:string; space:{theta:string; why:string};
  assumptions:string; trap:string;
  practice:{code:string; n:number; theta:string; why:string};
};

export function defineComplexityAnalysis(lab:Lab):Lab {
  if(!classes.includes(lab.theta)||!classes.includes(lab.practice.theta))throw new Error('Kelas tidak dikenal pada '+lab.id);
  return lab;
}

const range=(from:number,to:number)=>Array.from({length:to-from+1},(_,i)=>from+i);
const small=range(1,32), pow2=[1,2,4,8,16,32,64];
const only=(exact:string):Scenario[]=>[{id:'all',label:'Semua input',exact}];
const L=defineComplexityAnalysis;

export const bruteTwoSum=`for i = 0 to n-2
  for j = i+1 to n-1
    if a[i] + a[j] == target
      return j`;
export const hashTwoSum=`seen = map()
for i = 0 to n-1
  need = target - a[i]
  if has(seen, need)
    return i
  put seen[a[i]] = i`;
const up=(n:number)=>range(1,n);
export const twoSumCases={
  worst:{label:'Terburuk: pasangan paling akhir',setup:(n:number):Inputs=>({n,a:up(n),target:2*n-1})},
  best:{label:'Terbaik: pasangan paling awal',setup:(n:number):Inputs=>({n,a:up(n),target:3})},
  none:{label:'Tidak ada jawaban',setup:(n:number):Inputs=>({n,a:up(n),target:-1})},
};

export const labs:Lab[]=[
L({id:'constant',group:'Dasar',title:'Waktu konstan',problem:'Ambil elemen tengah dari n data.',
  code:`mid = n / 2
work()
work()`,measure:'work',unit:'work()',sizes:small,scenarios:only('2'),
  derivation:[['T(n) = 1 + 1','Ada dua operasi kerja, dan tidak ada yang diulang.'],['T(n) = 2','Nilainya tidak bergantung pada n.'],['T(n) \\in \\Theta(1)','Konstanta apa pun masuk kelas yang sama.']],
  theta:'1',space:{theta:'1',why:'Hanya satu variabel.'},assumptions:'Akses array lewat indeks dianggap satu operasi.',
  trap:'O(1) bukan berarti satu operasi atau cepat. Artinya jumlahnya tidak tumbuh bersama n.',
  practice:{code:`x = n * 2
y = x + 1
work()
work()
work()`,n:100,theta:'1',why:'Lima baris, tanpa pengulangan.'}}),

L({id:'sequential',group:'Loop',title:'Loop berurutan',problem:'Cari nilai minimum, lalu cari nilai maksimum.',
  code:`for i = 1 to n
  work()
for j = 1 to n
  work()`,measure:'work',unit:'work()',sizes:small,scenarios:only('2*n'),
  derivation:[['T(n) = \\sum_{i=1}^{n} 1 + \\sum_{j=1}^{n} 1','Loop kedua baru mulai setelah yang pertama selesai, jadi dijumlahkan.'],['T(n) = 2n','Tiap loop berputar n kali.'],['T(n) \\in \\Theta(n)','Faktor konstan 2 tidak mengubah bentuk pertumbuhan.']],
  theta:'n',space:{theta:'1',why:'Dua indeks saja.'},assumptions:'work() bernilai satu operasi.',
  trap:'Dua loop bukan berarti O(n²). Yang menentukan: bersarang atau berurutan.',
  practice:{code:`for i = 1 to n
  work()
for j = 1 to n
  work()
for k = 1 to n
  work()`,n:20,theta:'n',why:'3n, tetap linear.'}}),

L({id:'traversal',group:'Loop',title:'Menelusuri array',problem:'Jumlahkan semua elemen.',
  code:`sum = 0
for i = 0 to n-1
  sum = sum + a[i]`,measure:'assign',unit:'assignment',sizes:small,scenarios:[{id:'all',label:'Semua input',exact:'n+1',setup:n=>({n,a:range(1,n)})}],
  derivation:[['T(n) = 1 + \\sum_{i=0}^{n-1} 1','Satu inisialisasi, lalu satu assignment per putaran.'],['T(n) = n + 1','Indeks 0 sampai n−1 berjumlah n.'],['T(n) \\in \\Theta(n)','Suku n mendominasi.']],
  theta:'n',space:{theta:'1',why:'sum dan i. Array input tidak dihitung sebagai memori tambahan.'},assumptions:'Penjumlahan bilangan berukuran tetap.',
  trap:'Array input berukuran n tidak membuat memori tambahan menjadi O(n).',
  practice:{code:`count = 0
for i = 0 to n-1
  work()
  count = count + 1`,n:25,theta:'n',why:'Satu putaran per elemen.'}}),

L({id:'independent',group:'Loop bersarang',title:'Loop bersarang independen',problem:'Bandingkan tiap baris dengan tiap kolom pada tabel n × n.',
  code:`for i = 1 to n
  for j = 1 to n
    work()`,measure:'work',unit:'work()',sizes:range(1,30),scenarios:only('n*n'),
  derivation:[['T(n) = \\sum_{i=1}^{n} \\sum_{j=1}^{n} 1','Untuk tiap i, j berjalan penuh.'],['T(n) = \\sum_{i=1}^{n} n','Penjumlahan dalam bernilai n, tidak bergantung pada i.'],['T(n) = n^2','n dijumlahkan sebanyak n kali.'],['T(n) \\in \\Theta(n^2)','Sudah berbentuk suku dominan.']],
  theta:'n^2',space:{theta:'1',why:'Hanya indeks.'},assumptions:'Batas loop dalam tidak berubah.',
  trap:'Kesimpulan n² datang dari batasnya, bukan dari bentuk bersarangnya.',
  practice:{code:`for i = 1 to n
  for j = 1 to 2*n
    work()`,n:6,theta:'n^2',why:'2n², konstanta 2 diabaikan.'}}),

L({id:'dependent',group:'Loop bersarang',title:'Two Sum brute force',problem:'Temukan dua elemen berjumlah target dengan mencoba semua pasangan.',
  code:bruteTwoSum,measure:'compare',unit:'perbandingan pasangan',sizes:range(2,30),
  scenarios:[
    {id:'worst',label:twoSumCases.worst.label,exact:'n*(n-1)/2',setup:twoSumCases.worst.setup},
    {id:'best',label:twoSumCases.best.label,exact:'1',setup:twoSumCases.best.setup},
    {id:'none',label:twoSumCases.none.label,exact:'n*(n-1)/2',setup:twoSumCases.none.setup},
  ],
  derivation:[['T(n) = (n-1) + (n-2) + \\dots + 1','Saat i = 0 ada n−1 nilai j, lalu berkurang satu tiap putaran.'],['2T(n) = (n-1) \\cdot n','Tulis deretnya terbalik dan jumlahkan berpasangan: tiap pasang bernilai n, ada n−1 pasang.'],['T(n) = \\dfrac{n(n-1)}{2}','Bagi dua.'],['T(n) = \\dfrac{n^2}{2} - \\dfrac{n}{2}','Jabarkan.'],['T_{\\text{worst}}(n) \\in \\Theta(n^2),\\quad T_{\\text{best}}(n) \\in \\Theta(1)','Suku n² mendominasi pada kasus terburuk. Kasus terbaik berhenti di pasangan pertama.']],
  theta:'n^2',space:{theta:'1',why:'Hanya i dan j.'},assumptions:'Kelas yang ditanyakan adalah kasus terburuk. Perbandingan bilangan dianggap O(1).',
  trap:'Kasus terbaik O(1) tidak membuat algoritmanya O(1). Selalu sebutkan kasus yang dianalisis.',
  practice:{code:`for i = 1 to n
  for j = 1 to i
    work()`,n:10,theta:'n^2',why:'1 + 2 + … + n = n(n+1)/2.'}}),

L({id:'constant-inner',group:'Loop bersarang',title:'Loop dalam konstan',problem:'Untuk tiap elemen, lihat 3 tetangga.',
  code:`for i = 1 to n
  for k = 1 to 3
    work()`,measure:'work',unit:'work()',sizes:small,scenarios:only('3*n'),
  derivation:[['T(n) = \\sum_{i=1}^{n} \\sum_{k=1}^{3} 1','Loop dalam selalu 3 putaran.'],['T(n) = 3n','Tidak ada hubungannya dengan n.'],['T(n) \\in \\Theta(n)','Bersarang, tapi linear.']],
  theta:'n',space:{theta:'1',why:'Hanya indeks.'},assumptions:'Banyak tetangga tetap, tidak tumbuh dengan n.',
  trap:'Tidak semua loop bersarang itu O(n²).',
  practice:{code:`for i = 1 to n
  for k = 1 to 100
    work()`,n:5,theta:'n',why:'100n. Besar, tetapi linear.'}}),

L({id:'halving',group:'Logaritmik',title:'Membagi dua',problem:'Buang separuh ruang pencarian sampai tersisa satu.',
  code:`x = n
while x > 1
  x = x / 2
  work()`,measure:'work',unit:'work()',sizes:range(1,64),scenarios:only('flog(n)'),
  derivation:[['x_k = \\left\\lfloor n / 2^k \\right\\rfloor','Setelah k putaran, x sudah dibagi 2 sebanyak k kali.'],['n / 2^k < 2','Loop berhenti saat x tinggal 1.'],['k > \\log_2 n - 1','Selesaikan untuk k.'],['T(n) = \\lfloor \\log_2 n \\rfloor \\in \\Theta(\\log n)','k adalah bilangan bulat terkecil yang memenuhi.']],
  theta:'\\log n',space:{theta:'1',why:'Hanya x.'},assumptions:'Pembagian bilangan bulat dianggap O(1).',
  trap:'Satu loop tidak otomatis linear. Lihat bagaimana variabelnya berubah.',
  practice:{code:`x = n
while x > 1
  x = x / 3
  work()`,n:81,theta:'\\log n',why:'Basis logaritma hanya faktor konstan.'}}),

L({id:'doubling',group:'Logaritmik',title:'Tumbuh berlipat',problem:'Perbesar lompatan 1, 2, 4, 8 sampai melewati n.',
  code:`x = 1
while x < n
  x = x * 2
  work()`,measure:'work',unit:'work()',sizes:range(1,64),scenarios:only('clog(n)'),
  derivation:[['x_k = 2^k','Tiap putaran x digandakan.'],['2^k \\ge n','Syarat berhenti.'],['T(n) = \\lceil \\log_2 n \\rceil \\in \\Theta(\\log n)','Putaran pertama yang memenuhi syarat.']],
  theta:'\\log n',space:{theta:'1',why:'Hanya x.'},assumptions:'x tidak meluap (overflow).',
  trap:'Naik sampai n tidak berarti n langkah.',
  practice:{code:`x = 1
while x < n
  x = x * 4
  work()`,n:64,theta:'\\log n',why:'log basis 4.'}}),

L({id:'linearithmic',group:'Logaritmik',title:'Linearitmik',problem:'Untuk tiap elemen, lakukan pencarian yang membagi dua.',
  code:`for i = 1 to n
  x = n
  while x > 1
    x = x / 2
    work()`,measure:'work',unit:'work()',sizes:range(1,64),scenarios:only('n*flog(n)'),
  derivation:[['T(n) = \\sum_{i=1}^{n} \\lfloor \\log_2 n \\rfloor','Loop dalam independen dari i.'],['T(n) = n \\lfloor \\log_2 n \\rfloor','Jumlahkan n kali.'],['T(n) \\in \\Theta(n \\log n)','Hasil kali dua pertumbuhan.']],
  theta:'n\\log n',space:{theta:'1',why:'i dan x.'},assumptions:'Loop dalam selalu mulai dari n.',
  trap:'Bersarang tidak berarti kuadratik. Kalikan biaya sebenarnya.',
  practice:{code:`for i = 1 to n
  x = 1
  while x < n
    x = x * 2
    work()`,n:16,theta:'n\\log n',why:'n × log n.'}}),

L({id:'branch',group:'Kontrol',title:'Percabangan',problem:'Kalau n genap lakukan kerja linear, kalau ganjil selesai.',
  code:`if n % 2 == 0
  for i = 1 to n
    work()
else
  work()`,measure:'work',unit:'work()',sizes:small,scenarios:only('(1 - n%2)*n + (n%2)'),
  derivation:[['T(n) = \\begin{cases} n & n \\text{ genap} \\\\ 1 & n \\text{ ganjil} \\end{cases}','Tiap cabang dianalisis sendiri.'],['T(n) \\in O(n),\\quad T(n) \\in \\Omega(1)','Batas atas dan bawah berbeda, jadi tidak ada satu Θ untuk semua n.'],['T_{\\text{genap}}(n) \\in \\Theta(n)','Pada input terburuk, barulah Θ(n) tepat.']],
  theta:'n',space:{theta:'1',why:'Hanya indeks.'},assumptions:'Kelas yang ditanyakan adalah kasus terburuk.',
  trap:'O adalah batas atas, Ω batas bawah, Θ keduanya sekaligus. Ketiganya bukan sinonim untuk terburuk, terbaik, dan rata-rata.',
  practice:{code:`if n > 0
  work()
else
  for i = 1 to n
    work()`,n:40,theta:'1',why:'Untuk n positif, cabang loop tidak pernah jalan.'}}),

L({id:'early',group:'Kontrol',title:'Berhenti lebih awal',problem:'Cari nilai x secara linear.',
  code:`for i = 0 to n-1
  if a[i] == x
    return i`,measure:'compare',unit:'perbandingan',sizes:small,
  scenarios:[
    {id:'worst',label:'Terburuk: tidak ada',exact:'n',setup:n=>({n,a:range(1,n),x:0})},
    {id:'best',label:'Terbaik: di depan',exact:'1',setup:n=>({n,a:range(1,n),x:1})},
    {id:'mid',label:'Di tengah',exact:'(n+1)/2',setup:n=>({n,a:range(1,n),x:Math.floor((n+1)/2)})},
  ],
  derivation:[['T_{\\text{best}}(n) = 1','Cocok di elemen pertama.'],['T_{\\text{worst}}(n) = n','Semua diperiksa.'],['T_{\\text{avg}}(n) = \\sum_{k=1}^{n} k \\cdot \\tfrac{1}{n} = \\tfrac{n+1}{2}','Hanya berlaku bila x pasti ada dan tiap posisi sama mungkin.'],['T_{\\text{avg}}, T_{\\text{worst}} \\in \\Theta(n)','Setengah dari n tetap linear.']],
  theta:'n',space:{theta:'1',why:'Hanya i.'},assumptions:'Rata-rata memakai distribusi posisi seragam. Kelas yang ditanyakan: terburuk.',
  trap:'Kasus rata-rata butuh asumsi distribusi input. Tanpa itu, angkanya tidak bermakna.',
  practice:{code:`for i = 1 to n
  work()
  if i == 10
    return`,n:50,theta:'1',why:'Paling banyak 10 putaran, berapa pun n.'}}),

L({id:'two-variables',group:'Kontrol',title:'Dua ukuran input',problem:'Cocokkan n pesanan dengan m produk.',
  code:`for i = 1 to n
  for j = 1 to m
    work()`,measure:'work',unit:'work()',sizes:range(1,30),scenarios:[{id:'all',label:'m = 4',exact:'n*4',setup:n=>({n,m:4})},{id:'same',label:'m = n',exact:'n*n',setup:n=>({n,m:n})}],
  derivation:[['T(n,m) = \\sum_{i=1}^{n} \\sum_{j=1}^{m} 1','Dua ukuran yang bebas.'],['T(n,m) = n \\cdot m','Jangan ganti m dengan n.'],['T(n,m) \\in \\Theta(n \\cdot m)','Baru menjadi n² kalau diketahui m = n.']],
  theta:'n\\cdot m',space:{theta:'1',why:'Hanya indeks.'},assumptions:'n dan m tidak saling bergantung.',
  trap:'Menulis O(n²) untuk dua input berbeda menyembunyikan informasi.',
  practice:{code:`for i = 1 to n
  work()
for j = 1 to m
  work()`,n:12,theta:'n+m',why:'Berurutan: n + m. Di latihan ini m = 5.'}}),

L({id:'amortized',group:'Amortisasi',title:'Pointer yang tidak mundur',problem:'Untuk tiap i, majukan j selama a[j] lebih kecil dari a[i].',
  code:`j = 0
for i = 0 to n-1
  while j < n and a[j] < a[i]
    work()
    j = j + 1`,measure:'work',unit:'gerakan j',sizes:small,scenarios:[{id:'all',label:'Array menaik',exact:'n-1',setup:n=>({n,a:range(1,n)})}],
  derivation:[['j \\text{ hanya bertambah},\\; 0 \\le j \\le n','Tidak ada baris yang mengembalikan j.'],['\\sum_{i} (\\text{langkah while pada } i) \\le n','Hitung total seluruh eksekusi, bukan per putaran luar.'],['T(n) \\le n + n \\in \\Theta(n)','n putaran luar ditambah paling banyak n gerakan.']],
  theta:'n',space:{theta:'1',why:'i dan j.'},assumptions:'j tidak pernah direset.',
  trap:'Satu putaran while bisa mahal, tetapi totalnya tetap dibatasi n. Ini analisis agregat, bukan rata-rata probabilitas.',
  practice:{code:`j = 0
for i = 1 to n
  while j < i
    work()
    j = j + 1`,n:30,theta:'n',why:'j total hanya naik sampai n.'}}),

L({id:'resize',group:'Amortisasi',title:'Array dinamis',problem:'Tambahkan n elemen; kalau penuh, gandakan kapasitas dan salin.',
  code:`cap = 1
size = 0
for i = 1 to n
  if size == cap
    for j = 1 to size
      work()
    cap = cap * 2
  size = size + 1
  work()`,measure:'work',unit:'tulis elemen',sizes:range(1,64),scenarios:only('n + pow(2, clog(n)) - 1'),
  derivation:[['T(n) = n + (1 + 2 + 4 + \\dots + 2^{\\lceil \\log_2 n\\rceil - 1})','n penulisan baru, ditambah salinan saat resize.'],['T(n) = n + 2^{\\lceil \\log_2 n\\rceil} - 1','Jumlah deret geometri.'],['T(n) < 3n','Karena 2^⌈log n⌉ < 2n.'],['\\dfrac{T(n)}{n} \\in O(1) \\text{ amortized}','Satu append bisa O(n), tetapi rata-rata sepanjang urutan operasi konstan.']],
  theta:'n',space:{theta:'n',why:'Buffer lama dan baru berukuran sebanding n. Simulasi ini hanya menghitung penulisan, belum mengalokasikan buffer.'},assumptions:'Kapasitas digandakan. Strategi growth slice Go berbeda dan bisa berubah antar versi.',
  trap:'Amortized bukan average-case: tidak ada probabilitas, batasnya berlaku untuk urutan operasi apa pun.',
  practice:{code:`cap = 4
for i = 1 to n
  if i > cap
    cap = cap * 2
    for j = 1 to cap / 2
      work()
  work()`,n:20,theta:'n',why:'Salinan 4 + 8 + 16 tetap sebanding n.'}}),

L({id:'linear-recursion',group:'Rekursi',title:'Rekursi linear',problem:'Hitung faktorial secara rekursif.',
  code:`func f(k)
  work()
  if k > 1
    f(k-1)
f(n)`,measure:'work',unit:'work()',sizes:range(1,20),scenarios:only('n'),
  derivation:[['T(n) = T(n-1) + 1,\\quad T(1) = 1','Satu kerja, lalu satu panggilan yang lebih kecil.'],['T(n) = T(n-k) + k','Bentangkan k kali.'],['T(n) = n \\in \\Theta(n)','Berhenti saat n − k = 1.']],
  theta:'n',space:{theta:'n',why:'n frame aktif bersamaan di call stack.'},assumptions:'Perkalian dianggap O(1). Go tidak menghapus tail call.',
  trap:'Rekursi tidak otomatis eksponensial.',
  practice:{code:`func f(k)
  work()
  if k > 2
    f(k-2)
f(n)`,n:15,theta:'n',why:'Sekitar n/2 panggilan.'}}),

L({id:'binary-recursion',group:'Rekursi',title:'Rekursi bercabang dua',problem:'Jelajahi semua keputusan dengan dua panggilan per level.',
  code:`func f(k)
  work()
  if k > 1
    f(k-1)
    f(k-1)
f(n)`,measure:'work',unit:'panggilan',sizes:range(1,9),scenarios:only('pow(2,n) - 1'),
  derivation:[['T(n) = 2T(n-1) + 1,\\quad T(1) = 1','Dua panggilan berukuran n−1.'],['\\text{level } d \\text{ berisi } 2^d \\text{ simpul}','Lihat pohonnya: tiap level dua kali lebih lebar.'],['T(n) = \\sum_{d=0}^{n-1} 2^d = 2^n - 1','Jumlahkan semua level.'],['T(n) \\in \\Theta(2^n)','Eksponensial.']],
  theta:'2^n',space:{theta:'n',why:'Jumlah panggilan eksponensial, tetapi yang aktif bersamaan hanya sedalam n.'},assumptions:'Tidak ada memoisasi.',
  trap:'Total panggilan dan kedalaman stack adalah dua hal berbeda.',
  practice:{code:`func f(k)
  if k > 0
    work()
    f(k-1)
    f(k-1)
f(n)`,n:6,theta:'2^n',why:'2^n − 1 kerja.'}}),

L({id:'divide',group:'Rekursi',title:'Divide and conquer',problem:'Pola merge sort: belah dua, selesaikan, gabungkan.',
  code:`func sort(k)
  if k > 1
    sort(k/2)
    sort(k - k/2)
    for i = 1 to k
      work()
sort(n)`,measure:'work',unit:'langkah merge',sizes:pow2,scenarios:only('n*flog(n)'),
  derivation:[['T(n) = 2T(n/2) + n,\\quad T(1) = 0','Untuk n pangkat dua.'],['\\text{level } d:\\; 2^d \\cdot \\dfrac{n}{2^d} = n','Tiap level total kerjanya n.'],['\\text{banyak level} = \\log_2 n','Ukuran dibagi dua sampai 1.'],['T(n) = n \\log_2 n \\in \\Theta(n \\log n)','Kerja per level × banyak level. Master theorem memberi hasil sama untuk bentuk ini.']],
  theta:'n\\log n',space:{theta:'n',why:'Merge sort nyata butuh buffer O(n) dan stack O(log n). Simulasi ini hanya memodelkan stack.'},assumptions:'n pangkat dua. Master theorem hanya berlaku untuk bentuk aT(n/b) + f(n).',
  trap:'Dua panggilan rekursif tidak berarti eksponensial kalau ukurannya dibagi.',
  practice:{code:`func f(k)
  if k > 1
    f(k/2)
    work()
f(n)`,n:32,theta:'\\log n',why:'Satu cabang berukuran separuh.'}}),

L({id:'exponential',group:'Rekursi',title:'Eksplorasi eksponensial',problem:'Buat semua himpunan bagian: tiap item diambil atau tidak.',
  code:`func pick(k)
  if k == 0
    work()
  else
    pick(k-1)
    pick(k-1)
pick(n)`,measure:'work',unit:'himpunan bagian',sizes:range(0,9),scenarios:only('pow(2,n)'),
  derivation:[['T(n) = 2T(n-1),\\quad T(0) = 1','Ambil atau lewati.'],['T(n) = 2^n','Bentangkan n kali.'],['\\Theta(2^n) \\text{ daun}','Menyalin tiap himpunan bagian akan menambah faktor n.']],
  theta:'2^n',space:{theta:'n',why:'Kedalaman pohon n.'},assumptions:'Hasil tidak disimpan.',
  trap:'Menyimpan semua hasil membuat memori keluaran menjadi eksponensial juga.',
  practice:{code:`func f(k)
  if k == 0
    work()
  else
    f(k-1)
    f(k-1)
    f(k-1)
f(n)`,n:4,theta:'3^n',why:'Tiga cabang per level: 3ⁿ daun.'}}),

L({id:'factorial',group:'Rekursi',title:'Permutasi faktorial',problem:'Hasilkan semua urutan dari n item.',
  code:`func perm(k)
  if k == 0
    work()
  else
    for i = 1 to k
      perm(k-1)
perm(n)`,measure:'work',unit:'permutasi',sizes:range(0,6),scenarios:only('fact(n)'),
  derivation:[['T(n) = n \\cdot T(n-1),\\quad T(0) = 1','n pilihan pertama, sisanya n−1.'],['T(n) = n (n-1) (n-2) \\cdots 1','Bentangkan.'],['T(n) = n! \\text{ daun}','Total simpul kurang dari 3·n!.']],
  theta:'n!',space:{theta:'n',why:'Kedalaman stack n.'},assumptions:'Biaya menyalin tiap permutasi belum dihitung; kalau dicetak menjadi Θ(n·n!).',
  trap:'n! tumbuh jauh lebih cepat daripada 2ⁿ.',
  practice:{code:`func f(k)
  if k <= 1
    work()
  else
    for i = 1 to k
      f(k-1)
f(n)`,n:5,theta:'n!',why:'n × (n−1) × … × 2.'}}),

L({id:'aux-space',group:'Memori',title:'Memori tambahan',problem:'Buat salinan array yang sudah digandakan nilainya.',
  code:`out = array(n)
for i = 0 to n-1
  work()`,measure:'work',unit:'tulis elemen',sizes:small,scenarios:only('n'),
  derivation:[['S(n) = n + 1','n sel untuk out, 1 untuk indeks.'],['S(n) \\in \\Theta(n)','Sebanding ukuran input.'],['T(n) = n \\in \\Theta(n)','Waktu juga linear.']],
  theta:'n',space:{theta:'n',why:'Array out hidup sepanjang loop. Kalau itu keluaran yang diminta, sebutkan terpisah dari memori kerja.'},assumptions:'Satu elemen = satu sel konseptual.',
  trap:'Alokasi berulang tidak selalu menaikkan puncak memori.',
  practice:{code:`for i = 1 to n
  buf = array(4)
  work()
  free buf`,n:20,theta:'n',why:'Waktunya linear. Puncak memorinya konstan.'}}),

L({id:'stack-space',group:'Memori',title:'Memori stack rekursi',problem:'Jumlahkan 1..n dengan rekursi.',
  code:`func sum(k)
  if k > 0
    work()
    sum(k-1)
sum(n)`,measure:'work',unit:'work()',sizes:range(1,20),scenarios:only('n'),
  derivation:[['S(n) = S(n-1) + c','Tiap panggilan menambah satu frame sebelum frame lama lepas.'],['S(n) = c \\cdot n + S(0)','Bentangkan.'],['S(n) \\in \\Theta(n)','Versi loop hanya butuh Θ(1).']],
  theta:'n',space:{theta:'n',why:'n + 1 frame aktif pada titik terdalam.'},assumptions:'Ukuran frame konstan. Stack Go tumbuh dinamis; ini bukan ukuran byte.',
  trap:'Tanpa membuat array pun, rekursi memakai memori.',
  practice:{code:`total = 0
for i = 1 to n
  work()
  total = total + i`,n:40,theta:'n',why:'Waktu linear, memori konstan.'}}),

L({id:'tradeoff',group:'Memori',title:'Two Sum dengan hash map',problem:'Simpan yang sudah dilihat supaya tidak perlu mencari ulang.',
  code:hashTwoSum,measure:'lookup',unit:'lookup',sizes:range(2,40),
  scenarios:[
    {id:'worst',label:twoSumCases.worst.label,exact:'n',setup:twoSumCases.worst.setup},
    {id:'best',label:twoSumCases.best.label,exact:'2',setup:twoSumCases.best.setup},
    {id:'none',label:twoSumCases.none.label,exact:'n',setup:twoSumCases.none.setup},
  ],
  derivation:[['T(n) = \\sum_{i=0}^{n-1} (c_{\\text{lookup}} + c_{\\text{insert}} + c)','Satu putaran per elemen.'],['c_{\\text{lookup}}, c_{\\text{insert}} = O(1) \\text{ rata-rata}','Asumsi: hashing menyebar key dengan baik.'],['T(n) \\in O(n) \\text{ rata-rata/expected}','n putaran × O(1).'],['S(n) = n - 1 \\in O(n)','Kasus terburuk menyimpan hampir semua elemen.'],['T_{\\text{collision}}(n) = 0 + 1 + \\dots + (n-1) \\in \\Theta(n^2)','Kalau semua key bertabrakan dan lookup menyisir rantai. Ini model teoretis.']],
  theta:'n',space:{theta:'n',why:'Satu entri per elemen yang belum menemukan pasangan.'},assumptions:'Lookup dan insert O(1) rata-rata. Ini bukan jaminan kasus terburuk.',
  trap:'Hash map lookup tidak selalu O(1).',
  practice:{code:`seen = map()
for i = 1 to n
  if has(seen, i)
    return
  put seen[i] = i`,n:30,theta:'n',why:'Satu lookup dan satu insert per elemen.'}}),
];

export type Misconception={claim:string; truth:string; measure:Category|'peak'; sizes?:number[]; programs:{label:string; code:string; inputs?:(n:number)=>Inputs}[]};
const chain=`for i = 1 to n
  for k = 1 to i - 1
    work()`;
export const misconceptions:Misconception[]=[
  {claim:'Setiap loop bersarang itu O(n²).',truth:'Lihat berapa kali isinya benar-benar jalan. Tiga loop di bawah sama-sama bersarang.',measure:'work',programs:[
    {label:'Dalam n kali',code:`for i = 1 to n
  for j = 1 to n
    work()`},
    {label:'Dalam 3 kali',code:`for i = 1 to n
  for k = 1 to 3
    work()`},
    {label:'Pointer tidak reset',code:`j = 0
for i = 1 to n
  while j < i
    work()
    j = j + 1`},
  ]},
  {claim:'Dua loop berurutan itu O(n²).',truth:'Berurutan dijumlahkan, bersarang dikalikan.',measure:'work',programs:[
    {label:'Berurutan',code:`for i = 1 to n
  work()
for j = 1 to n
  work()`},{label:'Bersarang',code:`for i = 1 to n
  for j = 1 to n
    work()`}]},
  {claim:'Semua rekursi itu eksponensial.',sizes:[4,8,12],truth:'Banyak panggilan ditentukan oleh jumlah cabang dan seberapa cepat ukurannya mengecil.',measure:'call',programs:[
    {label:'Satu cabang n−1',code:`func f(k)
  if k > 1
    f(k-1)
f(n)`},{label:'Satu cabang n/2',code:`func f(k)
  if k > 1
    f(k/2)
f(n)`},{label:'Dua cabang n−1',code:`func f(k)
  if k > 1
    f(k-1)
    f(k-1)
f(n)`}]},
  {claim:'Lookup hash map selalu O(1).',truth:'O(1) itu rata-rata dengan asumsi hashing baik. Kalau semua key bertabrakan, lookup menyisir rantai.',measure:'work',programs:[
    {label:'Tanpa tabrakan',code:`for i = 1 to n
  work()`},{label:'Semua bertabrakan (model)',code:chain}]},
  {claim:'Binary search selalu memakai memori O(1).',truth:'Versi rekursif memakai satu frame per pembelahan.',measure:'peak',programs:[
    {label:'Iteratif',code:`x = n
while x > 1
  x = x / 2`},{label:'Rekursif',code:`func f(k)
  if k > 1
    f(k/2)
f(n)`}]},
  {claim:'Big O mengukur waktu eksekusi.',truth:'Big O menggambarkan pertumbuhan. Untuk n kecil, algoritma O(n²) bisa mengerjakan lebih sedikit daripada O(n) berkonstanta besar.',measure:'work',programs:[
    {label:'O(n), konstanta 20',code:`for i = 1 to n
  for k = 1 to 20
    work()`},{label:'O(n²)',code:`for i = 1 to n
  for j = 1 to n
    work()`}]},
  {claim:'Kode lebih pendek berarti kompleksitas lebih rendah.',sizes:[4,8,12],truth:'Tiga baris rekursi bisa jauh lebih mahal daripada empat baris loop.',measure:'work',programs:[
    {label:'Pendek',code:`func f(k)
  work()
  if k > 1
    f(k-1)
    f(k-1)
f(n)`},{label:'Lebih panjang',code:`x = 0
for i = 1 to n
  x = x + i
  work()
for j = 1 to n
  x = x + j
  work()`}]},
  {claim:'Satu loop pasti linear.',truth:'Cara variabel loop berubah yang menentukan.',measure:'work',programs:[
    {label:'i + 1',code:`for i = 1 to n
  work()`},{label:'x × 2',code:`x = 1
while x < n
  x = x * 2
  work()`}]},
  {claim:'Mengalokasi berulang kali pasti membuat puncak memori O(n).',truth:'Kalau tiap buffer dilepas sebelum yang berikutnya, puncaknya konstan walau total alokasi tumbuh. Di Go, kapan memori benar-benar dibebaskan diatur GC.',measure:'peak',programs:[
    {label:'Dilepas tiap putaran',code:`for i = 1 to n
  buf = array(4)
  free buf`},{label:'Semua disimpan',code:`all = map()
for i = 1 to n
  put all[i] = i`}]},
  {claim:'Average-case dan amortized itu sama.',truth:'Average-case butuh distribusi input. Amortized membagi total biaya satu urutan operasi, tanpa probabilitas. Di bawah: total tulis array dinamis tetap di bawah 3n walau sekali resize bisa mahal.',measure:'work',programs:[
    {label:'Array dinamis, total tulis',code:`cap = 1
for i = 1 to n
  if i > cap
    for j = 1 to cap
      work()
    cap = cap * 2
  work()`},{label:'Batas 3n',code:`for i = 1 to 3*n
  work()`}]},
];
