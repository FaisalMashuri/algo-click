PART A — Fundamental Labs
Untuk Module 00–03, sebaiknya kita membuat original problems sendiri. Problem tersebut sengaja dirancang untuk mengisolasi satu konsep fundamental, sehingga pengguna bisa memahami reasoning tanpa terbebani kompleksitas soal interview.
Module 00 — Computational Thinking
Learning objective: mampu mengubah masalah yang ambigu menjadi instruksi yang sistematis, terukur, dan dapat dieksekusi.
ID	Original Problem	Fundamental reasoning
NV-0001	Robot on a Grid	Komputer membutuhkan instruksi eksplisit.
NV-0002	The Broken Instructions	Membedakan instruksi ambigu dan deterministik.
NV-0003	Vending Machine	Conditional logic dan decision making.
NV-0004	Count the Visitors	Iterasi dan accumulator.
NV-0005	Find the Heaviest Box	Menyimpan kandidat terbaik selama iterasi.
NV-0006	Traffic Light Controller	State dan state transition.
NV-0007	ATM Withdrawal	Constraints dan input validation.
NV-0008	Split the Work	Problem decomposition.
NV-0009	Find the Missing Ticket	Pattern recognition dan abstraction.
NV-0010	The Broken Counter	Invariant, debugging, dan edge cases.
Contoh NV-0005 — Find the Heaviest Box
NV-0005 · COMPUTATIONAL THINKINGFind the Heaviest Box
Kamu hanya boleh membuka dan memeriksa satu kotak pada setiap langkah. Bagaimana menemukan kotak terberat tanpa menyimpan seluruh berat kotak?
Current weight9 kg


Maximum so far25 kg



Kotak saat ini lebih ringan. Pertahankan kandidat sebelumnya.
Inspect next box

Dari problem sederhana ini, kita bisa mengajarkan:
- Mengapa kita hanya membutuhkan satu variabel max.
- Mengapa tidak perlu mengurutkan seluruh kotak.
- Mengapa setiap kotak cukup diperiksa satu kali.
- Mengapa inisialisasi max = 0 bisa salah jika seluruh input bernilai negatif.
- Bagaimana membuktikan kandidat terbesar tetap benar setelah setiap iterasi.
  Mental model: maintain the best-known state while processing information.

Konsep ini nantinya digunakan pada Maximum Subarray, Best Time to Buy and Sell Stock, Greedy, dan Dynamic Programming.
Module 01 — Complexity & Computational Cost
Learning objective: mampu memperkirakan biaya sebuah solusi dan menemukan sumber inefisiensinya.
ID	Original Problem	Fundamental reasoning
NV-0101	Open the Requested Locker	Constant-time direct access.
NV-0102	Find a Name in a Guest List	Linear search dan worst case.
NV-0103	Everyone Shakes Hands	Quadratic growth.
NV-0104	The Number Guessing Game	Logarithmic growth.
NV-0105	The Password Combination Tree	Exponential growth.
NV-0106	Arrange the Books	Factorial growth.
NV-0107	Two Programs, Same Result	Membandingkan algoritma dengan operation counting.
NV-0108	The Million Customer Challenge	Memilih solusi berdasarkan constraints.
NV-0109	Remember or Recalculate	Time-space trade-off.
NV-0110	The Expanding Warehouse	Amortized analysis.
NV-0111	Fast on Paper, Slow in Reality	Big O vs actual performance.
NV-0112	Choose Your Algorithm	Evaluasi berbagai pendekatan.
Contoh NV-0103 — Everyone Shakes Hands
Setiap orang di ruangan harus berjabat tangan tepat satu kali dengan setiap orang lainnya.

Berapa jumlah jabat tangan yang terjadi ketika jumlah orang bertambah?
Everyone Shakes Hands
5 people
People5

Total handshakes10


\[
\frac{5(5-1)}{2}=10
\]

Menambah satu orang menghasilkan sejumlah hubungan baru dengan semua orang sebelumnya.
Di sini pengguna belum perlu mengetahui Two Sum. Namun, saat nanti bertemu nested loop pada Two Sum, mereka sudah memahami mengapa jumlah pasangan tumbuh secara kuadratik.

Mental model: count the work, not just the lines of code.
Module 02 — Data Representation & Memory
Learning objective: memahami bagaimana data direpresentasikan, diakses, dipindahkan, dan disimpan oleh program.
ID	Original Problem	Fundamental reasoning
NV-0201	The Binary Switchboard	Binary representation.
NV-0202	Decode the Message	Byte dan character encoding.
NV-0203	The Memory Street	Memory address dan offset.
NV-0204	Find the Locker Address	Mengapa array indexing O(1).
NV-0205	Insert a Passenger	Biaya insertion pada array.
NV-0206	Remove an Empty Seat	Deletion dan shifting.
NV-0207	Move the Boxes	In-place modification.
NV-0208	Grow the Storage	Dynamic array capacity dan resizing.
NV-0209	Two Views, One Memory	Reference dan shared backing array.
NV-0210	Reverse the Message	Manipulasi array dan string.
NV-0211	Copy or Reference?	Value semantics vs reference semantics.
NV-0212	Walk Through the Warehouse	Sequential access dan cache locality.
Contoh NV-0205 — Insert a Passenger
Insert a Passenger
Terdapat lima penumpang dalam array. Penumpang baru X ingin masuk pada posisi tertentu tanpa mengubah urutan penumpang lainnya.
0A


1B


2C


3D


4E


5—



Insert at index

1

Required shifts4


Worst-case insertionO(n)



Insert passenger
Pertanyaan yang harus dijawab pengguna:

Mengapa mengakses index ketiga mudah, tetapi menyisipkan elemen pada index ketiga membutuhkan lebih banyak pekerjaan? Apakah ada struktur data alternatif yang tidak membutuhkan pergeseran seluruh elemen?

Pertanyaan terakhir menjadi jembatan menuju Linked List.

Mental model: the way data is stored determines the cost of accessing and modifying it.
Module 03 — Data Structures & Access Patterns
Learning objective: mampu memilih struktur data berdasarkan kebutuhan operasi, bukan berdasarkan hafalan nama algoritma.
ID	Original Problem	Fundamental reasoning
NV-0301	The Customer Directory	Key-value association.
NV-0302	The Duplicate Ticket	Membership checking dan Set.
NV-0303	The Lost Package	Linear search vs lookup.
NV-0304	Assign the Storage Locker	Hash function dan slot mapping.
NV-0305	Two Packages, One Locker	Hash collision.
NV-0306	The Crowded Storage Room	Load factor dan resizing.
NV-0307	Count the Votes	Frequency Map.
NV-0308	Undo the Text Editor	Stack dan LIFO.
NV-0309	The Service Counter	Queue dan FIFO.
NV-0310	The Emergency Room	Priority Queue.
NV-0311	Connect the Train Cars	Linked List dan reference.
NV-0312	Organize the File System	Tree dan hierarchy.
NV-0313	Connect the Cities	Graph dan relationships.
NV-0314	Choose Your Data Structure	Membandingkan access patterns.
Pada module ini, Stack, Queue, Tree, dan Graph cukup diperkenalkan sebagai mental model dasar. Implementasi mendalam dilakukan pada module khusus masing-masing.
Contoh NV-0305 — Two Packages, One Locker
CONCEPTUAL HASH TABLE · SEPARATE CHAININGWhere should this package go?
Setiap paket mempunyai ID. Gunakan fungsi hash sederhana untuk menentukan lokasi penyimpanannya.
\(h(key)=key\bmod 5\)
Package ID

Insert
0
Empty
1
Empty
2
12

3
Empty
4
Empty
Stored keys

1

Load factor

0.20

Coba masukkan ID 12, 17, dan 22. Perhatikan mengapa key yang berbeda bisa masuk ke bucket yang sama.
Reset hash table
Dengan experiment ini, pengguna memahami bahwa Hash Map bukan sesuatu yang secara ajaib bisa mencari data dalam O(1). Ada mekanisme dan asumsi performa di baliknya.

Mental model: choose data structures based on the operations you need to optimize.
PART B — LeetCode Guided Discovery
Mulai Module 04, setiap module memiliki urutan pembelajaran:

Concept → Guided Problem → Reinforcement → Pattern Variation → Independent Challenge.

Aku menggunakan soal-soal klasik LeetCode, termasuk materi dalam Top Interview 150, tetapi urutan berikut merupakan kurikulum khusus Null & Void, bukan urutan resmi LeetCode.
LeetCode


Keterangan tingkat kesulitan: E = Easy, M = Medium, H = Hard.
Module 04 — Hashing & Lookup
Fundamental: mengubah pencarian berulang menjadi lookup.

Prerequisites: Module 00, 01, 02, 03.
Urutan	LeetCode Problem	Level	Reasoning yang dibangun
1	#217 Contains Duplicate	E	Menyimpan informasi yang pernah ditemukan.
2	#1 Two Sum	E	Mengubah pair searching menjadi complement lookup.
3	#242 Valid Anagram	E	Frequency counting.
4	#383 Ransom Note	E	Frequency consumption.
5	#349 Intersection of Two Arrays	E	Set operations.
6	#205 Isomorphic Strings	E	Bidirectional mapping.
7	#49 Group Anagrams	M	Canonical representation.
8	#36 Valid Sudoku	M	Multiple independent constraints.
9	#128 Longest Consecutive Sequence	M	Menghilangkan redundant traversal.
10	#380 Insert Delete GetRandom O(1)	M	Mengombinasikan array dan Hash Map.
Flagship: Two Sum.

Transfer challenge: mendeteksi dua transaksi dengan nominal yang memenuhi target rekonsiliasi tertentu.
Module 05 — Two Pointers
Fundamental: mengeliminasi kemungkinan yang tidak perlu diperiksa.
Urutan	LeetCode Problem	Level	Reasoning
1	#344 Reverse String	E	Opposite direction pointers.
2	#125 Valid Palindrome	E	Simetri dan batas pencarian.
3	#26 Remove Duplicates	E	Read dan write pointer.
4	#283 Move Zeroes	E	In-place modification.
5	#88 Merge Sorted Array	E	Memanfaatkan ordering.
6	#167 Two Sum II	M	Eliminasi berdasarkan sorted property.
7	#11 Container With Most Water	M	Membuktikan kandidat yang bisa dibuang.
8	#15 3Sum	M	Decomposition dan duplicate handling.
9	#42 Trapping Rain Water	H	Boundary dan running maximum.
Flagship: Two Sum II dan Container With Most Water.

Aha moment: sorting dapat mengubah informasi yang tersedia dan memungkinkan algoritma berbeda.
Module 06 — Sliding Window
Fundamental: mempertahankan state ketika bagian input berubah.
Urutan	LeetCode Problem	Level	Reasoning
1	#643 Maximum Average Subarray I	E	Fixed-size window.
2	#1456 Maximum Number of Vowels	M	Incremental counting.
3	#209 Minimum Size Subarray Sum	M	Expand dan shrink.
4	#3 Longest Substring Without Repeating Characters	M	Maintaining window validity.
5	#1004 Max Consecutive Ones III	M	Constraint budget.
6	#424 Longest Repeating Character Replacement	M	Frequency-based constraints.
7	#567 Permutation in String	M	Fixed window dengan Frequency Map.
8	#438 Find All Anagrams in a String	M	Window matching.
9	#76 Minimum Window Substring	H	Multiple constraints.
Flagship: Longest Substring Without Repeating Characters.
Module 07 — Prefix Sum & Precomputation
Fundamental: menghitung informasi lebih awal agar tidak perlu menghitung ulang.
Urutan	LeetCode Problem	Level	Reasoning
1	#1480 Running Sum of 1D Array	E	Accumulated information.
2	#303 Range Sum Query — Immutable	E	Range query dari prefix.
3	#724 Find Pivot Index	E	Left dan right accumulated state.
4	#238 Product of Array Except Self	M	Prefix dan suffix product.
5	#560 Subarray Sum Equals K	M	Prefix Sum + complement lookup.
6	#525 Contiguous Array	M	Transformasi state.
7	#974 Subarray Sums Divisible by K	M	Modular equivalence.
8	#304 Range Sum Query 2D	M	Multidimensional precomputation.
Flagship: Subarray Sum Equals K.

Soal ini menjadi contoh penting bagaimana mental model Two Sum muncul kembali dalam bentuk berbeda.
Module 08 — Sorting & Intervals
Fundamental: mengorganisasi informasi untuk mempermudah keputusan berikutnya.

Concept labs sebelum soal: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Counting Sort, stability, dan partitioning. Berikan pengantar recursion dan divide-and-conquer sebelum Merge Sort serta Quick Sort.
Urutan	LeetCode Problem	Level	Reasoning
1	#912 Sort an Array	M	Membandingkan sorting algorithms.
2	#75 Sort Colors	M	Three-way partitioning.
3	#977 Squares of a Sorted Array	E	Memanfaatkan existing ordering.
4	#56 Merge Intervals	M	Overlapping ranges.
5	#57 Insert Interval	M	Mempertahankan interval invariant.
6	#986 Interval List Intersections	M	Membandingkan dua ordered ranges.
7	#179 Largest Number	M	Custom comparator.
Flagship: Merge Intervals.
Module 09 — Binary Search
Fundamental: mengeliminasi search space berdasarkan kondisi yang terurut atau monotonik.
Urutan	LeetCode Problem	Level	Reasoning
1	#704 Binary Search	E	Halving search space.
2	#35 Search Insert Position	E	Boundary search.
3	#69 Sqrt(x)	E	Search over possible answers.
4	#34 Find First and Last Position	M	Lower dan upper bound.
5	#74 Search a 2D Matrix	M	Logical index transformation.
6	#153 Find Minimum in Rotated Sorted Array	M	Mengenali sorted region.
7	#33 Search in Rotated Sorted Array	M	Conditional search space.
8	#875 Koko Eating Bananas	M	Monotonic feasibility.
9	#1011 Capacity to Ship Packages	M	Binary search on answer.
10	#4 Median of Two Sorted Arrays	H	Partition-based search.
Flagship: Koko Eating Bananas.

Pengguna harus memahami bahwa Binary Search tidak selalu berarti mencari angka di dalam array.
Module 10 — Linked List
Fundamental: mengorganisasi hubungan antar-data melalui reference.
Urutan	LeetCode Problem	Level	Reasoning
1	#206 Reverse Linked List	E	Reference manipulation.
2	#21 Merge Two Sorted Lists	E	Dummy node.
3	#876 Middle of the Linked List	E	Relative pointer speed.
4	#141 Linked List Cycle	E	Fast dan slow pointers.
5	#160 Intersection of Two Linked Lists	E	Reference identity.
6	#19 Remove Nth Node From End	M	Maintaining pointer distance.
7	#2 Add Two Numbers	M	Carry propagation.
8	#143 Reorder List	M	Menggabungkan beberapa teknik.
9	#138 Copy List with Random Pointer	M	Object identity mapping.
10	#146 LRU Cache	M	Hash Map + Doubly Linked List.
11	#25 Reverse Nodes in k-Group	H	Group boundary invariants.
Flagship: Reverse Linked List dan LRU Cache.
Module 11 — Stack & Queue
Fundamental: menentukan urutan pemrosesan berdasarkan hubungan temporal dan dependency.
Urutan	LeetCode Problem	Level	Reasoning
1	#20 Valid Parentheses	E	LIFO dan nested dependency.
2	#232 Implement Queue using Stacks	E	Transformasi access pattern.
3	#155 Min Stack	M	Augmented state.
4	#150 Evaluate Reverse Polish Notation	M	Deferred computation.
5	#496 Next Greater Element I	E	Monotonic Stack.
6	#739 Daily Temperatures	M	Pending candidates.
7	#853 Car Fleet	M	Ordering dan state merging.
8	#394 Decode String	M	Nested state.
9	#239 Sliding Window Maximum	H	Monotonic Deque.
10	#84 Largest Rectangle in Histogram	H	Nearest smaller boundaries.
Flagship: Daily Temperatures.
Module 12 — Recursion & Backtracking
Fundamental: membangun solusi dengan memecah masalah dan mengeksplorasi keputusan.
Urutan	LeetCode Problem	Level	Reasoning
1	#509 Fibonacci Number	E	Base case dan recursive case.
2	#50 Pow(x, n)	M	Divide-and-conquer.
3	#78 Subsets	M	Include atau exclude.
4	#46 Permutations	M	Decision tree.
5	#77 Combinations	M	Restricted choices.
6	#39 Combination Sum	M	Reusable candidates.
7	#90 Subsets II	M	Duplicate pruning.
8	#22 Generate Parentheses	M	Valid state generation.
9	#79 Word Search	M	Explore dan restore state.
10	#131 Palindrome Partitioning	M	Recursive decomposition.
11	#51 N-Queens	H	Multiple constraints dan pruning.
Flagship: Subsets dan N-Queens.
Module 13 — Binary Trees & BST
Fundamental: memahami struktur hierarki dan pemrosesan substructure.
Urutan	LeetCode Problem	Level	Reasoning
1	#104 Maximum Depth of Binary Tree	E	Recursive aggregation.
2	#226 Invert Binary Tree	E	Recursive transformation.
3	#100 Same Tree	E	Structural equality.
4	#94 Binary Tree Inorder Traversal	E	Traversal order.
5	#110 Balanced Binary Tree	E	Bottom-up information.
6	#543 Diameter of Binary Tree	E	Local return vs global result.
7	#102 Binary Tree Level Order Traversal	M	BFS dan Queue.
8	#98 Validate Binary Search Tree	M	Global range invariant.
9	#230 Kth Smallest Element in BST	M	Ordered traversal.
10	#236 Lowest Common Ancestor	M	Recursive information merging.
11	#105 Construct Binary Tree	M	Reconstructing structure.
12	#124 Binary Tree Maximum Path Sum	H	Tree DP intuition.
Flagship: Diameter of Binary Tree.
Module 14 — Heap & Priority Queue
Fundamental: mengakses kandidat paling penting tanpa mengurutkan seluruh data berulang kali.
Urutan	LeetCode Problem	Level	Reasoning
1	#1046 Last Stone Weight	E	Repeated maximum extraction.
2	#703 Kth Largest Element in a Stream	E	Maintaining bounded candidates.
3	#215 Kth Largest Element in an Array	M	Partial ordering.
4	#347 Top K Frequent Elements	M	Frequency Map + Heap.
5	#973 K Closest Points to Origin	M	Priority function.
6	#621 Task Scheduler	M	Priority dan scheduling.
7	#23 Merge k Sorted Lists	H	Multi-stream merging.
8	#295 Find Median from Data Stream	H	Maintaining two complementary heaps.
Flagship: Kth Largest Element in a Stream.
Module 15 — Trie
Fundamental: memanfaatkan shared prefix sebagai struktur pencarian.
Urutan	LeetCode Problem	Level	Reasoning
1	#14 Longest Common Prefix	E	Prefix recognition.
2	#208 Implement Trie	M	Prefix-based hierarchy.
3	#211 Design Add and Search Words	M	Trie + DFS.
4	#648 Replace Words	M	Prefix matching.
5	#1268 Search Suggestions System	M	Prefix retrieval.
6	#212 Word Search II	H	Trie + Backtracking + Pruning.
Flagship: Implement Trie.
Module 16 — Graphs
Fundamental: merepresentasikan hubungan, dependency, dan jalur antar-entitas.
Urutan	LeetCode Problem	Level	Reasoning
1	#733 Flood Fill	E	Grid sebagai graph.
2	#1971 Find if Path Exists in Graph	E	Reachability.
3	#200 Number of Islands	M	Connected components.
4	#133 Clone Graph	M	Visited state dan identity.
5	#994 Rotting Oranges	M	Multi-source BFS.
6	#417 Pacific Atlantic Water Flow	M	Reverse traversal.
7	#207 Course Schedule	M	Directed cycle dan dependency.
8	#210 Course Schedule II	M	Topological sorting.
9	#684 Redundant Connection	M	Union Find.
10	#743 Network Delay Time	M	Dijkstra.
11	#787 Cheapest Flights Within K Stops	M	Shortest path dengan constraints.
12	#1584 Min Cost to Connect All Points	M	Minimum Spanning Tree.
13	#127 Word Ladder	H	Implicit graph dan shortest path.
Flagship: Number of Islands, Course Schedule, dan Network Delay Time.
Module 17 — Greedy Algorithms
Fundamental: memahami kapan keputusan lokal dapat menghasilkan solusi global optimal.
Urutan	LeetCode Problem	Level	Reasoning
1	#455 Assign Cookies	E	Resource matching.
2	#122 Best Time to Buy and Sell Stock II	M	Capturing local gains.
3	#55 Jump Game	M	Maintaining reachable range.
4	#45 Jump Game II	M	Greedy layer expansion.
5	#435 Non-overlapping Intervals	M	Exchange argument.
6	#452 Minimum Number of Arrows	M	Interval boundary selection.
7	#134 Gas Station	M	Eliminating invalid start positions.
8	#763 Partition Labels	M	Local boundary invariant.
9	#135 Candy	H	Bidirectional constraints.
Flagship: Jump Game.

Setiap lesson Greedy wajib menyertakan correctness reasoning dan counterexample terhadap strategi greedy lain yang terlihat masuk akal tetapi salah.
Module 18 — Dynamic Programming
Fundamental: mendefinisikan state dan menggunakan kembali hasil subproblem.
Urutan	LeetCode Problem	Level	Reasoning
1	#70 Climbing Stairs	E	State transition.
2	#746 Min Cost Climbing Stairs	E	Cost optimization.
3	#198 House Robber	M	Decision dependency.
4	#213 House Robber II	M	Circular constraints.
5	#53 Maximum Subarray	M	Local optimal state.
6	#62 Unique Paths	M	Two-dimensional state.
7	#64 Minimum Path Sum	M	Grid optimization.
8	#322 Coin Change	M	Unbounded optimization.
9	#518 Coin Change II	M	Counting combinations.
10	#416 Partition Equal Subset Sum	M	0/1 Knapsack.
11	#139 Word Break	M	Prefix dependency.
12	#300 Longest Increasing Subsequence	M	Subsequence state.
13	#1143 Longest Common Subsequence	M	Two-sequence dependencies.
14	#72 Edit Distance	M	Transformation cost.
15	#115 Distinct Subsequences	H	Counting state transitions.
16	#312 Burst Balloons	H	Interval DP.
Flagship: Climbing Stairs, House Robber, Coin Change, dan Edit Distance.

Untuk Dynamic Programming, jangan langsung menampilkan rumus recurrence. Pengguna harus menemukan sendiri:
1. Apa yang menjadi state?
2. Informasi apa yang dibutuhkan untuk menghitung state?
3. Mengapa subproblem berulang?
4. Mengapa hasil sebelumnya dapat digunakan kembali?
5. Bagaimana urutan komputasi ditentukan?
   Module 19 — Bit Manipulation & Mathematics
   Fundamental: memanfaatkan representasi binary dan properti matematis untuk menyederhanakan komputasi.
   Urutan	LeetCode Problem	Level	Reasoning
   1	#191 Number of 1 Bits	E	Binary representation.
   2	#136 Single Number	E	XOR cancellation.
   3	#268 Missing Number	E	Algebra dan XOR.
   4	#190 Reverse Bits	E	Bit shifting.
   5	#338 Counting Bits	E	Bit patterns + DP.
   6	#231 Power of Two	E	Binary invariants.
   7	#204 Count Primes	M	Sieve dan redundant elimination.
   8	#371 Sum of Two Integers	M	Binary carry.
   9	#201 Bitwise AND of Numbers Range	M	Common binary prefix.
   Flagship: Single Number.
   Module 20 — Advanced Data Structures
   Fundamental: merancang struktur data untuk mengoptimalkan operasi yang lebih kompleks.
   Urutan	LeetCode Problem	Level	Reasoning
   1	#622 Design Circular Queue	M	Ring buffer.
   2	#981 Time Based Key-Value Store	M	Hash Map + Binary Search.
   3	#307 Range Sum Query — Mutable	M	Fenwick Tree atau Segment Tree.
   4	#1310 XOR Queries of a Subarray	M	Prefix XOR.
   5	#729 My Calendar I	M	Ordered intervals.
   6	#315 Count of Smaller Numbers After Self	H	Coordinate compression dan Fenwick Tree.
   7	#460 LFU Cache	H	Composite data structures.
   8	#715 Range Module	H	Dynamic interval management.
   Flagship: Range Sum Query — Mutable.
   Module 21 — Mixed Problem Solving
   Pada module terakhir, jangan tampilkan kategori soal, algorithm pattern, maupun nama data structure sebelum pengguna mencoba menyelesaikannya.
   Urutan	LeetCode Problem	Level
   1	#121 Best Time to Buy and Sell Stock	E
   2	#287 Find the Duplicate Number	M
   3	#152 Maximum Product Subarray	M
   4	#31 Next Permutation	M
   5	#48 Rotate Image	M
   6	#54 Spiral Matrix	M
   7	#895 Maximum Frequency Stack	H
   8	#41 First Missing Positive	H
   9	#2392 Build a Matrix With Conditions	H
   10	#407 Trapping Rain Water II	H
   Pengguna harus memulai dari problem statement, mengidentifikasi constraints, menemukan pendekatan, membuktikan reasoning, dan mengimplementasikan solusi secara mandiri.
   PART C — Bagaimana Two Sum terhubung dengan seluruh kurikulum?
   Ini bagian yang paling penting untuk website kita. Satu problem boleh memiliki beberapa hubungan dengan konsep berbeda, tetapi hanya mempunyai satu primary lesson.
   Two Sum Problem Family
   Problem	Primary module	Perubahan reasoning
   #1 Two Sum	04 — Hashing	Input tidak terurut, gunakan lookup.
   #167 Two Sum II	05 — Two Pointers	Input terurut, manfaatkan ordering.
   #15 3Sum	05 — Two Pointers	Ubah pencarian tiga angka menjadi pencarian dua angka.
   #18 4Sum	05 — Two Pointers	Generalisasi menjadi K-Sum.
   #454 4Sum II	04 — Hashing	Simpan pair sums dan cari complement.
   #560 Subarray Sum Equals K	07 — Prefix Sum	Cari selisih antara dua prefix sums.
   #653 Two Sum IV	13 — Trees	Terapkan kembali complement lookup pada tree.
   Two Sum memiliki beberapa solusi valid. LeetCode sendiri memberikan petunjuk tentang transformasi complement dan penggunaan Hash Map.
   LeetCode


Namun website kita harus menjelaskan mengapa pilihan solusi berubah ketika constraints berubah.
Interactive constraint experiment
Same problem, different constraints
Temukan dua angka berbeda yang jumlahnya memenuhi target.
Is the array sorted?
Apakah input sudah terurut?
Yes
No


Extra memory allowed?
Apakah boleh menggunakan O(n) auxiliary space?
Yes
No


SUITABLE APPROACHHash Map
Time complexityO(n) average


Auxiliary spaceO(n)



Karena data tidak terurut, simpan angka yang sudah dikunjungi agar pencarian complement tidak perlu dilakukan secara linear berulang kali.
Asumsi: input tidak boleh dimodifikasi dan hasil harus merujuk pada index asli. Ini rekomendasi pendekatan dalam kondisi tersebut, bukan pembuktian bahwa tidak ada solusi lain.
Inilah jenis eksperimen yang akan membuat pengguna benar-benar memahami algoritma, bukan mengasosiasikan kata "sum" dengan Hash Map secara otomatis.
PART D — Content architecture
Aku menyarankan setiap LeetCode problem mempunyai metadata seperti berikut agar website bisa menghubungkan materi secara otomatis.
{
id: "lc-0001",
title: "Two Sum",
leetcodeId: 1,
difficulty: "easy",

primaryModule: "04-hashing-lookup",

prerequisites: [
"array-traversal",
"nested-loops",
"quadratic-complexity",
"key-value-model",
"hash-table-lookup",
"loop-invariant"
],

coreInsight:
"Transform pair searching into complement lookup",

mentalModels: [
"remember-previous-information",
"time-space-tradeoff",
"complement-lookup"
],

approaches: [
{
name: "Brute Force",
time: "O(n²)",
space: "O(1)"
},
{
name: "Hash Map",
time: "O(n) average",
space: "O(n)"
}
],

relatedProblems: [
"lc-0167",
"lc-0015",
"lc-0018",
"lc-0454",
"lc-0560",
"lc-0653"
],

masteryObjectives: [
"derive-complement-equation",
"explain-nested-loop-bottleneck",
"justify-hash-map-selection",
"explain-lookup-before-insert",
"handle-duplicate-values",
"transfer-concept-to-new-problem"
],

lessonType: "guided-discovery"
}


Dengan model ini, suatu problem bisa muncul dalam beberapa learning path tanpa menduplikasi kontennya.