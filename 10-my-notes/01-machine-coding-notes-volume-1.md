# 🎯 Machine Coding Master Notes — JS + React + Custom Hooks

> **Kaise use karein (ADHD-friendly):** Ek baar mein sirf EK section padho. Har section ka pattern same hai:
> **🧠 Concept (2 min) → 💻 Code → 🎤 Interview mein kya bolna hai → ⚡ Quick Recall**
>
> Har code khud type karke chalao. Padhna ≠ Yaad rehna. **Type karna = Yaad rehna.**

---

# 📦 PART 1 — JavaScript Core (Machine Coding ka foundation)

---

## 1️⃣ Closures — Sabse Important Concept

### 🧠 Concept (1 line mein)
> Function apne **birth place ke variables** ko yaad rakhta hai, chahe wo kahin bhi call ho.

```js
function outer() {
  let count = 0;            // ye variable "band" ho gaya closure mein
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
counter(); // 1
counter(); // 2  ← count zinda hai! outer() khatam hone ke baad bhi
```

### 💻 Top 3 Closure Questions (ratta nahi, pattern samjho)

**Q1. `once()` — function sirf ek baar chale**
```js
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once(() => console.log("Init!"));
init(); // "Init!"
init(); // kuch nahi — result cached
```

**Q2. `memoize()` — expensive function ka result cache karo**
```js
function memoize(fn) {
  const cache = {};
  return function (...args) {
    const key = JSON.stringify(args);
    if (!(key in cache)) {
      cache[key] = fn.apply(this, args);
    }
    return cache[key];
  };
}

const slowSquare = (n) => { /* heavy kaam */ return n * n; };
const fastSquare = memoize(slowSquare);
fastSquare(5); // calculate hua
fastSquare(5); // cache se aaya ⚡
```

**Q3. Classic Loop Trap (var vs let)**
```js
// ❌ var — sab 3,3,3 print karega
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// ✅ let — 0,1,2 (har iteration ka apna `i` — block scope)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// ✅ var ke saath fix — IIFE se closure banao
for (var i = 0; i < 3; i++) {
  ((j) => setTimeout(() => console.log(j), 100))(i);
}
```

### ⚡ Quick Recall
- Closure = function + uska lexical scope
- `var` → function scope, `let` → block scope
- Counter, once, memoize, debounce — **sab closure hi hain**

---

## 2️⃣ `this` + call / apply / bind

### 🧠 Concept
> `this` decide hota hai **call karne ke time**, likhne ke time nahi. (Arrow function exception hai — wo parent ka `this` chura leta hai.)

| Kaise call hua               | `this` kya hai                  |
| ---------------------------- | ------------------------------- |
| `obj.fn()`                   | `obj`                           |
| `fn()` (akela)               | `undefined` (strict) / `window` |
| `new Fn()`                   | naya object                     |
| `fn.call(x)` / `fn.apply(x)` | `x`                             |
| Arrow function               | parent scope ka `this`          |

### 💻 Polyfills (interview favourite ❤️)

**call polyfill**
```js
Function.prototype.myCall = function (context, ...args) {
  context = context || globalThis;
  const key = Symbol();        // collision avoid karne ke liye
  context[key] = this;         // this = jo function call hua
  const result = context[key](...args);
  delete context[key];
  return result;
};
```

**apply polyfill** — same, bas args array mein:
```js
Function.prototype.myApply = function (context, args = []) {
  context = context || globalThis;
  const key = Symbol();
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};
```

**bind polyfill**
```js
Function.prototype.myBind = function (context, ...args1) {
  const fn = this;
  return function (...args2) {
    return fn.apply(context, [...args1, ...args2]);
  };
};
```

### 🎤 Interview mein bolo
> "call turant invoke karta hai args alag-alag leke, apply array leke, bind naya function return karta hai later use ke liye."

---

## 3️⃣ Debounce & Throttle — Machine Coding ka KING 👑

### 🧠 Ek line difference
- **Debounce** = "Ruk ja, user ka likhna **band hone ke baad** chalunga" → Search box
- **Throttle** = "Main har X ms mein **max ek baar** chalunga" → Scroll, resize

### 💻 Debounce (ye line-by-line yaad karo)
```js
function debounce(fn, delay) {
  let timerId;
  return function (...args) {
    clearTimeout(timerId);          // purana timer cancel
    timerId = setTimeout(() => {
      fn.apply(this, args);         // naya timer — delay ke baad call
    }, delay);
  };
}

// Use:
const handleSearch = debounce((query) => fetchResults(query), 500);
input.addEventListener("input", (e) => handleSearch(e.target.value));
```

### 💻 Throttle
```js
function throttle(fn, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

window.addEventListener("scroll", throttle(() => console.log("scroll!"), 1000));
```

### ⚡ Quick Recall
|                | Debounce                      | Throttle                       |
| -------------- | ----------------------------- | ------------------------------ |
| Kab chalta hai | Last event + delay            | Har interval mein ek baar      |
| Use case       | Search, resize end, autosave  | Scroll, mousemove, button spam |
| Internal       | `clearTimeout` + `setTimeout` | timestamp compare              |

---

## 4️⃣ Array Polyfills — map, filter, reduce

> Inka pattern SAME hai: loop chalao → callback call karo → result collect karo.

```js
// map — har item transform, same length
Array.prototype.myMap = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};

// filter — condition pass karne wale rakho
Array.prototype.myFilter = function (cb) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) result.push(this[i]);
  }
  return result;
};

// reduce — sab ko ek value mein nichod do
Array.prototype.myReduce = function (cb, initialValue) {
  let acc = initialValue;
  let start = 0;
  if (acc === undefined) {   // initialValue nahi diya → first element hi acc
    acc = this[0];
    start = 1;
  }
  for (let i = start; i < this.length; i++) {
    acc = cb(acc, this[i], i, this);
  }
  return acc;
};
```

### 💻 Bonus: Array flatten (bahut common)
```js
function flatten(arr, depth = 1) {
  return arr.reduce((acc, item) => {
    if (Array.isArray(item) && depth > 0) {
      acc.push(...flatten(item, depth - 1));
    } else {
      acc.push(item);
    }
    return acc;
  }, []);
}

flatten([1, [2, [3, [4]]]], Infinity); // [1,2,3,4]
```

---

## 5️⃣ Promises — Promise.all polyfill + Event Loop

### 💻 Promise.all polyfill (interview hot 🔥)
```js
function myPromiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) return resolve([]);

    promises.forEach((p, i) => {
      Promise.resolve(p)              // non-promise values ko bhi handle karo
        .then((value) => {
          results[i] = value;         // ORDER preserve — index pe rakho
          completed++;
          if (completed === promises.length) resolve(results);
        })
        .catch(reject);               // EK bhi fail → poora fail
    });
  });
}
```

**Key points jo interviewer sunna chahta hai:**
1. Order preserve hota hai (index se), completion order se nahi
2. Ek reject = poora reject (fail-fast)
3. `Promise.resolve(p)` wrap — kyunki array mein plain values bhi ho sakti hain

### 🧠 Event Loop — 10 second mental model
```
1. Sync code pehle (Call Stack)
2. Microtasks (Promise.then, queueMicrotask) — SAARE
3. Phir EK macrotask (setTimeout, setInterval)
4. Repeat from 2
```

```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
// Output: 1, 4, 3, 2  ← Promise (micro) setTimeout (macro) se pehle
```

---

## 6️⃣ Currying + Compose

```js
// Normal currying
const add = (a) => (b) => (c) => a + b + c;
add(1)(2)(3); // 6

// Generic curry (n arguments)
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn(...args);
    }
    return (...more) => curried(...args, ...more);
  };
}

const sum3 = curry((a, b, c) => a + b + c);
sum3(1)(2)(3);   // 6
sum3(1, 2)(3);   // 6 — dono chalega
```

**Infinite currying — `sum(1)(2)(3)...()`**
```js
function sum(a) {
  return function (b) {
    if (b === undefined) return a;   // empty call → answer do
    return sum(a + b);               // warna accumulate karte raho
  };
}
sum(1)(2)(3)(); // 6
```

**compose / pipe**
```js
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe    = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const double = (n) => n * 2;
const addOne = (n) => n + 1;
compose(double, addOne)(5); // double(addOne(5)) = 12
pipe(double, addOne)(5);    // addOne(double(5)) = 11
```

---

## 7️⃣ Deep Clone & Deep Equal

```js
// Deep clone (interview version — simple)
function deepClone(obj) {
  if (obj === null || typeof obj !== "object") return obj; // primitive
  if (Array.isArray(obj)) return obj.map(deepClone);
  const result = {};
  for (const key in obj) {
    if (Object.hasOwn(obj, key)) {
      result[key] = deepClone(obj[key]);
    }
  }
  return result;
}
// Production mein bolna: structuredClone(obj) built-in hai

// Deep equal
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null)
    return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => deepEqual(a[key], b[key]));
}
```

---

## 8️⃣ Event Delegation (Vanilla JS rounds ke liye)

### 🧠 Concept
> 100 buttons pe 100 listeners mat lagao. **Parent pe EK listener** lagao, `e.target` se pata karo kispe click hua.

```js
// ❌ Galat — har li pe listener
document.querySelectorAll("li").forEach(li =>
  li.addEventListener("click", handle)
);

// ✅ Sahi — parent pe ek hi listener
document.querySelector("ul").addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (li) {
    console.log("Clicked:", li.dataset.id);
  }
});
```

**Fayda:** Memory kam + dynamically add hue naye items pe bhi automatically kaam karta hai.

---

### ✅ PART 1 CHECKLIST — Khud se poochho:
- [ ] Debounce bina dekhe likh sakta hu?
- [ ] Promise.all polyfill ke 3 key points bata sakta hu?
- [ ] curry aur infinite currying dono aate hain?
- [ ] Event loop output questions solve ho rahe hain?

**Sab ✅? Tabhi Part 2 kholo. Warna ek baar aur practice.** 💪


---

# ⚛️ PART 2 — React Machine Coding Patterns

> **Sabse badi problem ADHD + machine coding mein:** Blank screen dekh ke freeze ho jana.
> **Solution:** Har question ka EK fixed 5-step formula. Sochna nahi, formula follow karna.

## 🗺️ The 5-Step Formula (HAR question pe yahi)

```
STEP 1: State kya hai?        → "Screen pe kya CHANGE hota hai?" wahi state hai
STEP 2: UI bana do (static)   → Pehle hardcoded JSX, bina logic ke
STEP 3: Events jodo           → onClick, onChange handlers
STEP 4: State update logic    → setState immutably
STEP 5: Edge cases            → empty, loading, error, disabled
```

> Interviewer ko bolo: *"Main pehle static UI banaunga, phir state add karunga"* — ye structured approach unhe bahut pasand aata hai.

---

## Q1️⃣ Todo List (warm-up — har company puchti hai)

**State kya hai?** → todos array + input text

```jsx
import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;                    // edge case: empty
    setTodos([...todos, { id: Date.now(), text, done: false }]);
    setText("");
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addTodo()}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <span
              onClick={() => toggleTodo(t.id)}
              style={{ textDecoration: t.done ? "line-through" : "none" }}
            >
              {t.text}
            </span>
            <button onClick={() => deleteTodo(t.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### 🔑 Yahan se 3 GOLDEN patterns nikal lo (sab jagah repeat honge):
1. **Add** → `[...old, newItem]`
2. **Update** → `old.map(item => item.id === id ? {...item, change} : item)`
3. **Delete** → `old.filter(item => item.id !== id)`

> Ye 3 lines muscle memory bana lo. **80% React machine coding inhi pe chalti hai.**

---

## Q2️⃣ Tabs Component

**State kya hai?** → sirf `activeIndex` (ek number!)

```jsx
function Tabs({ tabs }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div role="tablist">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveIndex(i)}
            style={{ fontWeight: i === activeIndex ? "bold" : "normal" }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>{tabs[activeIndex].content}</div>
    </div>
  );
}

// Use:
<Tabs tabs={[
  { label: "Home", content: <p>Home content</p> },
  { label: "About", content: <p>About content</p> },
]} />
```

---

## Q3️⃣ Accordion (single open + multi open dono)

**State kya hai?** → kaunse items khule hain

```jsx
// Version A: Ek baar mein EK hi khula (single open)
function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return items.map((item, i) => (
    <div key={i}>
      <button onClick={() => setOpenIndex(openIndex === i ? null : i)}>
        {item.title} {openIndex === i ? "▲" : "▼"}
      </button>
      {openIndex === i && <p>{item.content}</p>}
    </div>
  ));
}

// Version B: Multiple khule (Set use karo)
function MultiAccordion({ items }) {
  const [openSet, setOpenSet] = useState(new Set());

  const toggle = (i) => {
    setOpenSet(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;          // naya Set return — immutability!
    });
  };

  return items.map((item, i) => (
    <div key={i}>
      <button onClick={() => toggle(i)}>{item.title}</button>
      {openSet.has(i) && <p>{item.content}</p>}
    </div>
  ));
}
```

> 🎤 Interviewer agar bole "multiple open allow karo" → bas `number` state ko `Set` mein badal do. Ye flexibility dikhao.

---

## Q4️⃣ Star Rating ⭐

**State kya hai?** → `rating` (selected) + `hover` (preview)

```jsx
function StarRating({ total = 5 }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div>
      {Array.from({ length: total }, (_, i) => i + 1).map((star) => (
        <span
          key={star}
          style={{
            cursor: "pointer",
            color: star <= (hover || rating) ? "gold" : "gray",
            fontSize: "2rem",
          }}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}
    </div>
  );
}
```

**🔑 Trick:** `hover || rating` — hover hai to hover dikhao, warna rating. Ek line mein preview logic.

---

## Q5️⃣ Stopwatch / Timer ⏱️ (useEffect + cleanup test karta hai)

**State kya hai?** → `time` + `isRunning`

```jsx
import { useState, useEffect, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);          // seconds
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(() => {
      setTime(prev => prev + 1);                // ⚠️ functional update — stale state se bachao
    }, 1000);
    return () => clearInterval(id);             // ⚠️ CLEANUP — bhoole to memory leak
  }, [isRunning]);

  const format = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div>
      <h1>{format(time)}</h1>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={() => { setIsRunning(false); setTime(0); }}>Reset</button>
    </div>
  );
}
```

### ⚠️ 2 cheezein jahan log fail hote hain:
1. **Cleanup bhool jana** → `return () => clearInterval(id)` MUST
2. **`setTime(time + 1)` likhna** → stale closure bug. Hamesha `setTime(prev => prev + 1)`

---

## Q6️⃣ Pagination

**State kya hai?** → `currentPage`

```jsx
function PaginatedList({ items, pageSize = 10 }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / pageSize);
  const start = (page - 1) * pageSize;
  const visible = items.slice(start, start + pageSize);   // derived — state NAHI

  return (
    <div>
      <ul>{visible.map(item => <li key={item.id}>{item.name}</li>)}</ul>

      <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
        <button
          key={n}
          onClick={() => setPage(n)}
          style={{ fontWeight: n === page ? "bold" : "normal" }}
        >
          {n}
        </button>
      ))}
      <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
    </div>
  );
}
```

**🔑 Golden rule:** `visible` items ko state mat banao — **derive** karo. Jo cheez calculate ho sakti hai, wo state nahi hoti.

---

## Q7️⃣ Autocomplete / Typeahead (debounce + fetch + race condition)

**Ye SENIOR level ka favourite hai** — kyunki ye 4 cheezein ek saath test karta hai:
debounce, API call, loading state, race condition.

```jsx
import { useState, useEffect } from "react";

function Autocomplete() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }

    const controller = new AbortController();        // 🔑 race condition fix
    const timerId = setTimeout(async () => {         // 🔑 debounce
      try {
        setLoading(true);
        const res = await fetch(
          `https://api.example.com/search?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        setResults(data.items);
      } catch (err) {
        if (err.name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => {                                   // cleanup dono ka
      clearTimeout(timerId);
      controller.abort();
    };
  }, [query]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
      {loading && <p>Loading...</p>}
      <ul>
        {results.map(r => <li key={r.id}>{r.name}</li>)}
      </ul>
    </div>
  );
}
```

### 🎤 Interview mein ye bolna (senior points 💰):
> "Maine debounce lagaya taaki har keystroke pe API na lage, aur **AbortController** lagaya taaki agar user fast type kare to purani request cancel ho jaye — warna **race condition** ho sakti hai jahan purana response baad mein aake naya overwrite kar de."

---

## Q8️⃣ Infinite Scroll

```jsx
import { useState, useEffect, useRef, useCallback } from "react";

function InfiniteList() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const loaderRef = useRef(null);

  // Page change → fetch
  useEffect(() => {
    setLoading(true);
    fetch(`https://api.example.com/items?page=${page}`)
      .then(r => r.json())
      .then(data => setItems(prev => [...prev, ...data]))   // append, replace nahi
      .finally(() => setLoading(false));
  }, [page]);

  // Bottom dikhte hi page++
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !loading) {
        setPage(p => p + 1);
      }
    });
    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, [loading]);

  return (
    <div>
      {items.map(item => <div key={item.id}>{item.name}</div>)}
      <div ref={loaderRef}>{loading ? "Loading..." : ""}</div>
    </div>
  );
}
```

**🔑 IntersectionObserver > scroll event** — bolna ki scroll listener pe throttle lagana padta, IO browser-optimized hai.

---

## Q9️⃣ Traffic Light 🚦 (state machine thinking)

```jsx
const CONFIG = {
  red:    { duration: 4000, next: "green",  color: "red" },
  green:  { duration: 3000, next: "yellow", color: "green" },
  yellow: { duration: 1000, next: "red",    color: "yellow" },
};

function TrafficLight() {
  const [light, setLight] = useState("red");

  useEffect(() => {
    const { duration, next } = CONFIG[light];
    const id = setTimeout(() => setLight(next), duration);
    return () => clearTimeout(id);
  }, [light]);

  return (
    <div style={{ background: "#333", width: 80, padding: 10, borderRadius: 10 }}>
      {Object.keys(CONFIG).map(key => (
        <div
          key={key}
          style={{
            width: 50, height: 50, borderRadius: "50%", margin: 8,
            background: light === key ? CONFIG[key].color : "#555",
          }}
        />
      ))}
    </div>
  );
}
```

**🔑 Pattern:** Config object + `next` pointer = **state machine**. if-else chains se 100x clean. Interviewer impress.

---

## Q🔟 Nested Comments / Folder Tree (recursion in JSX)

```jsx
const data = [
  {
    id: 1, name: "src", children: [
      { id: 2, name: "App.jsx", children: [] },
      { id: 3, name: "components", children: [
        { id: 4, name: "Button.jsx", children: [] },
      ]},
    ],
  },
];

function TreeNode({ node }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = node.children?.length > 0;

  return (
    <div style={{ paddingLeft: 16 }}>
      <span onClick={() => setExpanded(!expanded)} style={{ cursor: "pointer" }}>
        {hasChildren ? (expanded ? "📂" : "📁") : "📄"} {node.name}
      </span>
      {expanded &&
        node.children.map(child => <TreeNode key={child.id} node={child} />)}
        {/* ⬆️ Component khud ko render kar raha hai = RECURSION */}
    </div>
  );
}

function FileExplorer() {
  return data.map(node => <TreeNode key={node.id} node={node} />);
}
```

**🔑 Ek hi idea:** Component apne aap ko children ke liye render karta hai. Nested comments, file explorer, menu tree — **sab yahi pattern.**

---

## 🚀 Performance — memo, useMemo, useCallback (30 second version)

| Tool                    | Kya bachata hai               | Kab use karo                              |
| ----------------------- | ----------------------------- | ----------------------------------------- |
| `React.memo(Comp)`      | Component ka re-render        | Props same → render skip                  |
| `useMemo(fn, deps)`     | **Value** ka recalculation    | Heavy calculation (filter/sort badi list) |
| `useCallback(fn, deps)` | **Function** ki nayi identity | Function memo'd child ko ja raha ho       |

```jsx
const ExpensiveChild = React.memo(({ onAction }) => { /* ... */ });

function Parent() {
  const [count, setCount] = useState(0);

  // ❌ Har render pe naya function → memo bekaar
  // const handleAction = () => {...}

  // ✅ Same function reference
  const handleAction = useCallback(() => { /* ... */ }, []);

  const expensiveValue = useMemo(() => bigList.filter(heavyCheck), [bigList]);

  return <ExpensiveChild onAction={handleAction} />;
}
```

> 🎤 Senior answer: *"Main premature optimization nahi karta — pehle measure, phir memo. useCallback tabhi useful hai jab function memo'd child ko jaye, warna overhead hi hai."*

---

### ✅ PART 2 CHECKLIST:
- [ ] 3 golden array patterns (add/update/delete) muscle memory hain?
- [ ] Stopwatch with cleanup bina dekhe likh sakta hu?
- [ ] Autocomplete mein AbortController kyu — explain kar sakta hu?
- [ ] Recursion wala TreeNode samajh aaya?


---

# 🪝 PART 3 — Custom Hooks (Reusable Logic ka Factory)

> **Custom hook kya hai?** Bas ek function jo `use` se shuru hota hai aur andar dusre hooks use karta hai. **Logic nikal ke alag rakh dena** — bas itna hi.

### Rules of Hooks (2 hi rules):
1. Top level pe call karo — `if`, loop, nested function ke andar NAHI
2. Sirf React components ya dusre hooks ke andar call karo

---

## 1️⃣ useToggle (sabse simple — warm-up)
```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle];
}

// Use:
const [isOpen, toggleOpen] = useToggle();
```

---

## 2️⃣ useDebounce (autocomplete ka best friend)
```jsx
function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);    // value badli → purana timer cancel
  }, [value, delay]);

  return debounced;
}

// Use — dekhо kitna clean ho gaya autocomplete:
function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  useEffect(() => {
    if (debouncedQuery) fetchResults(debouncedQuery);
  }, [debouncedQuery]);

  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}
```

---

## 3️⃣ useFetch (loading/error/data — teeno ek saath)
```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(err => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

// Use:
const { data, loading, error } = useFetch("/api/users");
if (loading) return <Spinner />;
if (error) return <p>Error: {error}</p>;
return <UserList users={data} />;
```

---

## 4️⃣ useLocalStorage (state + persistence)
```jsx
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });
  // ⬆️ lazy initializer — localStorage sirf FIRST render pe padha jata hai

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Use — useState jaisa hi, bas refresh pe bhi bacha rehta hai:
const [theme, setTheme] = useLocalStorage("theme", "dark");
```

**🎤 Bonus point:** `useState(() => ...)` lazy initializer ka mention karo — expensive read har render pe nahi hota.

---

## 5️⃣ usePrevious (pichli value yaad rakhna)
```jsx
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;     // render ke BAAD update hota hai
  });
  return ref.current;        // isliye ye PURANI value return karta hai
}

// Use:
const [count, setCount] = useState(0);
const prevCount = usePrevious(count);
// count = 5, prevCount = 4
```

**🔑 Kyu kaam karta hai:** `useEffect` render ke baad chalta hai, par `return ref.current` render ke time — to hamesha ek step peeche.

---

## 6️⃣ useClickOutside (dropdown/modal band karna)
```jsx
function useClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler(e);    // click element ke BAHAR hua
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

// Use:
function Dropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useClickOutside(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button onClick={() => setOpen(!open)}>Menu</button>
      {open && <ul>...</ul>}
    </div>
  );
}
```

---

## 7️⃣ useWindowSize (responsive logic)
```jsx
function useWindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
}
```

---

## 8️⃣ useInterval (Dan Abramov classic — stale closure fix)
```jsx
function useInterval(callback, delay) {
  const savedCallback = useRef(callback);

  // Hamesha latest callback yaad rakho
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    if (delay === null) return;            // null = pause
    const id = setInterval(() => savedCallback.current(), delay);
    return () => clearInterval(id);
  }, [delay]);
}

// Use:
useInterval(() => setCount(c => c + 1), isRunning ? 1000 : null);
```

**🎤 Senior point:** "ref mein callback save karta hu taaki interval restart kiye bina latest state mile — stale closure problem solve."

---

## 🧠 Custom Hook banane ka formula:
```
1. Component mein repeated logic dikha? → nikalo
2. Function banao: use + Naam
3. Andar useState/useEffect daalo
4. Jo component ko chahiye wo return karo (value + functions)
```

---

# 🎯 PART 4 — Machine Coding Round Strategy (ADHD Edition)

## ⏰ 45-minute round ka time split:
```
0-5 min   → Requirements clarify karo (questions POOCHO, ye plus point hai)
5-10 min  → Plan bolo out loud: "State ye hogi, components ye honge"
10-35 min → Code (5-step formula: state → static UI → events → logic → edge cases)
35-42 min → Edge cases + ek baar khud demo karo
42-45 min → Improvements bolo: "Time hota to a11y, tests, virtualization add karta"
```

## 🧊 Freeze ho jao to (ADHD panic button):
1. **Bolna shuru karo** — "Main soch raha hu state structure ke baare mein..." Silence > sounds worse than thinking aloud
2. **Sabse chhota kaam karo** — bas `<div>Hello</div>` render karo. Momentum > Perfection
3. **5-step formula pe wapas aao** — Step kya tha? State kya hai? Bas wahi likho

## 🎤 Magic phrases (interviewer impress hote hain):
- "Main pehle happy path banaunga, phir edge cases handle karunga"
- "Ye derived value hai, isko state nahi banaunga"
- "Yahan cleanup zaroori hai warna memory leak hoga"
- "Production mein main yahan AbortController/error boundary use karta"

## ❌ Top 5 galtiyan jo log karte hain:
| Galti                                  | Fix                                               |
| -------------------------------------- | ------------------------------------------------- |
| State mutate karna (`arr.push`)        | Hamesha naya array/object: `[...arr]`, `{...obj}` |
| `key={index}` jab list change hoti hai | Stable id use karo: `key={item.id}`               |
| useEffect cleanup bhoolna              | Timer/listener/observer → return cleanup          |
| Derived data ko state banana           | `filteredList` state nahi — render mein calculate |
| `setCount(count + 1)` interval mein    | `setCount(prev => prev + 1)`                      |

---

## 📅 7-Day Practice Plan (chunked — roz sirf 2 cheez)

| Day | Subah (45 min)                              | Shaam (45 min)                                 |
| --- | ------------------------------------------- | ---------------------------------------------- |
| 1   | Closures + once/memoize                     | Todo (bina dekhe likho)                        |
| 2   | Debounce + Throttle                         | Tabs + Accordion                               |
| 3   | Polyfills (map/filter/reduce)               | Star Rating + Stopwatch                        |
| 4   | Promise.all polyfill                        | Pagination                                     |
| 5   | Currying + compose                          | Autocomplete (full — AbortController ke saath) |
| 6   | useDebounce + useFetch + useLocalStorage    | Infinite Scroll                                |
| 7   | usePrevious + useClickOutside + useInterval | Traffic Light + File Tree                      |

> **Rule:** Code DEKH ke nahi — pehle khud try karo, atko to notes kholo, phir band karke FIR likho. Recall = retention.

---
