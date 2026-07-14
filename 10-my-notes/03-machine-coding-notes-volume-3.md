# ⚙️ Machine Coding Notes — VOLUME 3 (Backend / Node.js)

> ⚠️ **DEEPAK — YE FILE DAY 11 SE PEHLE MAT KHOLNA.**
> Pehle Vol 1+2 ka 10-day plan complete karo. Ek time pe ek mission. 🎯
>
> Same format: **🧠 Concept → 💻 Code → 🎤 Interview line → ⚡ Recall**

---

# 📦 PART 1 — Node.js Core (jo har backend round mein poocha jata hai)

---

## 1️⃣ Node Event Loop (browser se ALAG hai!)

### 🧠 Phases (order yaad rakho)
```
┌─> timers          → setTimeout, setInterval callbacks
│   pending I/O     → system level callbacks
│   poll            → I/O events (fs, network) — yahan sabse zyada time
│   check           → setImmediate callbacks
└─  close           → socket.on('close')

Har phase ke BEECH mein:
  → process.nextTick queue (sabse pehle, hamesha)
  → Promise microtask queue
```

### 💻 Classic output question
```js
setTimeout(() => console.log("timeout"), 0);
setImmediate(() => console.log("immediate"));
process.nextTick(() => console.log("nextTick"));
Promise.resolve().then(() => console.log("promise"));
console.log("sync");

// Output:
// sync       → sync sabse pehle
// nextTick   → microtasks se bhi pehle (Node special)
// promise    → microtask
// timeout    → timers phase
// immediate  → check phase
```

### ⚡ Recall
- `process.nextTick` > Promise > setTimeout > setImmediate (main script mein)
- **I/O callback ke andar:** setImmediate HAMESHA setTimeout se pehle (poll → check direct)

### 🎤 Interview line
> "Node ka event loop libuv pe chalta hai aur phases mein kaam karta hai — browser ke simple micro/macro model se zyada granular. nextTick starvation ka dhyaan rakhna padta hai kyunki wo har phase ke beech drain hota hai."

---

## 2️⃣ Streams + Backpressure

### 🧠 Kyu zaroori
> 2GB file ko `fs.readFile` se padha = 2GB RAM gayi. Stream se padha = chunks mein, constant memory.

```js
const fs = require("fs");

// ❌ Poora file memory mein
fs.readFile("big.csv", (err, data) => { /* 2GB RAM */ });

// ✅ Stream — chunk by chunk
const readStream = fs.createReadStream("big.csv", { highWaterMark: 64 * 1024 });
const writeStream = fs.createWriteStream("copy.csv");

readStream.pipe(writeStream);   // pipe = backpressure FREE mein handle
```

### 💻 Backpressure manually (samajhne ke liye)
```js
readStream.on("data", (chunk) => {
  const ok = writeStream.write(chunk);
  if (!ok) {                        // writer slow hai — buffer full
    readStream.pause();             // reading roko
    writeStream.once("drain", () => readStream.resume());  // buffer khali → resume
  }
});
```

### 🎤 Interview line
> "pipe() backpressure automatically handle karta hai — writer slow ho to reader pause. Production mein main pipeline() use karta hu kyunki wo error handling + cleanup bhi karta hai."

```js
const { pipeline } = require("stream/promises");
await pipeline(readStream, transformStream, writeStream);  // modern way
```

---

## 3️⃣ CPU-bound vs I/O-bound (cluster & worker threads)

### 🧠 Golden rule
```
Node single-threaded hai (JS execution) — par I/O background mein (libuv thread pool)

I/O-bound (DB, API, files)  → Node ROCKS — async hi kaafi hai
CPU-bound (image resize,
hashing, big loops)         → Event loop BLOCK → sab requests atak gayi
```

### 💻 Fix 1: Worker Threads (CPU kaam alag thread pe)
```js
// main.js
const { Worker } = require("worker_threads");

function runHeavyTask(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker("./heavy-worker.js", { workerData: data });
    worker.on("message", resolve);
    worker.on("error", reject);
  });
}

// heavy-worker.js
const { workerData, parentPort } = require("worker_threads");
const result = fibonacci(workerData.n);   // event loop block NAHI hua
parentPort.postMessage(result);
```

### 💻 Fix 2: Cluster (har CPU core pe ek Node process)
```js
const cluster = require("cluster");
const os = require("os");

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());        // core jitne workers
  cluster.on("exit", () => cluster.fork());       // crash → naya worker
} else {
  require("./server.js");                          // har worker apna server
}
// Production mein: PM2 cluster mode yahi karta hai
```

### ⚡ Recall
| Problem                           | Solution                         |
| --------------------------------- | -------------------------------- |
| Heavy calculation ek request mein | Worker thread                    |
| Saare cores use karne hain        | Cluster / PM2                    |
| Bahut saari I/O                   | Kuch nahi — Node ka default kaam |

---

## 4️⃣ Error Handling Patterns

```js
// 1. Async route errors — Express 4 mein wrapper chahiye
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.get("/users", asyncHandler(async (req, res) => {
  const users = await db.getUsers();    // throw hua → catch(next) → error middleware
  res.json(users);
}));

// 2. Central error middleware (4 args = error middleware)
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    error: status === 500 ? "Internal Server Error" : err.message,
    // 🔑 500 pe internal details leak MAT karo
  });
});

// 3. Custom error class
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
throw new AppError("User not found", 404);

// 4. Process level safety nets
process.on("unhandledRejection", (err) => {
  console.error(err);
  server.close(() => process.exit(1));   // graceful shutdown, phir PM2 restart karega
});
```

### 🎤 Interview line
> "Errors ko central middleware mein handle karta hu, operational vs programmer errors alag treat karta hu, aur 500 pe stack trace kabhi client ko nahi bhejta."

---

### ✅ PART 1 CHECKLIST:
- [ ] nextTick vs setImmediate vs setTimeout order bata sakta hu?
- [ ] Backpressure kya hai — ek line mein explain?
- [ ] Worker thread vs cluster — kab kya?
- [ ] asyncHandler wrapper kyu chahiye Express mein?

---

# 🔨 PART 2 — Backend Machine Coding Questions

> Frontend mein 5-step formula tha. Backend ka bhi hai:
> ```
> STEP 1: API contract likho      → endpoints, request/response shape
> STEP 2: Data structure socho    → Map? Array? DB schema?
> STEP 3: Happy path code karo    → core logic
> STEP 4: Edge cases              → invalid input, race, limits
> STEP 5: Bolo kya improve karoge → persistence, distributed, monitoring
> ```

---

## Q1️⃣ Rate Limiter 👑 (backend ka debounce — SABSE common)

### 🧠 2 popular algorithms
- **Token Bucket** — bucket mein tokens, har request 1 token kharch, refill hota rehta hai. Bursts allowed.
- **Sliding Window Log** — timestamps store karo, window ke bahar wale hatao, count check. Accurate.

### 💻 Sliding Window (Express middleware)
```js
function rateLimiter({ windowMs = 60000, maxRequests = 10 } = {}) {
  const requests = new Map();   // ip → [timestamps]

  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();

    const timestamps = (requests.get(ip) || [])
      .filter(t => now - t < windowMs);      // window ke bahar wale hatao

    if (timestamps.length >= maxRequests) {
      return res.status(429).json({
        error: "Too many requests",
        retryAfter: Math.ceil((timestamps[0] + windowMs - now) / 1000),
      });
    }

    timestamps.push(now);
    requests.set(ip, timestamps);
    next();
  };
}

app.use("/api", rateLimiter({ windowMs: 60000, maxRequests: 100 }));
```

### 💻 Token Bucket (follow-up version)
```js
class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.capacity = capacity;
    this.tokens = capacity;
    this.refillPerSec = refillPerSec;
    this.lastRefill = Date.now();
  }

  tryConsume() {
    // Lazy refill — request aane pe hi calculate karo
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.lastRefill = now;

    if (this.tokens >= 1) {
      this.tokens -= 1;
      return true;
    }
    return false;
  }
}
```

### 🎤 Follow-up ka jawab ready rakho:
> **"Multiple servers ho to?"** → "In-memory Map kaam nahi karega — Redis use karunga, INCR + EXPIRE ya sorted set se sliding window, taaki saare servers same counter share karein."

---

## Q2️⃣ LRU Cache (DSA + backend dono mein aata hai)

### 🧠 Trick
> JS ka `Map` **insertion order yaad rakhta hai** — isi se O(1) LRU ban jata hai. Linked list ki zaroorat hi nahi!

```js
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);          // nikalo...
    this.cache.set(key, value);      // ...end pe wapas daalo = "recently used"
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) this.cache.delete(key);
    if (this.cache.size >= this.capacity) {
      const oldest = this.cache.keys().next().value;   // Map ka pehla = sabse purana
      this.cache.delete(oldest);
    }
    this.cache.set(key, value);
  }
}
```

### 🎤 Bolo:
> "Map insertion-ordered hai, to delete+set se recency maintain hoti hai — dono operations O(1). Agar interviewer linked list + hashmap wala classic version maange to wo bhi bana sakta hu."

---

## Q3️⃣ In-Memory Cache with TTL

```js
class TTLCache {
  constructor() {
    this.store = new Map();   // key → { value, expiresAt }
  }

  set(key, value, ttlMs) {
    this.store.set(key, { value, expiresAt: Date.now() + ttlMs });
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {     // 🔑 LAZY expiry — read pe check
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  // Active cleanup (memory ke liye) — optional interval
  startCleanup(intervalMs = 60000) {
    this.cleanupId = setInterval(() => {
      const now = Date.now();
      for (const [key, entry] of this.store) {
        if (now > entry.expiresAt) this.store.delete(key);
      }
    }, intervalMs);
    this.cleanupId.unref();   // 🔑 process ko zinda na rakhe sirf iske liye
  }
}
```

### 🎤 Senior point:
> "Lazy expiry (read pe) + periodic sweep dono lagaye — Redis bhi yahi combo use karta hai. `unref()` se cleanup timer process exit block nahi karta."

---

## Q4️⃣ URL Shortener (API design + encoding)

```js
const express = require("express");
const app = express();
app.use(express.json());

const urlMap = new Map();       // code → longUrl
const reverseMap = new Map();   // longUrl → code (duplicate avoid)
let counter = 1000000;          // base62 ke liye seed

const CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function toBase62(num) {
  let str = "";
  while (num > 0) {
    str = CHARS[num % 62] + str;
    num = Math.floor(num / 62);
  }
  return str;
}

// POST /shorten  { "url": "https://very-long-url.com/..." }
app.post("/shorten", (req, res) => {
  const { url } = req.body;
  try { new URL(url); } catch { return res.status(400).json({ error: "Invalid URL" }); }

  if (reverseMap.has(url)) {
    return res.json({ shortUrl: `https://sho.rt/${reverseMap.get(url)}` });
  }

  const code = toBase62(counter++);
  urlMap.set(code, url);
  reverseMap.set(url, code);
  res.status(201).json({ shortUrl: `https://sho.rt/${code}` });
});

// GET /:code → redirect
app.get("/:code", (req, res) => {
  const url = urlMap.get(req.params.code);
  if (!url) return res.status(404).json({ error: "Not found" });
  res.redirect(301, url);
});
```

### 🎤 Follow-ups ke ready jawab:
- **"Counter predictable hai"** → "Random 7-char code + collision retry, ya counter ko shuffle/obfuscate karo"
- **"Scale?"** → "DB (Postgres) + Redis cache hot URLs ke liye; counter ke liye DB sequence ya Snowflake IDs"
- **301 vs 302?** → "301 permanent (browser cache karta hai, analytics miss), 302/307 agar clicks track karne hain"

---

## Q5️⃣ JWT Auth — Access + Refresh Token Flow

```js
const jwt = require("jsonwebtoken");

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;
const refreshStore = new Set();   // production: Redis/DB

// LOGIN
app.post("/login", async (req, res) => {
  const user = await validateCredentials(req.body);   // bcrypt.compare andar
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const accessToken = jwt.sign({ id: user.id, role: user.role }, ACCESS_SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: "7d" });
  refreshStore.add(refreshToken);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,    // 🔑 JS access nahi = XSS safe
    secure: true,
    sameSite: "strict",
  });
  res.json({ accessToken });
});

// AUTH MIDDLEWARE
function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];   // "Bearer <token>"
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = jwt.verify(token, ACCESS_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

// REFRESH
app.post("/refresh", (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token || !refreshStore.has(token)) return res.status(401).json({ error: "Invalid refresh" });
  try {
    const payload = jwt.verify(token, REFRESH_SECRET);
    const accessToken = jwt.sign({ id: payload.id }, ACCESS_SECRET, { expiresIn: "15m" });
    res.json({ accessToken });
  } catch {
    refreshStore.delete(token);
    res.status(401).json({ error: "Expired refresh" });
  }
});

// Role check — middleware factory
const requireRole = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ error: "Forbidden" });

app.delete("/admin/users/:id", auth, requireRole("admin"), handler);
```

### ⚡ Recall — interviewer yahi 4 cheezein sunna chahta hai:
1. Access token **short-lived** (15m), refresh **long-lived** (7d)
2. Refresh token **httpOnly cookie** mein — XSS se safe
3. Refresh tokens **server pe store** — logout/revoke possible
4. **401** = kaun ho pata nahi, **403** = pata hai par allowed nahi

---

## Q6️⃣ Job Queue with Retry + Exponential Backoff 🔥

```js
class JobQueue {
  constructor({ concurrency = 2, maxRetries = 3 } = {}) {
    this.queue = [];
    this.running = 0;
    this.concurrency = concurrency;
    this.maxRetries = maxRetries;
  }

  add(taskFn, meta = {}) {
    return new Promise((resolve, reject) => {
      this.queue.push({ taskFn, meta, attempts: 0, resolve, reject });
      this.process();
    });
  }

  async process() {
    if (this.running >= this.concurrency || this.queue.length === 0) return;

    const job = this.queue.shift();
    this.running++;

    try {
      const result = await job.taskFn();
      job.resolve(result);
    } catch (err) {
      job.attempts++;
      if (job.attempts <= this.maxRetries) {
        const delay = Math.pow(2, job.attempts) * 1000;   // 2s, 4s, 8s — exponential
        console.log(`Retry ${job.attempts} in ${delay}ms`);
        setTimeout(() => {
          this.queue.push(job);     // wapas queue mein
          this.process();
        }, delay);
      } else {
        job.reject(err);            // dead letter — max retries khatam
      }
    } finally {
      this.running--;
      this.process();               // agla job uthao
    }
  }
}

// Use:
const queue = new JobQueue({ concurrency: 3, maxRetries: 3 });
queue.add(() => sendEmail(user), { type: "email" });
```

### 🎤 Senior points:
> "Exponential backoff isliye taaki failing service pe hammer na ho. Production mein BullMQ (Redis-backed) use karunga — persistence, dead-letter queue, aur restarts pe jobs survive karte hain. Jitter bhi add karta taaki thundering herd na ho."

---

## Q7️⃣ Pagination API — Offset vs Cursor

```js
// ❌ Offset — page 10000 pe SLOW (DB ko 10000*20 rows skip karni padti hain)
// GET /posts?page=3&limit=20
app.get("/posts", async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(100, parseInt(req.query.limit) || 20);  // 🔑 cap lagao
  const posts = await db.query(
    "SELECT * FROM posts ORDER BY id DESC LIMIT $1 OFFSET $2",
    [limit, (page - 1) * limit]
  );
  res.json({ data: posts, page, limit });
});

// ✅ Cursor — har page same speed + naya data insert ho to duplicate/skip nahi
// GET /posts?cursor=12345&limit=20
app.get("/posts", async (req, res) => {
  const limit = Math.min(100, parseInt(req.query.limit) || 20);
  const cursor = req.query.cursor;

  const posts = await db.query(
    cursor
      ? "SELECT * FROM posts WHERE id < $1 ORDER BY id DESC LIMIT $2"
      : "SELECT * FROM posts ORDER BY id DESC LIMIT $1",
    cursor ? [cursor, limit + 1] : [limit + 1]      // 🔑 +1 = "hasMore" pata chalega
  );

  const hasMore = posts.length > limit;
  const data = hasMore ? posts.slice(0, limit) : posts;

  res.json({
    data,
    nextCursor: hasMore ? data[data.length - 1].id : null,
  });
});
```

### ⚡ Recall:
|                                    | Offset           | Cursor                 |
| ---------------------------------- | ---------------- | ---------------------- |
| Speed deep pages pe                | Slow             | Same hamesha           |
| "Page 5 pe jao"                    | ✅                | ❌ (sirf next/prev)     |
| Realtime feeds (insert hote rehte) | Duplicates/skips | ✅ Stable               |
| Use                                | Admin tables     | Infinite scroll, feeds |

---

## Q8️⃣ SSE — LLM Token Streaming (AI Engineer special 🤖)

> **Ye tumhare liye GOLD hai** — Full Stack AI roles mein "ChatGPT jaisa streaming kaise karoge" pakka aata hai. Aur tumne NewCode/AIChatWave mein ye KIYA hai — bas clean version yaad rakho.

```js
// SERVER — Server-Sent Events
app.post("/chat", async (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const abort = new AbortController();
  req.on("close", () => abort.abort());      // 🔑 client gaya → LLM call cancel ($$ bachao)

  try {
    const stream = await llm.stream(req.body.messages, { signal: abort.signal });

    for await (const chunk of stream) {
      res.write(`data: ${JSON.stringify({ token: chunk.text })}\n\n`);  // SSE format
    }
    res.write("data: [DONE]\n\n");
  } catch (err) {
    res.write(`data: ${JSON.stringify({ error: "Stream failed" })}\n\n`);
  } finally {
    res.end();
  }
});

// CLIENT — fetch + ReadableStream
async function chat(messages, onToken) {
  const res = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const lines = buffer.split("\n\n");
    buffer = lines.pop();                     // adhuri line buffer mein rakho
    for (const line of lines) {
      const data = line.replace("data: ", "");
      if (data === "[DONE]") return;
      onToken(JSON.parse(data).token);
    }
  }
}
```

### 🎤 SSE vs WebSocket ka ready jawab:
> "Chat streaming one-directional hai (server→client), to SSE kaafi hai — simple HTTP, auto-reconnect built-in, proxies friendly. WebSocket tab jab bi-directional chahiye — collaborative editing, multiplayer. Maine AIChatWave mein yahi pattern use kiya hai with Vercel AI SDK."

---

## Q9️⃣ Webhook Handler with Idempotency

> Tumne Polar webhooks handle kiye hain — ye uska interview version.

```js
const processedEvents = new Set();   // production: DB unique constraint / Redis

app.post("/webhooks/payment",
  express.raw({ type: "application/json" }),   // 🔑 RAW body — signature ke liye
  async (req, res) => {
    // 1. Signature verify — warna koi bhi fake event bhej dega
    const signature = req.headers["x-signature"];
    const expected = crypto
      .createHmac("sha256", process.env.WEBHOOK_SECRET)
      .update(req.body)
      .digest("hex");
    if (signature !== expected) return res.status(401).send("Invalid signature");

    const event = JSON.parse(req.body);

    // 2. Idempotency — same event do baar aaya? (providers retry karte hain!)
    if (processedEvents.has(event.id)) {
      return res.status(200).send("Already processed");   // 🔑 200 hi bhejo
    }

    // 3. ACK FAST, process async — provider ka timeout 5-10s hota hai
    res.status(200).send("OK");

    processedEvents.add(event.id);
    queue.add(() => handlePaymentEvent(event));   // heavy kaam queue mein
  }
);
```

### ⚡ 3 commandments of webhooks:
1. **Verify signature** (HMAC) — raw body pe, parsed pe nahi
2. **Idempotent raho** — event.id dedupe karo, retries aate HAIN
3. **Fast ACK** — 200 turant do, processing background mein

---

### ✅ PART 2 CHECKLIST:
- [ ] Rate limiter + "Redis pe kaise" follow-up ready?
- [ ] LRU Map trick samajh aayi (delete + set)?
- [ ] JWT flow ke 4 points bina dekhe bol sakta hu?
- [ ] SSE streaming — apne AIChatWave experience se connect kar ke explain kar sakta hu?

---

# 🗄️ PART 3 — SQL / PostgreSQL (Full Stack rounds ka silent killer)

> Log React-Node mein hero hote hain, SQL pe atak jate hain. 30 min yahan = round bach gaya.

---

## 1️⃣ Joins — 10 second visual
```
INNER JOIN  → sirf MATCH hone wale (intersection)
LEFT JOIN   → left ke SAB + right ka match (na mile to NULL)
RIGHT JOIN  → ulta
FULL OUTER  → dono ke sab
```

```sql
-- "Wo users jinhone KOI order nahi kiya" (classic!)
SELECT u.name
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE o.id IS NULL;          -- 🔑 LEFT JOIN + IS NULL = "missing" pattern
```

## 2️⃣ GROUP BY + HAVING
```sql
-- "Har user ka total spend, sirf 1000+ wale"
SELECT u.name, SUM(o.amount) AS total_spend
FROM users u
JOIN orders o ON o.user_id = u.id
GROUP BY u.id, u.name
HAVING SUM(o.amount) > 1000     -- 🔑 WHERE = rows filter, HAVING = groups filter
ORDER BY total_spend DESC;
```

## 3️⃣ Top-N per group (window functions — senior favourite 🔥)
```sql
-- "Har category ka sabse mehenga product"
SELECT * FROM (
  SELECT p.*,
    ROW_NUMBER() OVER (
      PARTITION BY category      -- har category ka apna counter
      ORDER BY price DESC
    ) AS rn
  FROM products p
) ranked
WHERE rn = 1;

-- Top 3 chahiye? → WHERE rn <= 3. Bas.
```

```sql
-- Second highest salary (har interview mein kabhi na kabhi)
SELECT DISTINCT salary FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;
```

## 4️⃣ N+1 Problem (ORM users ka hidden bug)
```js
// ❌ N+1 — 1 query users + N queries orders
const users = await db.user.findMany();
for (const user of users) {
  user.orders = await db.order.findMany({ where: { userId: user.id } });
}

// ✅ Fix 1: JOIN / include
const users = await db.user.findMany({ include: { orders: true } });

// ✅ Fix 2: Batch — 2 queries total
const users = await db.user.findMany();
const orders = await db.order.findMany({
  where: { userId: { in: users.map(u => u.id) } },
});
// phir JS mein group kar lo
```

## 5️⃣ Index — kab kaam karta, kab nahi
```sql
CREATE INDEX idx_orders_user_id ON orders(user_id);

-- ✅ Index use HOGA:
WHERE user_id = 5
WHERE created_at > '2026-01-01'         (agar index hai)
WHERE email LIKE 'deep%'                 (prefix)

-- ❌ Index use NAHI hoga:
WHERE LOWER(email) = '...'               (function laga diya — functional index chahiye)
WHERE email LIKE '%deep%'                (leading wildcard)
```

### 🎤 Bolo:
> "Index read fast karta hai par write slow (har insert pe index update). Isliye main sirf query patterns dekh ke index banata hu — EXPLAIN ANALYZE se verify karke."

## 6️⃣ Transaction (payment-type questions mein MUST)
```js
// "A se B ko paise transfer karo" — dono update ya dono nahi
await db.$transaction(async (tx) => {
  const sender = await tx.account.update({
    where: { id: senderId },
    data: { balance: { decrement: amount } },
  });
  if (sender.balance < 0) throw new Error("Insufficient funds");  // → ROLLBACK

  await tx.account.update({
    where: { id: receiverId },
    data: { balance: { increment: amount } },
  });
});  // throw = sab undo. ACID ka A = Atomicity.
```

---

# 🎯 PART 4 — Backend Round Strategy + 7-Day Plan (Day 11–17)

## 🎤 Backend machine coding mein interviewer YE check karta hai:
1. **API design sense** — status codes sahi (200/201/400/401/403/404/429), validation, error shape consistent
2. **Data structure choice** — Map vs Array vs DB, aur KYU
3. **Edge cases khud bolna** — race conditions, limits, invalid input
4. **Scale ka jawab** — "ye in-memory hai, production mein Redis/DB" — ye line har answer mein fit hoti hai

## 🪄 Magic phrases (backend edition):
- "Pehle API contract define karta hu, phir implementation"
- "Ye in-memory solution hai — production mein Redis use karunga for multi-server"
- "Yahan idempotency zaroori hai kyunki retries aa sakte hain"
- "Write path slow ho jayega, isliye index sirf zaroori columns pe"
- "Maine ye pattern apne product mein use kiya hai" ← **tumhara unfair advantage, use it!**

## 📅 Day 11–17 Plan:

| Day | Subah (60 min)                 | Shaam (60 min)                                                                   |
| --- | ------------------------------ | -------------------------------------------------------------------------------- |
| 11  | Node event loop + output Q     | Rate Limiter (dono versions)                                                     |
| 12  | Streams + backpressure         | LRU + TTL Cache                                                                  |
| 13  | Worker threads vs cluster      | URL Shortener (full API)                                                         |
| 14  | Error handling patterns        | JWT Auth flow (poora)                                                            |
| 15  | SQL: joins + group by + top-N  | Job Queue with retry                                                             |
| 16  | SQL: N+1 + index + transaction | **SSE LLM Streaming** (apne products se connect karo)                            |
| 17  | 🧘 Buffer + revision            | 🏆 MOCK: "Build a rate-limited URL shortener API with auth" — 60 min, sab combine |

## 🏁 Day 17 ke baad kya?
**Full Stack System Design** — last missing piece. Tab milte hain. 🚀

*Volume 3 complete. Frontend + Backend + AI = poora Full Stack AI Engineer. Ab sirf reps bache hain.* 💪