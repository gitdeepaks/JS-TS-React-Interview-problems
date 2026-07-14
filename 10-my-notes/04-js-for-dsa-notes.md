# 🧰 JS for DSA — Daily Revision Notes

> **Roz revise karne ke liye bana hai.** Ek din mein poora mat padho — roz 1-2 section, 15-20 min.
> Format: **💻 Method → ⏱️ Complexity → 🎯 DSA mein kahan lagta hai**
>
> ⚠️ Sabse important sections: **#8 (JS Gotchas)** aur **#10-11 (Decoding Protocol + Pattern Table)** — ye roz padho.

---

# 1️⃣ ARRAYS — DSA ka 60% yahi hai

## Creation
```js
const arr = [1, 2, 3];
const zeros = new Array(5).fill(0);              // [0,0,0,0,0]
const range = Array.from({ length: 5 }, (_, i) => i);   // [0,1,2,3,4]

// 2D array (grid problems) — YE WALA TARIKA hi use karo:
const grid = Array.from({ length: rows }, () => new Array(cols).fill(0));

// ❌ KABHI MAT KARNA: new Array(3).fill([])  → teeno SAME array hain (reference!)
```

## Core methods + complexity (ye table roz dekho)
| Method         | Kya karta                   | ⏱️          | DSA use                            |
| -------------- | --------------------------- | ---------- | ---------------------------------- |
| `push(x)`      | end mein add                | O(1)       | stack ka push                      |
| `pop()`        | end se nikalo               | O(1)       | stack ka pop                       |
| `shift()`      | start se nikalo             | **O(n)** ⚠️ | queue (slow! index pointer better) |
| `unshift(x)`   | start mein add              | **O(n)** ⚠️ | loops mein avoid                   |
| `arr[i]`       | access                      | O(1)       | —                                  |
| `includes(x)`  | hai ya nahi                 | O(n)       | bada array ho to Set use karo      |
| `indexOf(x)`   | position                    | O(n)       | —                                  |
| `slice(a, b)`  | copy [a, b) — original SAFE | O(n)       | subarray nikalna                   |
| `splice(i, n)` | original MUTATE karta hai   | O(n)       | delete/insert at index             |
| `[...a, ...b]` | jodna                       | O(n)       | merge                              |
| `reverse()`    | ulta (MUTATES)              | O(n)       | —                                  |
| `join("")`     | string banao                | O(n)       | char array → string                |

## slice vs splice (confusion ka baap)
```js
const a = [1, 2, 3, 4, 5];
a.slice(1, 3);    // [2, 3] — COPY deta hai, a same rehta hai
a.splice(1, 2);   // [2, 3] — NIKAL deta hai, a = [1, 4, 5] ho gaya ⚠️
// Trick: spLICE = LICE = kaat ke nikalna (mutate)
```

## sort() — JS ka SABSE BADA TRAP 🚨
```js
[10, 9, 100].sort();                  // ❌ [10, 100, 9] — default STRING compare!
[10, 9, 100].sort((a, b) => a - b);   // ✅ ascending
[10, 9, 100].sort((a, b) => b - a);   // ✅ descending

people.sort((a, b) => a.age - b.age);        // objects
words.sort((a, b) => a.localeCompare(b));    // strings properly

// ⏱️ sort = O(n log n)
```

## Loops — kaunsa kab
```js
for (let i = 0; i < arr.length; i++) {}   // ✅ index chahiye / break karna hai
for (const x of arr) {}                    // ✅ sirf values, clean
arr.forEach(x => {})                       // ⚠️ BREAK NAHI hota! DSA mein avoid

for (const [i, x] of arr.entries()) {}     // index + value dono
```

## map / filter / reduce / every / some
```js
arr.map(x => x * 2);
arr.filter(x => x > 0);
arr.reduce((sum, x) => sum + x, 0);
Math.max(...arr);                  // ⚠️ bahut bade array pe spread fail — tab reduce
arr.every(x => x > 0);             // SAB pass? → boolean
arr.some(x => x > 0);              // KOI EK pass? → boolean
```

## Swap + copy (roz lagega)
```js
[arr[i], arr[j]] = [arr[j], arr[i]];       // swap one-liner

const copy = [...arr];                     // shallow copy
const copy2D = grid.map(row => [...row]);  // 2D copy ([...grid] kaafi NAHI!)
```

---

# 2️⃣ STRINGS

## 🚨 Rule #1: Strings IMMUTABLE hain
```js
let s = "hello";
s[0] = "H";           // ❌ Kuch nahi hota — silently fail, error bhi nahi
s = "H" + s.slice(1); // ✅ Naya string banana padta hai
```

## Core methods
```js
s.length
s[i]                              // char access
s.charCodeAt(i)                   // 🔑 'a'=97, 'z'=122, 'A'=65
String.fromCharCode(97)           // 'a' — ulta
s.slice(a, b)                     // substring [a, b)
s.split("")                       // string → char array
arr.join("")                      // char array → string
s.toLowerCase() / s.toUpperCase()
s.includes() / s.startsWith() / s.endsWith()
s.indexOf("a")                    // -1 agar nahi mila
s.repeat(3)
s.trim()
s.replaceAll("a", "b")
```

## DSA ke 4 string idioms (ratta level)
```js
// 1. Reverse
const rev = s.split("").reverse().join("");

// 2. Palindrome — two pointers
function isPalindrome(s) {
  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return false;
    l++; r--;
  }
  return true;
}

// 3. Frequency count — YE IDIOM muscle memory bana lo:
const freq = {};
for (const ch of s) freq[ch] = (freq[ch] || 0) + 1;

// 4. char → 0-25 index (a-z problems)
const idx = ch.charCodeAt(0) - 97;        // 'a'→0 ... 'z'→25
const count = new Array(26).fill(0);
for (const ch of s) count[ch.charCodeAt(0) - 97]++;
```

## String building in loop
```js
const parts = [];
for (...) parts.push(piece);
const result = parts.join("");      // clean + fast
```

---

# 3️⃣ OBJECTS (as HashMap)

```js
const map = {};
map["key"] = value;
"key" in map                      // exists check ✅
delete map["key"];

Object.keys(map)                  // keys array
Object.values(map)                // values array
Object.entries(map)               // [[k, v], ...]

for (const [key, value] of Object.entries(map)) {}
```

## 🚨 Object ka TRAP: keys hamesha STRING ban jaati hain
```js
const obj = {};
obj[1] = "a";
obj["1"];          // "a" — SAME key! number string ban gaya
obj[{x: 1}] = "b"; // key = "[object Object]" 😱 saare objects EK hi key

// 👉 number/object keys chahiye? → MAP use karo (Section 4)
```

## Counting pattern (DSA ka sabse common idiom)
```js
const count = {};
for (const x of arr) count[x] = (count[x] || 0) + 1;

// Max frequency wala:
let maxKey, maxCount = 0;
for (const [k, c] of Object.entries(count)) {
  if (c > maxCount) { maxCount = c; maxKey = k; }
}
```

---

# 4️⃣ MAP — Object ka bada bhai

## Map kab > Object:
- Keys **number, object, kuch bhi** ho sakti hain (string conversion nahi)
- `.size` direct milta hai
- Insertion order guaranteed
- Baar-baar add/delete pe faster

```js
const map = new Map();
map.set(key, value);              // chaining bhi: map.set(a,1).set(b,2)
map.get(key);                     // value ya undefined
map.has(key);                     // true/false
map.delete(key);
map.size;                         // ⚠️ .length NAHI, .size
map.clear();

// Iterate:
for (const [key, value] of map) {}
for (const key of map.keys()) {}
for (const value of map.values()) {}

// Convert:
[...map.keys()]                   // keys ka array
[...map.entries()]                // [[k,v], ...]
Object.fromEntries(map)           // Map → object
new Map(Object.entries(obj))      // object → Map
```

## DSA idioms with Map
```js
// 1. Frequency counter (Map version)
const freq = new Map();
for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);

// 2. Two Sum pattern — "complement dhundo" 🔥
function twoSum(nums, target) {
  const seen = new Map();                    // value → index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
// 🔑 Ye pattern 20+ problems mein lagta hai: "kya maine X pehle dekha hai?"

// 3. Group by key (anagram grouping type)
const groups = new Map();
for (const word of words) {
  const key = word.split("").sort().join("");      // sorted = anagram ka ID
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(word);
}
```

---

# 5️⃣ SET — "Unique" aur "dekha hai kya?" ka hathiyaar

```js
const set = new Set([1, 2, 2, 3]);   // {1, 2, 3} — duplicates gaye
set.add(x);
set.has(x);                          // 🔑 O(1) — array.includes O(n) se 100x better
set.delete(x);
set.size;

[...set]                             // Set → array
```

## DSA idioms with Set
```js
// 1. Dedupe — one liner
const unique = [...new Set(arr)];

// 2. "Duplicate hai kya?" — classic
function hasDuplicate(arr) {
  return new Set(arr).size !== arr.length;
}

// 3. Seen pattern (visited tracking — graphs, cycles)
const seen = new Set();
for (const x of arr) {
  if (seen.has(x)) return true;      // mil gaya duplicate/cycle
  seen.add(x);
}

// 4. Intersection / Union / Difference
const A = new Set([1,2,3]), B = new Set([2,3,4]);
const union = new Set([...A, ...B]);                    // {1,2,3,4}
const inter = [...A].filter(x => B.has(x));             // [2,3]
const diff  = [...A].filter(x => !B.has(x));            // [1]

// 5. 2D visited (grid problems) — coordinates ko string banao
const visited = new Set();
visited.add(`${row},${col}`);          // 🔑 [row,col] array key NAHI chalti, string chalti hai
visited.has(`${row},${col}`);
```

---

# 6️⃣ NUMBERS & MATH

```js
Math.floor(7 / 2);                 // 3 — 🔑 JS mein integer division NAHI hota, floor lagao
Math.ceil(7 / 2);                  // 4
Math.round(2.5);                   // 3
Math.abs(-5);                      // 5
Math.max(a, b) / Math.min(a, b);
Math.sqrt(16);                     // 4
2 ** 10;                           // 1024 (power)
Math.floor(Math.random() * n);     // 0 to n-1 random

Infinity / -Infinity               // 🔑 min/max dhundne ke initial values:
let min = Infinity, max = -Infinity;

Number.MAX_SAFE_INTEGER            // ~9 × 10^15 — isse bade pe BigInt
parseInt("42px");                  // 42
Number("42");                      // 42 (strict — "42px" pe NaN)
(123).toString(2);                 // "1111011" — binary
parseInt("1111011", 2);            // 123 — binary → decimal
```

## 🚨 Modulo TRAP — negative numbers
```js
-5 % 3;                            // ❌ -2 (JS negative deta hai, math mein 1 hota)
((-5 % 3) + 3) % 3;                // ✅ 1 — circular array problems mein YE use karo
```

## Digits nikalna
```js
// Method 1: Math
while (n > 0) {
  const digit = n % 10;            // last digit
  n = Math.floor(n / 10);          // last digit hatao
}
// Method 2: String
const digits = String(n).split("").map(Number);
```

---

# 7️⃣ TS for DSA (bas itna chahiye)

```ts
function twoSum(nums: number[], target: number): number[] {}

const map = new Map<number, number>();
const set = new Set<string>();
const grid: number[][] = [];
const result: string | null = null;

// Tuple return:
function minMax(arr: number[]): [number, number] {
  return [Math.min(...arr), Math.max(...arr)];
}
```
> DSA mein TS ka role bas itna hai — fancy types ki zaroorat NAHI. LeetCode pe JS select karke bhi kar sakte ho.

---

# 8️⃣ JS GOTCHAS — Jo silently WA (Wrong Answer) dete hain 🚨

```js
// 1. sort() default = string compare        [PEHLE bhi bola, PHIR bolunga]
[1, 10, 2].sort()                  // [1, 10, 2] ❌ → comparator HAMESHA do

// 2. Array copy nahi, REFERENCE hai
const b = a;                       // b aur a SAME array — ek badla, dono badle
const b = [...a];                  // ✅ copy

// 3. Arrays compare nahi hote == se
[1,2] === [1,2]                    // false! reference compare hota hai
a.join() === b.join()              // ✅ quick hack (ya loop se compare)

// 4. NaN kabhi equal nahi hota
NaN === NaN                        // false 😱
Number.isNaN(x)                    // ✅ ye use karo

// 5. Falsy trap — 0 bhi falsy hai!
if (map[key]) {...}                // ❌ value 0 ho to bhi skip ho jayega
if (key in map) {...}              // ✅ existence check alag karo
if (map.has(key)) {...}            // ✅ Map mein

// 6. const array MUTATE ho sakta hai
const arr = [1, 2];
arr.push(3);                       // ✅ chalega — const sirf reassignment rokta hai

// 7. Integer division
5 / 2                              // 2.5 — JS mein auto-floor NAHI
Math.floor(5 / 2)                  // ✅ 2 — binary search ka mid YAHI se

// 8. Number precision
0.1 + 0.2 === 0.3                  // false! floating point
// DSA mein floats avoid karo, integers mein kaam karo

// 9. typeof null
typeof null                        // "object" 😅 — null check: x === null
```

---

# 9️⃣ Core Pattern Skeletons (5 patterns = 100+ problems)

## Two Pointers
```js
let l = 0, r = arr.length - 1;
while (l < r) {
  // compare arr[l], arr[r] → l++ ya r-- ya dono
}
// 🎯 Sorted array pair-sum, palindrome, reverse, container water
```

## Sliding Window
```js
let l = 0, best = 0;
for (let r = 0; r < arr.length; r++) {
  // window mein arr[r] ADD karo
  while (/* window invalid */) {
    // window se arr[l] REMOVE karo
    l++;
  }
  best = Math.max(best, r - l + 1);
}
// 🎯 Longest substring without repeat, max sum subarray of size k, min window
```

## Frequency Counter
```js
const freq = new Map();
for (const x of arr) freq.set(x, (freq.get(x) || 0) + 1);
// 🎯 Anagrams, majority element, top-k frequent, first unique
```

## Binary Search
```js
let l = 0, r = arr.length - 1;
while (l <= r) {
  const mid = Math.floor((l + r) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) l = mid + 1;
  else r = mid - 1;
}
return -1;
// 🎯 Sorted array search, rotated array, "minimum X such that..." answers
```

## Prefix Sum
```js
const prefix = [0];
for (const x of arr) prefix.push(prefix[prefix.length - 1] + x);
// sum of arr[i..j] = prefix[j+1] - prefix[i] — O(1) mein!
// 🎯 Range sum, subarray sum equals k (+ Map combo)
```

---

# 🔟 QUESTION DECODING PROTOCOL — "Question samajh nahi aata" ka ilaaj

> Ye tumhara Blocker #1 hai. Ab se HAR question pe ye 4 steps — likhit mein, dimaag mein nahi.
> ADHD brain ko likha hua structure chahiye, floating thoughts nahi.

## STEP 1 — I/O likho (2 min)
```
INPUT:  kya mila? (array? string? number? constraints kya hain — n kitna bada?)
OUTPUT: kya chahiye? (number? array? boolean? index ya value?)
```
> 50% confusion yahi khatam ho jata hai. Question ka English bhool jao — sirf I/O pakdo.

## STEP 2 — Apna chhota example banao (2 min)
Question ka example COPY mat karo — **KHUD ka 4-5 element ka example banao** aur haath se solve karo.
```
Mera example: [3, 1, 4, 2], target = 5
Haath se: 3+2=5 ✓ → answer [0, 3]
```
> Agar haath se solve nahi kar pa rahe = question abhi bhi samajh nahi aaya. Wapas Step 1.
> Haath se ho gaya = ab bas wahi steps code mein likhne hain!

## STEP 3 — Brute force BOLO (1 min)
"Sabse bewakoof tarika kya hai?" — usually nested loops. Use bolo/likho, bhale code na karo.
> Brute force = baseline. Ab sawal sirf ye hai: "isko fast kaise karu?" — aur uska jawab Step 4 mein.

## STEP 4 — Pattern Table se match karo (niche Section 11)
Question ke TRIGGER WORDS dhundo → table mein dekho → pattern mila → uska skeleton (Section 9) lagao.

---

# 1️⃣1️⃣ PATTERN TRIGGER TABLE — "Kya karna hai?" ka ilaaj 🎯

> Ye tumhara Blocker #2 ka direct ilaaj hai. Question ke words hi bata dete hain pattern kya hai.
> **Roz ye table padho. 2 hafte mein dimaag automatic match karne lagega.**

| Question mein YE words dikhe...                                      | ...to YE pattern lagao          |
| -------------------------------------------------------------------- | ------------------------------- |
| "sorted array" + pair/target                                         | Two Pointers ya Binary Search   |
| "longest/shortest **substring/subarray**" + condition                | Sliding Window                  |
| "kya X pehle aaya hai" / duplicate / pair sum                        | HashMap/Set (seen pattern)      |
| "anagram" / frequency / "appears k times"                            | Frequency Counter (Map)         |
| "top K" / "kth largest/smallest"                                     | Sort (ya Heap concept)          |
| "range sum" / "subarray sum equals k"                                | Prefix Sum (+ Map)              |
| "parentheses" / "valid brackets" / "nearest greater"                 | Stack                           |
| "matching pairs ulta order mein" / undo / backtrack                  | Stack                           |
| "first/last position in sorted" / "minimum X jo condition pass kare" | Binary Search                   |
| "linked list cycle" / "middle of list"                               | Fast & Slow Pointers            |
| "merge sorted" lists/arrays                                          | Two Pointers (merge pattern)    |
| "tree" + level by level                                              | BFS (Queue)                     |
| "tree" + path/depth/sum                                              | DFS (Recursion)                 |
| "grid" + islands/regions/connected                                   | DFS/BFS on grid                 |
| "saare combinations/permutations/subsets"                            | Backtracking                    |
| "minimum steps/shortest path" (unweighted)                           | BFS                             |
| "kitne tarike" / "min/max cost" + choices                            | DP (pehle recursion, phir memo) |
| "overlapping intervals" / meetings                                   | Sort by start + merge           |
| "next greater element"                                               | Monotonic Stack                 |
| "string ko reverse/rearrange in-place type"                          | Two Pointers                    |

## Pattern pakadne ki practice (sabse powerful exercise):
> Roz 5 LeetCode questions ke SIRF TITLES + descriptions padho — **solve mat karo** — bas bolo "ye kaunsa pattern hai" aur table se verify karo. 10 min ka kaam, pattern recognition 5x speed se badhega. Ye exercise tumhare blocker #2 ko seedha target karti hai.

---

# 1️⃣2️⃣ Retention System v2 — (Mera system + Akshay Saini ke rules merged)

## Pichli baar kya galat hua (honest diagnosis):
Video dekha → samajh aaya → checkmark → agla video. 4-5 questions/day pressure mein.
**Samajhna ≠ Solve kar paana. Retention solve karne se aati hai, dekhne se nahi.**

## 📓 Rule 0 — PHYSICAL NOTEBOOK (digital notes BAN)
- DSA ke liye naya notebook + pen. Digital notes bilkul nahi.
- Haath se likhna dimaag mein 2x better chipakta hai + notebook mein notifications nahi aate (ADHD win).
- Purani adhoori digital notes ko side karo — fresh start.

## 🎬 Video dekhne ka tarika (Namaste DSA ke liye):
```
1. Har 5-10 min mein PAUSE — jab bhi logic ya problem aaye
2. Notebook pe SCRIBBLE — logic ko dry-run karo, tree/diagram banao
   (recursion/DP mein ye non-negotiable hai)
3. Video khatam → TAB BAND KARO
4. Ab bina kisi help ke editor mein SCRATCH SE code likho
```
> TV series ki tarah binge karna = checkmark milega, skill nahi.

## 🥊 Problem-First + Struggle Rule:
```
1. Video se PEHLE problem khud try karo — MINIMUM 20-30 min struggle
   (5 min mein haar maan ke solution dekhna = pichli wali galti)
2. Atak gaye? Forceful direction change: "Kya ye HashMap se hoga? Stack se? Sort karke?"
3. Phir bhi nahi? → Video dekho → tab band → khud se FIR likho
4. Har choice pe "WHY" poochho: "Yahan array kyu, linked list kyu nahi?"
```

## ⏳ Spaced Repetition — Day 0/2/5/10 (Akshay schedule):
```
Day 0  → Learning day: video + notes + khud code run kiya
Day 2  → Bina video, bina purana code dekhe — FIR solve karo (struggle hoga, wahi point hai)
Day 5  → Day 2 mein bahut struggle hua tha? → aaj fir solve karo
          Day 2 smooth tha? → SKIP, seedha Day 10
Day 10 → Final seal — ab ye problem 10-min ka kaam hogi
```
Tracking: notebook mein problem ke saamne dates + ✅/❌. App-shapp nahi.

## 📝 Revision Sheet — 4 columns (notebook ke piche):
```
1. PATTERN     → kaunsa core pattern laga (Sliding Window, Two Pointers...)
2. COMPLEXITY  → Time + Space (O(n), O(log n)...)
3. MERI GALTI  → boundary condition? off-by-one? sort bhool gaya? 🔑 SABSE IMPORTANT column
4. KEY IDEA    → 1 line ka logic jisne solve karaya
```
> 3 mahine baad ye sheet = tumhara personal DSA book. Contest se pehle SIRF ye padhna.
> "MERI GALTI" column hi wo cheez hai jo galtiyan repeat hone se rokegi — pichli baar yahi missing tha.

## 🚩 Red Flags (dikhe to USI DIN rukna):
1. "Aaj 3-4 questions kar leta hu" wala urge → yahi purana bhoot hai
2. Video dekh ke checkmark, khud solve kiye bina
3. Day 2/5/10 revisions lagatar skip
4. "Main peeche hu, speed badhao" wali feeling → ye anxiety hai, plan nahi
> Koi bhi flag dikhe → kuch naya mat karo, Claude ko batao, 5 min mein recalibrate.

## 🧊 Bad Day Rule:
Energy zero? Question skip karo guilt-free — sirf 10 min pattern-spotting kar lo
(5 LeetCode titles padho, pattern guess karo, table se verify). Chain nahi tooti. Kal fresh.

---

# 1️⃣3️⃣ 3-Month DSA Master Plan v2 (Volume: phased scaling)

> **Core principle:** Akshay ka rigour + sustainable pace. 1 naya/day se shuru,
> kyunki Day 2/5/10 revisions ke saath tum roz actually 3-4 problems touch karoge.
> 90 din mein ~130-150 unique questions + 250+ total touches — bina anxiety spiral ke.

## 🗓️ Phase 0 — Kal (Day 1 se pehle):
- [ ] Physical notebook + pen kharido
- [ ] Namaste DSA ke 22 modules mein se WEAK MODULES ki list banao (jahan pichli baar atke — Recursion? DP?)
- [ ] Expectation set: ye 3-month grind hai. 1-month shortcut exist nahi karta.

## Phase 1 — Day 1-17 (machine coding ke SAATH chal raha hai):
- **1 naya question/day** + due revisions (Day 2/5/10)
- Roz ~60-75 min DSA: notes 15 min + naya question 25-30 min + revisions + sheet entry
- Topics: Arrays → Strings → Two Pointers → Sliding Window → HashMap/Set
- Roz 10 min pattern-spotting (5 titles)

## ✅ Day 18 CHECKPOINT (machine coding khatam — bada decision):
```
17 din mein koi red flag NAHI dikha?  → 2 naye questions/day pe scale karo
Red flags dikhe the?                  → 1/day hi continue, koi sharam nahi
```

## Phase 2 — Day 18-60 (DSA primary, 2-3 hrs slot free):
- 2 naye/day (ya 1, checkpoint ke hisaab se) + revisions
- Topics: Binary Search → Stack/Queue → Linked List → Trees (DFS/BFS) → Heap concept
- **Week 6: PEHLA LeetCode contest** — rank bhool jao, sirf Q1-Q2 target, baaki guilt-free skip
- Contest ke agle din: upsolve (jo nahi hua wo seekhna) — yahi asli growth hai
- Week 8: Contest #2

## Phase 3 — Day 61-90 (Advanced + BLIND practice):
- Topics: Recursion/Backtracking → Graphs → DP (1D, phir 2D basics)
- **Blind Random Practice (Akshay method):**
  - LeetCode 'Random' button — topic pata nahi hoga, wahi asli test hai
  - 45-min timer har question pe — interview pressure simulation
  - Lost & Return: ek direction mein kho gaye? → zero pe wapas aao, dusri direction socho
- Weekly contest ab permanent habit
- Last week: poori 4-column revision sheet ka marathon — yahi tumhara final revision hai

## Roz ka format (Phase 1):
```
🌅 15 min — Ye notes ka 1 section + Pattern Table (Section 11)
🌅 30 min — 1 naya question (20-30 min struggle rule + Problem-First)
🌅 15-20 min — Due revisions (Day 2/5/10 wale)
🌙 10 min — Sheet entry (4 columns) + pattern-spotting (5 titles)
```

## 📅 Sunday Check-in (har hafta, Claude ke saath):
2-min message: kitne solve hue / kaunsa pattern atka / koi red flag? Bas itna.

---

*Pichli baar content ki kami nahi thi, system ki thi. Ab system hai — tumhara + Akshay ka, merged. Roz ka chhota kaam, 90 din. Chal padega.* 🐢🔥