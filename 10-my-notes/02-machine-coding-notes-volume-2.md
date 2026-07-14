# 🔥 Machine Coding Notes — VOLUME 2 (Advanced)

> **Pehle Volume 1 ke basics pakke karo, phir ye kholo.**
> Same ADHD-friendly format: **🧠 Concept → 💻 Code → 🎤 Interview line → ⚡ Recall**
> Ek section = ek sitting. Skip mat karo, par binge bhi mat karo.

---

# 📦 PART 1 — Advanced JavaScript

---

## 1️⃣ Hoisting + TDZ (output questions yahi se aate hain)

### 🧠 30-second model
```
var      → hoisted + undefined se initialize
let/const → hoisted PAR initialize NAHI (TDZ = Temporal Dead Zone)
function  → poora body hoisted
```

```js
console.log(a);  // undefined  (var hoisted)
console.log(b);  // ❌ ReferenceError (TDZ)
var a = 1;
let b = 2;

sayHi();         // "Hi!" — function declaration poori hoist hoti hai
function sayHi() { console.log("Hi!"); }

sayBye();        // ❌ TypeError — var sayBye abhi undefined hai
var sayBye = function () { console.log("Bye!"); };
```

### ⚡ Recall
> "let/const hoist hote hain par TDZ mein rehte hain jab tak declaration line nahi aati" — ye exact line bolo, interviewer khush.

---

## 2️⃣ Prototypes & Inheritance

### 🧠 Concept
> Har object ke paas ek hidden link hota hai (`__proto__`) apne parent ki taraf. Property nahi mili? → chain mein upar dhundo. Isi ko **prototype chain** kehte hain.

```js
const animal = {
  eats: true,
  walk() { console.log("walking"); },
};

const dog = Object.create(animal);   // dog.__proto__ = animal
dog.barks = true;

dog.barks;  // true  — khud pe mila
dog.eats;   // true  — animal se mila (chain)
dog.walk(); // "walking" — chain se
```

### 💻 Constructor function + prototype (old school — phir bhi poocha jata hai)
```js
function Person(name) {
  this.name = name;
}
Person.prototype.greet = function () {
  return `Hi, I'm ${this.name}`;
};
// greet har instance pe copy NAHI hota — ek hi jagah, sab share karte hain

const p1 = new Person("Deepak");
p1.greet(); // "Hi, I'm Deepak"
```

### 💻 `new` keyword andar kya karta hai? (polyfill)
```js
function myNew(Constructor, ...args) {
  // 1. Naya object, prototype link ke saath
  const obj = Object.create(Constructor.prototype);
  // 2. Constructor call karo, this = naya object
  const result = Constructor.apply(obj, args);
  // 3. Constructor ne object return kiya to wahi, warna humara obj
  return typeof result === "object" && result !== null ? result : obj;
}
```

### ⚡ Recall
- `class` sirf syntax sugar hai — andar yahi prototype chal raha hai
- Method prototype pe rakho = memory efficient (shared)

---

## 3️⃣ Promise Polyfills — race, any, allSettled

> Volume 1 mein `Promise.all` tha. Ye teeno uske bhai hain — **difference yaad rakhna hi asli kaam hai.**

| Method       | Resolve kab                            | Reject kab                     |
| ------------ | -------------------------------------- | ------------------------------ |
| `all`        | SAB resolve ho                         | EK bhi reject ho               |
| `race`       | Jo PEHLA settle ho (resolve ya reject) | Pehla hi reject ho to          |
| `any`        | Jo PEHLA resolve ho                    | SAB reject ho (AggregateError) |
| `allSettled` | HAMESHA resolve (results array)        | Kabhi nahi                     |

```js
// race — pehla settle jeet gaya
function myRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach(p => Promise.resolve(p).then(resolve, reject));
    // Jo pehle resolve/reject call karega, wahi final — baaki ignore
  });
}

// any — pehla SUCCESS jeet gaya
function myAny(promises) {
  return new Promise((resolve, reject) => {
    let failed = 0;
    const errors = [];
    promises.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (err) => {
        errors[i] = err;
        failed++;
        if (failed === promises.length)
          reject(new AggregateError(errors, "All promises were rejected"));
      })
    );
  });
}

// allSettled — sabka result, fail ho ya pass
function myAllSettled(promises) {
  return Promise.all(
    promises.map(p =>
      Promise.resolve(p)
        .then(value => ({ status: "fulfilled", value }))
        .catch(reason => ({ status: "rejected", reason }))
    )
  );
}
```

### 🎤 Real use cases (ye bologe to senior lagoge):
- `race` → API timeout: `Promise.race([fetch(url), timeout(5000)])`
- `any` → Multiple CDN/mirrors — jo pehle jawab de
- `allSettled` → Dashboard: 5 widgets, 1 fail ho to baaki to dikhe

---

## 4️⃣ Promise From Scratch (mini implementation)

> Bade rounds mein poocha jata hai: "Apna Promise banao." Pura spec nahi — **core idea** chahiye unhe.

```js
class MyPromise {
  constructor(executor) {
    this.state = "pending";       // pending → fulfilled / rejected
    this.value = undefined;
    this.callbacks = [];          // .then se aaye handlers (agar abhi pending hai)

    const resolve = (value) => {
      if (this.state !== "pending") return;   // ek hi baar settle
      this.state = "fulfilled";
      this.value = value;
      this.callbacks.forEach(cb => cb.onFulfilled(value));
    };

    const reject = (reason) => {
      if (this.state !== "pending") return;
      this.state = "rejected";
      this.value = reason;
      this.callbacks.forEach(cb => cb.onRejected(reason));
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const handle = () => {
        try {
          if (this.state === "fulfilled") {
            resolve(onFulfilled ? onFulfilled(this.value) : this.value);
          } else if (this.state === "rejected") {
            if (onRejected) resolve(onRejected(this.value));
            else reject(this.value);
          }
        } catch (err) {
          reject(err);
        }
      };

      if (this.state === "pending") {
        // Abhi settle nahi hua — baad ke liye register karo
        this.callbacks.push({
          onFulfilled: () => handle(),
          onRejected: () => handle(),
        });
      } else {
        handle();
      }
    });
  }

  catch(onRejected) {
    return this.then(null, onRejected);
  }
}
```

### 🎤 3 cheezein explain karo:
1. **State machine:** pending → fulfilled/rejected, one-way, ek hi baar
2. **Callbacks queue:** `.then` pehle aa gaya, value baad mein? → queue mein register
3. **Chaining:** `.then` naya promise return karta hai

---

## 5️⃣ Event Emitter (pub-sub) — BIG company favourite 🔥

```js
class EventEmitter {
  constructor() {
    this.events = {};    // { eventName: [fn1, fn2, ...] }
  }

  on(event, callback) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(callback);
    return this;                       // chaining ke liye
  }

  off(event, callback) {
    if (!this.events[event]) return this;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
    return this;
  }

  emit(event, ...args) {
    if (!this.events[event]) return false;
    this.events[event].forEach(cb => cb(...args));
    return true;
  }

  once(event, callback) {
    const wrapper = (...args) => {
      callback(...args);
      this.off(event, wrapper);        // chalne ke baad khud ko hata do
    };
    this.on(event, wrapper);
    return this;
  }
}

// Use:
const emitter = new EventEmitter();
const onLogin = (user) => console.log(`${user} logged in`);
emitter.on("login", onLogin);
emitter.emit("login", "Deepak");   // "Deepak logged in"
emitter.off("login", onLogin);
emitter.emit("login", "Deepak");   // kuch nahi
```

### 🎤 Bolo:
> "Ye pub-sub pattern hai — Node.js ka EventEmitter, DOM events, Redux subscriptions sab isi pe based hain. `once` mein wrapper trick use kiya jo khud ko unsubscribe kar leta hai."

---

## 6️⃣ Advanced Debounce (leading + trailing options)

> Interviewer follow-up: "Pehli call turant chale, baaki debounce ho?" → **leading edge**

```js
function debounce(fn, delay, { leading = false, trailing = true } = {}) {
  let timerId = null;

  return function (...args) {
    const isFirstCall = timerId === null;

    if (timerId) clearTimeout(timerId);

    if (leading && isFirstCall) {
      fn.apply(this, args);              // turant chalao (leading edge)
    }

    timerId = setTimeout(() => {
      if (trailing && !(leading && isFirstCall)) {
        fn.apply(this, args);            // delay ke baad (trailing edge)
      }
      timerId = null;                    // reset — agla call phir "first"
    }, delay);
  };
}

// leading: true  → button pe pehla click turant, spam ignore
// trailing: true → search box — typing band hone ke baad
```

---

## 7️⃣ Flatten Object (nested object → flat keys)

```js
const user = {
  name: "Deepak",
  address: { city: "Jaipur", geo: { lat: 26.9, lng: 75.8 } },
};

function flattenObject(obj, prefix = "") {
  const result = {};
  for (const key in obj) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
      Object.assign(result, flattenObject(obj[key], newKey));   // recursion
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}

flattenObject(user);
// { name: "Deepak", "address.city": "Jaipur", "address.geo.lat": 26.9, "address.geo.lng": 75.8 }
```

**Ulta bhi poochte hain — unflatten:**
```js
function unflatten(obj) {
  const result = {};
  for (const key in obj) {
    const parts = key.split(".");
    let current = result;
    parts.forEach((part, i) => {
      if (i === parts.length - 1) {
        current[part] = obj[key];
      } else {
        current[part] = current[part] || {};
        current = current[part];
      }
    });
  }
  return result;
}
```

---

## 8️⃣ Pipe with async (sequential API calls)

```js
// Promises ko ek-ek karke chalana (parallel NAHI) — reduce ka classic use
async function runInSeries(tasks) {
  const results = [];
  for (const task of tasks) {
    results.push(await task());     // ek khatam, phir agla
  }
  return results;
}

// Concurrency limit ke saath (senior question 🔥)
// "10 API calls hain, par max 3 ek saath chalein"
async function withConcurrency(tasks, limit) {
  const results = [];
  const executing = new Set();

  for (const [i, task] of tasks.entries()) {
    const p = Promise.resolve().then(() => task());
    results[i] = p;
    executing.add(p);
    p.finally(() => executing.delete(p));

    if (executing.size >= limit) {
      await Promise.race(executing);   // koi ek khatam hone ka wait
    }
  }
  return Promise.all(results);
}
```

### 🎤 Bolo:
> "Promise.race se main wait karta hu ki pool mein jagah bane — ye pattern rate-limited APIs aur image uploaders mein use hota hai."

---

## 9️⃣ Output Questions — Rapid Fire Round 🎯

> Roz 3 solve karo. Pehle KHUD answer socho, phir niche dekho.

```js
// Q1
let x = 10;
function foo() {
  console.log(x);   // ?
  let x = 20;
}
foo();
```
<details><summary>Answer</summary>❌ ReferenceError — function ke andar `let x` hai, to TDZ. Bahar wala x nahi milega.</details>

```js
// Q2
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => {
  console.log(3);
  setTimeout(() => console.log(4), 0);
});
console.log(5);
```
<details><summary>Answer</summary>1, 5, 3, 2, 4 — sync pehle (1,5), phir microtask (3), phir macrotasks order mein (2, phir 4).</details>

```js
// Q3
const obj = {
  name: "Deepak",
  regular() { console.log(this.name); },
  arrow: () => { console.log(this.name); },
};
obj.regular();  // ?
obj.arrow();    // ?
```
<details><summary>Answer</summary>"Deepak", phir undefined — arrow function ka `this` obj nahi, bahar ka scope hai.</details>

```js
// Q4
console.log([..."hello"].map((c, i) => i % 2 ? c.toUpperCase() : c).join(""));
```
<details><summary>Answer</summary>"hElLo" — odd index uppercase.</details>

```js
// Q5
const a = { key: 1 };
const b = { key: 1 };
console.log(a == b, a === b, JSON.stringify(a) === JSON.stringify(b));
```
<details><summary>Answer</summary>false false true — objects reference se compare hote hain.</details>

```js
// Q6
async function f() {
  return 1;
}
f().then(v => console.log(v));
console.log(2);
```
<details><summary>Answer</summary>2, phir 1 — async function promise return karta hai, .then microtask hai.</details>

---

### ✅ PART 1 CHECKLIST:
- [ ] Promise.all vs race vs any vs allSettled — table bina dekhe bana sakta hu?
- [ ] EventEmitter (on/off/emit/once) likh sakta hu?
- [ ] Concurrency limit wala question samajh aaya?
- [ ] 6 output questions mein se 5+ sahi the?

---

# ⚛️ PART 2 — Advanced React Machine Coding

> Ye wo questions hain jo **senior/SDE-2+ rounds** mein aate hain. Har ek mein koi na koi "trap" hai — wahi highlight kiya hai.

---

## Q1️⃣ OTP Input (4-6 boxes, auto-focus) 🔥🔥

**Trap:** focus management + paste handling

```jsx
import { useState, useRef } from "react";

function OtpInput({ length = 4, onComplete }) {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;            // sirf digits

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);             // last char hi lo
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputRefs.current[index + 1].focus();      // ➡️ agla box
    }
    if (newOtp.every(d => d !== "")) {
      onComplete?.(newOtp.join(""));
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();      // ⬅️ khali box pe backspace → pichla
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").slice(0, length).split("");
    if (!pasted.every(c => /\d/.test(c))) return;
    const newOtp = Array(length).fill("");
    pasted.forEach((c, i) => (newOtp[i] = c));
    setOtp(newOtp);
    inputRefs.current[Math.min(pasted.length, length - 1)].focus();
  };

  return (
    <div onPaste={handlePaste}>
      {otp.map((digit, i) => (
        <input
          key={i}
          ref={el => (inputRefs.current[i] = el)}
          value={digit}
          onChange={e => handleChange(e.target.value, i)}
          onKeyDown={e => handleKeyDown(e, i)}
          maxLength={1}
          inputMode="numeric"
          style={{ width: 40, height: 40, textAlign: "center", margin: 4, fontSize: 20 }}
        />
      ))}
    </div>
  );
}
```

### 🎤 3 cheezein interviewer check karta hai:
1. Type karte hi **next box focus** (refs array)
2. **Backspace** khali box pe → pichle pe jao
3. **Paste** handle karna — bonus points 💰

---

## Q2️⃣ Modal with Portal + Focus Trap

**Trap:** `createPortal` + Escape key + body scroll lock

```jsx
import { useEffect } from "react";
import { createPortal } from "react-dom";

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";        // background scroll lock

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={onClose}                              // backdrop click → close
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "grid", placeItems: "center",
      }}
    >
      <div
        onClick={e => e.stopPropagation()}           // 🔑 modal pe click → close NAHI
        role="dialog"
        aria-modal="true"
        style={{ background: "white", padding: 24, borderRadius: 8, minWidth: 320 }}
      >
        <button onClick={onClose} style={{ float: "right" }}>✕</button>
        {children}
      </div>
    </div>,
    document.body                                    // 🔑 PORTAL — body mein render
  );
}
```

### 🎤 "Portal kyu?"
> "Parent ka `overflow: hidden` ya `z-index` modal ko kaat sakta hai. Portal se modal DOM mein body ke top pe render hota hai, par React tree mein wahi rehta hai — events bubble React tree ke through hote hain."

---

## Q3️⃣ Image Carousel

**Trap:** circular navigation (modulo math) + auto-play with pause

```jsx
import { useState, useEffect } from "react";

function Carousel({ images, autoPlayMs = 3000 }) {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = () => setCurrent(c => (c + 1) % images.length);              // 🔑 wrap
  const prev = () => setCurrent(c => (c - 1 + images.length) % images.length); // 🔑 negative se bachao

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, autoPlayMs);
    return () => clearInterval(id);
  }, [isPaused, autoPlayMs]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}     // hover → pause (UX point)
      onMouseLeave={() => setIsPaused(false)}
      style={{ position: "relative", width: 500 }}
    >
      <img src={images[current]} alt={`Slide ${current + 1}`} style={{ width: "100%" }} />

      <button onClick={prev} style={{ position: "absolute", left: 8, top: "50%" }}>‹</button>
      <button onClick={next} style={{ position: "absolute", right: 8, top: "50%" }}>›</button>

      <div style={{ textAlign: "center" }}>
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setCurrent(i)}
            style={{ cursor: "pointer", fontSize: 24, color: i === current ? "black" : "#ccc" }}
          >
            •
          </span>
        ))}
      </div>
    </div>
  );
}
```

**🔑 Yaad rakhne layak ek hi line:** `(c - 1 + length) % length` — negative index ka pakka ilaaj.

---

## Q4️⃣ Toast Notification System 🔥

**Trap:** Context + auto-dismiss + multiple toasts ka stack

```jsx
import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 3000) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));   // auto-dismiss
    }, duration);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      {/* Toast stack — fixed corner */}
      <div style={{ position: "fixed", top: 16, right: 16, display: "grid", gap: 8 }}>
        {toasts.map(t => (
          <div
            key={t.id}
            style={{
              padding: "12px 16px", borderRadius: 6, color: "white",
              background: { info: "#3b82f6", success: "#22c55e", error: "#ef4444" }[t.type],
            }}
          >
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

// Use — kahin bhi:
function SaveButton() {
  const toast = useToast();
  return <button onClick={() => toast("Saved!", "success")}>Save</button>;
}
```

### 🎤 Bolo:
> "Context isliye kyunki toast kahin se bhi trigger ho sakta hai — prop drilling impossible. addToast ko useCallback mein rakha taaki context consumers unnecessarily re-render na ho."

---

## Q5️⃣ Form Validation (real-time + on submit)

**Trap:** touched state — error tabhi dikhao jab user ne field chhua ho

```jsx
import { useState } from "react";

const validators = {
  email: (v) =>
    !v ? "Email required" :
    !/^\S+@\S+\.\S+$/.test(v) ? "Invalid email" : "",
  password: (v) =>
    !v ? "Password required" :
    v.length < 8 ? "Min 8 characters" : "",
};

function SignupForm() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = Object.fromEntries(
    Object.entries(values).map(([k, v]) => [k, validators[k](v)])
  );  // 🔑 errors DERIVED hain — state nahi!

  const showError = (field) => (touched[field] || submitted) && errors[field];

  const handleSubmit = () => {
    setSubmitted(true);
    if (Object.values(errors).every(e => !e)) {
      console.log("Submit:", values);
    }
  };

  return (
    <div>
      {["email", "password"].map(field => (
        <div key={field}>
          <input
            type={field === "password" ? "password" : "text"}
            placeholder={field}
            value={values[field]}
            onChange={e => setValues({ ...values, [field]: e.target.value })}
            onBlur={() => setTouched({ ...touched, [field]: true })}
          />
          {showError(field) && <p style={{ color: "red" }}>{errors[field]}</p>}
        </div>
      ))}
      <button onClick={handleSubmit}>Sign Up</button>
    </div>
  );
}
```

### 🔑 3 senior-level decisions yahan:
1. **errors = derived**, state nahi (single source of truth)
2. **touched + onBlur** — typing shuru karte hi error chillana bad UX hai
3. validators ka **config object** — naya field = ek line

---

## Q6️⃣ useReducer + Context — Shopping Cart (mini Redux)

**Kab use karo:** Jab state ke 4-5+ alag actions hon → useState messy, useReducer clean.

```jsx
import { createContext, useContext, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.items.find(i => i.id === action.item.id);
      return {
        items: exists
          ? state.items.map(i =>
              i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i)
          : [...state.items, { ...action.item, qty: 1 }],
      };
    }
    case "REMOVE":
      return { items: state.items.filter(i => i.id !== action.id) };
    case "UPDATE_QTY":
      return {
        items: state.items
          .map(i => i.id === action.id ? { ...i, qty: action.qty } : i)
          .filter(i => i.qty > 0),          // qty 0 → hata do
      };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);

// Use:
function ProductCard({ product }) {
  const { dispatch } = useCart();
  return (
    <button onClick={() => dispatch({ type: "ADD", item: product })}>
      Add to Cart
    </button>
  );
}

function CartTotal() {
  const { state } = useCart();
  const total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return <h3>Total: ₹{total}</h3>;
}
```

### 🎤 "useState vs useReducer kab?"
> "Jab state transitions complex hon aur ek update doosre pe depend kare — reducer mein saara logic ek jagah testable hota hai. Simple toggle/input ke liye useState hi sahi."

---

## Q7️⃣ Memory Game / Grid Lights (logic-heavy round)

**Question:** 3x3 grid, cells click karo — green hote jayein. Sab green hone pe **reverse order** mein ek-ek karke wapas off hon.

```jsx
import { useState, useRef } from "react";

function GridLights({ size = 3 }) {
  const [activated, setActivated] = useState([]);    // click ORDER bhi yahi hai
  const [isDeactivating, setIsDeactivating] = useState(false);
  const total = size * size;

  const handleClick = (index) => {
    if (isDeactivating || activated.includes(index)) return;

    const next = [...activated, index];
    setActivated(next);

    if (next.length === total) {
      deactivate(next);
    }
  };

  const deactivate = (order) => {
    setIsDeactivating(true);
    const stack = [...order];

    const id = setInterval(() => {
      setActivated(prev => prev.slice(0, -1));       // last wala hatao (LIFO)
      stack.pop();
      if (stack.length === 1) {                      // ek bacha → cleanup
        clearInterval(id);
        setTimeout(() => {
          setActivated([]);
          setIsDeactivating(false);
        }, 300);
      }
    }, 300);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${size}, 60px)`, gap: 8 }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          onClick={() => handleClick(i)}
          style={{
            width: 60, height: 60, border: "1px solid #999", cursor: "pointer",
            background: activated.includes(i) ? "limegreen" : "white",
            transition: "background 0.2s",
          }}
        />
      ))}
    </div>
  );
}
```

### 🔑 Insight jo bolna hai:
> "Click order ko hi state banaya — array as a **stack**. Reverse off karna = bas `slice(0, -1)` repeatedly. Alag se order track karne ki zaroorat hi nahi padi."

---

## Q8️⃣ Virtualized List (concept + simple implementation)

**Question:** "10,000 items render karo bina lag ke." Library allowed nahi to:

```jsx
import { useState } from "react";

function VirtualList({ items, itemHeight = 40, viewportHeight = 400 }) {
  const [scrollTop, setScrollTop] = useState(0);

  const startIndex = Math.floor(scrollTop / itemHeight);
  const visibleCount = Math.ceil(viewportHeight / itemHeight) + 2;  // +2 buffer
  const visibleItems = items.slice(startIndex, startIndex + visibleCount);

  return (
    <div
      style={{ height: viewportHeight, overflowY: "auto" }}
      onScroll={(e) => setScrollTop(e.target.scrollTop)}
    >
      {/* Total height ka phantom div — scrollbar sahi dikhane ke liye */}
      <div style={{ height: items.length * itemHeight, position: "relative" }}>
        {visibleItems.map((item, i) => (
          <div
            key={startIndex + i}
            style={{
              position: "absolute",
              top: (startIndex + i) * itemHeight,    // apni asli jagah pe
              height: itemHeight,
              width: "100%",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

// 10,000 items, par DOM mein sirf ~12 nodes! 🤯
```

### 🎤 Core idea ek line mein:
> "Sirf viewport mein dikhne wale items render karo, baaki ka sirf height reserve karo. DOM nodes 10,000 se ~12 ho gaye — isi liye react-window jaisi libraries exist karti hain."

---

## Q9️⃣ Like Button — Optimistic UI (senior UX thinking)

```jsx
function LikeButton({ postId, initialLiked, initialCount }) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  const handleLike = async () => {
    // 1. UI TURANT update — user ko wait mat karao
    const prevLiked = liked;
    const prevCount = count;
    setLiked(!liked);
    setCount(c => liked ? c - 1 : c + 1);

    try {
      // 2. API background mein
      const res = await fetch(`/api/posts/${postId}/like`, { method: "POST" });
      if (!res.ok) throw new Error();
    } catch {
      // 3. Fail? → ROLLBACK
      setLiked(prevLiked);
      setCount(prevCount);
    }
  };

  return (
    <button onClick={handleLike}>
      {liked ? "❤️" : "🤍"} {count}
    </button>
  );
}
```

### 🎤 Magic word: **"Optimistic update with rollback"**
> "Instagram/Twitter yahi karte hain — UI pehle, API baad mein, fail pe revert. User ko 300ms ka lag bhi mehsoos nahi hota."

---

### ✅ PART 2 CHECKLIST:
- [ ] OTP input ke 3 checks (focus, backspace, paste) yaad hain?
- [ ] `stopPropagation` modal mein kahan aur kyu — pata hai?
- [ ] Carousel ka `(c - 1 + length) % length` samajh aaya?
- [ ] Virtualization ka core idea ek line mein bol sakta hu?

---

# 🪝 PART 3 — Advanced Custom Hooks

---

## 1️⃣ useThrottle
```jsx
function useThrottle(value, limit = 500) {
  const [throttled, setThrottled] = useState(value);
  const lastRun = useRef(Date.now());

  useEffect(() => {
    const remaining = limit - (Date.now() - lastRun.current);
    if (remaining <= 0) {
      setThrottled(value);
      lastRun.current = Date.now();
    } else {
      const id = setTimeout(() => {
        setThrottled(value);
        lastRun.current = Date.now();
      }, remaining);
      return () => clearTimeout(id);
    }
  }, [value, limit]);

  return throttled;
}
```

## 2️⃣ useOnlineStatus
```jsx
function useOnlineStatus() {
  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  return online;
}

// Use: {!useOnlineStatus() && <Banner>You're offline</Banner>}
```

## 3️⃣ useMediaQuery (responsive in JS)
```jsx
function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mql = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [query]);

  return matches;
}

// Use:
const isMobile = useMediaQuery("(max-width: 768px)");
return isMobile ? <MobileNav /> : <DesktopNav />;
```

## 4️⃣ useCopyToClipboard
```jsx
function useCopyToClipboard(resetAfter = 2000) {
  const [copied, setCopied] = useState(false);

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), resetAfter);
    } catch {
      setCopied(false);
    }
  };

  return [copied, copy];
}

// Use:
const [copied, copy] = useCopyToClipboard();
<button onClick={() => copy(code)}>{copied ? "Copied! ✓" : "Copy"}</button>
```

## 5️⃣ useUndoRedo (impressive 🔥)
```jsx
function useUndoRedo(initialValue) {
  const [history, setHistory] = useState([initialValue]);
  const [pointer, setPointer] = useState(0);

  const value = history[pointer];

  const set = (newValue) => {
    const next = history.slice(0, pointer + 1);  // aage ki history kaat do
    setHistory([...next, newValue]);
    setPointer(next.length);
  };

  const undo = () => setPointer(p => Math.max(0, p - 1));
  const redo = () => setPointer(p => Math.min(history.length - 1, p + 1));

  return {
    value, set, undo, redo,
    canUndo: pointer > 0,
    canRedo: pointer < history.length - 1,
  };
}

// Use — text editor, drawing app, form:
const { value, set, undo, redo, canUndo, canRedo } = useUndoRedo("");
```

**🔑 Insight:** History = array, pointer = index. Naya change beech mein? → aage ki history delete (jaise browser back ke baad naya page kholna).

---

# 🎯 PART 4 — Round se Pehle: Final Revision Sheet

## 🧠 1-Page Cheat Sheet (round se 30 min pehle YAHI padho)

### Array state ke 3 mantra:
```js
ADD    → setItems([...items, newItem])
UPDATE → setItems(items.map(i => i.id === id ? {...i, x} : i))
DELETE → setItems(items.filter(i => i.id !== id))
```

### useEffect cleanup — kab MUST:
```
setTimeout/setInterval  → clearTimeout/clearInterval
addEventListener        → removeEventListener
fetch                   → AbortController.abort()
IntersectionObserver    → observer.disconnect()
```

### Debounce 5 lines:
```js
let id;
return (...args) => {
  clearTimeout(id);
  id = setTimeout(() => fn(...args), delay);
};
```

### Kab kya:
| Sawal                                      | Jawab                           |
| ------------------------------------------ | ------------------------------- |
| Search box laggy                           | Debounce                        |
| Scroll handler heavy                       | Throttle / IntersectionObserver |
| Purana API response naye ko overwrite kare | AbortController                 |
| List render slow (1000+ items)             | Virtualization                  |
| Deep prop drilling                         | Context                         |
| 5+ state actions                           | useReducer                      |
| UI instant chahiye, API slow               | Optimistic update + rollback    |

## 📅 Volume 2 — 7-Day Plan

| Day | Subah                       | Shaam                       |
| --- | --------------------------- | --------------------------- |
| 1   | Prototypes + myNew          | OTP Input                   |
| 2   | Promise race/any/allSettled | Modal with Portal           |
| 3   | MyPromise from scratch      | Carousel                    |
| 4   | EventEmitter                | Toast System                |
| 5   | Concurrency limit           | Form Validation             |
| 6   | Flatten/unflatten object    | Cart (useReducer + Context) |
| 7   | Output questions (sab 6)    | Grid Lights + Virtual List  |

## 🏁 Final mantra:
> **Dekh ke samajhna = 20% yaad. Khud likhna = 80% yaad.**
> Roz 2 cheez. Bas. Consistency > Intensity.

*Volume 2 complete. Ab koi machine coding round dara nahi sakta. 🔥*