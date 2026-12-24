Phase 1 — Build the Foundation
Tujuan fase pertama adalah membentuk cara berpikir seorang software engineer ketika menghadapi masalah, bahkan sebelum mengenal nama-nama algoritma.
Module 00 — Computational Thinking
Pertanyaan utama: Bagaimana manusia menerjemahkan sebuah masalah menjadi instruksi yang dapat dipahami komputer?
ID	Materi	Fundamental insight
00.01	What Is an Algorithm?	Algoritma adalah serangkaian instruksi untuk mencapai hasil.
00.02	How Computers Solve Problems	Komputer membutuhkan instruksi eksplisit.
00.03	Problem Decomposition	Masalah kompleks dapat dipecah menjadi masalah kecil.
00.04	Pattern Recognition	Masalah berbeda dapat memiliki struktur yang sama.
00.05	Abstraction	Mengabaikan detail yang tidak relevan.
00.06	Input, Output & Constraints	Constraints memengaruhi pilihan solusi.
00.07	State & State Transition	Program mengubah state melalui operasi.
00.08	Invariants	Memahami kondisi yang harus selalu benar.
00.09	Edge Cases	Menguji batas sebuah asumsi.
00.10	Thinking Before Coding	Menerjemahkan mental model menjadi pseudocode.
Interactive lab: pengguna memberikan instruksi kepada robot untuk mencapai tujuan di dalam grid. Robot hanya dapat mengikuti instruksi yang eksplisit.
Aha moment: komputer tidak memahami tujuan secara implisit. Ia hanya menjalankan instruksi yang diberikan.
Module 01 — Complexity & Performance
Pertanyaan utama: Mengapa dua program yang menghasilkan jawaban sama bisa memiliki performa yang sangat berbeda?
ID	Materi	Fundamental insight
01.01	Counting Operations	Waktu eksekusi dipengaruhi jumlah pekerjaan.
01.02	Input Size	Biaya komputasi berubah seiring pertumbuhan input.
01.03	Constant Complexity	O(1)
01.04	Linear Complexity	O(n)
01.05	Quadratic Complexity	O(n²)
01.06	Logarithmic Complexity	O(log n)
01.07	Linearithmic Complexity	O(n log n)
01.08	Exponential & Factorial	O(2ⁿ) dan O(n!)
01.09	Understanding Big O	Memahami pertumbuhan, bukan durasi absolut.
01.10	Best, Average & Worst Case	Input berbeda menghasilkan biaya berbeda.
01.11	Space Complexity	Memori juga merupakan resource.
01.12	Time–Space Trade-off	Menggunakan memori untuk mengurangi komputasi.
01.13	Amortized Analysis	Biaya operasi mahal dapat tersebar pada banyak operasi.
01.14	Big O vs Real Performance	Hardware, cache, dan konstanta tetap berpengaruh.
Interactive lab: Complexity Playground.
How fast does work grow?
Input sizen = 20

O(1)

1


O(log n)

4


O(n)

20


O(n log n)

86


O(n²)

400


O(2ⁿ)

1.048.576


Ilustrasi pertumbuhan fungsi dengan skala batang logaritmik. Bukan benchmark waktu eksekusi aktual.
Aha moment yang ingin dicapai: optimasi algoritma bukan sekadar membuat operasi lebih cepat, tetapi mengurangi jumlah operasi yang perlu dilakukan.
Module 02 — Arrays, Strings & Memory
Pertanyaan utama: Bagaimana cara penyimpanan data memengaruhi operasi yang dapat dilakukan secara efisien?
ID	Materi	Fundamental insight
02.01	How Data Lives in Memory	Data memiliki representasi fisik.
02.02	Memory Address	Data dapat diakses melalui alamat.
02.03	Anatomy of an Array	Elemen disusun secara berurutan di memori.
02.04	Why Index Access Is O(1)	Alamat elemen dapat dihitung langsung.
02.05	Array Traversal	Mengunjungi elemen secara sistematis.
02.06	Insertion & Deletion	Perubahan posisi dapat memerlukan pergeseran data.
02.07	Static vs Dynamic Array	Kapasitas dan panjang merupakan konsep berbeda.
02.08	Dynamic Array Resizing	Mengalokasikan ulang kapasitas.
02.09	Go Slice Internals	Pointer, length, capacity, backing array.
02.10	Strings & Character Encoding	Byte tidak selalu sama dengan karakter.
02.11	Mutable vs Immutable Data	Perubahan data memiliki konsekuensi.
02.12	Cache Locality	Layout data memengaruhi efisiensi akses.
Interactive lab: Memory Inspector.

Case study: Remove Element, Reverse String, Move Zeroes, Rotate Array, Merge Sorted Array.
Phase 2 — Develop Algorithmic Intuition
Pada fase ini pengguna mulai menemukan solusi optimal berdasarkan fundamental yang sudah dipelajari.
Module 03 — Searching & Hashing
Pertanyaan utama: Jika kita sudah mengetahui informasi yang dicari, bagaimana cara menemukannya tanpa mengulang pekerjaan?
ID	Materi	Fundamental insight
03.01	Anatomy of Linear Search	Biaya pencarian tanpa struktur pendukung.
03.02	Searching vs Direct Access	Pencarian berbeda dengan akses langsung.
03.03	Key–Value Mental Model	Informasi dapat diakses menggunakan identitasnya.
03.04	Hash Functions	Mengubah key menjadi nilai hash.
03.05	Anatomy of a Hash Table	Hubungan hash, slot, bucket, dan data.
03.06	Hash Collisions	Key berbeda dapat menghasilkan lokasi sama.
03.07	Collision Resolution	Chaining dan open addressing.
03.08	Load Factor & Resizing	Kepadatan memengaruhi performa.
03.09	Set vs Map	Membership dan key-value association.
03.10	Frequency Counter	Menyimpan jumlah kemunculan informasi.
03.11	Two Sum — Guided Discovery	Mengubah pair search menjadi complement lookup.
03.12	Hashing Trade-offs	Menghemat pencarian dengan tambahan memori.
Urutan case study:
Urutan	Soal	Konsep yang dilatih
1	Contains Duplicate	Membership
2	Two Sum	Complement lookup
3	Valid Anagram	Frequency counting
4	Ransom Note	Frequency consumption
5	Intersection of Two Arrays	Set operations
6	Group Anagrams	Canonical representation
7	Longest Consecutive Sequence	Eliminating redundant search
Module 04 — Two Pointers
Pertanyaan utama: Apakah setiap kombinasi harus diperiksa, atau kita dapat mengeliminasi sebagian kemungkinan berdasarkan informasi yang tersedia?
ID	Materi
04.01	Pointer as a Position
04.02	Opposite Direction Pointers
04.03	Same Direction Pointers
04.04	Read Pointer vs Write Pointer
04.05	Eliminating Impossible Candidates
04.06	Sorted Array Properties
04.07	Fast & Slow Pointers
04.08	Loop Invariants in Two Pointers
04.09	When Two Pointers Does Not Work
Eliminate the impossible
Target = 11
01

↑ Left


12


24


35


47


59

↑ Right



1 + 9 = 10
Jumlah terlalu kecil. Karena array terurut, angka 1 tidak bisa menghasilkan target bersama kandidat lain. Buang 1.PrevNext

Case study: Valid Palindrome, Two Sum II, Remove Duplicates, Move Zeroes, Container With Most Water, 3Sum.
Module 05 — Sliding Window & Prefix Sum
Pertanyaan utama: Mengapa menghitung ulang seluruh informasi ketika hanya sebagian kecil data yang berubah?
ID	Materi
05.01	Understanding Subarrays
05.02	Anatomy of Repeated Computation
05.03	Fixed-Size Sliding Window
05.04	Adding and Removing Information
05.05	Variable-Size Sliding Window
05.06	Expand & Shrink Conditions
05.07	Window Invariants
05.08	Prefix Sum Fundamentals
05.09	Range Query Using Prefix Sum
05.10	Prefix Sum + Hash Map
05.11	When Sliding Window Fails
Reuse previous computation
Fixed-size sliding window — k = 32

4

1

7

3

5

2


Window sum7

PreviousSlide window

Case study: Maximum Average Subarray I, Minimum Size Subarray Sum, Longest Substring Without Repeating Characters, Range Sum Query, Subarray Sum Equals K.

Aha moment: previous computation is reusable information.
Module 06 — Sorting & Binary Search
Pertanyaan utama: Bagaimana keteraturan data memungkinkan kita menyelesaikan masalah dengan lebih efisien?
ID	Materi
06.01	Why Ordering Matters
06.02	Comparisons & Swaps
06.03	Bubble Sort
06.04	Selection Sort
06.05	Insertion Sort
06.06	Merge Sort — Divide and Conquer
06.07	Quick Sort — Partitioning
06.08	Sorting Stability
06.09	In-place vs Out-of-place Sorting
06.10	Comparison Sorting Lower Bound
06.11	Counting & Radix Sort
06.12	Binary Search Intuition
06.13	Search Space Elimination
06.14	Boundary Search
06.15	Lower Bound & Upper Bound
06.16	Binary Search on Answer
06.17	Choosing a Sorting Algorithm
Binary search
Find 13
13 lebih besar dari 8. Semua kandidat di sebelah kiri dapat dieliminasi.PrevNext

Case study: Binary Search, Search Insert Position, First and Last Position, Search in Rotated Sorted Array, Find Minimum in Rotated Sorted Array, Koko Eating Bananas.
Phase 3 — Data Structures & Structural Thinking
Pengguna mulai memahami bahwa data structure merupakan cara mengorganisasi informasi untuk mengoptimalkan pola akses tertentu.
Module 07 — Linked List, Stack & Queue
ID	Materi
07.01	References & Pointers
07.02	Contiguous vs Non-contiguous Memory
07.03	Singly Linked List Anatomy
07.04	Doubly Linked List Anatomy
07.05	Linked List Insertion & Deletion
07.06	Sentinel & Dummy Nodes
07.07	Reversing References
07.08	Cycle Detection
07.09	Stack — LIFO
07.10	Queue — FIFO
07.11	Deque
07.12	Circular Buffer
07.13	Monotonic Stack
07.14	Monotonic Queue
07.15	Combining Hash Map & Linked List
Linked List
Hubungan antar-data melalui reference.

Stack
Elemen terakhir diakses terlebih dahulu.

Queue
Mempertahankan urutan kedatangan.

Ring Buffer
Menggunakan kembali kapasitas memori.


Case study: Reverse Linked List, Linked List Cycle, Merge Two Sorted Lists, Valid Parentheses, Min Stack, Daily Temperatures, Sliding Window Maximum, LRU Cache.
Module 08 — Recursion & Backtracking
Pertanyaan utama: Bagaimana kita menyelesaikan masalah ketika solusinya dapat dibangun dari versi yang lebih kecil dari masalah itu sendiri?
ID	Materi
08.01	Self-Similar Problems
08.02	Anatomy of a Function Call
08.03	Stack Frames
08.04	Base Case & Recursive Case
08.05	Recursion Unwinding
08.06	Recursion Tree
08.07	Recursion vs Iteration
08.08	Divide and Conquer
08.09	Decision Trees
08.10	Choose, Explore, Unchoose
08.11	State Restoration
08.12	Pruning
08.13	Backtracking Complexity
Visualisasi decision tree untuk membangun seluruh subset dari [1, 2].
Case study: Factorial, Fibonacci, Subsets, Permutations, Combination Sum, Generate Parentheses, Word Search, N-Queens.
Module 09 — Trees & Heaps
ID	Materi
09.01	Hierarchical Data
09.02	Anatomy of a Tree
09.03	Binary Trees
09.04	Depth & Height
09.05	Preorder Traversal
09.06	Inorder Traversal
09.07	Postorder Traversal
09.08	Level-order Traversal
09.09	Binary Search Tree
09.10	BST Insertion & Deletion
09.11	Balanced vs Unbalanced Trees
09.12	Tree Rotations
09.13	AVL & Red-Black Tree Concepts
09.14	Heap Property
09.15	Heap as an Array
09.16	Heapify
09.17	Priority Queue
09.18	Trie & Prefix Matching
Binary Search Tree
Optimasi pencarian melalui ordering.

Min Heap
Optimasi akses elemen prioritas tertinggi.


Case study: Maximum Depth of Binary Tree, Invert Binary Tree, Validate BST, Lowest Common Ancestor, Kth Largest Element, Top K Frequent Elements, Merge K Sorted Lists, Implement Trie.
Phase 4 — Advanced Algorithmic Thinking
Module 10 — Graphs & Relationships
Pertanyaan utama: Bagaimana merepresentasikan dan menelusuri hubungan antara berbagai entitas?
ID	Materi
10.01	Nodes & Edges
10.02	Directed vs Undirected Graph
10.03	Weighted vs Unweighted Graph
10.04	Adjacency List
10.05	Adjacency Matrix
10.06	Breadth-First Search
10.07	Depth-First Search
10.08	Visited State
10.09	Connected Components
10.10	Cycle Detection
10.11	Grid as an Implicit Graph
10.12	Directed Acyclic Graph
10.13	Topological Sort
10.14	Shortest Path in Unweighted Graph
10.15	Dijkstra's Algorithm
10.16	Bellman–Ford Algorithm
10.17	A* Search
10.18	Union Find
10.19	Minimum Spanning Tree
10.20	Kruskal & Prim
Explore the same graph differently
Breadth-firstDepth-first

Traversal orderA

BFS mengeksplorasi berdasarkan jarak dari titik awal.

Case study: Number of Islands, Flood Fill, Clone Graph, Rotting Oranges, Course Schedule, Network Delay Time, Redundant Connection, Word Ladder.
Module 11 — Greedy Algorithms
Pertanyaan utama: Kapan memilih keputusan terbaik saat ini benar-benar menghasilkan solusi terbaik secara keseluruhan?
ID	Materi
11.01	Local vs Global Optimum
11.02	Greedy Choice Property
11.03	Optimal Substructure
11.04	Exchange Argument
11.05	Interval Scheduling
11.06	Interval Merging
11.07	Resource Allocation
11.08	Greedy Counterexamples
11.09	Greedy vs Dynamic Programming
Case study: Assign Cookies, Jump Game, Jump Game II, Best Time to Buy and Sell Stock II, Non-overlapping Intervals, Gas Station.

Hal terpenting dalam module ini adalah memberikan counterexample. Pengguna harus memahami bahwa memilih nilai terbesar, terkecil, atau keputusan tercepat tidak selalu menghasilkan solusi optimal.
Module 12 — Dynamic Programming
Pertanyaan utama: Bagaimana kita menghindari penyelesaian subproblem yang sama berulang kali?
ID	Materi
12.01	Overlapping Subproblems
12.02	Optimal Substructure
12.03	Recursion Bottleneck
12.04	Memoization
12.05	Top-down DP
12.06	Bottom-up DP
12.07	State Definition
12.08	State Transition
12.09	Base Conditions
12.10	Dependency Order
12.11	One-dimensional DP
12.12	Two-dimensional DP
12.13	Grid DP
12.14	Knapsack Pattern
12.15	Subsequence DP
12.16	String DP
12.17	Space Optimization
12.18	Reconstructing the Solution
12.19	When DP Is Not Applicable
From repeated recursion to reusable state
DP menyimpan hasil subproblem dan menggunakan kembali hasil tersebut ketika diperlukan.
Urutan case study yang menurutku paling efektif:
Urutan	Soal	Fundamental yang dibangun
1	Fibonacci	Repeated subproblems
2	Climbing Stairs	State transition
3	Min Cost Climbing Stairs	Cost optimization
4	House Robber	Decision dependency
5	Unique Paths	Two-dimensional state
6	Minimum Path Sum	Grid optimization
7	Coin Change	Unbounded choices
8	Partition Equal Subset Sum	Knapsack
9	Longest Increasing Subsequence	Subsequence dependency
10	Longest Common Subsequence	Two-sequence state
11	Edit Distance	Transformation cost
12	Word Break	Prefix dependency
Module 13 — Advanced Problem Solving
Pada tahap ini pengguna tidak lagi diberi tahu pattern apa yang perlu digunakan.
ID	Materi
13.01	Reading Problem Constraints
13.02	Estimating Acceptable Complexity
13.03	Recognizing Hidden Problem Structure
13.04	Mathematical Reasoning
13.05	Bit Manipulation
13.06	XOR & Bitmask
13.07	Intervals & Sweep Line
13.08	Coordinate Compression
13.09	Fenwick Tree
13.10	Segment Tree
13.11	Combining Multiple Patterns
13.12	Correctness Proof
13.13	Debugging Incorrect Assumptions
13.14	Explaining Solutions in Interviews
13.15	Unseen Problem Challenges
Capstone project: pengguna mendapatkan masalah baru, mengidentifikasi karakteristiknya, membuat pendekatan brute force, menemukan bottleneck, menentukan data structure, membuktikan correctness, dan mengimplementasikan solusi sendiri.
II. Computer Science & Engineering Internals
Setelah kurikulum DSA memiliki fondasi yang kuat, Null & Void bisa diperluas menjadi platform Computer Science yang jauh lebih komprehensif.

Menurutku, ini juga akan menjadi pembeda utama dari platform coding interview konvensional.
Roadmap lanjutan
14 — Computer Architecture
How computers execute instructions

15 — Programming Language Internals
How source code becomes executable programs

16 — Memory Management
How memory is allocated and reclaimed

17 — Operating Systems
How hardware resources are managed

18 — Concurrency & Parallelism
How multiple tasks execute together

19 — Networking
How computers communicate

20 — Database Internals
How information is stored and retrieved

21 — Distributed Systems
How independent machines cooperate

22 — System Design
How large-scale systems are designed

23 — Infrastructure & Platform Engineering
How software is delivered and operated


Module	Urutan materi internal
14 — Computer Architecture	Binary → Boolean Logic → Logic Gates → ALU → Registers → CPU → Instruction Cycle → CPU Cache → Pipelining
15 — Language Internals	Source Code → Lexer → Parser → AST → Compiler → Interpreter → Machine Code → Runtime
16 — Memory Management	Memory Layout → Stack → Heap → Pointer → Allocation → Escape Analysis → Garbage Collection → Memory Leak
17 — Operating Systems	Kernel → System Calls → Process → Thread → Scheduling → Context Switch → Virtual Memory → File System → I/O
18 — Concurrency	Race Condition → Critical Section → Mutex → Semaphore → Atomic Operations → Deadlock → Channels → Goroutines → Go Scheduler
19 — Networking	Network Layers → Ethernet → IP → Routing → TCP → UDP → DNS → TLS → HTTP → WebSocket → gRPC
20 — Database Internals	Disk & Pages → Storage Engine → Indexing → B+ Tree → LSM Tree → WAL → Buffer Pool → Transactions → MVCC → Query Planner
21 — Distributed Systems	Partial Failure → Clock → Replication → Partitioning → Consistency → Consensus → Raft → Messaging → Kafka Internals
22 — System Design	Requirements → Capacity Estimation → Load Balancing → Caching → Scaling → Database Selection → Event-driven Architecture → Resilience
23 — Platform Engineering	Linux → Container Internals → Docker → Kubernetes → CI/CD → IaC → Observability → GitOps → Internal Developer Platform
Urutan ini sangat cocok dengan arah pembelajaranmu sendiri, terutama Go runtime, Kafka internals, TiDB internals, dan distributed systems. Materi yang kamu pelajari bisa langsung menjadi konten website.
III. Concept Knowledge Graph
Selain learning path linear, aku ingin website memiliki Knowledge Graph. Pengguna dapat melihat bagaimana sebuah fundamental digunakan kembali pada domain lain.
Fundamental
Application
System


Contohnya, ketika seseorang belajar Hash Table, pengguna bisa menemukan kaitannya dengan Hash Index, Hash Join, Consistent Hashing, Caching, dan Partitioning.