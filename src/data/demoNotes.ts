import { DemoSubject, SubjectCategory } from '../types/viva';

export const SUBJECT_CATEGORIES: SubjectCategory[] = [
  {
    id: 'programming-cs',
    label: 'Programming & Computer Science',
    shortLabel: 'Programming & CS',
    description: 'Core languages, algorithms, databases, OS, and networking.',
  },
  {
    id: 'business-entrepreneurship',
    label: 'Business & Entrepreneurship',
    shortLabel: 'Business & Startups',
    description: 'Marketing, startup building, communication, and finance.',
  },
  {
    id: 'core-engineering',
    label: 'Core Engineering',
    shortLabel: 'Core Engineering',
    description: 'Mathematics, Physics, Chemistry, Electrical, and Electronics.',
  },
];

export const DEMO_SUBJECTS: DemoSubject[] = [
  // =========================================================================
  // CATEGORY 1: PROGRAMMING & COMPUTER SCIENCE (9 subjects)
  // =========================================================================
  {
    id: 'pps',
    category: 'programming-cs',
    label: 'Programming for Problem Solving (PPS)',
    subtitle: 'Algorithms, Flowcharts & Structured Logic',
    notes: `PROGRAMMING FOR PROBLEM SOLVING (PPS) — FOUNDATIONS OF COMPUTATIONAL THINKING

1. Problem-Solving Lifecycle & Algorithms
Definition: An algorithm is a finite, unambiguous, step-by-step sequence of instructions designed to solve a specific computational problem and terminate with a valid output.
Key characteristics of a good algorithm: Input (zero or more well-defined inputs), Output (at least one result), Definiteness (every step is clear), Finiteness (terminates after finite steps), and Effectiveness (each step is basic enough to execute).
Flowcharts represent algorithm control flow visually: Oval = Start/Stop, Parallelogram = Input/Output, Rectangle = Process, Diamond = Decision/Branching, Arrows = Flow direction.

2. Complexity & Compilation Process
- Time Complexity measures how execution steps grow with input size n (e.g., Linear Search = O(n), Binary Search on sorted array = O(log n), Bubble Sort worst case = O(n^2)).
- Space Complexity measures auxiliary memory required beyond input storage.
- Compilation pipeline in C/PPS: Source Code (.c) -> Preprocessor (expands #include/#define) -> Compiler (checks syntax & generates assembly) -> Assembler (object file .o/.obj) -> Linker (resolves library calls to create executable).
- Difference between Compiler and Interpreter: A compiler translates the entire program into machine code before execution (faster runtime, reports all syntax errors together), whereas an interpreter executes source code line by line (easier debugging, slower runtime).

3. Control Structures & Modularity
- Sequence, Selection (if, if-else, switch-case), and Iteration (for, while, do-while).
- Entry-controlled loops (for, while) check the condition before executing the loop body; exit-controlled loop (do-while) executes the body at least once before testing the condition.
- Top-down Modular Design breaks large problems into independent functions, improving readability, reuse, and testing.
- Recursion: A function calling itself with a smaller subproblem until reaching a base case. Formula example: Factorial n! = n * (n - 1)! with base case 0! = 1.

4. Arrays, Searching & Sorting Applications
- Binary Search requires a sorted array; each step halves the search interval: mid = low + (high - low) / 2.
- What-if edge case: What happens if a recursive function lacks a base case? Calls accumulate endlessly on the call stack until memory is exhausted, causing a Stack Overflow crash. What if Binary Search is run on an unsorted array? It compares against the wrong halves and can return "not found" even when the target exists.`,
  },
  {
    id: 'c-programming',
    category: 'programming-cs',
    label: 'C Programming',
    subtitle: 'Pointers, Memory Management & Structures',
    notes: `C PROGRAMMING — POINTERS, STORAGE CLASSES & DYNAMIC MEMORY

1. Pointers & Address Arithmetic
Definition: A pointer is a variable that stores the memory address of another variable rather than a direct data value.
- Operators: '&' (address-of operator) returns a variable's memory address; '*' (dereference/indirection operator) accesses the value stored at that address.
- Pointer arithmetic scales by sizeof(type): incrementing an int* ptr by 1 advances the address by sizeof(int) bytes (typically 4 bytes on 32/64-bit systems).
- Call by Value copies argument values into formal parameters (original unchanged); Call by Reference passes pointers so the called function can modify the caller's variables directly (e.g., swapping two numbers).

2. Dynamic Memory Allocation (stdlib.h)
- malloc(size): Allocates a single uninitialized block of 'size' bytes on the heap; contains garbage values.
- calloc(n, size): Allocates memory for 'n' elements each of 'size' bytes and initializes all bits to zero.
- realloc(ptr, new_size): Resizes a previously allocated heap block while preserving existing data.
- free(ptr): Releases dynamically allocated heap memory back to the OS.
Formula for dynamic array allocation: int *arr = (int *)malloc(n * sizeof(int));

3. Storage Classes & Structures vs Unions
- Storage classes control scope, lifetime, and default value: auto (local stack, garbage), register (CPU register hint), static (persists across function calls, default 0), extern (global variable declared in another file).
- Structure (struct): Allocates separate memory for every member; total size >= sum of member sizes (plus alignment padding).
- Union (union): All members share the same memory location; total size equals the size of the largest member, so only one member holds a valid value at a time.

4. Applications & Edge Cases
- Applications: Operating system kernels (Linux), embedded firmware, device drivers, and high-performance compilers where direct hardware/memory control is required.
- What-if edge cases: What happens if you forget to call free() on heap memory inside a long-running loop? A memory leak occurs, gradually exhausting available RAM. What happens if you dereference a dangling pointer (a pointer still holding an address after free(ptr))? Undefined behavior or a segmentation fault; always set ptr = NULL immediately after free(ptr).`,
  },
  {
    id: 'cpp',
    category: 'programming-cs',
    label: 'C++',
    subtitle: 'OOP, Virtual Functions, Templates & STL',
    notes: `C++ PROGRAMMING — OBJECT-ORIENTED DESIGN, POLYMORPHISM & STL

1. Four Pillars of Object-Oriented Programming
- Encapsulation: Bundling data members and member functions inside a class while hiding internal state using access specifiers (private, protected, public).
- Abstraction: Exposing only essential interfaces (e.g., pure virtual functions / abstract classes) while hiding implementation details.
- Inheritance: Deriving new classes from base classes to reuse and extend behavior (single, multilevel, multiple, hierarchical, hybrid). Virtual inheritance solves the Diamond Problem by ensuring only one shared copy of the common grandparent base subobject exists.
- Polymorphism: Allowing one interface to behave differently based on context.

2. Compile-Time vs Runtime Polymorphism
- Compile-time (Static) Polymorphism: Achieved through function overloading, operator overloading, and templates; resolved during compilation.
- Runtime (Dynamic) Polymorphism: Achieved through function overriding using the 'virtual' keyword and base-class pointers/references.
- How virtual functions work: The compiler creates a vtable (virtual function table) per polymorphic class and embeds a hidden vptr (virtual pointer) in each object to dispatch the derived class override at runtime.
- Pure Virtual Function syntax: virtual void draw() = 0; A class containing at least one pure virtual function is an Abstract Class and cannot be instantiated directly.

3. Constructors, Destructors & RAII
- Constructor initializes objects automatically when created; Copy Constructor creates a deep copy when a class manages raw heap pointers.
- RAII (Resource Acquisition Is Initialization): Tying resource lifetimes (heap memory, file handles, mutexes) to object scope so destructors automatically release resources when objects go out of scope (basis of std::unique_ptr and std::shared_ptr).
- STL (Standard Template Library) components: Containers (vector, map, unordered_map, set), Iterators, and Algorithms (sort in O(n log n), binary_search in O(log n)).

4. Applications & What-if Scenarios
- Applications: Game engines (Unreal Engine), high-frequency trading systems, browser engines, and real-time graphics software.
- What-if edge case: What happens if a base class destructor is NOT declared virtual and you delete a derived object through a base class pointer (Base* b = new Derived(); delete b;)? Only the base destructor executes, skipping the derived destructor and causing resource/memory leaks.`,
  },
  {
    id: 'python',
    category: 'programming-cs',
    label: 'Python',
    subtitle: 'Data Models, Generators, Decorators & GIL',
    notes: `PYTHON PROGRAMMING — CORE DATA STRUCTURES, MEMORY & PYTHONIC PATTERNS

1. Core Data Structures & Mutability
Definition: In Python, everything is an object with an identity (id), type, and value.
- Mutable types (can be modified in place without changing object identity): list, dict, set, bytearray.
- Immutable types (cannot be altered after creation; modifications create new objects): int, float, str, tuple, frozenset.
- Hash Table Lookup: Dictionaries (dict) and sets use hash tables, giving O(1) average time complexity for membership checks (x in my_set) and key lookups, compared to O(n) linear scan for lists. Only immutable (hashable) objects can serve as dictionary keys.

2. Functions, Decorators & Generators
- *args collects extra positional arguments as a tuple; **kwargs collects extra keyword arguments as a dictionary.
- Decorator: A higher-order function that wraps another function to extend or modify its behavior (e.g., logging, authentication, caching) without altering the wrapped function's source code, applied via @decorator_name syntax.
- Generator: A function using 'yield' instead of 'return'. It produces items lazily one at a time, preserving local state between calls and using O(1) memory instead of building an entire list in RAM.
- List Comprehension formula/pattern: [expr for item in iterable if condition] vs Generator Expression: (expr for item in iterable if condition).

3. Memory Management, Shallow vs Deep Copy & GIL
- Python manages memory automatically via Reference Counting plus a cyclic Garbage Collector for reference cycles.
- Shallow copy (copy.copy) creates a new outer container referencing the same nested inner objects; Deep copy (copy.deepcopy) recursively clones all nested objects independently.
- Global Interpreter Lock (GIL): A mutex in CPython allowing only one native thread to execute Python bytecode at a time. It simplifies CPython memory management but limits CPU-bound multithreading (solved by using multiprocessing for CPU-bound tasks and asyncio/threading for I/O-bound tasks).

4. Applications & What-if Edge Cases
- Applications: Data science and machine learning (NumPy, Pandas, PyTorch), web backends (Django, FastAPI), automation scripting, and DevOps tooling.
- What-if edge case: What happens if you use a mutable default argument like def add_item(x, items=[]):? Because default values are evaluated only once at function definition time (not per call), every call without a second argument mutates and shares the same list. Always default to items=None and initialize inside the function.`,
  },
  {
    id: 'java',
    category: 'programming-cs',
    label: 'Java',
    subtitle: 'JVM Architecture, OOP, Collections & Multithreading',
    notes: `JAVA PROGRAMMING — JVM, OOP PRINCIPLES, COLLECTIONS & CONCURRENCY

1. Platform Independence & JVM Architecture
Definition: Java achieves "Write Once, Run Anywhere" (WORA) because javac compiles source code (.java) into platform-neutral bytecode (.class), which the Java Virtual Machine (JVM) executes on any operating system.
- JDK (Java Development Kit) = JRE + developer tools (javac, debugger).
- JRE (Java Runtime Environment) = JVM + core class libraries.
- JVM Memory Areas: Heap (stores objects and instance variables, managed by Garbage Collector), Stack (stores per-thread method frames and local variables), and Method Area/Metaspace (stores class metadata and static variables).

2. OOP, Interfaces, Strings & Exceptions
- Abstract Class vs Interface: An abstract class can hold instance fields, constructors, and both abstract and concrete methods (single inheritance via 'extends'); an interface defines a contract supporting multiple inheritance via 'implements' (plus default/static methods since Java 8).
- String Immutability: String literals live in the String Constant Pool and are immutable for thread safety, caching hashcodes, and security. For heavy concatenation inside loops, use StringBuilder (fast, non-synchronized) or StringBuffer (thread-safe, synchronized).
- Exception Hierarchy: Checked exceptions (e.g., IOException, SQLException) are verified at compile time and must be caught or declared with 'throws'; Unchecked exceptions (RuntimeException subclasses like NullPointerException, ArithmeticException) occur at runtime.

3. Collections Framework & Hashing Contract
- List (ArrayList = O(1) random access, O(n) middle insert; LinkedList = O(1) ends insert), Set (HashSet = O(1) avg unique elements; TreeSet = O(log n) sorted), Map (HashMap = O(1) avg key-value lookup, converts long hash bucket chains to Red-Black Trees in Java 8+ for O(log n) worst case).
- equals() and hashCode() contract: If a.equals(b) is true, then a.hashCode() MUST equal b.hashCode().

4. Applications & What-if Edge Cases
- Applications: Enterprise banking backends (Spring Boot), Android mobile applications, distributed data platforms (Apache Kafka, Hadoop).
- What-if edge case: What happens if you override equals() in a custom class used as a HashMap key without overriding hashCode()? Two logically equal objects can produce different hash codes, land in different buckets, and HashMap.get() will fail to find the stored entry.`,
  },
  {
    id: 'data-structures',
    category: 'programming-cs',
    label: 'Data Structures',
    subtitle: 'Arrays, Linked Lists, Trees, Graphs & Complexity',
    notes: `DATA STRUCTURES & ALGORITHMS — LINEAR, HIERARCHICAL & GRAPH STRUCTURES

1. Linear Data Structures
- Array: Contiguous memory block offering O(1) index access via address formula: Addr(A[i]) = Base + i * element_size. Insertion or deletion in the middle takes O(n) due to shifting.
- Linked List: Non-contiguous nodes connected via pointers. O(1) insertion/deletion given a node pointer, but O(n) sequential search and extra pointer memory overhead.
- Stack (LIFO — Last In, First Out): Operations push, pop, peek all run in O(1). Used in function call stacks, expression evaluation (infix to postfix), undo history, and Depth-First Search (DFS).
- Queue (FIFO — First In, First Out): Operations enqueue and dequeue run in O(1). Circular queues eliminate wasted front space in array implementations. Used in CPU scheduling, print spoolers, and Breadth-First Search (BFS).

2. Trees & Balanced Search Trees
- Binary Search Tree (BST): Left subtree keys < node key < right subtree keys. Inorder traversal of a BST always yields elements in sorted ascending order.
- Time Complexity: Balanced BST search/insert/delete = O(log n); skewed (unbalanced) BST degrades to O(n).
- AVL Tree: Self-balancing BST maintaining Balance Factor = height(left) - height(right) in {-1, 0, +1} using LL, RR, LR, and RL rotations.
- Binary Heap: Complete binary tree used to implement Priority Queues; Max-Heap keeps largest element at root (O(1) peek, O(log n) insert/extract-max, O(n log n) Heap Sort).

3. Hashing & Graphs
- Hashing maps keys to array buckets using a hash function h(k) = k mod m. Collisions occur when two distinct keys map to the same slot and are resolved via Separate Chaining (linked lists per bucket) or Open Addressing (linear/quadratic probing, double hashing).
- Graph representations: Adjacency Matrix uses O(V^2) space (O(1) edge check, best for dense graphs); Adjacency List uses O(V + E) space (best for sparse graphs).
- Traversals & Shortest Path: BFS (uses Queue, finds shortest path in unweighted graphs in O(V + E)); DFS (uses Stack/recursion, detects cycles and performs topological sort); Dijkstra's Algorithm finds shortest paths from a source in graphs with non-negative edge weights in O((V + E) log V).

4. What-if Edge Cases
- What happens if you insert already-sorted ascending numbers (1, 2, 3, ..., n) into a standard unbalanced BST? Every node attaches to the right child, forming a degenerate linked list of height n and degrading search time from O(log n) to O(n).
- What happens if Dijkstra's algorithm is run on a graph with negative edge weights? Because Dijkstra greedily locks vertices once popped, a later negative edge can create a shorter path to an already finalized vertex, producing wrong results (use Bellman-Ford instead).`,
  },
  {
    id: 'dbms',
    category: 'programming-cs',
    label: 'DBMS',
    subtitle: 'Normalization, ACID & B+ Tree Indexing',
    notes: `DATABASE MANAGEMENT SYSTEMS — NORMALIZATION, TRANSACTIONS & INDEXING

1. Database Normalization & Anomalies
Definition: Normalization is the systematic process of organizing relational database tables and attributes to reduce data redundancy and eliminate insertion, update, and deletion anomalies.
- First Normal Form (1NF): Every table cell must contain only atomic (indivisible) values, with no repeating groups or multi-valued attributes.
- Second Normal Form (2NF): Must be in 1NF and have no partial dependency — every non-prime attribute must be functionally dependent on the entire composite primary key, not just part of it.
- Third Normal Form (3NF): Must be in 2NF and have no transitive dependency — non-prime attributes must depend directly on the candidate key, not on another non-prime attribute (if A -> B and B -> C, separate B -> C into its own table).
- Boyce-Codd Normal Form (BCNF): A stricter version of 3NF where for every non-trivial functional dependency X -> Y, X must be a superkey.

2. ACID Properties of Transactions
A transaction is a single logical unit of work that accesses and modifies database contents. To guarantee reliability despite concurrent access or system crashes, DBMS engines enforce ACID:
- Atomicity ("All or Nothing"): Either every operation in a transaction commits completely, or none takes effect (rolled back on failure). Managed by the Recovery Manager using undo logs.
- Consistency: A transaction transitions the database from one valid state satisfying all integrity constraints to another valid state.
- Isolation: Concurrent transactions execute as if they were running serially without exposing uncommitted intermediate states (preventing dirty reads, lost updates, and phantom reads). Managed by the Concurrency Control Manager (e.g., Two-Phase Locking, 2PL).
- Durability: Once a transaction commits, its changes survive power loss or crashes because changes are written to non-volatile redo logs (Write-Ahead Logging, WAL).

3. B+ Tree Indexing & Time Complexity
Why B+ Trees are preferred over Binary Search Trees in databases: Disk I/O is orders of magnitude slower than RAM access. A B+ tree has a very high branching factor (order m), keeping tree height extremely shallow (typically 3 to 4 levels for millions of rows).
- Search cost formula: O(log_m N) disk accesses, where m is the order of the B+ tree and N is the number of records.
- In a B+ tree, all actual record pointers reside only in the leaf nodes, and all leaf nodes are linked sequentially in a linked list.
- Applications: Accelerating primary key lookups and fast range queries (such as WHERE salary BETWEEN 50000 AND 90000) without traversing back up internal nodes.
- What-if trade-off: What happens if you create indexes on every single column of a write-heavy table? While SELECT queries become faster, INSERT, UPDATE, and DELETE operations slow down noticeably because every write must also update multiple B+ tree index structures and consume extra disk storage.`,
  },
  {
    id: 'operating-systems',
    category: 'programming-cs',
    label: 'Operating Systems',
    subtitle: 'Processes, CPU Scheduling, Deadlocks & Virtual Memory',
    notes: `OPERATING SYSTEMS — PROCESSES, SCHEDULING, DEADLOCKS & MEMORY MANAGEMENT

1. Process vs Thread & CPU Scheduling
Definition: An Operating System is system software that manages computer hardware resources and provides common services for application programs.
- Process: An independent program in execution with its own isolated address space, Process Control Block (PCB), and system resources.
- Thread: The smallest unit of CPU execution inside a process; threads of the same process share code, heap, and open files, while each keeps its own stack, registers, and program counter (making thread context switching much faster than process switching).
- Scheduling Metrics & Formulas:
  Turnaround Time (TAT) = Completion Time - Arrival Time.
  Waiting Time (WT) = Turnaround Time - Burst Time.
- Scheduling Algorithms: FCFS (simple, suffers from Convoy Effect), SJF (minimum average waiting time, can cause starvation of long jobs), Round Robin (fair time-sharing using a fixed Time Quantum q).

2. Synchronization & Deadlocks
- Critical Section Problem: A code segment accessing shared resources where at most one process/thread may execute at a time (Mutual Exclusion), solved using Mutexes or Semaphores (wait/P and signal/V).
- Deadlock Definition: A state where a set of processes are permanently blocked because each holds a resource and waits for another resource held by another process in the set.
- Four Coffman Necessary Conditions for Deadlock: (1) Mutual Exclusion, (2) Hold and Wait, (3) No Preemption, and (4) Circular Wait. Breaking any single condition prevents deadlock.
- Banker's Algorithm avoids deadlock by checking whether granting a resource request leaves the system in a "Safe State".

3. Virtual Memory, Paging & Thrashing
- Virtual Memory allows programs larger than physical RAM to execute by dividing logical memory into fixed-size Pages and physical RAM into Frames, mapped via a Page Table (accelerated by a hardware TLB cache).
- Effective Access Time (EAT) with TLB: EAT = h * (t_TLB + t_mem) + (1 - h) * (t_TLB + 2 * t_mem), where h is TLB hit ratio.
- Page Replacement Algorithms: FIFO (can exhibit Belady's Anomaly where adding frames increases page faults), LRU (Least Recently Used — approximates optimal well), and Optimal (replaces page unused longest in the future).

4. Applications & What-if Scenarios
- Applications: Multitasking desktop/mobile OS (Linux, Windows, Android), cloud hypervisors, and real-time embedded OS.
- What-if edge case: What happens if the degree of multiprogramming becomes too high and processes lack enough RAM frames for their active working sets? The system enters Thrashing — spending more time swapping pages between disk and RAM than executing instructions, causing CPU utilization to collapse. What if Round Robin time quantum is set too small? Context-switching overhead dominates and throughput drops sharply.`,
  },
  {
    id: 'computer-networks',
    category: 'programming-cs',
    label: 'Computer Networks',
    subtitle: 'OSI/TCP-IP, Routing, TCP vs UDP & HTTP/DNS',
    notes: `COMPUTER NETWORKS — PROTOCOL LAYERS, TCP/IP, ROUTING & APPLICATION PROTOCOLS

1. OSI 7-Layer Model & TCP/IP Suite
Definition: A computer network is an interconnected collection of autonomous devices communicating through standardized protocols to share data and resources.
- OSI Layers (bottom to top): Physical (bits/cables), Data Link (frames, MAC addresses, switches), Network (packets, IP addresses, routers), Transport (segments, port numbers, TCP/UDP), Session, Presentation (encryption/compression), Application (HTTP, DNS, SMTP).
- ARP (Address Resolution Protocol) maps a known logical IPv4 address to its physical MAC address on a local LAN.
- Subnetting formula: For a subnet with h host bits, maximum usable host addresses = 2^h - 2 (reserving network ID and broadcast address).

2. Transport Layer: TCP vs UDP
- TCP (Transmission Control Protocol): Connection-oriented, reliable, ordered byte stream. Establishes connections via the Three-Way Handshake (SYN -> SYN-ACK -> ACK). Provides flow control (sliding window / rwnd) and congestion control (Slow Start, Congestion Avoidance, Fast Retransmit). Used by HTTP/HTTPS, SSH, SMTP, file transfers.
- UDP (User Datagram Protocol): Connectionless, lightweight, unreliable best-effort delivery with minimal header overhead (8 bytes vs TCP's 20+ bytes). Used where low latency matters more than guaranteed retransmission: live video/VoIP streaming, online gaming, DNS queries.

3. Network Routing & Application Layer Protocols
- Distance Vector Routing (e.g., RIP using Bellman-Ford) shares routing tables with immediate neighbors; Link State Routing (e.g., OSPF using Dijkstra) floods link state packets so every router builds the full topology map.
- DNS (Domain Name System): Hierarchical distributed directory resolving human-readable domain names (e.g., example.com) into IP addresses over UDP/TCP port 53.
- HTTP vs HTTPS: HTTPS layers TLS/SSL encryption over HTTP (port 443 vs port 80), providing confidentiality, data integrity, and server authentication via digital certificates.
- Bandwidth-Delay Product formula: BDP = Bandwidth (bps) * RTT (seconds), measuring maximum in-flight bits on a network pipe.

4. What-if Edge Cases
- What happens if a router's IP packet TTL (Time To Live) field reaches zero? The router drops the packet and sends an ICMP "Time Exceeded" message back to the sender—preventing infinite routing loops (also the mechanism behind traceroute).
- What happens if TCP experiences packet loss during Slow Start? TCP assumes network congestion, halves the congestion window threshold (ssthresh = cwnd / 2), and reduces its sending rate to prevent congestion collapse.`,
  },

  // =========================================================================
  // CATEGORY 2: BUSINESS & ENTREPRENEURSHIP (6 subjects)
  // =========================================================================
  {
    id: 'digital-marketing',
    category: 'business-entrepreneurship',
    label: 'Digital Marketing',
    subtitle: 'SEO, SEM, Conversion Funnels & Analytics',
    notes: `DIGITAL MARKETING — SEO, PAID MEDIA, FUNNELS & PERFORMANCE METRICS

1. Foundations & Digital Marketing Funnel
Definition: Digital marketing is the strategic promotion of products, services, or brands through online channels such as search engines, social media, email, websites, and mobile apps to attract, convert, and retain customers.
- Full-Funnel Stages (AIDA / TOFU-MOFU-BOFU): Awareness (discovery via content, reels, SEO, display ads), Consideration (lead magnets, webinars, comparison blogs, retargeting), Conversion (landing pages, checkout, offers), and Retention/Advocacy (email onboarding, loyalty programs, referrals).
- Inbound Marketing attracts prospects organically with valuable content; Outbound Marketing pushes messages proactively (paid ads, cold outreach).

2. SEO vs SEM & Content Strategy
- SEO (Search Engine Optimization): Earning unpaid organic search rankings through On-Page SEO (keyword intent, title tags, semantic headings, quality content), Off-Page SEO (authoritative backlinks, PR mentions), and Technical SEO (page speed, mobile responsiveness, crawlability, XML sitemaps).
- SEM / PPC (Search Engine Marketing / Pay-Per-Click): Paid search auctions (e.g., Google Ads) where ad placement depends on Ad Rank = Max CPC Bid * Quality Score (CTR, ad relevance, landing page experience).
- Retargeting uses tracking pixels/cookies to show tailored ads to visitors who previously viewed a product or abandoned checkout.

3. Core Performance Formulas
- CTR (Click-Through Rate) = (Total Clicks / Total Impressions) * 100
- Conversion Rate (CVR) = (Total Conversions / Total Visitors or Clicks) * 100
- CAC (Customer Acquisition Cost) = Total Marketing & Sales Spend / Number of New Customers Acquired
- ROAS (Return on Ad Spend) = Revenue Generated from Ads / Cost of Ads
- Email Marketing metrics: Open Rate, Click-to-Open Rate (CTOR), Unsubscribe Rate, and A/B testing of subject lines and CTAs.

4. Applications & What-if Scenarios
- Applications: D2C e-commerce brands scaling via Meta/Google Ads + WhatsApp/email retention, B2B SaaS capturing high-intent leads through SEO + LinkedIn ads, local businesses ranking via Google Business Profile.
- What-if edge case: What happens if a campaign has a very high CTR (lots of ad clicks) but an extremely low Conversion Rate? The ad creative is compelling, but there is a post-click mismatch—such as slow landing page load time, unclear pricing, broken checkout, or misleading ad promise compared to the landing page.`,
  },
  {
    id: 'self-employment',
    category: 'business-entrepreneurship',
    label: 'Self Employment',
    subtitle: 'Freelancing, Solo Ventures, Pricing & Client Retention',
    notes: `SELF EMPLOYMENT — INDEPENDENT PRACTICE, PRICING MODELS & SUSTAINABLE GROWTH

1. Concept & Scope of Self Employment
Definition: Self-employment is an economic arrangement in which an individual earns income directly by offering skills, products, or professional services independently to clients or customers rather than working as a salaried employee for an employer.
- Common models: Freelancing (web design, copywriting, coding, video editing), Consulting/Coaching, Sole Proprietorship micro-businesses (retail, trades, clinics, boutique studios), and Creator/Digital Product businesses.
- Key advantages: Autonomy over schedule and clients, direct control over pricing and upside, skill diversification. Key risks: Irregular cash flow, zero paid leave or employer health benefits, and carrying all administrative, marketing, and tax responsibilities personally.

2. Niche Positioning, Client Acquisition & Contracts
- Specialization (Niching Down): Focusing on a specific audience and measurable outcome (e.g., "Shopify speed optimization for apparel brands") reduces price competition compared to being a generalist.
- Client Acquisition Channels: Portfolio proof and case studies, referrals from satisfied clients, professional networking (LinkedIn, local chambers), and freelance marketplaces.
- Written Service Agreements: Always define scope of work, deliverables, revision limits, payment milestones (e.g., 40–50% upfront deposit), intellectual property ownership, and late-payment clauses before starting work.

3. Pricing Models & Income Formulas
- Pricing models: Hourly billing (time-based), Project/Fixed-fee pricing (deliverable-based), Retainer model (recurring monthly fee for predictable income), and Value-based pricing (priced against business ROI delivered).
- Minimum Sustainable Hourly Rate formula:
  Hourly Rate = (Target Annual Personal Income + Annual Business Expenses + Tax Reserve) / Total Annual Billable Hours.
  (Crucial insight: Solo operators typically spend 30–40% of workweeks on marketing, invoicing, and admin, so only ~1,000–1,200 hours/year are truly billable, not 2,080.)
- Emergency Runway Rule: Maintain 3 to 6 months of personal + operating expenses in liquid savings to cushion client payment delays.

4. Applications & What-if Scenarios
- Applications: Independent chartered accountants, freelance software engineers, boutique bakery owners, digital tutors, and Udyam-registered MSME sole proprietors in India.
- What-if edge case: What happens if a self-employed freelancer relies on a single anchor client for 85% of their monthly income? That creates severe client-concentration risk—if the client pauses or cancels, revenue collapses overnight. Diversifying so no single client exceeds 25–30% of revenue and maintaining an emergency fund mitigates this risk.`,
  },
  {
    id: 'entrepreneurship-development',
    category: 'business-entrepreneurship',
    label: 'Entrepreneurship Development',
    subtitle: 'Opportunity Recognition, Business Plans & Ecosystem',
    notes: `ENTREPRENEURSHIP DEVELOPMENT — VENTURE CREATION, FEASIBILITY & INSTITUTIONAL SUPPORT

1. Entrepreneur vs Manager & Entrepreneurial Traits
Definition: Entrepreneurship is the process of identifying unmet market needs, mobilizing resources under uncertainty, and creating innovative ventures that deliver economic or social value.
- Entrepreneur vs Intrapreneur: An entrepreneur builds an independent venture bearing personal/financial risk; an intrapreneur drives innovation and new product lines inside an existing organization using corporate resources.
- Core traits: Calculated risk-taking (not blind gambling), opportunity alertness, locus of control, resilience to failure, customer empathy, and resourcefulness (bootstrapping).

2. Opportunity Identification, Feasibility & Business Plan
- Design Thinking & Problem Validation: Empathize -> Define -> Ideate -> Prototype -> Test. Always validate customer willingness to pay before investing heavily in manufacturing or full product builds.
- Four Pillars of Feasibility Analysis: (1) Market Feasibility (demand size, target segment, competition), (2) Technical Feasibility (technology, supply chain, production capability), (3) Financial Feasibility (startup capital, unit economics, break-even), and (4) Organizational/Legal Feasibility (team skills, licensing, compliance).
- Business Model Canvas (9 blocks): Value Propositions, Customer Segments, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, and Cost Structure.

3. Break-Even Analysis & Institutional Support in India
- Break-Even Point (BEP) Formula in Units:
  BEP (Units) = Fixed Costs / (Selling Price per Unit - Variable Cost per Unit)
  where (Selling Price - Variable Cost) is the Contribution Margin per unit.
- Indian Institutional Ecosystem: Startup India (DPIIT recognition, tax benefits), MSME / Udyam Registration, SIDBI (Small Industries Development Bank of India), MUDRA Yojana (Shishu, Kishore, Tarun collateral-free micro-loans), Atal Innovation Mission (AIM), and university Technology Business Incubators (TBIs).

4. Applications & What-if Scenarios
- Applications: Rural agri-tech cold chains reducing post-harvest spoilage, student-founded campus startups incubated in college TBIs, and women-led SHG/MSME manufacturing enterprises.
- What-if edge case: What happens to a venture's Break-Even Point if raw material costs (variable cost per unit) rise by 20% while selling price stays fixed? Contribution margin per unit shrinks, so the Break-Even Point increases—the entrepreneur must sell significantly more units just to cover fixed costs unless they adjust pricing or improve efficiency.`,
  },
  {
    id: 'business-communication',
    category: 'business-entrepreneurship',
    label: 'Business Communication',
    subtitle: '7 Cs, Formal Writing, Active Listening & Presentations',
    notes: `BUSINESS COMMUNICATION — CLARITY, WORKPLACE CHANNELS & EXECUTIVE PRESENCE

1. Communication Process & Types
Definition: Business communication is the purposeful exchange of information, ideas, and feedback within and outside an organization to achieve shared commercial and operational goals.
- Communication Loop: Sender -> Encoding -> Message & Channel -> Receiver -> Decoding -> Feedback (affected throughout by Noise: physical, semantic/jargon, psychological, or cultural barriers).
- Directional Flows: Downward (policies, instructions from managers to teams), Upward (status reports, grievances, suggestions from staff to leadership), Horizontal/Lateral (cross-department coordination), and Diagonal.
- Verbal vs Non-Verbal: Non-verbal cues (eye contact, posture, vocal tone, facial expressions, proxemics) strongly shape perceived credibility and alignment during interviews, vivas, and negotiations.

2. The 7 Cs of Effective Business Communication
Every professional email, memo, report, or pitch should follow the 7 Cs:
1. Clear (single clear objective, zero ambiguity)
2. Concise (brief, no filler words)
3. Concrete (specific facts, dates, metrics instead of vague claims)
4. Correct (accurate data, proper grammar, right recipient names)
5. Coherent (logical flow connecting ideas)
6. Complete (answers Who, What, When, Where, Why, and Next Action)
7. Courteous (respectful, audience-centric "You-Attitude")

3. Professional Writing, Meetings & Active Listening
- Email Structure: Actionable subject line, courteous greeting, BLUF ("Bottom Line Up Front" — state the main ask in the first two sentences), scannable bullet details, explicit call-to-action with deadline, and professional sign-off.
- Active Listening: Giving undivided attention, paraphrasing to confirm understanding, asking clarifying questions, and withholding premature judgment before responding.
- Negotiation Principle (Win-Win / BATNA): Focus on underlying interests rather than rigid positions; always know your BATNA (Best Alternative to a Negotiated Agreement) before entering negotiations.

4. Applications & What-if Scenarios
- Applications: Client project proposals, executive summaries, crisis PR statements, job interviews, cross-functional sprint reviews, and investor pitch decks.
- What-if edge case: What happens if a manager sends a dense 800-word email with no clear subject line, no deadline, and heavy internal jargon to a non-technical client? Semantic noise and information overload cause misinterpretation, delayed responses, or missed deliverables—violating Clarity, Conciseness, and Completeness.`,
  },
  {
    id: 'financial-literacy',
    category: 'business-entrepreneurship',
    label: 'Financial Literacy',
    subtitle: 'Budgeting, Compounding, Risk, Credit & Investing',
    notes: `FINANCIAL LITERACY — PERSONAL FINANCE, COMPOUNDING, RISK & WEALTH BUILDING

1. Core Budgeting & Emergency Planning
Definition: Financial literacy is the practical knowledge and skill to manage income, budgeting, saving, borrowing, insurance, taxation, and investing to make sound lifelong financial decisions.
- 50-30-20 Budgeting Rule: Allocate 50% of after-tax income to Needs (rent, groceries, utilities, minimum debt payments), 30% to Wants (dining, entertainment, upgrades), and 20% to Savings, Investments, and extra debt repayment.
- Emergency Fund: Liquid cash equal to 3–6 months of essential living expenses parked in a high-yield savings account or liquid fund—built BEFORE taking equity market risk.
- Net Worth Formula: Net Worth = Total Assets (cash, investments, property) - Total Liabilities (loans, credit card balances).

2. Time Value of Money, Compounding & Inflation
- Why money today is worth more than the same sum tomorrow: Money today can be invested to earn returns, while inflation steadily erodes future purchasing power.
- Compound Interest Formula: A = P * (1 + r / n)^(n * t), where P is principal, r is annual interest rate (decimal), n is compounding frequency per year, and t is years.
- Rule of 72 (quick mental estimate): Approximate years required to double an investment = 72 / Annual Interest Rate (%). (Example: At 12% annual return, money doubles in roughly 72 / 12 = 6 years.)
- Real Rate of Return approximation: Real Return ≈ Nominal Return - Inflation Rate. If a fixed deposit pays 6% while inflation is 6.5%, real purchasing power actually shrinks.

3. Credit Scores, Debt Management & Diversification
- Credit Score (e.g., CIBIL score 300–900 in India; 750+ is considered strong): Driven primarily by on-time payment history, low credit utilization ratio (keep below 30% of credit limit), credit age, and credit mix.
- Good Debt vs Bad Debt: Productive/asset-building loans with lower interest (education, home loan) vs high-interest revolving debt (credit card balances at 36–42% APR).
- Asset Classes & Diversification: Spreading investments across Equities/Index Mutual Funds (higher long-term growth + volatility), Debt/Bonds/PPF (stability), Gold (inflation hedge), and Cash reduces unsystematic risk ("don't put all eggs in one basket").
- SIP (Systematic Investment Plan): Investing a fixed amount regularly (monthly) leverages Rupee Cost Averaging—buying more units when prices dip and fewer when prices peak.

4. What-if Edge Cases
- What happens if a credit card user pays only the "Minimum Amount Due" (usually 5%) every month? They avoid a late fee, but the remaining 95% balance plus all new purchases immediately accrue steep compounding interest (36–42% annually), trapping them in a debt spiral.
- What happens if an investor starts investing at age 22 vs age 32 at the same monthly SIP and 12% return until age 60? Because compounding grows exponentially in later years, the 10-year head start can produce roughly 3x the final corpus.`,
  },
  {
    id: 'startup-management',
    category: 'business-entrepreneurship',
    label: 'Startup Management',
    subtitle: 'MVP, Product-Market Fit, Unit Economics & Fundraising',
    notes: `STARTUP MANAGEMENT — LEAN EXECUTION, METRICS, SCALING & FUNDING

1. Lean Startup Methodology & MVP
Definition: A startup is a temporary human institution designed to search for a repeatable, scalable business model under conditions of extreme uncertainty.
- Build-Measure-Learn Feedback Loop: Rapidly turn hypotheses into experiments, measure real user behavior, and decide whether to Pivot (change strategy/segment/product) or Persevere.
- MVP (Minimum Viable Product): The simplest functional version of a product containing just enough core features to solve an early adopter's pain point and generate validated learning with minimal time and capital.
- Product-Market Fit (PMF): The stage where a product satisfies strong, organic market demand—evidenced by high user retention, word-of-mouth referrals, and customers who would be "very disappointed" if the product disappeared.

2. Startup Unit Economics & Burn Formulas
- Burn Rate: Monthly net cash spent = Monthly Operating Expenses - Monthly Cash Revenue (Net Burn).
- Cash Runway Formula: Runway (Months) = Current Cash Balance / Monthly Net Burn Rate.
- Unit Economics Health Ratio: LTV / CAC Ratio, where LTV (Customer Lifetime Value) = Average Revenue per User (ARPU) * Gross Margin % * Average Customer Lifespan (or ARPU * Gross Margin / Monthly Churn Rate).
- Healthy SaaS/Tech Benchmark: LTV : CAC >= 3 : 1, and CAC Payback Period ideally under 12 months.
- Churn Rate Formula: Monthly Churn (%) = (Customers Lost During Month / Customers at Start of Month) * 100.

3. Equity, Cap Tables & Fundraising Stages
- Typical Funding Progression: Bootstrapping -> Pre-Seed (Friends/Family/Angels/Incubators for MVP) -> Seed (PMF validation) -> Series A (scaling repeatable growth) -> Series B/C+ (market expansion).
- Pre-Money vs Post-Money Valuation: Post-Money Valuation = Pre-Money Valuation + New Investment Amount. Investor Equity % = New Investment / Post-Money Valuation.
- Founder Vesting (Standard 4-year vesting with 1-year cliff): Protects the startup by ensuring co-founders earn equity over time; if a co-founder leaves before 12 months, they walk away with 0% equity instead of becoming a "dead equity" holder.

4. Applications & What-if Scenarios
- Applications: High-growth SaaS, fintech, edtech, and marketplace startups scaling from campus prototype to national operations.
- What-if edge case: What happens if a startup scales paid marketing aggressively BEFORE achieving Product-Market Fit (while monthly churn is 25% and LTV < CAC)? It enters a "leaky bucket" burn trap—every newly acquired customer loses money and leaves quickly, accelerating cash depletion and shutting down the startup.`,
  },

  // =========================================================================
  // CATEGORY 3: CORE ENGINEERING (5 subjects)
  // =========================================================================
  {
    id: 'mathematics',
    category: 'core-engineering',
    label: 'Mathematics',
    subtitle: 'Linear Algebra, Calculus, Differential Equations & Probability',
    notes: `ENGINEERING MATHEMATICS — LINEAR ALGEBRA, CALCULUS, ODEs & PROBABILITY

1. Linear Algebra: Matrices, Rank & Eigenvalues
Definition: A matrix is a rectangular array of numbers representing linear transformations or systems of linear equations AX = B.
- Rank of a Matrix: The maximum number of linearly independent rows (or columns). A system AX = B is consistent (has at least one solution) if and only if Rank(A) = Rank([A|B]).
- Eigenvalues & Eigenvectors: For a square matrix A, a non-zero vector X is an eigenvector with eigenvalue lambda if A * X = lambda * X.
- Characteristic Equation formula: det(A - lambda * I) = 0.
- Key properties: Sum of eigenvalues equals the Trace of A (sum of diagonal entries); Product of eigenvalues equals det(A). Cayley-Hamilton Theorem states that every square matrix satisfies its own characteristic equation.

2. Differential Calculus & Taylor Series
- Partial Derivatives measure the rate of change of a multivariable function f(x, y) with respect to one variable while holding others constant.
- Gradient vector grad(f) points in the direction of steepest ascent of a scalar field; directional derivative is maximum along grad(f).
- Taylor Series Expansion about x = a: f(x) = f(a) + f'(a)(x - a) + f''(a)(x - a)^2 / 2! + ... (When a = 0, it is called the Maclaurin Series, e.g., e^x = 1 + x + x^2/2! + x^3/3! + ...).
- Necessary condition for local extremum at (x0, y0): f_x = 0 and f_y = 0 (stationary point), classified via the Hessian determinant D = f_xx * f_yy - (f_xy)^2.

3. Differential Equations & Laplace Transforms
- First-order Linear ODE: dy/dx + P(x)y = Q(x), solved using Integrating Factor IF = e^(integral P(x) dx).
- Laplace Transform Definition: L{f(t)} = F(s) = integral from 0 to infinity of e^(-st) f(t) dt. Converts linear differential equations in the time domain into simpler algebraic equations in the s-domain (crucial in control systems and circuit analysis).

4. Probability & What-if Edge Cases
- Bayes' Theorem formula: P(A|B) = [P(B|A) * P(A)] / P(B), updating prior probability P(A) after observing evidence B.
- Applications: Principal Component Analysis (PCA) using eigenvectors in ML, structural vibration analysis using eigenvalues, signal filtering via Laplace/Fourier transforms, and spam detection via Bayes' theorem.
- What-if edge case: What happens to a linear system AX = B (where A is an n x n square matrix) if det(A) = 0? Matrix A is singular (non-invertible), meaning A^(-1) does not exist—the system either has no solution (inconsistent) or infinitely many solutions, never a unique solution.`,
  },
  {
    id: 'physics',
    category: 'core-engineering',
    label: 'Engineering Physics',
    subtitle: 'Electromagnetism, Induction & Wave Optics',
    notes: `ENGINEERING PHYSICS — ELECTROMAGNETISM & WAVE OPTICS

1. Faraday's Laws of Electromagnetic Induction
Definition: Electromagnetic induction is the phenomenon of inducing an electromotive force (EMF) across an electrical conductor when it is exposed to a time-varying magnetic flux.
- First Law: Whenever the magnetic flux linked with a closed circuit changes, an EMF is induced in the circuit, lasting only as long as the change continues.
- Second Law: The magnitude of the induced EMF is directly proportional to the rate of change of magnetic flux linkage.
Formula: e = -N (dPhi_B / dt), where N is the number of turns and Phi_B = B * A * cos(theta) is the magnetic flux in Weber (Wb).

2. Lenz's Law & Conservation of Energy
Why the negative sign exists: Lenz's law states that the direction of the induced current always opposes the change in magnetic flux that produced it. If the induced current instead aided the flux change, kinetic energy and electrical energy would both grow without external work, violating the law of conservation of energy. Therefore, mechanical work must be done against the opposing magnetic force, which gets converted into electrical energy.

3. Eddy Currents
When a bulk metallic conductor moves in a non-uniform magnetic field or sits in a changing magnetic field, swirling loops of induced currents called eddy currents circulate inside the body of the metal.
- Undesirable effect: Causes I^2*R Joule heating losses in transformer cores. To minimize eddy current loss, cores are laminated into thin insulated steel sheets rather than made of a solid iron block.
- Applications: Electromagnetic braking in high-speed trains, induction furnaces for melting metals, and dead-beat damping in moving-coil galvanometers.

4. Optical Interference & Young's Double-Slit Experiment (YDSE)
Definition: Interference is the redistribution of light intensity due to the superposition of two coherent light waves having the same frequency and a constant phase difference.
- Constructive interference (bright fringe) occurs when path difference delta_x = n * lambda (n = 0, 1, 2...).
- Destructive interference (dark fringe) occurs when path difference delta_x = (2n - 1) * (lambda / 2).
- Fringe width formula: beta = (lambda * D) / d, where lambda is wavelength, D is screen distance, and d is slit separation.
- What happens if the entire YDSE apparatus is immersed in water (refractive index mu = 1.33)? Since wavelength in a medium decreases to lambda' = lambda / mu, the fringe width beta' = beta / mu shrinks, making the interference fringes move closer together. If one slit is closed, interference disappears and only a single-slit diffraction pattern remains.`,
  },
  {
    id: 'chemistry',
    category: 'core-engineering',
    label: 'Engineering Chemistry',
    subtitle: 'Electrochemistry, Nernst Equation & Corrosion',
    notes: `ENGINEERING CHEMISTRY — ELECTROCHEMISTRY & THERMODYNAMICS

1. Galvanic Cell & Electrode Potential
Definition: A galvanic (voltaic) cell is an electrochemical device that converts chemical energy from a spontaneous redox reaction directly into electrical energy.
- Anode: The electrode where oxidation (loss of electrons) occurs; it carries a negative charge in a galvanic cell (e.g., Zinc rod in ZnSO4).
- Cathode: The electrode where reduction (gain of electrons) occurs; it carries a positive charge (e.g., Copper rod in CuSO4).
- Role of the Salt Bridge: A U-shaped tube filled with an inert electrolyte like KCl or KNO3 in agar-agar gel. It completes the internal electrical circuit by allowing ion migration and maintains electrical neutrality in both half-cells by preventing liquid junction potential buildup. Without a salt bridge, excess positive ions accumulate in the anode half-cell and excess negative ions in the cathode half-cell, immediately stopping electron flow and dropping cell EMF to zero.

2. Nernst Equation
The Nernst equation relates the non-standard electrode or cell potential to standard electrode potential, temperature, and ion concentrations.
Formula at 298 K (25°C):
E_cell = E°_cell - (0.0591 / n) * log10(Q)
where E°_cell = E°_cathode - E°_anode, n is the number of moles of electrons transferred in the balanced redox reaction, and Q is the reaction quotient ([Products] / [Reactants]).
Relation to Gibbs Free Energy: Delta_G = -n * F * E_cell, where F = 96,485 C/mol is Faraday's constant. A reaction is spontaneous only when E_cell > 0 (meaning Delta_G < 0).

3. Corrosion & Electrochemical Rusting of Iron
Definition: Corrosion is the gradual deterioration of a metal through unwanted chemical or electrochemical reaction with its environment.
How wet rusting happens: In the presence of moisture and dissolved oxygen, microscopic anodic and cathodic areas form on iron. At the anode, iron oxidizes to Fe^2+ ions; electrons travel through the metal to the cathode where oxygen reduces in water to OH^- ions, ultimately forming hydrated ferric oxide (Fe2O3 · xH2O, rust).

4. Applications — Cathodic Protection
- Sacrificial Anodic Protection: A more electrochemically active (more negative standard reduction potential) metal such as Magnesium (Mg) or Zinc (Zn) is electrically connected to an underground steel pipeline or ship hull. The sacrificial anode corrodes preferentially while protecting the iron structure as the cathode.
- What if a less reactive metal like Copper were bolted to an iron pipe instead of Zinc? Because iron is more reactive than copper, iron would become the anode and corrode significantly faster (galvanic corrosion).`,
  },
  {
    id: 'electrical',
    category: 'core-engineering',
    label: 'Basic Electrical Engineering',
    subtitle: 'Transformers, EMF Equations & AC Circuits',
    notes: `BASIC ELECTRICAL ENGINEERING — SINGLE-PHASE TRANSFORMERS & AC CIRCUITS

1. Single-Phase Transformer Working Principle
Definition: A transformer is a static electromagnetic device that transfers electrical power from one alternating current (AC) circuit to another at the same frequency, typically stepping voltage up or down through mutual induction.
How it works: When an alternating voltage V1 is applied to the primary winding (N1 turns), an alternating magnetizing current flows and sets up an alternating magnetic flux Phi in the laminated silicon-steel core. This alternating flux links with the secondary winding (N2 turns) and induces an EMF E2 by Faraday's law of mutual induction.

2. EMF Equation & Transformation Ratio
- RMS induced EMF in primary: E1 = 4.44 * f * N1 * Phi_m
- RMS induced EMF in secondary: E2 = 4.44 * f * N2 * Phi_m
Here, f is supply frequency in Hz and Phi_m is maximum core flux in Weber.
- Voltage Transformation Ratio: K = E2 / E1 = N2 / N1 = I1 / I2 (for an ideal transformer, input apparent power V1*I1 equals output apparent power V2*I2).

3. Why a Transformer Never Works on DC Supply
If a direct current (DC) voltage is connected across the primary winding, the magnetic flux produced is constant (dPhi / dt = 0). Because there is no rate of change of flux, zero EMF is induced in the secondary winding. Worse, there is no opposing self-induced back EMF (E1 = 0) in the primary, and since primary winding resistance R1 is very small, a dangerously high DC current (I = V_dc / R1) flows and burns out the primary winding insulation.

4. Transformer Losses & Efficiency
- Core (Iron) Losses: Constant at all loads; consists of Hysteresis loss (reduced by using silicon steel) and Eddy current loss (reduced by laminating the core into thin sheets).
- Copper Losses: Variable load losses equal to I1^2*R1 + I2^2*R2 in the windings.
- Maximum Efficiency Condition: A transformer achieves maximum efficiency when variable copper loss equals constant core loss (P_cu = P_iron).

5. Power Factor & Real-World Applications
- Power factor is cos(phi) = Real Power (P) / Apparent Power (S) = R / Z in an AC circuit. Low lagging power factor increases line current for the same real power, raising I^2*R transmission losses.
- Applications: Step-up transformers at power generating stations raise transmission voltage (e.g., to 132 kV or 400 kV) to reduce line current and copper losses over long distances; step-down distribution transformers lower voltage to 230 V for safe household use.`,
  },
  {
    id: 'electronics',
    category: 'core-engineering',
    label: 'Electronics Engineering',
    subtitle: 'Diodes, BJTs, Op-Amps & Digital Logic Gates',
    notes: `ELECTRONICS ENGINEERING — SEMICONDUCTORS, BJT, OP-AMPS & DIGITAL LOGIC

1. P-N Junction Diode & Rectifiers
Definition: A P-N junction diode is a two-terminal semiconductor device formed by joining P-type (majority holes) and N-type (majority electrons) silicon, creating a depletion region with a built-in barrier potential (~0.7 V for Silicon, ~0.3 V for Germanium).
- Forward Bias (P to +, N to -): Narrows the depletion region and conducts current sharply once applied voltage exceeds the 0.7 V threshold.
- Reverse Bias (P to -, N to +): Widens the depletion region and blocks current except tiny reverse saturation current until breakdown.
- Zener Diode: Heavily doped diode operated in reverse breakdown region to maintain a constant output voltage (voltage regulation).
- Rectifiers convert AC to pulsating DC: Half-Wave Rectifier uses 1 diode (max efficiency 40.6%, ripple factor 1.21); Full-Wave Bridge Rectifier uses 4 diodes (max efficiency 81.2%, ripple factor 0.48), smoothed using capacitor filters.

2. Bipolar Junction Transistor (BJT)
- Three terminals: Emitter (heavily doped), Base (very thin and lightly doped), Collector (moderately doped, largest area for heat dissipation).
- Operating Regions: Cutoff (both junctions reverse-biased -> OFF switch), Saturation (both junctions forward-biased -> ON switch), Active Region (Emitter-Base forward-biased, Collector-Base reverse-biased -> Linear Amplifier).
- Current Gain Formulas:
  I_E = I_B + I_C
  Common-Emitter DC current gain: beta = I_C / I_B
  Common-Base DC current gain: alpha = I_C / I_E, related by beta = alpha / (1 - alpha).

3. Operational Amplifiers (Op-Amp) & Digital Logic
- Ideal Op-Amp characteristics: Infinite open-loop voltage gain, infinite input impedance (zero input current), zero output impedance, infinite bandwidth, and infinite CMRR.
- Closed-loop Gain Formulas (with negative feedback):
  Inverting Amplifier: A_v = -R_f / R_in
  Non-Inverting Amplifier: A_v = 1 + (R_f / R_in)
- Universal Logic Gates: NAND and NOR gates can independently implement any Boolean logic function (AND, OR, NOT, XOR). De Morgan's Laws: (A + B)' = A' · B' and (A · B)' = A' + B'.

4. Applications & What-if Scenarios
- Applications: Smartphone DC power adapters (bridge rectifier + voltage regulator), audio amplifiers (BJT/Op-Amp active circuits), microcontrollers and ALU processors (CMOS logic gates).
- What-if edge case: What happens if a P-N junction diode is forward-biased directly across a 5 V supply WITHOUT a series current-limiting resistor? Once voltage exceeds 0.7 V, diode current grows exponentially and excessive I*V power dissipation permanently burns out the junction. What if an Op-Amp is used without feedback (open loop)? Even a microvolt difference between inputs drives the output immediately to positive or negative supply saturation (acting as a Comparator rather than a linear amplifier).`,
  },
];
