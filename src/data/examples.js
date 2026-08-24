// Node.js code examples, keyed by module slug. Merged onto modules at seed/build time
// and rendered as an "Example (Node.js)" code block. Kept dependency-light and illustrative.

export const EXAMPLES = {
  // ── Architecture Algorithms ──────────────────────────────────────────────
  'algo-noisy-neighbor': `// Per-tenant bulkhead: cap concurrent work per tenant so one can't starve others
class Bulkhead {
  constructor(maxPerTenant = 5) { this.max = maxPerTenant; this.inUse = new Map(); }
  async run(tenantId, task) {
    const cur = this.inUse.get(tenantId) || 0;
    if (cur >= this.max) throw new Error('tenant ' + tenantId + ' at capacity'); // shed or queue
    this.inUse.set(tenantId, cur + 1);
    try { return await task(); }
    finally { this.inUse.set(tenantId, this.inUse.get(tenantId) - 1); }
  }
}
const bulkhead = new Bulkhead(5);
// await bulkhead.run(req.tenantId, () => handleRequest(req));`,

  'algo-rate-limiting': `// Token-bucket rate limiter (in-memory; use Redis + Lua for a distributed fleet)
class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.capacity = capacity; this.tokens = capacity;
    this.refillPerSec = refillPerSec; this.last = Date.now();
  }
  allow(cost = 1) {
    const now = Date.now();
    this.tokens = Math.min(this.capacity, this.tokens + ((now - this.last) / 1000) * this.refillPerSec);
    this.last = now;
    if (this.tokens >= cost) { this.tokens -= cost; return true; }
    return false;
  }
}
const bucket = new TokenBucket(10, 5); // 5 req/sec, burst up to 10
function rateLimit(req, res, next) {
  if (bucket.allow()) return next();
  res.set('Retry-After', '1').status(429).json({ error: 'rate limited' });
}`,

  'algo-load-balancing': `// Power-of-Two-Choices: pick 2 random servers, route to the less loaded
function pickServer(servers) {
  const a = servers[Math.floor(Math.random() * servers.length)];
  const b = servers[Math.floor(Math.random() * servers.length)];
  return a.activeConns <= b.activeConns ? a : b;
}
const servers = [{ id: 's1', activeConns: 0 }, { id: 's2', activeConns: 0 }, { id: 's3', activeConns: 0 }];
function handle() {
  const s = pickServer(servers);
  s.activeConns++;                     // on request start
  return () => { s.activeConns--; };   // call the returned fn on request end
}`,

  'algo-consistent-hashing': `const crypto = require('crypto');
function hash(s) { return parseInt(crypto.createHash('md5').update(s).digest('hex').slice(0, 8), 16); }

class HashRing {
  constructor(vnodes = 100) { this.vnodes = vnodes; this.ring = []; }   // [{ h, node }]
  add(node) {
    for (let i = 0; i < this.vnodes; i++) this.ring.push({ h: hash(node + '#' + i), node });
    this.ring.sort((a, b) => a.h - b.h);
  }
  get(key) {
    const h = hash(key);
    const v = this.ring.find((r) => r.h >= h) || this.ring[0]; // first vnode clockwise
    return v.node;
  }
}
const ring = new HashRing();
['cache-a', 'cache-b', 'cache-c'].forEach((n) => ring.add(n));
console.log(ring.get('user:42')); // stable server; only K/N keys move if a node leaves`,

  'algo-caching-eviction': `// O(1) LRU using JS Map (insertion-ordered): the oldest key is the Map's first entry
class LRU {
  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return undefined;
    const v = this.map.get(key);
    this.map.delete(key); this.map.set(key, v); // mark most-recently-used
    return v;
  }
  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    else if (this.map.size >= this.capacity) this.map.delete(this.map.keys().next().value); // evict LRU
    this.map.set(key, value);
  }
}
const cache = new LRU(2);
cache.set('a', 1); cache.set('b', 2); cache.get('a'); cache.set('c', 3); // evicts 'b'
console.log([...cache.map.keys()]); // ['a', 'c']`,

  'algo-probabilistic': `const crypto = require('crypto');
class BloomFilter {
  constructor(size = 1024, k = 3) { this.size = size; this.k = k; this.bits = new Uint8Array(size); }
  positions(item) {
    const h = crypto.createHash('sha256').update(item).digest();
    return Array.from({ length: this.k }, (_, i) => h.readUInt32BE(i * 4) % this.size);
  }
  add(item) { this.positions(item).forEach((i) => (this.bits[i] = 1)); }
  mightContain(item) { return this.positions(item).every((i) => this.bits[i] === 1); }
}
const bf = new BloomFilter();
bf.add('user@x.com');
console.log(bf.mightContain('user@x.com')); // true  (no false negatives)
console.log(bf.mightContain('nope@x.com')); // usually false (small false-positive rate)`,

  'algo-consensus': `// Quorum write: commit only if a MAJORITY of replicas ack (R + W > N => strong reads)
async function quorumWrite(replicas, value) {
  const need = Math.floor(replicas.length / 2) + 1;                 // majority
  const results = await Promise.allSettled(replicas.map((r) => r.write(value)));
  const acks = results.filter((r) => r.status === 'fulfilled').length;
  if (acks < need) throw new Error('quorum not reached: ' + acks + '/' + replicas.length);
  return { acks, committed: true };
}
// With 3 replicas, W=2 and R=2 -> every read overlaps the latest write.`,

  'algo-resilience': `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Retry with exponential backoff + jitter (idempotent calls only)
async function retry(fn, tries = 4, base = 100) {
  for (let i = 0; i < tries; i++) {
    try { return await fn(); }
    catch (e) {
      if (i === tries - 1) throw e;
      await sleep(base * 2 ** i + Math.random() * base); // backoff + jitter
    }
  }
}

// Minimal circuit breaker: open after N failures, fail fast during cooldown
class CircuitBreaker {
  constructor(threshold = 5, cooldownMs = 10000) {
    this.threshold = threshold; this.cooldownMs = cooldownMs; this.fails = 0; this.openedAt = 0;
  }
  async call(fn) {
    if (this.fails >= this.threshold && Date.now() - this.openedAt < this.cooldownMs) throw new Error('circuit open');
    try { const r = await fn(); this.fails = 0; return r; }
    catch (e) { if (++this.fails >= this.threshold) this.openedAt = Date.now(); throw e; }
  }
}`,

  'algo-distributed-data': `// Idempotent consumer: dedupe by event id so at-least-once delivery is safe to replay
const processed = new Set(); // in prod: a table / Redis with TTL (the "inbox")
async function handleEvent(evt, db) {
  if (processed.has(evt.id)) return;               // already handled -> no-op
  await db.transaction(async (tx) => {
    await tx.apply(evt);                            // business change
    await tx.markProcessed(evt.id);                 // record id in the SAME transaction
  });
  processed.add(evt.id);
}
// Producer side uses the Outbox: write the event in the same tx as the change,
// then a relay / CDC (Debezium) publishes it -> no lost or double events.`,

  // ── Data Structures & Algorithms ─────────────────────────────────────────
  'dsa-complexity': `// O(n) vs O(n^2): same result, very different scaling
function hasDupLinear(arr) {          // O(n) time, O(n) space
  const seen = new Set();
  for (const x of arr) { if (seen.has(x)) return true; seen.add(x); }
  return false;
}
function hasDupQuadratic(arr) {       // O(n^2) time, O(1) space
  for (let i = 0; i < arr.length; i++)
    for (let j = i + 1; j < arr.length; j++)
      if (arr[i] === arr[j]) return true;
  return false;
}
// As n doubles, the linear version does ~2x work; the quadratic does ~4x.`,

  'dsa-arrays': `// Longest substring without repeating characters - O(n) sliding window
function longestUnique(s) {
  const seen = new Map();
  let start = 0, best = 0;
  for (let end = 0; end < s.length; end++) {
    const c = s[end];
    if (seen.has(c) && seen.get(c) >= start) start = seen.get(c) + 1; // shrink window
    seen.set(c, end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}
console.log(longestUnique('abcabcbb')); // 3  ('abc')`,

  'dsa-hashing': `// Two-sum in O(n) with a hash map
function twoSum(nums, target) {
  const idx = new Map();               // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (idx.has(need)) return [idx.get(need), i];
    idx.set(nums[i], i);
  }
  return null;
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]`,

  'dsa-linked-lists': `class Node { constructor(v) { this.val = v; this.next = null; } }

function reverse(head) {                // O(n) time, O(1) space
  let prev = null;
  while (head) { const nxt = head.next; head.next = prev; prev = head; head = nxt; }
  return prev;
}
function hasCycle(head) {               // Floyd's tortoise and hare
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next; fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}`,

  'dsa-trees': `class TreeNode { constructor(v) { this.val = v; this.left = this.right = null; } }

function insert(root, v) {
  if (!root) return new TreeNode(v);
  if (v < root.val) root.left = insert(root.left, v);
  else root.right = insert(root.right, v);
  return root;
}
function inorder(root, out = []) {      // sorted order for a BST
  if (!root) return out;
  inorder(root.left, out); out.push(root.val); inorder(root.right, out);
  return out;
}
let root = null;
[5, 3, 7, 1, 4].forEach((v) => (root = insert(root, v)));
console.log(inorder(root)); // [1, 3, 4, 5, 7]`,

  'dsa-graphs': `// BFS shortest path in an unweighted graph (adjacency list)
function shortestPath(graph, start, goal) {
  const q = [[start]];
  const seen = new Set([start]);
  while (q.length) {
    const path = q.shift();
    const node = path[path.length - 1];
    if (node === goal) return path;
    for (const next of graph[node] || []) {
      if (!seen.has(next)) { seen.add(next); q.push([...path, next]); }
    }
  }
  return null;
}
const g = { A: ['B', 'C'], B: ['D'], C: ['D'], D: [] };
console.log(shortestPath(g, 'A', 'D')); // ['A', 'B', 'D']`,

  'dsa-dp': `// Coin change (fewest coins) - top-down memoized recursion
function coinChange(coins, amount, memo = new Map()) {
  if (amount === 0) return 0;
  if (amount < 0) return Infinity;
  if (memo.has(amount)) return memo.get(amount);
  let best = Infinity;
  for (const c of coins) best = Math.min(best, 1 + coinChange(coins, amount - c, memo));
  memo.set(amount, best);
  return best;
}
const r = coinChange([1, 3, 4], 6);
console.log(r === Infinity ? -1 : r); // 2  (3 + 3)`,

  // ── Databases ────────────────────────────────────────────────────────────
  'db-fundamentals': `// Junction table models a many-to-many (students <-> courses); PK prevents dup enrolments
const ddl = [
  'CREATE TABLE students (id serial PRIMARY KEY, name text)',
  'CREATE TABLE courses  (id serial PRIMARY KEY, title text)',
  'CREATE TABLE enrolments (' +
  '  student_id int REFERENCES students(id),' +
  '  course_id  int REFERENCES courses(id),' +
  '  PRIMARY KEY (student_id, course_id))',
];`,

  'db-sql': `const { Pool } = require('pg');          // npm i pg
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Top 10 customers by revenue in the last 30 days - parameterized (no SQL injection)
async function topCustomers() {
  const { rows } = await pool.query(
    'SELECT c.id, c.name, SUM(o.total) AS revenue ' +
    'FROM orders o JOIN customers c ON c.id = o.customer_id ' +
    "WHERE o.created_at > now() - interval '30 days' " +
    'GROUP BY c.id, c.name ORDER BY revenue DESC LIMIT 10'
  );
  return rows;
}`,

  'db-indexing': `const { Pool } = require('pg');
const pool = new Pool();

// Composite index: equality column first, then the sort/range column
await pool.query('CREATE INDEX IF NOT EXISTS idx_orders_cust_date ON orders (customer_id, created_at DESC)');

// Confirm the planner uses it (look for Index Scan, not Seq Scan)
const { rows } = await pool.query(
  'EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = $1 ORDER BY created_at DESC LIMIT 20',
  [42]
);
rows.forEach((r) => console.log(r['QUERY PLAN']));`,

  'db-transactions': `const { Pool } = require('pg');
const pool = new Pool();

// Money transfer inside one ACID transaction
async function transfer(fromId, toId, amount) {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // atomic conditional debit - the row count is 0 if funds are insufficient
    const r = await client.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1', [amount, fromId]);
    if (r.rowCount === 0) throw new Error('insufficient funds');
    await client.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [amount, toId]);
    await client.query('COMMIT');
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
}`,

  'db-nosql-mongodb': `const mongoose = require('mongoose');    // npm i mongoose

// Embed comments (bounded, read together) rather than a separate collection
const commentSchema = new mongoose.Schema({ body: String, author: String }, { _id: false });
const postSchema = new mongoose.Schema({
  title: String,
  comments: [commentSchema],             // one read returns the whole post + comments
});
const Post = mongoose.model('Post', postSchema);

async function addComment(postId, comment) {
  return Post.updateOne({ _id: postId }, { $push: { comments: comment } }); // atomic push
}`,

  // ── Node.js & Backend ────────────────────────────────────────────────────
  'node-async': `// Blocking the event loop stalls ALL requests - offload CPU work to a worker
const { Worker } = require('worker_threads');
function heavy(data) {
  return new Promise((resolve, reject) => {
    const w = new Worker('./cpu-task.js', { workerData: data });
    w.on('message', resolve);
    w.on('error', reject);
  });
}
// Parallel I/O with Promise.all (concurrent, not sequential)
async function load(ids) {
  return Promise.all(ids.map((id) => fetchUser(id)));
}`,

  'node-fundamentals': `const fs = require('fs');
const zlib = require('zlib');
const { pipeline } = require('stream/promises');

// Stream + gzip a huge file without loading it into memory (pipeline handles backpressure)
async function gzipFile(src, dest) {
  await pipeline(
    fs.createReadStream(src),
    zlib.createGzip(),
    fs.createWriteStream(dest)
  );
  console.log('done');
}`,

  'node-express': `const express = require('express');      // npm i express
const app = express();
app.use(express.json());

function auth(req, res, next) {
  if (!req.headers.authorization) return res.status(401).json({ error: 'no token' });
  next();
}

app.get('/tasks/:id', auth, async (req, res, next) => {
  try {
    const task = await db.getTask(req.params.id);
    if (!task) return res.status(404).json({ error: 'not found' });
    res.json(task);
  } catch (e) { next(e); }               // forward to the central error handler
});

// Central error handler MUST have 4 args
app.use((err, req, res, next) => res.status(500).json({ error: err.message }));`,

  'node-auth': `const jwt = require('jsonwebtoken');     // npm i jsonwebtoken bcrypt
const bcrypt = require('bcrypt');

async function register(password) {
  return bcrypt.hash(password, 12);      // slow, salted hash - never store plaintext
}
async function login(user, password) {
  if (!(await bcrypt.compare(password, user.hash))) throw new Error('bad credentials');
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '15m' });
}
function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET); // throws if tampered or expired
}`,

  'node-data': `const { createClient } = require('redis'); // npm i redis
const redis = createClient();
await redis.connect();

// Cache-aside: check cache, fall back to DB, set with TTL
async function getUser(id) {
  const key = 'user:' + id;
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  const user = await db.findUser(id);
  await redis.set(key, JSON.stringify(user), { EX: 300 }); // 5-min TTL
  return user;
}
// On update: await redis.del('user:' + id)   // invalidate`,

  'node-production': `const cluster = require('cluster');
const os = require('os');

if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());       // one worker per core, shared port
  cluster.on('exit', () => cluster.fork());      // restart crashed workers
} else {
  const server = require('./app').listen(3000);
  // graceful shutdown: stop accepting, drain in-flight, then exit
  process.on('SIGTERM', () => server.close(() => process.exit(0)));
}`,

  // ── Low-Level Design ─────────────────────────────────────────────────────
  'lld-solid': `// Dependency Inversion: depend on abstractions, inject the implementation
class ReportService {
  constructor({ db, mailer }) { this.db = db; this.mailer = mailer; } // injected deps
  async run() {
    const rows = await this.db.query('SELECT ...');
    await this.mailer.send('report', rows);
  }
}
// Prod:  new ReportService({ db: pgDb, mailer: sesMailer })
// Tests: new ReportService({ db: fakeDb, mailer: fakeMailer })  // trivially mockable`,

  'lld-creational': `// Factory: callers depend on the Notifier interface, not concrete classes
class EmailSender { send(msg) { /* ... */ } }
class SmsSender   { send(msg) { /* ... */ } }
class PushSender  { send(msg) { /* ... */ } }

function notifierFor(channel) {
  switch (channel) {
    case 'email': return new EmailSender();
    case 'sms':   return new SmsSender();
    case 'push':  return new PushSender();
    default: throw new Error('unknown channel: ' + channel);
  }
}
notifierFor('sms').send('hello'); // caller never news up a concrete class`,

  'lld-structural-behavioral': `// Strategy: swap the algorithm at runtime
const discounts = {
  none:   (total) => total,
  tenPct: (total) => total * 0.9,
  flat50: (total) => Math.max(0, total - 50),
};
function price(total, strategy) { return (discounts[strategy] || discounts.none)(total); }

// Observer: the subject notifies its subscribers on change
class Cart {
  constructor() { this.items = []; this.subs = []; }
  subscribe(fn) { this.subs.push(fn); }
  add(item) { this.items.push(item); this.subs.forEach((fn) => fn(this.items)); }
}`,

  // ── System Design ────────────────────────────────────────────────────────
  'sd-caching': `const { createClient } = require('redis');
const redis = createClient(); await redis.connect();
const inflight = new Map(); // request coalescing: one DB call per hot key

async function getWithCache(key, loader, ttl = 60) {
  const cached = await redis.get(key);
  if (cached) return JSON.parse(cached);
  if (inflight.has(key)) return inflight.get(key);      // coalesce concurrent misses
  const p = (async () => {
    const val = await loader();
    // jittered TTL avoids a synchronized stampede when many keys expire together
    await redis.set(key, JSON.stringify(val), { EX: ttl + Math.floor(Math.random() * 10) });
    inflight.delete(key);
    return val;
  })();
  inflight.set(key, p);
  return p;
}`,

  'sd-communication': `const { SQSClient, SendMessageCommand, ReceiveMessageCommand, DeleteMessageCommand } = require('@aws-sdk/client-sqs');
const sqs = new SQSClient({});
const QueueUrl = process.env.QUEUE_URL;

// Producer: decouple the slow side-effect from the request
async function enqueue(body) {
  await sqs.send(new SendMessageCommand({ QueueUrl, MessageBody: JSON.stringify(body) }));
}
// Consumer: long-poll, process, then delete (ack). The handler must be idempotent.
async function poll() {
  const { Messages = [] } = await sqs.send(new ReceiveMessageCommand({ QueueUrl, WaitTimeSeconds: 20, MaxNumberOfMessages: 10 }));
  for (const m of Messages) {
    await handle(JSON.parse(m.Body));
    await sqs.send(new DeleteMessageCommand({ QueueUrl, ReceiptHandle: m.ReceiptHandle }));
  }
}`,

  // ── Prep 1 (selected deep dives) ─────────────────────────────────────────
  'prep1-merge-intervals': `// Merge overlapping intervals - sort by start, then sweep once. O(n log n)
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [s, e] of intervals) {
    const last = out[out.length - 1];
    if (last && s <= last[1]) last[1] = Math.max(last[1], e); // overlap -> extend
    else out.push([s, e]);
  }
  return out;
}
console.log(merge([[1, 3], [2, 6], [8, 10]])); // [[1, 6], [8, 10]]`,

  'prep1-scale-node': `const cluster = require('cluster');
const os = require('os');
if (cluster.isPrimary) {
  os.cpus().forEach(() => cluster.fork());      // N processes across N cores
  cluster.on('exit', () => cluster.fork());     // self-heal
} else {
  require('http').createServer((req, res) => res.end('ok from ' + process.pid)).listen(3000);
}
// State (sessions, cache) must live in Redis/DB - workers share nothing.`,

  'prep1-optimistic-locking': `// Optimistic lock: update only if the version still matches; retry on conflict
async function updateProfile(db, id, patch) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const { rows } = await db.query('SELECT data, version FROM profiles WHERE id = $1', [id]);
    const { data, version } = rows[0];
    const r = await db.query(
      'UPDATE profiles SET data = $1, version = version + 1 WHERE id = $2 AND version = $3',
      [applyPatch(data, patch), id, version]
    );
    if (r.rowCount === 1) return;               // success
    // else someone updated it first -> loop, re-read, retry
  }
  throw new Error('conflict: too many retries');
}`,

  'prep1-dynamodb': `const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');
const doc = DynamoDBDocumentClient.from(new DynamoDBClient({}));

// Single-table design: PK groups an item collection, SK sorts related items
await doc.send(new PutCommand({ TableName: 'app', Item: { PK: 'USER#42', SK: 'ORDER#1001', total: 99 } }));

// Query one partition, newest first (SK descending)
const { Items } = await doc.send(new QueryCommand({
  TableName: 'app',
  KeyConditionExpression: 'PK = :pk AND begins_with(SK, :sk)',
  ExpressionAttributeValues: { ':pk': 'USER#42', ':sk': 'ORDER#' },
  ScanIndexForward: false,
}));`,

  'prep1-partition-key': `const { Kafka } = require('kafkajs');     // npm i kafkajs
const producer = new Kafka({ brokers: ['localhost:9092'] }).producer();
await producer.connect();

// Same key -> same partition -> ordered per key (e.g. per user or per order)
await producer.send({
  topic: 'orders',
  messages: [{ key: 'user-42', value: JSON.stringify({ orderId: 1001 }) }],
});
// A null key round-robins across partitions (no ordering guarantee).`,

  'prep1-tcp': `const net = require('net');
// Raw TCP: a reliable, ordered byte stream (what HTTP sits on top of)
const server = net.createServer((socket) => {
  socket.write('welcome');
  socket.on('data', (buf) => socket.write(buf));   // echo the stream of bytes back
  socket.on('end', () => console.log('client sent FIN (closed)'));
});
server.listen(9000);`,

  'prep1-cdn': `const express = require('express');
const app = express();
// Content-hashed assets are immutable -> cache hard at the edge and browser
app.use('/static', express.static('public', {
  setHeaders: (res, path) => {
    if (/[.][0-9a-f]{8}[.]/.test(path)) res.set('Cache-Control', 'public, max-age=31536000, immutable');
    else res.set('Cache-Control', 'public, max-age=300');
  },
}));
// Personalized/authenticated responses: res.set('Cache-Control', 'private, no-store')`,

  'prep1-sqs-queue-types': `const { SQSClient, SendMessageCommand } = require('@aws-sdk/client-sqs');
const sqs = new SQSClient({});
// FIFO: MessageGroupId orders within a group; DeduplicationId suppresses duplicates
await sqs.send(new SendMessageCommand({
  QueueUrl: process.env.FIFO_URL,           // queue name must end in .fifo
  MessageBody: JSON.stringify({ paymentId: 'p1' }),
  MessageGroupId: 'account-42',             // ordered per account, parallel across accounts
  MessageDeduplicationId: 'p1',             // same id within 5 min = ignored
}));
// Consumers should STILL be idempotent (dedupe by a business key).`,

  'prep1-sql-scaling': `// Route reads to replicas and writes to the primary
const { Pool } = require('pg');
const primary = new Pool({ host: 'primary' });
const replica = new Pool({ host: 'replica' });
const db = (readOnly) => (readOnly ? replica : primary);

const getOrders  = (userId) => db(true).query('SELECT * FROM orders WHERE user_id = $1', [userId]);
const createOrder = (o)     => db(false).query('INSERT INTO orders (user_id, total) VALUES ($1, $2)', [o.userId, o.total]);
// Read-after-write: read from the PRIMARY for a few seconds to dodge replica lag.`,
};
