// Senior Software Architect — a 15-year-depth track built around System Design.
// The centerpiece is a full System Design Fundamentals track plus HLD case studies,
// finished with the architecture craft and judgment expected at the senior/principal level.
// Deep-dive lessons + verified links; design lessons carry Node.js examples.

const B = { course: 'senior-architect', priority: 1 };
const SD = { ...B, section: 'System Design Fundamentals', badge: 'System Design' };
const CS = { ...B, section: 'Design Case Studies', badge: 'Case Study' };
const CR = { ...B, section: 'Architecture Craft & Leadership', badge: 'Craft' };

export const seniorArchModules = [
  // ------------------------------------------------- System Design Fundamentals
  { ...SD, slug: 'sa-sd-approach', order: 1,
    title: 'The System Design Method',
    tagline: 'A repeatable framework for any design, interview or real.',
    whyItMatters: 'Senior and staff interviews turn on system design, and so does real architecture work. A disciplined method — not memorized diagrams — is what separates an architect from an engineer who has seen a few systems.',
    content: `Great system design is a process, not a grab-bag of components. Use the same structure every time. First, clarify requirements and scope — functional (what the system does) and, crucially, non-functional (scale, latency, availability, consistency, durability). Never design before you know the numbers: ask for daily active users, read/write ratio, data size, and latency targets. Pin the scope explicitly so you solve the right problem.

Second, do back-of-the-envelope estimation: translate users and usage into QPS (queries per second), storage per year, and bandwidth. These numbers decide everything downstream — whether one database suffices or you need sharding, how much cache, how many servers. Third, define the data model and API (the contract) before the boxes, because they constrain the architecture. Fourth, draw the high-level design: client → load balancer → stateless services → data stores, plus caches, queues, and CDNs where the numbers demand them.

Fifth, and where seniority shows, deep-dive the hard parts and discuss trade-offs: which component is the bottleneck, how you shard the hot table, how you keep it available, what breaks at 10× scale. Name trade-offs explicitly (consistency vs availability, latency vs cost, simplicity vs flexibility) and justify choices against the requirements rather than reaching for the most complex option. Finish by identifying bottlenecks and single points of failure and how you\'d address them.

Senior framing: clarify requirements and estimate scale first, design the data model and API before the topology, sketch the high-level design, then deep-dive bottlenecks while naming trade-offs — reasoning from the numbers, not from a remembered reference architecture.`,
    objectives: [
      'Drive a design from functional and non-functional requirements',
      'Estimate QPS, storage, and bandwidth to size the architecture',
      'Deep-dive bottlenecks and justify trade-offs against requirements',
    ],
    resources: [
      { key: 'r1', title: 'The System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', kind: 'article' },
      { key: 'r2', title: 'AWS Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', kind: 'docs' },
      { key: 'r3', title: 'Google SRE Book — Site Reliability Engineering', url: 'https://sre.google/sre-book/table-of-contents/', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-scalability', order: 2,
    title: 'Scalability & Load Balancing',
    tagline: 'Serve more load by adding machines, not bigger ones.',
    whyItMatters: 'Scaling is the first question every design must answer. The patterns — statelessness, horizontal scaling, load balancing — are the foundation everything else builds on.',
    content: `Scalability is the ability to handle growth by adding resources. Vertical scaling (a bigger machine) is simple but capped and a single point of failure; horizontal scaling (more machines) is the path to real scale and availability, and it is the default for web systems. The precondition for horizontal scaling is statelessness: application servers must hold no per-user state locally, so any server can handle any request and you can add or kill servers freely. Push state to shared stores — session in Redis or a token, data in the database — so the compute tier is disposable.

A load balancer spreads traffic across the server pool and is the entry point that makes horizontal scaling and availability work. Distinguish L4 (transport, fast, connection-based) from L7 (application-aware — path/host routing, TLS termination). Algorithms matter: round robin and least-connections cover most cases; consistent hashing for sticky routing to sharded backends. The balancer runs health checks to eject unhealthy nodes and supports connection draining for graceful deploys. Put balancers in every tier that needs to scale, and across availability zones for redundancy.

Scaling reads and writes differ. Reads scale with caching and read replicas; writes scale with partitioning/sharding (its own lesson). Autoscaling adds and removes capacity with demand so you pay for what you use and self-heal failed nodes. The mental model: stateless compute behind load balancers, state in scalable shared stores, reads fanned to caches and replicas, writes partitioned.

Senior framing: scale horizontally on stateless nodes behind load balancers with health checks across zones, externalize all state, and scale reads with caches/replicas and writes with partitioning — leaning on autoscaling for elasticity and self-healing.`,
    objectives: [
      'Contrast vertical vs horizontal scaling and why statelessness enables it',
      'Choose L4/L7 balancing and algorithms with health checks and draining',
      'Scale reads with caches/replicas and writes with partitioning',
    ],
    resources: [
      { key: 'r1', title: 'AWS — Elastic Load Balancing', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html', kind: 'docs' },
      { key: 'r2', title: 'Microsoft — Autoscaling guidance', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/auto-scaling', kind: 'docs' },
      { key: 'r3', title: 'The System Design Primer — scalability', url: 'https://github.com/donnemartin/system-design-primer#scalability', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-caching', order: 3,
    title: 'Caching & CDNs',
    tagline: 'The fastest query is the one you never make.',
    whyItMatters: 'Caching is the highest-leverage performance tool in any large system and a staple of design interviews. Knowing where to cache, which strategy, and how to invalidate separates a working design from a fragile one.',
    content: `Caching stores the result of expensive work close to where it is needed so you avoid repeating it. Caches live at every layer: the browser and a CDN at the edge, an in-memory app cache, a distributed cache (Redis/Memcached) shared across servers, and the database\'s own buffer pool. The CDN is the first line for static and cacheable content — it serves users from edge locations worldwide, slashing latency and origin load, and increasingly caches dynamic content at the edge too.

The patterns differ by how writes flow. Cache-aside (lazy loading) is the common default: the app checks the cache, and on a miss loads from the DB and populates the cache — simple and resilient, but the first request is slow and data can go stale. Write-through writes to cache and DB together (consistent, slower writes); write-back writes to cache first and flushes later (fast, risk of loss). Set TTLs deliberately and choose an eviction policy (LRU is the usual choice) sized to your working set.

Invalidation is the hard part ("one of the two hard things"): stale data is the cost of caching, so pick an invalidation strategy (TTL, write-through, or event-driven eviction) that matches your tolerance. Guard the failure modes: cache stampede (many misses hammer the DB at once — use locks or request coalescing), thundering herd on synchronized expiry (jitter TTLs), and hot keys. Decide what must never be stale and keep it out of the cache or invalidate it synchronously.

Senior framing: layer caches from CDN to app to distributed store, pick cache-aside by default and write-through where consistency matters, set TTLs and LRU to your working set, and treat invalidation plus stampede/hot-key protection as first-class design.`,
    objectives: [
      'Place caches across edge, app, and distributed layers (and CDN)',
      'Choose cache-aside vs write-through/back and TTL/eviction policy',
      'Handle invalidation, stampede, thundering herd, and hot keys',
    ],
    resources: [
      { key: 'r1', title: 'AWS — Caching best practices', url: 'https://aws.amazon.com/caching/best-practices/', kind: 'article' },
      { key: 'r2', title: 'AWS — What is a CDN (CloudFront)?', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html', kind: 'docs' },
      { key: 'r3', title: 'Redis — caching patterns', url: 'https://redis.io/docs/latest/develop/use/patterns/', kind: 'docs' },
    ] },

  { ...SD, slug: 'sa-sd-databases', order: 4,
    title: 'Data Stores: SQL, NoSQL & Indexing',
    tagline: 'Choosing and scaling the stateful heart of the system.',
    whyItMatters: 'The data tier is where most systems succeed or fail at scale, and database choice is one of the few architecture decisions that is genuinely hard to reverse. Senior designs defend it from access patterns.',
    content: `Pick the store from your access patterns and consistency needs, not fashion. Relational databases (Postgres, MySQL) give you joins, flexible queries, and ACID transactions — the right default for complex, consistency-critical domains (orders, payments, anything relational). NoSQL trades some of that for scale and shape: document stores (MongoDB) for aggregate-oriented data, wide-column (Cassandra) and key-value (DynamoDB) for massive write scale with known access paths, and you model the schema around the queries you must serve. The honest summary: relational unless you have a specific reason — extreme scale, a shape that fights the relational model, or a write volume one primary can\'t take.

Indexing is the highest-leverage performance lever: an index turns an O(n) scan into an O(log n) lookup (B-tree), but every index slows writes and costs storage, so index for real query patterns. Understand composite-index column order, covering indexes (the index answers the query without touching the table), and how to read a query plan (EXPLAIN). Beware the ORM N+1 pattern — batch or join instead of a query per row.

Scaling relational reads uses read replicas (asynchronous — accept replication lag and read-your-writes anomalies); scaling writes needs partitioning/sharding (next lesson) or a database built for it. ACID (atomicity, consistency, isolation, durability) is the relational guarantee; many NoSQL stores offer BASE (eventually consistent) instead — know which you have and whether the domain tolerates it. Polyglot persistence (different stores for different needs) is normal at scale.

Senior framing: default to relational/ACID and justify NoSQL from access patterns and scale, index deliberately for real queries while watching write cost and N+1, scale reads with replicas and writes with partitioning, and choose consistency (ACID vs BASE) to the domain.`,
    objectives: [
      'Choose SQL vs NoSQL from access patterns, consistency, and scale',
      'Design indexes for real queries and read query plans',
      'Scale with replicas and understand ACID vs BASE trade-offs',
    ],
    resources: [
      { key: 'r1', title: 'Microsoft — Choose the right data store', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/data-store-overview', kind: 'docs' },
      { key: 'r2', title: 'Use The Index, Luke — SQL indexing', url: 'https://use-the-index-luke.com/', kind: 'article' },
      { key: 'r3', title: 'AWS — SQL vs NoSQL', url: 'https://aws.amazon.com/nosql/', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-sharding', order: 5,
    title: 'Partitioning & Sharding',
    tagline: 'Splitting data across nodes when one database isn\'t enough.',
    whyItMatters: 'When write volume or data size exceeds a single database, sharding is the answer — and the trickiest part of many designs. The choice of partition key makes or breaks the system.',
    content: `Partitioning splits a dataset across multiple nodes so no single machine holds or serves all of it, letting you scale writes and storage beyond one box. Horizontal partitioning (sharding) splits rows across shards; vertical partitioning splits columns/tables by concern. The defining decision is the partition (shard) key. Hash-based partitioning (hash the key to choose a shard) spreads load evenly but kills range queries; range-based partitioning keeps ranges together (good for scans) but risks hot spots when load concentrates in one range; directory-based adds a lookup layer for flexibility at the cost of a dependency.

The dominant failure is the hot shard: a poorly chosen key concentrates load (a celebrity user, a monotonically increasing key, one huge tenant) so one shard is overwhelmed while others idle. Choose a key with high cardinality and even access, and consider composite keys. When you add or remove shards, naive hash(key) mod N remaps almost everything — use consistent hashing so only a small fraction of keys move. Re-sharding a live system is genuinely hard; plan the key to avoid it.

Sharding has real costs you must name: cross-shard queries and joins become expensive or impossible (you denormalize or fan out and merge), distributed transactions are hard (prefer sagas and idempotency), and operational complexity rises. So shard only when you must, and push it off with caching, replicas, and a bigger primary first. Many teams reach for managed stores that shard transparently (DynamoDB, Cassandra, Vitess) to avoid hand-rolling it.

Senior framing: shard only when one primary can\'t take the writes or data, choose a high-cardinality even-access key to avoid hot shards, use consistent hashing to bound re-sharding, and accept the loss of cross-shard joins and transactions by denormalizing and using sagas.`,
    objectives: [
      'Compare hash, range, and directory partitioning and their trade-offs',
      'Choose a shard key that avoids hot shards and bounds re-sharding',
      'Handle the loss of cross-shard joins and distributed transactions',
    ],
    resources: [
      { key: 'r1', title: 'Microsoft — Data partitioning strategies', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/data-partitioning', kind: 'docs' },
      { key: 'r2', title: 'AWS — Database sharding explained', url: 'https://aws.amazon.com/what-is/database-sharding/', kind: 'article' },
      { key: 'r3', title: 'Consistent hashing — workload isolation (AWS)', url: 'https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-consistency', order: 6,
    title: 'CAP, Consistency & Consensus',
    tagline: 'The fundamental trade-offs of distributed data.',
    whyItMatters: 'Every distributed system makes consistency and availability trade-offs. Being able to reason precisely about them — not just recite "CAP" — is a hallmark of a senior architect.',
    content: `The CAP theorem states that during a network partition, a distributed system can be either consistent (every read sees the latest write) or available (every request gets a response), not both — you choose CP or AP per system when a partition happens. In normal operation you can have both; CAP is about the partition case. The more practical extension is PACELC: during a Partition choose Availability or Consistency, Else (no partition) choose Latency or Consistency — because even without failures, stronger consistency costs latency.

Consistency is a spectrum, not a switch. Strong consistency (linearizability) makes the system behave as if there is one copy — simplest to reason about, highest latency/coordination cost. Eventual consistency allows replicas to diverge briefly and converge later — high availability and low latency, but readers may see stale data. In between sit read-your-writes, monotonic reads, and causal consistency, which fix specific anomalies. The architect\'s job is to pick the weakest consistency the domain tolerates per operation: a bank balance may need strong consistency; a like count can be eventual.

When you need distributed agreement (a single leader, a committed value, config), consensus algorithms (Paxos, Raft) let a majority (quorum) of nodes agree despite failures — the backbone of systems like etcd, ZooKeeper, and the metadata layer of many databases. Quorums (R + W > N) give tunable consistency in replicated stores. Know that consensus trades latency and availability for correctness, so you use it where you need a single source of truth, not everywhere.

Senior framing: reason with CAP/PACELC that consistency trades against availability under partitions and against latency always, choose the weakest sufficient consistency per operation, and reach for consensus/quorums only where you genuinely need distributed agreement.`,
    objectives: [
      'Explain CAP and PACELC precisely, including the no-partition case',
      'Place operations on the consistency spectrum and pick the weakest sufficient',
      'Know when to use consensus (Raft/Paxos) and quorum tuning',
    ],
    resources: [
      { key: 'r1', title: 'Designing Data-Intensive Applications (Martin Kleppmann)', url: 'https://dataintensive.net/', kind: 'course' },
      { key: 'r2', title: 'The Raft consensus algorithm', url: 'https://raft.github.io/', kind: 'article' },
      { key: 'r3', title: 'Jepsen — consistency models', url: 'https://jepsen.io/consistency', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-messaging', order: 7,
    title: 'Async, Queues & Event Streaming',
    tagline: 'Decoupling services in time with messaging.',
    whyItMatters: 'Asynchronous messaging is how large systems stay responsive and resilient under load. Knowing queues vs streams, and the delivery guarantees, is essential to any non-trivial design.',
    content: `Synchronous request/response couples a caller to a callee\'s availability and latency; asynchronous messaging decouples them. The caller publishes a message and moves on; a consumer processes it later. This buys you load leveling (a queue absorbs spikes so the downstream processes at its own pace), resilience (a down consumer just catches up), and decoupling (producers don\'t know consumers). The cost is eventual consistency and added operational and debugging complexity.

Know the two shapes. A message queue (RabbitMQ, SQS) distributes tasks to workers — typically each message is processed by one consumer and removed; it\'s the tool for background jobs and work distribution. An event log/stream (Kafka, Kinesis) is a durable, ordered, replayable log — many independent consumers each read the whole stream at their own position, and messages are retained, enabling event-driven architectures, event sourcing, and stream processing. Choose a queue for "do this work once"; choose a stream for "many things react to this event, and I may replay."

Delivery guarantees are the classic axis: at-most-once (may lose), at-least-once (may duplicate — the common default), exactly-once (hard, usually achieved as at-least-once delivery plus idempotent consumers). Because duplicates happen, make consumers idempotent. Design for failures with dead-letter queues (park poison messages), retries with backoff, and monitoring of consumer lag as your key health signal. Patterns: the transactional outbox to publish reliably with a DB write, and sagas for cross-service workflows.

Senior framing: use async messaging for load leveling, resilience, and decoupling; pick a queue for one-time work and a stream for replayable multi-consumer events; assume at-least-once and make consumers idempotent; and operate with DLQs, backoff, and lag monitoring.`,
    objectives: [
      'Explain how async messaging buys load leveling, resilience, and decoupling',
      'Choose a message queue vs an event stream by use case',
      'Design for delivery guarantees with idempotency, DLQs, and lag monitoring',
    ],
    resources: [
      { key: 'r1', title: 'AWS — Message queues vs streaming', url: 'https://aws.amazon.com/message-queue/', kind: 'article' },
      { key: 'r2', title: 'Apache Kafka — Introduction', url: 'https://kafka.apache.org/documentation/#introduction', kind: 'docs' },
      { key: 'r3', title: 'Martin Fowler — What do you mean by Event-Driven?', url: 'https://martinfowler.com/articles/201701-event-driven.html', kind: 'article' },
    ] },

  { ...SD, slug: 'sa-sd-api', order: 8,
    title: 'API Design & Gateways',
    tagline: 'The contracts and edge that hold a system together.',
    whyItMatters: 'APIs are the interfaces your whole platform is judged on, and the API gateway is a standard component in modern designs. Clear API thinking is expected at the senior level.',
    content: `APIs are contracts, and the architect\'s job is to make them clear, evolvable, and hard to misuse. REST models resources addressed by URLs and manipulated with HTTP verbs and honest status codes — the ubiquitous default, cacheable and simple. GraphQL lets clients request exactly the fields they need from one endpoint, solving over/under-fetching for rich, client-driven UIs at the cost of server complexity and caching difficulty. gRPC uses binary Protocol Buffers over HTTP/2 for low-latency, high-throughput service-to-service calls. Choose by consumer: REST for public/simple APIs, GraphQL for flexible client needs, gRPC for internal microservice communication.

The design details that mark seniority: version from day one (URI or header) so you can evolve without breaking clients; make writes idempotent (natural for PUT; use idempotency keys for POSTs that may be retried) so a retry can\'t double-charge; paginate large collections (cursor-based over offset at scale); return consistent error envelopes; and publish a machine-readable contract (OpenAPI/Protobuf) that is testable. Design resource-oriented and predictable; least surprise is a feature.

An API gateway sits at the edge as the single entry point: it handles routing, authentication/authorization, rate limiting and throttling, request validation, TLS termination, and cross-cutting concerns, so individual services don\'t each reimplement them. It pairs with patterns like Backend-for-Frontend (a tailored gateway per client type). For service-to-service communication at scale, a service mesh handles discovery, retries, and mTLS out of the band.

Senior framing: pick REST/GraphQL/gRPC by the consumer, version and make writes idempotent from day one, publish a tested OpenAPI/Protobuf contract, and centralize auth, rate limiting, and routing at an API gateway rather than in every service.`,
    objectives: [
      'Choose REST, GraphQL, or gRPC by consumer and need',
      'Version, paginate, and make writes idempotent with a published contract',
      'Use an API gateway for edge auth, rate limiting, and routing',
    ],
    resources: [
      { key: 'r1', title: 'Microsoft — API design best practices', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design', kind: 'docs' },
      { key: 'r2', title: 'Microsoft — API Gateway pattern', url: 'https://learn.microsoft.com/en-us/azure/architecture/microservices/design/gateway', kind: 'docs' },
      { key: 'r3', title: 'gRPC — core concepts', url: 'https://grpc.io/docs/what-is-grpc/core-concepts/', kind: 'docs' },
    ] },

  // ----------------------------------------------------------- Design Case Studies
  { ...CS, slug: 'sa-cs-urlshortener', order: 9,
    title: 'Design a URL Shortener',
    tagline: 'The canonical warm-up: encoding, scale, and read-heavy design.',
    whyItMatters: 'The URL shortener is the most common system design warm-up. It exercises estimation, key generation, a read-heavy cache strategy, and clean trade-off reasoning in a small, complete problem.',
    content: `Requirements: given a long URL, return a short one; given the short one, redirect to the long one. Non-functional: extremely read-heavy (redirects vastly outnumber creates, often 100:1), low-latency redirects, high availability (a down shortener breaks every link), and short, unique codes. Estimate first: say 100M new URLs/month → ~40 writes/sec, and at 100:1 reads → ~4,000 reads/sec; over years that is billions of rows but modest total storage (each row is small) — which tells you the design is about read throughput and key generation, not storage.

Key generation is the heart. Base62 encoding ([a-zA-Z0-9]) of a unique integer id gives short codes — 7 characters of base62 is ~3.5 trillion combinations. Options: encode an auto-increment id (simple, but sequential/guessable and a single-point counter to scale), use a distributed id generator (e.g. a range-allocated counter or Snowflake-style id) for uniqueness without a global bottleneck, or hash the URL and take a prefix (handle collisions by retrying). Custom aliases are just reserved keys. Store the mapping in a key-value or relational store keyed by short code.

Because it is read-heavy, the redirect path is a cache-first lookup: check a distributed cache (Redis) for the code → long URL, fall back to the DB on a miss, and cache it. A CDN or the cache absorbs the hot links. Redirect with a 301 (permanent, cacheable by browsers — fewer hits but you lose analytics) or 302 (temporary — every click reaches you, enabling analytics); the choice is a real trade-off. Add rate limiting on creation, and shard the store by short code when one node is no longer enough.

Senior framing: size it as a read-heavy, low-storage problem; generate keys with base62 over a distributed id to avoid a counter bottleneck; serve redirects cache-first; and choose 301 vs 302 as an explicit analytics-vs-load trade-off.`,
    objectives: [
      'Estimate a read-heavy workload and size the design from it',
      'Generate short unique keys with base62 over a distributed id',
      'Serve redirects cache-first and reason about 301 vs 302',
    ],
    resources: [
      { key: 'r1', title: 'System Design Primer — designing systems', url: 'https://github.com/donnemartin/system-design-primer#system-design-topics-start-here', kind: 'article' },
      { key: 'r2', title: 'Design a URL shortening service (GeeksforGeeks)', url: 'https://www.geeksforgeeks.org/system-design/system-design-url-shortening-service/', kind: 'article' },
      { key: 'r3', title: 'Redis — caching patterns', url: 'https://redis.io/docs/latest/develop/use/patterns/', kind: 'docs' },
    ] },

  { ...CS, slug: 'sa-cs-newsfeed', order: 10,
    title: 'Design a Social News Feed',
    tagline: 'Fan-out on write vs read, and the celebrity problem.',
    whyItMatters: 'The news feed (Twitter/Instagram timeline) is a classic that forces the single most important feed trade-off — fan-out on write vs read — and the hybrid that real systems use.',
    content: `Requirements: users follow others and see a timeline of recent posts from those they follow, ranked and paginated, with low latency. Non-functional: read-heavy, huge fan-out (a popular user has millions of followers), near-real-time, and highly available. The central design question is how the timeline is assembled, and there are two strategies.

Fan-out on write (push): when a user posts, immediately write that post into every follower\'s precomputed timeline (a per-user list, often in a cache like Redis). Reads are then trivially fast — just read your ready-made list. The cost is write amplification: one post by someone with 10M followers triggers 10M writes, which is expensive and bursty — the "celebrity problem." Fan-out on read (pull): store posts once; at read time, fetch recent posts from everyone the user follows and merge them. Writes are cheap, but reads are expensive and slow for users following many accounts.

The real-world answer is hybrid: fan-out on write for ordinary users (fast reads, manageable writes), and fan-out on read for celebrities (don\'t fan a celebrity\'s post to millions; instead, merge their recent posts into the timeline at read time). This bounds the worst case on both sides. Around the core: a CDN and cache for media and hot timelines, a separate ranking service, cursor-based pagination, and asynchronous fan-out via a queue so posting stays fast. Store posts in a scalable store, timelines in a cache, and the social graph in a store optimized for adjacency.

Senior framing: assemble timelines with fan-out on write for the common case, switch to fan-out on read for high-follower accounts to defuse the celebrity problem, do the fan-out asynchronously through a queue, and cache hot timelines and media aggressively.`,
    objectives: [
      'Compare fan-out on write vs read for feed assembly',
      'Solve the celebrity problem with a hybrid strategy',
      'Use async fan-out, caching, and cursor pagination around the core',
    ],
    resources: [
      { key: 'r1', title: 'System Design Primer — Designing a system (examples)', url: 'https://github.com/donnemartin/system-design-primer#additional-system-design-interview-questions', kind: 'article' },
      { key: 'r2', title: 'Redis — data structures for timelines', url: 'https://redis.io/docs/latest/develop/data-types/', kind: 'docs' },
      { key: 'r3', title: 'Martin Fowler — CQRS', url: 'https://martinfowler.com/bliki/CQRS.html', kind: 'article' },
    ] },

  { ...CS, slug: 'sa-cs-chat', order: 11,
    title: 'Design a Chat / Messaging System',
    tagline: 'Real-time delivery, presence, and durable history at scale.',
    whyItMatters: 'A chat system (WhatsApp/Slack) tests real-time delivery, connection management, ordering, and storage — a different axis from request/response designs, and a frequent senior interview.',
    content: `Requirements: one-to-one and group messaging, real-time delivery, delivery/read receipts, presence (online status), message history, and offline delivery. Non-functional: low latency, high availability, horizontal scale to millions of concurrent connections, and durability (no lost messages). The defining constraint is that chat is push, not poll: the server must deliver to clients proactively, which means long-lived connections.

Connections: clients hold a persistent WebSocket (or similar) to a gateway/connection server, so the server can push messages instantly. Because connections are stateful, you need a way to find which connection server holds a given user\'s socket — a session registry (e.g. in Redis) mapping user → connection server. To send a message, the service looks up the recipient\'s server and routes the message there, which pushes it down the socket; if the user is offline, it is stored for later delivery and optionally a push notification is sent. Connection servers are the stateful tier; keep the business logic in stateless services behind them.

Messages must be durable and ordered. Persist every message to a store optimized for high write throughput and time-ordered reads (a wide-column store like Cassandra keyed by conversation + timestamp is a classic fit), so history survives and syncs across devices. Use a message id/sequence per conversation for ordering and dedup, and receipts are just status updates flowing back. For groups, fan the message out to each member\'s connection (small groups: direct; large: via the queue). Presence is a frequently-updated, eventually-consistent signal — heartbeat-based, stored in a fast cache. A message queue decouples ingestion from delivery and absorbs spikes.

Senior framing: hold persistent WebSocket connections on a stateful gateway tier with a session registry for routing, persist every message to a write-optimized, time-ordered store for durable ordered history, deliver via a queue with offline storage and push, and treat presence as eventually-consistent heartbeats.`,
    objectives: [
      'Manage millions of persistent connections with a session registry',
      'Deliver, order, and durably store messages with receipts and offline handling',
      'Handle group fan-out and eventually-consistent presence',
    ],
    resources: [
      { key: 'r1', title: 'WebSockets — MDN overview', url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API', kind: 'docs' },
      { key: 'r2', title: 'Apache Cassandra — documentation', url: 'https://cassandra.apache.org/doc/latest/', kind: 'docs' },
      { key: 'r3', title: 'System Design Primer', url: 'https://github.com/donnemartin/system-design-primer', kind: 'article' },
    ] },

  { ...CS, slug: 'sa-cs-ratelimiter', order: 12,
    title: 'Design a Distributed Rate Limiter',
    tagline: 'Enforce fair limits across a fleet, accurately and fast.',
    whyItMatters: 'A rate limiter is a compact, deep design: it forces a clear algorithm choice and the hard distributed-counter problem, and it shows up both as its own question and as a component in larger designs.',
    content: `Requirements: cap how many requests a client (user, IP, API key) can make per time window, reject or delay the excess (HTTP 429 with Retry-After), and do it with low latency and accuracy across many servers. Non-functional: minimal added latency, fail-open vs fail-closed decision, and correctness under a distributed fleet. First pick the algorithm. Token bucket (tokens refill at a fixed rate into a capped bucket; each request takes one) allows bursts up to the bucket size while enforcing an average rate — the popular default. Leaky bucket smooths output to a constant rate. Fixed window counter is simplest but allows 2× bursts at window edges; sliding window log is exact but memory-heavy; sliding window counter approximates the sliding window at O(1) memory — the usual production sweet spot.

The hard part is distribution. With many app servers, a per-server counter lets a client exceed the global limit by hitting different servers, so the counter must be shared. The standard answer is a centralized store (Redis) holding the counter, updated atomically — an INCR with expiry, or a Lua script that reads-modifies-writes the bucket atomically to avoid race conditions. This makes the limit global and correct, at the cost of a Redis round-trip per request; mitigate with local pre-checks and by co-locating the limiter.

Operational choices that show seniority: enforce at the edge/API gateway so bad traffic is rejected before hitting services; decide fail-open (allow on Redis outage — availability) vs fail-closed (reject — protection) deliberately; return clear 429 responses with Retry-After so clients back off; and support tiered limits per plan. A sliding-window-counter in Redis via Lua is a strong, defensible default.

Senior framing: choose token bucket (or sliding-window-counter) for the algorithm, make it correct across the fleet with an atomic Redis counter via a Lua script, enforce at the gateway, and decide fail-open vs fail-closed and 429 semantics explicitly.`,
    objectives: [
      'Select a rate-limiting algorithm and justify it',
      'Make the counter correct across a fleet with atomic Redis operations',
      'Decide edge enforcement, fail-open/closed, and 429 semantics',
    ],
    resources: [
      { key: 'r1', title: 'Stripe — Scaling your API with rate limiters', url: 'https://stripe.com/blog/rate-limiters', kind: 'article' },
      { key: 'r2', title: 'Rate limiting algorithms (GeeksforGeeks)', url: 'https://www.geeksforgeeks.org/system-design/rate-limiting-algorithms-system-design/', kind: 'article' },
      { key: 'r3', title: 'Redis — rate limiting pattern', url: 'https://redis.io/docs/latest/develop/use/patterns/', kind: 'docs' },
    ] },

  // ------------------------------------------------- Architecture Craft & Leadership
  { ...CR, slug: 'sa-cr-tradeoffs', order: 13,
    title: 'Trade-offs & Architecture Decisions',
    tagline: 'The senior skill: choosing well and recording why.',
    whyItMatters: 'At 15 years, the value is judgment, not knowing more components. Architecture is the art of trade-offs, and capturing decisions so teams can act on and revisit them is what separates architects from senior engineers.',
    content: `Every architectural choice is a trade-off, and the senior skill is making them deliberately and defensibly rather than reaching for the most sophisticated option. The recurring tensions: consistency vs availability, latency vs throughput vs cost, simplicity vs flexibility, build vs buy, and time-to-market vs long-term maintainability. There is rarely a "best" architecture — only the best fit for this context\'s constraints, scale, team, and timeline. A frequent failure is over-engineering: designing for a scale you don\'t have, adding microservices or a message bus a monolith didn\'t need. "Good enough now, evolvable later" usually beats "perfect and premature."

Capture significant decisions as Architecture Decision Records (ADRs): a short document per decision stating the context, the options considered, the decision, and the consequences (including what you give up). ADRs turn tacit judgment into a durable, reviewable record — they let the team understand why, challenge it, and revisit it when the context changes, and they scale your reasoning across people and time far better than a diagram or tribal memory. They are also how you avoid relitigating settled choices.

The complement to ADRs is design review: review the design, not just the code, so good judgment spreads and problems surface early. Frame reviews around requirements and trade-offs, invite the "what breaks at 10× / when this dependency is down?" questions, and prefer standards and guardrails over gatekeeping every decision. The goal is to raise the whole team\'s design quality, not to be the single point of approval.

Senior framing: choose architectures by fit to context and resist over-engineering, record significant decisions as ADRs that name the trade-offs and consequences, and spread judgment through design reviews framed on requirements rather than gatekeeping.`,
    objectives: [
      'Name and weigh the recurring architectural trade-offs for a given context',
      'Record decisions as ADRs with context, options, decision, and consequences',
      'Spread design judgment through requirement-framed design reviews',
    ],
    resources: [
      { key: 'r1', title: 'Architecture Decision Records (adr.github.io)', url: 'https://adr.github.io/', kind: 'docs' },
      { key: 'r2', title: 'Martin Fowler — Software Architecture Guide', url: 'https://martinfowler.com/architecture/', kind: 'article' },
      { key: 'r3', title: 'Microsoft — Architecture styles', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/', kind: 'docs' },
    ] },

  { ...CR, slug: 'sa-cr-resilience', order: 14,
    title: 'Reliability, Resilience & Observability',
    tagline: 'Designing systems that fail gracefully and tell you why.',
    whyItMatters: 'At scale, failure is constant. A senior architect designs for it — bounded blast radius, graceful degradation, and the observability to diagnose production — because availability and MTTR are what the business feels.',
    content: `Reliability is engineered, and it starts from the assumption that everything fails — networks, disks, dependencies, whole zones. The toolkit for fault tolerance: timeouts on every remote call (never wait forever), retries with exponential backoff and jitter (plus idempotency so retries are safe), circuit breakers (stop hammering a failing dependency, fail fast, recover automatically), and bulkheads (isolate resource pools so one dependency\'s exhaustion can\'t sink the rest). Design for graceful degradation — serve stale cache or a reduced feature set rather than a hard failure — and eliminate single points of failure with redundancy across availability zones.

Set reliability targets explicitly with SLIs/SLOs and error budgets: an availability SLO (e.g. 99.9%) and a latency SLO (p95/p99) measured from the user\'s perspective, with the error budget governing how much release risk you can take. Track the tail (p99), not the average, because that is what users feel. When incidents happen, optimize MTTR — fast recovery (rollback, feature flags, runbooks) usually matters more than preventing every failure — and run blameless post-incident reviews that fix the system, not the person.

None of this is debuggable without observability. Instrument the three pillars — metrics (the golden signals: latency, traffic, errors, saturation, plus business metrics), structured centralized logs, and distributed traces stitched by a propagated correlation id so you can follow one request across services. Standardize on OpenTelemetry to avoid lock-in, alert on user-facing symptoms (not every CPU blip) to avoid fatigue, and build dashboards that show health at a glance. Good observability turns a multi-hour outage into a short one.

Senior framing: assume failure and contain it with timeouts, backoff-with-jitter, circuit breakers, bulkheads, and graceful degradation; set user-centric SLOs with error budgets; optimize MTTR with blameless reviews; and make it all debuggable with metrics, logs, and correlation-id traces.`,
    objectives: [
      'Contain failure with timeouts, retries, circuit breakers, bulkheads, and degradation',
      'Set user-centric SLOs/error budgets and optimize MTTR with blameless reviews',
      'Instrument metrics, logs, and correlation-id traces via OpenTelemetry',
    ],
    resources: [
      { key: 'r1', title: 'AWS — Timeouts, retries, and backoff with jitter', url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/', kind: 'article' },
      { key: 'r2', title: 'Google SRE Book — Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/', kind: 'article' },
      { key: 'r3', title: 'OpenTelemetry — observability primer', url: 'https://opentelemetry.io/docs/concepts/observability-primer/', kind: 'docs' },
    ] },

  { ...CR, slug: 'sa-cr-evolution', order: 15,
    title: 'Evolutionary Architecture & Tech Strategy',
    tagline: 'Architecting for change, and leading the technical direction.',
    whyItMatters: 'The last mark of a 15-year architect is designing systems and strategy that survive change — monolith-to-services when (and only when) it helps, and a technical vision the organization can execute.',
    content: `No architecture is final; requirements, scale, and teams change, so the goal is evolvability — systems that are cheap to change in the directions you\'ll actually need. The enabling ideas: clear module boundaries (so change is local), loose coupling and high cohesion, and fitness functions — automated checks that guard architectural properties (performance budgets, dependency rules, security gates) so the architecture doesn\'t erode as the code grows. Keep decisions reversible where you can, and make the expensive-to-reverse ones (data model, core tech choices) slowly and deliberately.

The canonical evolution question is monolith vs microservices. A well-structured modular monolith is the right starting point for most products — simpler to build, deploy, and operate — and premature microservices are a classic over-engineering failure that trades one hard problem for a distributed one. Move to services when you have concrete drivers: parts that must scale independently, teams that need independent deployment, or clear bounded contexts with different rates of change. Then extract incrementally (the strangler-fig pattern) rather than rewriting, keeping the system shippable throughout. The decision is organizational as much as technical — Conway\'s Law means your architecture will mirror your team structure, so design them together.

Beyond any one system, a senior architect owns technical strategy: a clear vision of where the architecture is going and why, a roadmap that sequences the work against business priorities, and the judgment to balance technical health (paying down debt, reliability) against delivery. You lead this through written artifacts and influence, not authority — a vision document, ADRs, and design reviews that align teams — and by communicating trade-offs in business terms to leadership. The job is to make the whole organization\'s technical decisions better, continuously.

Senior framing: architect for evolvability with clear boundaries and fitness functions, start with a modular monolith and extract services only on concrete drivers via the strangler pattern, design architecture and teams together (Conway\'s Law), and lead technical strategy through written vision, ADRs, and influence.`,
    objectives: [
      'Design for evolvability with boundaries, loose coupling, and fitness functions',
      'Decide monolith vs microservices on concrete drivers and extract incrementally',
      'Lead technical strategy and vision through written artifacts and influence',
    ],
    resources: [
      { key: 'r1', title: 'Martin Fowler — MonolithFirst', url: 'https://martinfowler.com/bliki/MonolithFirst.html', kind: 'article' },
      { key: 'r2', title: 'Martin Fowler — StranglerFigApplication', url: 'https://martinfowler.com/bliki/StranglerFigApplication.html', kind: 'article' },
      { key: 'r3', title: 'Building Evolutionary Architectures (overview)', url: 'https://www.thoughtworks.com/insights/books/building-evolutionary-architectures', kind: 'course' },
    ] },
];
