// Backend & Cloud Architect — a JD-aligned course for a Technical/Solution Architect
// role (12+ yrs): TypeScript + Node.js backend, AWS, Kafka, microservices, and the
// architecture, engineering, and leadership skills that back the title.
// Deep-dive written lessons (mechanics, trade-offs, when-to-use) + verified links.

const B = { course: 'backend-arch', priority: 1 };
const BE = { ...B, section: 'Backend Engineering', badge: 'Backend' };
const AWS = { ...B, section: 'AWS / Cloud', badge: 'AWS' };
const KAF = { ...B, section: 'Kafka & Event Streaming', badge: 'Kafka' };
const ARCH = { ...B, section: 'Architecture & Engineering', badge: 'Architecture' };
const LEAD = { ...B, section: 'Leadership & Role', badge: 'Leadership' };

export const backendArchModules = [
  // ---------------------------------------------------------------- Backend
  { ...BE, slug: 'be-node-ts', order: 1,
    title: 'Node.js + TypeScript Backend',
    tagline: 'A typed, single-threaded, non-blocking runtime — used well.',
    whyItMatters: 'The JD leads with "strong expertise in Node.js and TypeScript-based backend development." An architect must know not just how to write it, but why the runtime behaves as it does and how types shape a large codebase.',
    content: `Node.js runs your JavaScript on a single main thread with a non-blocking event loop, delegating I/O to libuv's thread pool and the OS. That model is why Node excels at I/O-bound, high-concurrency workloads (APIs, gateways, streaming) and struggles with CPU-bound work — a heavy synchronous computation blocks the one thread and stalls every request. The architect's rules: never block the event loop (offload CPU work to worker_threads, a queue, or a separate service), and scale horizontally with the cluster module or one process per core behind a load balancer.

TypeScript adds a static type system that compiles away to plain JS. On a large backend its value is compounding: types are executable documentation, they catch whole classes of bugs at build time, and they make refactoring safe across hundreds of files. Architect-level usage means strict mode on (strict: true), types at the boundaries (validate and parse external input into typed domain models with a library like Zod), and avoiding any as a design smell.

Structure matters more than cleverness at scale. Favor a layered shape — routes/controllers thin, business logic in services, data access behind repositories — so the domain doesn't depend on Express or the database. Use dependency injection (even a simple constructor-injection pattern) so units are testable in isolation. Keep modules small and cohesive, and let the type system enforce the contracts between layers.

Senior framing: choose Node for I/O-bound concurrency, protect the single thread religiously, and use TypeScript's strict types plus runtime validation at the edges to keep a big backend safe to change.`,
    objectives: [
      'Explain the event loop, libuv thread pool, and why CPU-bound work must be offloaded',
      'Configure TypeScript strict mode and type external input at the boundary',
      'Scale Node across cores with cluster or one-process-per-core behind a balancer',
    ],
    resources: [
      { key: 'r1', title: 'The Node.js Event Loop (official docs)', url: 'https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick', kind: 'docs' },
      { key: 'r2', title: 'TypeScript Handbook — The Basics', url: 'https://www.typescriptlang.org/docs/handbook/2/basic-types.html', kind: 'docs' },
      { key: 'r3', title: 'Don\'t Block the Event Loop (Node.js guide)', url: 'https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop', kind: 'docs' },
    ] },

  { ...BE, slug: 'be-rest-api', order: 2,
    title: 'REST API Design & Integration Patterns',
    tagline: 'Resources, status codes, versioning, idempotency, and contracts.',
    whyItMatters: 'The JD calls for a "strong understanding of REST APIs, API design, and integration patterns." APIs are the contract your whole platform is judged on — bad design leaks for years.',
    content: `REST models the system as resources (nouns) addressed by URLs and manipulated with HTTP verbs: GET (safe, cacheable), POST (create), PUT/PATCH (replace/modify), DELETE. Design URLs around resources and relationships (/orders/123/items), not verbs (/getOrderItems). Use status codes honestly — 200/201/204 for success, 400/401/403/404/409/422 for client faults, 429 for rate limits, 5xx for server faults — because clients and gateways rely on them.

The details that separate senior design: pagination (cursor-based over offset for large sets), filtering/sorting via query params, consistent error envelopes, and API versioning (URI /v1, or header-based) so you can evolve without breaking consumers. Make write operations idempotent — a PUT is naturally idempotent, and POSTs that must be retried safely should accept an Idempotency-Key so a client retry doesn't double-charge. Document everything with OpenAPI so the contract is machine-readable and testable.

Integration patterns beyond request/response: for cross-service calls, prefer asynchronous messaging (events/queues) over synchronous chains to avoid tight coupling and cascading failure; use the API Gateway pattern to present one edge to clients; use Backend-for-Frontend (BFF) when web and mobile need different shapes; and use webhooks or an outbox for outbound integration. When you must call synchronously, wrap it with timeouts, retries with backoff, and a circuit breaker.

Senior framing: design resource-oriented, version from day one, make retries safe with idempotency keys, publish an OpenAPI contract, and prefer async integration to keep services loosely coupled.`,
    objectives: [
      'Design resource-oriented URLs with correct verbs and status codes',
      'Make unsafe operations retry-safe with idempotency keys',
      'Choose sync vs async integration and version APIs without breaking clients',
    ],
    resources: [
      { key: 'r1', title: 'REST API Tutorial — design principles', url: 'https://restfulapi.net/', kind: 'article' },
      { key: 'r2', title: 'Microsoft REST API design best practices', url: 'https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design', kind: 'docs' },
      { key: 'r3', title: 'OpenAPI Specification', url: 'https://swagger.io/specification/', kind: 'docs' },
    ] },

  { ...BE, slug: 'be-auth', order: 3,
    title: 'Authentication & Authorization',
    tagline: 'Who you are (authN) vs what you can do (authZ) — OAuth2, JWT, RBAC.',
    whyItMatters: 'The JD lists "authentication, authorization, and integration patterns" explicitly. Getting identity wrong is the fastest path to a breach; getting it clean is a hallmark of a security-literate architect.',
    content: `Authentication proves identity; authorization decides permissions — never conflate them. For modern systems, delegate authentication to an identity provider using OAuth 2.0 / OpenID Connect (OIDC) rather than rolling your own login. OAuth2 issues access tokens (short-lived, sent as a Bearer token) and refresh tokens (longer-lived, exchanged for new access tokens). OIDC layers an ID token (a JWT describing the user) on top for login.

JWTs are self-contained, signed tokens: a header, claims payload, and signature. Their strength — no server lookup to validate — is also their weakness: they can't be easily revoked before expiry, so keep access tokens short (minutes), validate signature and issuer/audience/expiry on every request, and use a rotating refresh token or a token-introspection/blocklist strategy when revocation matters. Never put secrets in a JWT (it is signed, not encrypted) and never accept the alg header blindly.

Authorization models: RBAC (roles grant permissions) covers most enterprise cases; ABAC (attribute-based) adds fine-grained rules (department, resource owner, time); and for multi-tenant SaaS, always scope every query by tenant to prevent horizontal privilege escalation. Enforce authorization at the service, not just the UI, and centralize policy (a policy engine like OPA, or a shared middleware) so rules aren't copy-pasted and drifting.

Senior framing: delegate authN to OIDC, keep access tokens short and validated, model authZ with RBAC/ABAC enforced server-side and scoped by tenant, and treat token revocation and secret storage as first-class design decisions.`,
    objectives: [
      'Distinguish authN from authZ and apply OAuth2/OIDC token flows',
      'Validate JWTs correctly and reason about revocation trade-offs',
      'Model permissions with RBAC/ABAC enforced server-side and tenant-scoped',
    ],
    resources: [
      { key: 'r1', title: 'OAuth 2.0 — official site', url: 'https://oauth.net/2/', kind: 'docs' },
      { key: 'r2', title: 'Introduction to JSON Web Tokens', url: 'https://jwt.io/introduction', kind: 'article' },
      { key: 'r3', title: 'OWASP Authentication Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html', kind: 'docs' },
    ] },

  { ...BE, slug: 'be-async', order: 4,
    title: 'Asynchronous & Event-Driven Programming',
    tagline: 'Promises, backpressure, and decoupling with events.',
    whyItMatters: 'The JD wants a "strong understanding of asynchronous programming and event-driven architectures." In Node this is the core competency — the runtime is async to its bones.',
    content: `Asynchronous programming in Node means never waiting inline for I/O. Model async work with Promises and async/await, not callback pyramids. Know the concurrency primitives: Promise.all (fail-fast parallel), Promise.allSettled (collect all outcomes), Promise.race, and a concurrency limiter (e.g. p-limit) so you don't open 10,000 sockets at once. Always handle rejections — an unhandled promise rejection can crash the process — and set timeouts on every outbound call.

Backpressure is the subtle, senior part: when a fast producer overwhelms a slow consumer, unbounded buffering causes memory blowups and latency. Node Streams implement backpressure natively (pipe/pipeline respects the consumer's pace); for your own pipelines, bound queues and apply flow control. This is the in-process cousin of the distributed backpressure you get from message queues.

Event-driven architecture (EDA) applies the same idea across services: components emit events ("OrderPlaced") to a broker and interested consumers react, instead of calling each other directly. Benefits: loose coupling, independent scaling, and resilience (a down consumer just processes later). Costs: eventual consistency, harder debugging, and the need for idempotent consumers (the same event may be delivered more than once). In-process, Node's EventEmitter models the pattern; across services you reach for SQS/SNS or Kafka.

Senior framing: prefer async/await with bounded concurrency and timeouts, respect backpressure with streams and bounded queues, and use events to decouple services — accepting eventual consistency and designing every consumer to be idempotent.`,
    objectives: [
      'Compose async work with Promise combinators and bounded concurrency',
      'Apply backpressure with streams and bounded queues',
      'Design event-driven flows with idempotent, independently-scaled consumers',
    ],
    resources: [
      { key: 'r1', title: 'Using Promises (MDN)', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises', kind: 'docs' },
      { key: 'r2', title: 'Backpressuring in Streams (Node.js docs)', url: 'https://nodejs.org/en/learn/modules/backpressuring-in-streams', kind: 'docs' },
      { key: 'r3', title: 'Event-Driven Architecture (AWS)', url: 'https://aws.amazon.com/event-driven-architecture/', kind: 'article' },
    ] },

  { ...BE, slug: 'be-data', order: 5,
    title: 'Data Architecture, Modeling, Caching & Performance',
    tagline: 'Model for access patterns; cache with intent; measure to optimize.',
    whyItMatters: 'The JD wants "database architecture, data modeling, caching, and performance optimization." Data is where most systems succeed or die at scale, and where an architect earns their keep.',
    content: `Start from access patterns, not entities. Relational stores (RDS/Postgres) give you normalization, joins, and ACID transactions — the default for complex, consistency-critical domains. NoSQL stores trade joins and flexible querying for scale and shape: document (MongoDB) for aggregate-oriented data, key-value/wide-column (DynamoDB, Cassandra) for massive scale with known access paths, and you model the table around the queries you must serve. Choosing well means knowing your read/write ratio, consistency needs, and query shapes up front.

Indexing is the highest-leverage performance tool: an index turns an O(n) scan into an O(log n) lookup, but every index slows writes and costs storage, so index for real query patterns and watch for unused or redundant indexes. Understand composite-index column order, covering indexes, and how to read a query plan (EXPLAIN). Beware N+1 query patterns from ORMs — batch or join instead.

Caching multiplies throughput and cuts latency, but introduces staleness and invalidation — "the second hardest problem." Use cache-aside (read-through) with Redis for hot data, set TTLs deliberately, and pick an invalidation strategy (write-through, write-behind, or event-driven eviction). Guard against the classic failure modes: cache stampede (use locks or request coalescing), thundering herd on expiry (jittered TTLs), and hot keys. Layer caches: CDN at the edge, app-level cache, and DB buffer pool.

Scale reads with replicas (accepting replication lag), scale writes with sharding/partitioning on a well-chosen key (avoid hot partitions), and reach for CQRS or read-optimized projections when read and write models diverge. Always optimize from measurement — profile, find the actual bottleneck, then fix it.

Senior framing: model to access patterns, index and cache deliberately with an invalidation plan, scale reads with replicas and writes with good partition keys, and let profiling — not intuition — drive optimization.`,
    objectives: [
      'Pick SQL vs NoSQL from access patterns, consistency, and scale needs',
      'Design indexes and caches with explicit invalidation and failure-mode guards',
      'Scale reads (replicas) and writes (partitioning) and optimize from measurement',
    ],
    resources: [
      { key: 'r1', title: 'Use the Best Data Store for the Job (Microsoft)', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/design-principles/use-the-best-data-store', kind: 'docs' },
      { key: 'r2', title: 'Caching Best Practices (AWS)', url: 'https://aws.amazon.com/caching/best-practices/', kind: 'article' },
      { key: 'r3', title: 'Use The Index, Luke — SQL indexing', url: 'https://use-the-index-luke.com/', kind: 'article' },
    ] },

  { ...BE, slug: 'be-security', order: 6,
    title: 'Application Security & Secure Coding',
    tagline: 'OWASP Top 10, input validation, secrets, and defense in depth.',
    whyItMatters: 'The JD requires "understanding of application security and secure coding practices" and "experience designing secure enterprise applications." Security is not a feature you add later — it is a property you design in.',
    content: `Anchor on the OWASP Top 10 as a shared vocabulary of the most common, most damaging web risks: broken access control, cryptographic failures, injection, insecure design, security misconfiguration, vulnerable/outdated components, identification/authentication failures, software and data integrity failures, logging/monitoring failures, and SSRF. An architect should be able to name these and point to the design control that addresses each.

Secure coding fundamentals: validate and sanitize all input at the boundary (never trust the client), use parameterized queries / prepared statements to defeat SQL injection, encode output to defeat XSS, and enforce least privilege everywhere (DB users, IAM roles, service accounts). Store passwords only as salted hashes with a slow algorithm (bcrypt/argon2), never encrypt-and-store or plaintext. Keep secrets out of code and config — use a secrets manager (AWS Secrets Manager / Parameter Store, or Vault) with rotation.

Design-level controls: defense in depth (multiple independent layers so one failure isn't fatal), encryption in transit (TLS everywhere) and at rest, a locked-down CORS and security-header posture, and rate limiting to blunt brute force and abuse. Manage your supply chain: pin and scan dependencies (npm audit, SCA tools) because most breaches now ride in through third-party packages. Shift left — SAST/DAST in CI — and log security events for detection.

Senior framing: know the OWASP Top 10 and the control for each, validate input and parameterize queries, hash passwords and vault secrets, apply least privilege and defense in depth, and scan dependencies continuously.`,
    objectives: [
      'Map the OWASP Top 10 to concrete design and coding controls',
      'Prevent injection/XSS with parameterization and output encoding',
      'Manage secrets, least privilege, and dependency supply-chain risk',
    ],
    resources: [
      { key: 'r1', title: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', kind: 'docs' },
      { key: 'r2', title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/', kind: 'docs' },
      { key: 'r3', title: 'Node.js Security Best Practices (official)', url: 'https://nodejs.org/en/learn/getting-started/security-best-practices', kind: 'docs' },
    ] },

  // ------------------------------------------------------------------- AWS
  { ...AWS, slug: 'aws-compute', order: 7,
    title: 'AWS Compute — EC2, ECS/EKS, Lambda',
    tagline: 'Servers, containers, and serverless — and when to pick each.',
    whyItMatters: 'The JD wants "strong hands-on architectural experience with AWS services" and lists EC2, ECS/EKS, and Lambda first. Choosing the right compute model is a defining architectural decision.',
    content: `AWS gives you a spectrum of compute, from most control to least operational burden. EC2 is virtual machines — full control over OS, sizing, and networking; you patch, scale, and manage them (usually via Auto Scaling Groups behind a load balancer). Reach for EC2 when you need specific instances (GPU, huge memory), long-running stateful workloads, or lift-and-shift.

Containers are the modern default for most services. ECS is AWS's own orchestrator — simpler, deeply integrated; EKS is managed Kubernetes — portable and standards-based but more complex to run. Both can run on EC2 capacity you manage, or on Fargate, which is serverless containers: you specify CPU/memory and AWS runs the container with no servers to patch. Fargate is the sweet spot for teams that want containers without cluster ops; self-managed EC2 nodes win on cost at steady high scale or when you need node-level control.

Lambda is serverless functions: event-driven, auto-scaling to zero, pay-per-invocation, capped at 15 minutes. Ideal for spiky/event workloads, glue between services, and APIs behind API Gateway. Trade-offs to design around: cold starts (mitigate with provisioned concurrency), statelessness (externalize state), execution limits, and the risk of "Lambda spaghetti" — use Step Functions to orchestrate multi-step flows rather than chaining functions ad hoc.

The decision heuristic: Lambda for event-driven and spiky; Fargate/ECS/EKS for steady containerized services; EC2 when you need control or special hardware. Match compute to the workload's shape, not to fashion.

Senior framing: default to containers on Fargate for services, Lambda for event-driven glue and spiky APIs, and EC2 with Auto Scaling when you need OS-level control or specialized instances.`,
    objectives: [
      'Compare EC2, ECS/EKS, Fargate, and Lambda across control vs ops burden',
      'Design around Lambda cold starts, limits, and statelessness',
      'Pick a compute model from workload shape and scaling behavior',
    ],
    resources: [
      { key: 'r1', title: 'AWS Compute Services overview', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/compute-services.html', kind: 'docs' },
      { key: 'r2', title: 'AWS Fargate documentation', url: 'https://docs.aws.amazon.com/AmazonECS/latest/userguide/what-is-fargate.html', kind: 'docs' },
      { key: 'r3', title: 'AWS Lambda — how it works', url: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-services.html', kind: 'docs' },
    ] },

  { ...AWS, slug: 'aws-network', order: 8,
    title: 'AWS Networking & Edge — VPC, API Gateway, CloudFront, ELB',
    tagline: 'Private networks, the API front door, the CDN, and load balancing.',
    whyItMatters: 'The JD lists VPC, API Gateway, CloudFront, Elastic Load Balancing, and networking as core. The network is the foundation every other service sits on — and where security posture is set.',
    content: `A VPC is your private, isolated network in AWS. Design it with public subnets (for internet-facing load balancers) and private subnets (for app servers and databases) across multiple Availability Zones. Control traffic with security groups (stateful, instance-level allow rules) and NACLs (stateless, subnet-level). Give private resources outbound internet via a NAT gateway, and reach AWS services privately with VPC endpoints (avoiding the public internet). This public/private, multi-AZ layout is the backbone of a secure, highly-available architecture.

Elastic Load Balancing spreads traffic and enables HA. The Application Load Balancer (ALB) is L7 — HTTP-aware, does path/host routing, TLS termination, and integrates with ECS/EKS; the Network Load Balancer (NLB) is L4 — ultra-low-latency TCP/UDP at massive scale. Put an ALB in front of stateless app instances across AZs; the balancer's health checks eject unhealthy targets automatically.

API Gateway is a managed front door for APIs: it handles routing, throttling/rate-limiting, authentication (via authorizers), request validation, and caching, and fronts Lambda or containers. CloudFront is the CDN — it caches content at edge locations worldwide, cutting latency and origin load, terminates TLS at the edge, and pairs with AWS WAF for edge security and Shield for DDoS protection.

The canonical edge stack: CloudFront (CDN + WAF) → API Gateway or ALB → compute in private subnets → data tier in isolated subnets, all inside a multi-AZ VPC.

Senior framing: lay out a multi-AZ VPC with public/private subnets and least-privilege security groups, front services with ALB and API Gateway, and push caching and DDoS defense to the CloudFront edge.`,
    objectives: [
      'Design a multi-AZ VPC with public/private subnets, SGs, NACLs, and endpoints',
      'Choose ALB vs NLB and place them for high availability',
      'Assemble the CloudFront → API Gateway/ALB → compute → data edge stack',
    ],
    resources: [
      { key: 'r1', title: 'How Amazon VPC works', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html', kind: 'docs' },
      { key: 'r2', title: 'Elastic Load Balancing — types', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html', kind: 'docs' },
      { key: 'r3', title: 'What is Amazon CloudFront?', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html', kind: 'docs' },
    ] },

  { ...AWS, slug: 'aws-data', order: 9,
    title: 'AWS Storage & Databases — S3, RDS, DynamoDB',
    tagline: 'Object storage, managed relational, and serverless NoSQL.',
    whyItMatters: 'The JD lists S3, RDS, and DynamoDB. Data services are the stateful heart of an AWS architecture, and each has a sweet spot an architect must match to the workload.',
    content: `S3 is object storage — effectively infinite, 11-nines durable, and the default home for files, backups, data lakes, static assets, and logs. Master storage classes (Standard, Infrequent Access, Glacier tiers) and lifecycle policies for cost, versioning for protection, and security: block public access by default, encrypt with SSE-KMS, and grant access with bucket policies and least-privilege IAM. S3 also fires events (to Lambda/SQS) — a common trigger for event-driven pipelines.

RDS is managed relational databases (Postgres, MySQL, Aurora, etc.): AWS handles patching, backups, and failover. For HA, use Multi-AZ deployments (a synchronous standby that fails over automatically); for read scale, add read replicas (asynchronous, so accept lag). Aurora is AWS's cloud-native engine with a distributed storage layer, faster failover, and up to 15 replicas. Choose RDS when you need joins, transactions, and strong consistency.

DynamoDB is serverless NoSQL key-value/document storage with single-digit-millisecond latency at any scale. It has no servers to manage and scales via on-demand or provisioned capacity. The catch: you must model around access patterns — design the partition key to spread load (avoid hot partitions), use sort keys and secondary indexes (GSI/LSI) for query flexibility, and often use single-table design. It offers DynamoDB Streams for change data capture (event-driven), and global tables for multi-region. Choose DynamoDB for massive scale with known, key-based access patterns.

The heuristic: S3 for objects and data lakes, RDS/Aurora for relational and transactional, DynamoDB for hyperscale key-based access. Many systems use all three.

Senior framing: default files and events to S3 with lifecycle and encryption, relational/transactional to RDS Multi-AZ (Aurora for scale), and known-access-pattern hyperscale to DynamoDB modeled around its partition key.`,
    objectives: [
      'Apply S3 storage classes, lifecycle, versioning, and encryption correctly',
      'Design RDS/Aurora HA with Multi-AZ and read replicas',
      'Model DynamoDB around partition keys, indexes, and access patterns',
    ],
    resources: [
      { key: 'r1', title: 'Amazon S3 User Guide', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html', kind: 'docs' },
      { key: 'r2', title: 'Amazon RDS — Multi-AZ deployments', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html', kind: 'docs' },
      { key: 'r3', title: 'DynamoDB — best practices for design', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html', kind: 'docs' },
    ] },

  { ...AWS, slug: 'aws-secops', order: 10,
    title: 'AWS Security & Operations — IAM, Secrets, CloudWatch',
    tagline: 'Least-privilege identity, managed secrets, and observability.',
    whyItMatters: 'The JD requires "strong understanding of AWS security, networking, IAM, monitoring" and lists IAM, Secrets Manager/Parameter Store, and CloudWatch. IAM misconfiguration is the number-one cloud breach cause.',
    content: `IAM is the identity and access backbone. The model: policies (JSON documents granting/denying actions on resources) attach to identities. The cardinal rules — grant least privilege (start from nothing, add only what is needed), prefer IAM roles over long-lived access keys (roles hand out temporary, auto-rotated credentials), and give applications a role via the instance/task/execution profile rather than embedding keys. Use conditions, permission boundaries, and Service Control Policies at the org level to bound blast radius. Never attach AdministratorAccess to app roles, and never hard-code credentials.

Secrets belong in a managed store, not in code, env files, or images. AWS Secrets Manager stores credentials and API keys encrypted with KMS, controls access via IAM, audits usage, and — its differentiator — rotates secrets automatically (e.g. rotating an RDS password on a schedule). SSM Parameter Store is a lighter, cheaper option for configuration and secrets (SecureString), good when you don't need automatic rotation. Applications fetch secrets at runtime via the SDK using their IAM role — the credential never touches source control.

CloudWatch is the observability plane: metrics (CPU, latency, custom business metrics), Logs (centralized application and platform logs), Alarms (threshold-based, wired to SNS/Auto Scaling for alerting and self-healing), and Dashboards. Pair it with CloudTrail (an audit log of every API call — essential for security forensics and compliance) and X-Ray for distributed tracing. Together they give you detection, alerting, and the audit trail auditors and incident responders need.

Senior framing: enforce least-privilege IAM with roles and temporary credentials, keep secrets in Secrets Manager/Parameter Store with rotation, and build monitoring, alarming, and an audit trail on CloudWatch + CloudTrail from day one.`,
    objectives: [
      'Apply least-privilege IAM with roles and temporary credentials',
      'Store and rotate secrets via Secrets Manager / Parameter Store',
      'Build metrics, logs, alarms, and an audit trail with CloudWatch + CloudTrail',
    ],
    resources: [
      { key: 'r1', title: 'IAM security best practices', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html', kind: 'docs' },
      { key: 'r2', title: 'AWS Secrets Manager User Guide', url: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html', kind: 'docs' },
      { key: 'r3', title: 'What is Amazon CloudWatch?', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html', kind: 'docs' },
    ] },

  { ...AWS, slug: 'aws-war', order: 11,
    title: 'Well-Architected — HA, Scalability, Cost & DR',
    tagline: 'The six pillars, multi-AZ/region HA, and RTO/RPO recovery.',
    whyItMatters: 'The JD wants "highly available and scalable AWS architectures" plus "cost optimization and disaster recovery." The Well-Architected Framework is the industry rubric an architect is expected to reason in.',
    content: `The AWS Well-Architected Framework organizes cloud architecture into six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability. It is the shared language for reviewing a design and its trade-offs — an architect should be able to walk a system through each pillar and defend the decisions.

High availability comes from eliminating single points of failure. Spread across multiple Availability Zones (physically separate data centers) so one AZ failure doesn't take you down; use Auto Scaling to add/remove capacity with demand and to replace unhealthy instances; put stateless compute behind load balancers; and use Multi-AZ managed data services. Scale horizontally (more instances) over vertically (bigger instances) for elasticity and resilience. For global scale and the strongest availability, go multi-region.

Disaster recovery is defined by two numbers: RTO (how long to recover) and RPO (how much data you can lose). Four strategies trade cost against those targets: Backup & Restore (cheapest, hours of RTO), Pilot Light (core running, scale up on failover), Warm Standby (a scaled-down live copy), and Multi-Site Active/Active (most expensive, near-zero RTO/RPO). Pick the strategy per workload criticality, and test failover regularly — an untested DR plan is a hope, not a plan.

Cost optimization is a first-class pillar: right-size instances, use Auto Scaling to avoid idle capacity, choose the pricing model (Spot for fault-tolerant batch, Savings Plans/Reserved for steady baseline, on-demand for spiky), tier storage (S3 lifecycle to Glacier), and watch with Cost Explorer and Budgets. Cost is an architectural constraint, not an afterthought.

Senior framing: reason in the six pillars, achieve HA with multi-AZ + Auto Scaling + stateless design, size DR to explicit RTO/RPO targets and test it, and treat cost as a design constraint you actively optimize.`,
    objectives: [
      'Reason about a design through the six Well-Architected pillars',
      'Achieve HA with multi-AZ, Auto Scaling, and stateless horizontal scaling',
      'Size DR strategy to RTO/RPO and optimize cost by pricing model and tiering',
    ],
    resources: [
      { key: 'r1', title: 'AWS Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html', kind: 'docs' },
      { key: 'r2', title: 'Disaster recovery options in the cloud', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html', kind: 'docs' },
      { key: 'r3', title: 'Reliability Pillar — Well-Architected', url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html', kind: 'docs' },
    ] },

  // ----------------------------------------------------------------- Kafka
  { ...KAF, slug: 'kafka-core', order: 12,
    title: 'Kafka Fundamentals',
    tagline: 'Topics, partitions, consumer groups, offsets, replication, delivery.',
    whyItMatters: 'The JD (Preferred) wants Kafka fundamentals: "topics, partitions, producers, consumers, consumer groups, offsets, replication, and message delivery patterns." Kafka is the de-facto backbone of enterprise event streaming.',
    content: `Kafka is a distributed, durable, append-only commit log — not a traditional queue. Producers write records to topics; each topic is split into partitions, and partitions are the unit of parallelism, ordering, and scale. Records within a partition are strictly ordered and addressed by a monotonically increasing offset; there is no ordering across partitions. The partition a record lands in is chosen by its key (same key → same partition → preserved per-key order), so key choice is a real design decision.

Consumers read in consumer groups. Kafka assigns each partition to exactly one consumer within a group, so a group's max parallelism equals the partition count — this is why you provision partitions for future scale. Multiple independent groups can each read the whole topic (fan-out). Consumers track their position by committing offsets; because Kafka retains messages (by time or size, independent of consumption), consumers can replay from an old offset — a superpower for reprocessing and new consumers.

Durability comes from replication: each partition has a leader and N-1 followers across brokers; the replication factor (commonly 3) and min.insync.replicas set your fault tolerance. Producers choose durability with acks: acks=all waits for the in-sync replicas, trading latency for safety.

Delivery semantics are the classic interview axis: at-most-once (commit offset before processing — may lose), at-least-once (process then commit — may duplicate, the common default), and exactly-once (via idempotent producers + transactions). Because at-least-once means duplicates, consumers must be idempotent.

Senior framing: partitions drive ordering and parallelism (key them deliberately), consumer-group size is bounded by partition count, replication + acks=all give durability, and you almost always run at-least-once with idempotent consumers.`,
    objectives: [
      'Explain topics, partitions, offsets, and per-key ordering',
      'Size consumer groups against partition count and use replay',
      'Choose delivery semantics and design idempotent consumers',
    ],
    resources: [
      { key: 'r1', title: 'Apache Kafka — Introduction (official)', url: 'https://kafka.apache.org/documentation/#introduction', kind: 'docs' },
      { key: 'r2', title: 'Kafka Design — official documentation', url: 'https://kafka.apache.org/documentation/#design', kind: 'docs' },
      { key: 'r3', title: 'Kafka Consumer Groups explained', url: 'https://docs.confluent.io/platform/current/clients/consumer.html', kind: 'docs' },
    ] },

  { ...KAF, slug: 'kafka-eda', order: 13,
    title: 'Event-Driven Architecture with Kafka',
    tagline: 'Event streaming across microservices — patterns and pitfalls.',
    whyItMatters: 'The JD wants "designing event-driven and asynchronous architectures using Kafka" and "integrating Kafka with microservices." This is where Kafka fundamentals become system architecture.',
    content: `Kafka turns services from callers into publishers and subscribers. Instead of Service A calling Service B synchronously, A emits an event ("PaymentCaptured") to a topic and any number of services react. This decouples producers from consumers in time and identity: you can add a new consumer (analytics, fraud, notifications) without touching the producer, and a down consumer just catches up later. That is the core of a scalable event-driven platform.

Key patterns: Event Notification (thin events that say "something happened", consumers fetch details); Event-Carried State Transfer (fat events carry the data, so consumers need no callback — reduces coupling and load); Event Sourcing (the log of events is the source of truth, state is a projection — powerful but complex); and CQRS (separate write model and read projections, often fed by the event stream). Kafka Connect moves data in/out of external systems without custom code, and Kafka Streams / ksqlDB do stateful stream processing (joins, aggregations, windows).

The hard, senior parts are the distributed-data problems. Use the transactional outbox pattern to atomically update your DB and publish an event (avoiding dual-write inconsistency), and the Saga pattern to coordinate a transaction across services with compensating actions instead of a distributed lock. Because delivery is at-least-once, every consumer must be idempotent (dedupe by event id). Plan for poison messages with retries and a dead-letter topic, watch consumer lag as your key health metric, and manage schema evolution with a Schema Registry (Avro/Protobuf) so producers and consumers evolve independently.

Senior framing: publish events to decouple services, choose notification vs state-transfer deliberately, solve dual-write with the outbox and cross-service consistency with sagas, and operate on idempotency, dead-letter topics, consumer-lag monitoring, and a schema registry.`,
    objectives: [
      'Apply event notification, state transfer, event sourcing, and CQRS with Kafka',
      'Solve dual-write and cross-service consistency with outbox and sagas',
      'Operate consumers with idempotency, DLQs, lag monitoring, and schema registry',
    ],
    resources: [
      { key: 'r1', title: 'What do you mean by Event-Driven? (Martin Fowler)', url: 'https://martinfowler.com/articles/201701-event-driven.html', kind: 'article' },
      { key: 'r2', title: 'Pattern: Transactional outbox (microservices.io)', url: 'https://microservices.io/patterns/data/transactional-outbox.html', kind: 'article' },
      { key: 'r3', title: 'Pattern: Saga (microservices.io)', url: 'https://microservices.io/patterns/data/saga.html', kind: 'article' },
    ] },

  // ---------------------------------------------------- Architecture & Eng
  { ...ARCH, slug: 'arch-microservices', order: 14,
    title: 'Microservices & Distributed Systems',
    tagline: 'Service boundaries, data ownership, and the fallacies you must respect.',
    whyItMatters: 'The JD repeatedly stresses "microservices architecture" and "distributed systems and high-volume applications." Getting boundaries and failure-handling right is the difference between microservices and a distributed monolith.',
    content: `Microservices split a system into small, independently deployable services owned by small teams. The wins — independent deployment, technology fit per service, fault isolation, and team autonomy — are real but conditional. They come with hard costs: network calls fail and add latency, data is distributed (no cross-service joins or ACID transactions), and operational complexity multiplies. The senior judgment is knowing when the trade is worth it (large orgs, differing scaling needs, independent release cadence) versus when a well-structured modular monolith is the better call.

Boundaries are everything. Draw services around business capabilities / bounded contexts (DDD), not technical layers, so a change to a capability lives in one service. Each service owns its data (database-per-service) — sharing a database recreates coupling and is the classic anti-pattern. Because you can't do distributed ACID transactions, you use sagas and eventual consistency for cross-service workflows, and the outbox pattern to publish state changes reliably.

Respect the fallacies of distributed computing: the network is not reliable, latency is not zero, bandwidth is finite. Every remote call therefore needs timeouts, retries with exponential backoff and jitter, and circuit breakers to stop cascading failure; bulkheads to isolate resource pools; and idempotency so retries are safe. For discovery and traffic control, use a service registry / mesh; for the edge, an API gateway. And you cannot debug a distributed system without correlation IDs and distributed tracing threading every request.

Senior framing: adopt microservices when autonomy and independent scaling justify the cost, draw boundaries by business capability with database-per-service, use sagas/outbox for distributed data, and make every remote call resilient with timeouts, retries, circuit breakers, and tracing.`,
    objectives: [
      'Decide microservices vs modular monolith from real trade-offs',
      'Draw service boundaries by bounded context with database-per-service',
      'Make remote calls resilient and handle distributed data with sagas/outbox',
    ],
    resources: [
      { key: 'r1', title: 'Microservices (Martin Fowler)', url: 'https://martinfowler.com/articles/microservices.html', kind: 'article' },
      { key: 'r2', title: 'Microservice patterns catalog (microservices.io)', url: 'https://microservices.io/patterns/index.html', kind: 'article' },
      { key: 'r3', title: 'Fallacies of distributed computing', url: 'https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing', kind: 'article' },
    ] },

  { ...ARCH, slug: 'arch-solid', order: 15,
    title: 'SOLID, Design Patterns & Clean Architecture',
    tagline: 'Principles and patterns that keep a large codebase changeable.',
    whyItMatters: 'The JD wants "strong knowledge of SOLID principles, design patterns, and clean architecture." These are the vocabulary of maintainable design an architect uses to guide teams.',
    content: `SOLID is five principles for object-oriented design that keep code changeable: Single Responsibility (a class has one reason to change), Open/Closed (open for extension, closed for modification — add behavior without editing existing code), Liskov Substitution (subtypes must be usable through the base type without surprises), Interface Segregation (many small focused interfaces over one fat one), and Dependency Inversion (depend on abstractions, not concretions). Applied together they reduce coupling and localize change — the whole point.

Design patterns are named solutions to recurring problems, in three families. Creational (Factory, Builder, Singleton, Dependency Injection) manage object creation. Structural (Adapter, Facade, Decorator, Proxy) compose objects into larger structures. Behavioral (Strategy, Observer, Command, Template Method) manage responsibilities and communication. Their real value is shared vocabulary: saying "use a Strategy here" conveys a whole design in two words. The senior caution is not to over-pattern — reach for one when it earns its complexity, not reflexively.

Clean Architecture (and its cousins Hexagonal/Ports-and-Adapters and Onion) enforce the Dependency Rule: dependencies point inward, toward the domain. The core business logic (entities, use cases) knows nothing about the database, web framework, or external services; those live at the edges behind interfaces (ports) implemented by adapters. The payoff: you can swap Express for Fastify, or Postgres for DynamoDB, without touching business rules, and you can test the domain with no infrastructure. In Node/TypeScript this maps cleanly to a domain layer with pure logic, application services orchestrating use cases, and infrastructure adapters injected at the boundary.

Senior framing: use SOLID to keep change local, apply patterns as shared vocabulary where they earn their keep, and structure systems so the domain is independent of frameworks and databases via the dependency rule.`,
    objectives: [
      'Apply the five SOLID principles to reduce coupling and localize change',
      'Select creational/structural/behavioral patterns judiciously',
      'Structure a codebase so the domain is independent of frameworks and data stores',
    ],
    resources: [
      { key: 'r1', title: 'The Clean Architecture (Uncle Bob)', url: 'https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html', kind: 'article' },
      { key: 'r2', title: 'Design Patterns catalog (Refactoring Guru)', url: 'https://refactoring.guru/design-patterns/catalog', kind: 'article' },
      { key: 'r3', title: 'SOLID principles explained', url: 'https://www.digitalocean.com/community/conceptual-articles/s-o-l-i-d-the-first-five-principles-of-object-oriented-design', kind: 'article' },
    ] },

  { ...ARCH, slug: 'arch-resilience', order: 16,
    title: 'Scalability, Availability & Fault Tolerance',
    tagline: 'Design for load, for failure, and for graceful degradation.',
    whyItMatters: 'The JD demands "scalability, performance optimization, availability, and fault tolerance" and "high-volume applications." At scale, failures are constant — the architecture must absorb them.',
    content: `Scalability is the ability to handle growing load by adding resources. Prefer horizontal scaling (more nodes) over vertical (bigger nodes): it is elastic, cheaper past a point, and inherently more available. Horizontal scale demands statelessness — externalize session and state (to Redis, a database, or the token) so any node can serve any request and Auto Scaling can add/kill nodes freely. Scale reads with caching and replicas; scale writes with partitioning/sharding on a good key; and use load balancing and queues to smooth spikes.

Availability is the fraction of time the system serves requests, measured in nines (99.9% is ~8.7h/yr down; 99.99% is ~52min). You buy it by removing single points of failure: redundancy across AZs/regions, health checks with automatic failover, and no shared fragile dependency. Track availability and performance against SLOs (with an error budget), and remember the tail — p99 latency, not the average, is what users feel.

Fault tolerance is designing so partial failures don't cascade. The toolkit: timeouts on every call (never wait forever), retries with exponential backoff and jitter (and idempotency so retries are safe), circuit breakers (stop hammering a failing dependency, fail fast, recover automatically), bulkheads (isolate resource pools so one dependency's exhaustion can't sink the rest), and load shedding / rate limiting to protect the system under overload. Design for graceful degradation — serve stale cache or a reduced feature set rather than a hard error — and embrace chaos testing to verify failure handling before production does it for you.

Senior framing: scale horizontally on stateless nodes, engineer availability by removing single points of failure and tracking SLOs at the tail, and make the system fault-tolerant with timeouts, backoff-with-jitter retries, circuit breakers, bulkheads, and graceful degradation.`,
    objectives: [
      'Scale horizontally with stateless nodes, caching, replicas, and partitioning',
      'Engineer availability via redundancy, failover, and SLOs measured at p99',
      'Contain failure with timeouts, retries+jitter, circuit breakers, and bulkheads',
    ],
    resources: [
      { key: 'r1', title: 'Timeouts, retries and backoff with jitter (AWS Builders Library)', url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/', kind: 'article' },
      { key: 'r2', title: 'CircuitBreaker (Martin Fowler)', url: 'https://martinfowler.com/bliki/CircuitBreaker.html', kind: 'article' },
      { key: 'r3', title: 'Performance Efficiency Pillar (AWS Well-Architected)', url: 'https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html', kind: 'docs' },
    ] },

  { ...ARCH, slug: 'eng-cicd', order: 17,
    title: 'CI/CD, Docker & Kubernetes',
    tagline: 'Automated delivery on containers and orchestration.',
    whyItMatters: 'The JD wants "understanding of CI/CD and DevOps practices" and "Docker and Kubernetes is preferred." An architect sets the delivery pipeline and container strategy the whole team ships through.',
    content: `CI/CD automates the path from commit to production. Continuous Integration means every push triggers an automated build plus test suite (unit, integration, lint, security scan) so integration problems surface in minutes, not at a merge nightmare. Continuous Delivery/Deployment extends that to automated release — Delivery keeps a deployable artifact one button from prod; Deployment ships automatically once checks pass. The architect's job is to make the pipeline fast, reliable, and a genuine quality gate (fail the build on test or security-scan failure), and to use safe rollout strategies — blue/green (two environments, switch traffic) or canary (shift a small percentage first, watch metrics, then ramp) — with automated rollback.

Docker packages an app and its dependencies into an immutable image that runs identically everywhere, killing "works on my machine." Architect-level practices: small images (multi-stage builds, slim base images), non-root users, no secrets baked in, pinned versions, and scanned images. The container becomes the unit of deployment across every environment.

Kubernetes orchestrates containers at scale: it schedules Pods across nodes, keeps the declared number running (self-healing), scales them (Horizontal Pod Autoscaler), does rolling updates and rollbacks, provides service discovery and load balancing, and manages config/secrets. Core objects to know: Pod, Deployment, Service, Ingress, ConfigMap/Secret, and namespaces. It is powerful but operationally heavy — which is why managed control planes (EKS) and, for simpler needs, Fargate/ECS exist. Pair it with GitOps (declarative desired state in Git, reconciled automatically) for auditable, repeatable delivery.

Senior framing: make CI a real quality gate and CD a safe, automated rollout (blue/green or canary with rollback), ship immutable hardened containers, and orchestrate with Kubernetes (self-healing, autoscaling, rolling updates) where its complexity is justified.`,
    objectives: [
      'Design a CI/CD pipeline that gates quality and rolls out safely (blue/green, canary)',
      'Build small, hardened, immutable container images',
      'Use Kubernetes core objects for self-healing, autoscaling, and rolling updates',
    ],
    resources: [
      { key: 'r1', title: 'Continuous Integration (Martin Fowler)', url: 'https://martinfowler.com/articles/continuousIntegration.html', kind: 'article' },
      { key: 'r2', title: 'Docker — build best practices', url: 'https://docs.docker.com/build/building/best-practices/', kind: 'docs' },
      { key: 'r3', title: 'Kubernetes Concepts (official)', url: 'https://kubernetes.io/docs/concepts/overview/', kind: 'docs' },
    ] },

  { ...ARCH, slug: 'eng-observability', order: 18,
    title: 'Observability — Logs, Metrics, Traces & APM',
    tagline: 'Know what your distributed system is doing, and why.',
    whyItMatters: 'The JD requires "observability, logging, monitoring, tracing, and application performance management." In a distributed system you cannot fix what you cannot see — observability is not optional.',
    content: `Monitoring tells you whether the system is healthy against known questions; observability lets you ask new questions of a system you did not anticipate — crucial when a novel failure spans ten services. It rests on three pillars. Metrics are numeric time-series (request rate, error rate, latency, saturation — the "four golden signals," plus business metrics); cheap to store, ideal for dashboards and alerting. Logs are timestamped event records; structure them as JSON with context (correlation id, user, service) so they are queryable, and centralize them (ELK/OpenSearch, CloudWatch Logs) since grepping across dozens of containers is hopeless. Traces follow a single request across service boundaries via a propagated trace/correlation id, exposing where latency and errors actually occur — the only sane way to debug a microservices call chain.

The connective tissue is the correlation/trace ID: generate it at the edge, propagate it through every call and log line, and you can reconstruct any request end to end. Adopt OpenTelemetry as the vendor-neutral standard for emitting metrics, logs, and traces, so you are not locked to one backend (Datadog, New Relic, Grafana, X-Ray).

APM (Application Performance Management) tools tie these together — automatic instrumentation, service maps, latency breakdowns, error tracking, and root-cause analysis — so you see p99 latency per endpoint, the slow database query, or the failing downstream at a glance. Around all this, define SLOs and error budgets, alert on symptoms users feel (not every CPU blip) to avoid alert fatigue, and wire alerts to on-call. Good observability turns a 3-hour outage into a 5-minute fix.

Senior framing: instrument metrics, structured centralized logs, and distributed traces stitched by a propagated correlation id; standardize on OpenTelemetry; and alert on user-facing SLOs at the tail, not on noise.`,
    objectives: [
      'Instrument the three pillars — metrics, structured logs, distributed traces',
      'Propagate a correlation/trace id and standardize on OpenTelemetry',
      'Define SLOs and alert on user-facing symptoms to avoid alert fatigue',
    ],
    resources: [
      { key: 'r1', title: 'What is Observability? (OpenTelemetry docs)', url: 'https://opentelemetry.io/docs/concepts/observability-primer/', kind: 'docs' },
      { key: 'r2', title: 'Google SRE Book — Monitoring Distributed Systems', url: 'https://sre.google/sre-book/monitoring-distributed-systems/', kind: 'article' },
      { key: 'r3', title: 'AWS X-Ray — distributed tracing', url: 'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html', kind: 'docs' },
    ] },

  { ...ARCH, slug: 'eng-testing', order: 19,
    title: 'Automated Testing & Quality Engineering',
    tagline: 'The test pyramid, contract tests, and quality as a system property.',
    whyItMatters: 'The JD wants "automated testing and quality engineering practices." An architect sets the testing strategy that lets a team move fast without breaking things.',
    content: `The test pyramid is the guiding shape: many fast unit tests at the base (pure logic, no I/O, milliseconds), fewer integration tests in the middle (a service with its database or a real dependency), and a thin layer of end-to-end tests at the top (full user journeys — slow, brittle, expensive). Inverting the pyramid — too many slow E2E tests — yields a suite that is flaky and glacial, so teams stop trusting it. The architect's mandate is a fast, reliable suite that runs on every commit and is a real merge gate.

Beyond the pyramid, the senior toolkit: contract testing (e.g. Pact) verifies that a producer and consumer agree on an API shape without spinning up both — essential in microservices where full integration testing is impractical. Test doubles (mocks, stubs, fakes) isolate the unit under test; use them at boundaries, not to mock your own domain into meaninglessness. Property-based testing generates many inputs to find edge cases you didn't think of. And test data management (factories, deterministic fixtures, isolated test databases) keeps tests independent and repeatable.

Quality engineering is broader than unit tests: it is shifting quality left (catch defects at design and PR time, not in prod), building quality gates into CI (coverage thresholds, static analysis, security scans, performance budgets), and testing non-functionals — load/performance testing (k6, Gatling) to validate scale, chaos testing to validate resilience, and security testing (SAST/DAST) in the pipeline. Coverage is a signal, not a goal — 100% coverage of trivial code proves little; test behavior and risk.

Senior framing: enforce a fast test pyramid as a merge gate, use contract tests to keep microservices honest, shift quality left with CI gates, and validate non-functionals (load, chaos, security) — treating quality as a designed-in system property, not a phase.`,
    objectives: [
      'Apply the test pyramid and keep the suite a fast, trusted merge gate',
      'Use contract tests and test doubles correctly in a microservices context',
      'Shift quality left with CI gates and validate load, chaos, and security',
    ],
    resources: [
      { key: 'r1', title: 'The Practical Test Pyramid (Martin Fowler)', url: 'https://martinfowler.com/articles/practical-test-pyramid.html', kind: 'article' },
      { key: 'r2', title: 'Contract Testing (Pact docs)', url: 'https://docs.pact.io/', kind: 'docs' },
      { key: 'r3', title: 'k6 — load testing documentation', url: 'https://grafana.com/docs/k6/latest/', kind: 'docs' },
    ] },

  // -------------------------------------------------------------- Leadership
  { ...LEAD, slug: 'lead-role', order: 20,
    title: 'Technical Leadership & Stakeholder Management',
    tagline: 'The 12+ year architect: decisions, influence, and mentorship.',
    whyItMatters: 'The JD closes on leadership: "technical leadership to engineering teams," "stakeholder management," "explain complex concepts to non-technical stakeholders," and driving initiatives "from concept to implementation." At 12+ years, this is what separates a senior engineer from an architect.',
    content: `The architect role is as much influence and communication as it is technology. Your leverage is decisions, not lines of code. Make architectural decisions explicit and durable with ADRs (Architecture Decision Records) — a short document per significant decision capturing the context, the options weighed, the choice, and the consequences. ADRs turn "because I said so" into a rationale the team can understand, challenge, and revisit; they are also how you scale your judgment across teams and time.

Balance is the core skill: every decision trades business needs (time-to-market, cost, risk appetite) against technical concerns (scalability, maintainability, security). An architect who optimizes only for technical elegance fails the business; one who ignores technical debt fails it later. You reason in trade-offs, name them out loud, and choose deliberately — often the "good enough now, evolvable later" option over the perfect one. This is why decision-making and communication top the JD's soft-skill list.

Stakeholder management means translating. To executives, frame architecture in outcomes — cost, risk, speed, revenue enablement — not jargon; use diagrams and analogies for non-technical audiences. To engineers, provide enough detail and rationale to build with conviction. Manage expectations, surface risks early, and secure buy-in before mandating. The famous test: can you explain the same system to a CFO and to a staff engineer, each in their language?

Leading engineers is multiplying them: mentor and grow people, review designs (not just code) to spread good judgment, set technical standards and guardrails rather than gatekeeping every choice, and take ownership end-to-end — from concept through implementation to the production outcome, staying accountable when it is live. In an Agile/Scrum setting, you collaborate continuously, decompose the architecture into deliverable increments, and let the design evolve with feedback rather than dictating a big up-front spec.

Senior framing: lead through explicit trade-off decisions (captured as ADRs), translate architecture into each stakeholder's language, multiply your teams through mentorship and standards, and own initiatives from concept to production outcome.`,
    objectives: [
      'Capture significant decisions as ADRs with context, options, and consequences',
      'Balance business and technical concerns and communicate trade-offs to any audience',
      'Multiply teams through mentorship, design review, standards, and end-to-end ownership',
    ],
    resources: [
      { key: 'r1', title: 'Architecture Decision Records (adr.github.io)', url: 'https://adr.github.io/', kind: 'docs' },
      { key: 'r2', title: 'The Architect Elevator (Gregor Hohpe)', url: 'https://architectelevator.com/', kind: 'article' },
      { key: 'r3', title: 'What Does a Software Architect Do? (Martin Fowler — Who Needs an Architect?)', url: 'https://martinfowler.com/ieeeSoftware/whoNeedsArchitect.pdf', kind: 'paper' },
    ] },
];
