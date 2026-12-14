// Vertex Principal Software Engineer: study resources + Q&A bank (track='vertex').
// Answers are written in the candidate's own voice, from the v5 resume and the
// screening answers, so they can be rehearsed out loud. Categories follow the JD.

const T = 'vertex';

export const vertexResources = [
  { key: 'vx-home', role: T, order: 1, area: 'Know the company', kind: 'docs',
    title: 'Vertex — Homepage', url: 'https://www.vertexinc.com/',
    note: 'Decision-to-Defense positioning, scale numbers, customer logos.' },
  { key: 'vx-platform', role: T, order: 2, area: 'Know the company', kind: 'docs',
    title: 'Vertex — Platform', url: 'https://www.vertexinc.com/platform',
    note: '20,000+ jurisdictions, 1B+ rates and rules, "audit-defensible source of truth".' },
  { key: 'vx-ai', role: T, order: 3, area: 'Know the company', kind: 'docs',
    title: 'Vertex AI', url: 'https://www.vertexinc.com/vertex-ai',
    note: 'Configuration, product-mapping, ERP & workflow and text-to-tax agents; "governed, transparent, reviewable".' },
  { key: 'vx-news', role: T, order: 4, area: 'Know the company', kind: 'docs',
    title: 'Vertex — Newsroom', url: 'https://www.vertexinc.com/company/news',
    note: 'Sōl launch (Oct 2026), Oracle validation, board changes, quarterly results.' },
  { key: 'vx-einv', role: T, order: 5, area: 'Domain', kind: 'docs',
    title: 'Vertex — E-Invoicing', url: 'https://www.vertexinc.com/solutions/e-invoicing',
    note: 'CTC, Peppol, clearance models and country coverage.' },
  { key: 'vx-vida', role: T, order: 6, area: 'Domain', kind: 'docs',
    title: 'EU — VAT in the Digital Age (ViDA)', url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en',
    note: 'The EU mandate driving digital reporting by 2030.' },
  { key: 'vx-agents', role: T, order: 7, area: 'AI & architecture', kind: 'article',
    title: 'Anthropic — Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents',
    note: 'Workflows vs agents; useful vocabulary for the AI round.' },
  { key: 'vx-saas', role: T, order: 8, area: 'AI & architecture', kind: 'docs',
    title: 'AWS — SaaS Architecture Fundamentals', url: 'https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/saas-architecture-fundamentals.html',
    note: 'Silo, pool and bridge tenancy models.' },
];

export const vertexQuestions = [
  // ══════════════ 1. MOTIVATION & FIT ══════════════
  { key: 'vx-fit1', track: T, order: 1, category: 'Motivation & Fit', kind: 'behavioral',
    question: 'Tell me about yourself.',
    answer: `I'm a software architect with 15 years of building SaaS products. For the last several years I've been at Darwinbox, where I lead the technical design of a multi-tenant HR platform used by more than 3 million people in 80 countries. It runs at 15 to 20 thousand requests a second on a 75-terabyte MongoDB estate across six regions.

My work sits where I think this role sits. First, owning platforms end to end: I architected and built our in-house replacement for Pendo, which serves 14 million requests a day and turned a $300K licence into a $30K cost. Second, AI in production where correctness matters: I built an engine that recommends database index and query fixes, where every change passes deterministic validation, rolls out to QA with rollback, and needs a human's approval for production. Third, high-trust data: I designed our PII encryption framework with BYOK and data localisation, which helped us win banking and Big Four customers.

As a founding member of our Architecture Review Board I set engineering standards and own reliability and cloud cost, where we've saved about $750K a year. Vertex appeals to me because tax and compliance is the same kind of problem with higher stakes: global scale, rules that change by date, auditability, and AI that has to be explainable before customers trust it.`,
    source: 'Rehearse to under 2 minutes. Lesson 4 of the Vertex course has the full pitch.' },
  { key: 'vx-fit2', track: T, order: 2, category: 'Motivation & Fit', kind: 'behavioral',
    question: 'Why Vertex, and why now?',
    answer: `Three reasons. The domain: indirect tax is a problem where a wrong answer is a legal and financial liability for the customer, so engineering quality really matters, and that's the kind of problem I do my best work on. The moment: Vertex is moving to an AI-first platform with Sōl and the Vertex AI agents, while e-invoicing mandates and ViDA are forcing every enterprise to modernise. Building the platform during that shift is a rare opportunity. And the fit: I've spent years on exactly the hard parts of this, which are multi-tenant scale, data residency, security for regulated customers, and putting AI into production with guardrails.

On "why now" for me personally: I've built and scaled a platform from SME to enterprise. I want a bigger, global canvas where principal-level ownership is the job, not a side activity.`,
    source: 'Use their language: Decision-to-Defense, governed and reviewable AI, customer trust.' },
  { key: 'vx-fit3', track: T, order: 3, category: 'Motivation & Fit', kind: 'behavioral',
    question: 'Why are you leaving Darwinbox?',
    answer: `I'm not running away from anything. I've had a great run: I joined early, helped take the platform from SME to enterprise customers, and I now lead architecture for a product used in 80 countries. What I'm looking for is the next level of scope: a global product with even higher correctness and trust requirements, and a role whose main job is principal-level technical ownership across products. Vertex offers both, plus the chance to shape how AI is used in a regulated domain.

I keep this answer short and positive and move back to what I would bring.`,
    source: 'Never criticise a current employer. Keep it under 45 seconds.' },
  { key: 'vx-fit4', track: T, order: 4, category: 'Motivation & Fit', kind: 'concept',
    question: 'What does a principal engineer do, in your view?',
    answer: `A principal engineer owns outcomes, not tickets. In practice that means four things. Setting technical direction for an area and writing it down, so dozens of engineers can make consistent decisions without me in the room. Taking on the hardest, most ambiguous problems personally, such as the risky design, the SEV-1 or the migration nobody wants to touch. Building reusable foundations that make every team faster. And multiplying other engineers through design reviews, mentoring and raising the quality bar.

I stay hands-on on the critical path: I write code for the things that matter most and debug production myself, but I don't try to be on every path. The test I use is whether teams are faster and the systems simpler because I'm there.`,
    source: 'Maps to JD: "ownership, not just implementation".' },

  // ══════════════ 2. OWNERSHIP & PRODUCTION ══════════════
  { key: 'vx-own1', track: T, order: 10, category: 'Ownership & Production', kind: 'behavioral',
    question: 'Tell me about a product or platform you owned end to end.',
    answer: `Spotlight, our replacement for Pendo. We were paying about $300K a year for product analytics and in-app guidance, and it limited what we could do with our own data. I made the build-vs-buy case with real numbers, then architected it: a TypeScript/NestJS GraphQL backend, a React admin console, and an embeddable SDK that runs inside our product, each deployed as an independent service.

I led delivery hands-on, from the data model and SDK design to load testing and the production rollout. Production was the real test: the SDK runs on every customer page, so it had to be lightweight and fail safe, never breaking the host page. It now serves a measured peak of 14 million requests a day, and it costs about $30K a year to run.

What I'd highlight is that ownership didn't stop at launch. We kept tuning ingestion and storage costs and added features the vendor couldn't offer, because we owned the data.`,
    source: 'STAR story 1. Themes: ownership, reusable platform, cost.' },
  { key: 'vx-own2', track: T, order: 11, category: 'Ownership & Production', kind: 'behavioral',
    question: 'Describe a serious production incident you led. What did you change afterwards?',
    answer: `Use a real SEV-1 and structure it as detect, mitigate, diagnose, prevent. In the first minutes my priority is limiting damage, not finding the root cause: roll back the latest change, switch off a feature flag, shift read traffic, or scale out. I run the incident with a clear commander, one communication channel and regular customer-facing updates.

Once things are stable, I correlate APM traces, database profiler data and the change log to find the cause. In our world that is often a query pattern that regressed with data growth, or a deploy that changed an access path.

The part I'm proudest of is the follow-up. We run blameless post-mortems that produce concrete backlog items: an SLO alert that would have caught it earlier, a load test added to the release gate, an index review. Our k6/JMeter regression framework exists because of exactly this kind of incident: it now catches performance regressions before release instead of in production.`,
    source: 'Fill in your own incident: date, impact, time to mitigate, the fix.' },
  { key: 'vx-own3', track: T, order: 12, category: 'Ownership & Production', kind: 'behavioral',
    question: 'How have you simplified a complex system?',
    answer: `Our people-analytics stack. We had one Power BI model per dashboard, which meant duplicated logic, inconsistent numbers between reports, and a daily Azure SQL pipeline that was slow and hard to change. I'm architecting the replacement on Microsoft Fabric: one governed semantic model per tenant instead of dozens of separate ones. Data flows from MongoDB through PySpark Delta ingestion every two hours into a per-tenant OneLake lakehouse, then into a Direct Lake model. Row- and column-level security comes automatically from report permissions.

The simplification shows up as one definition of each metric, one security model, fresher data and far less to maintain. It also made the next step possible: a natural-language analytics agent and AI-built dashboards sitting on that governed model, which would have been unsafe on the old sprawl.`,
    source: 'Maps to JD: "complex systems become simpler, more scalable, easier to operate".' },
  { key: 'vx-own4', track: T, order: 13, category: 'Ownership & Production', kind: 'scenario',
    question: 'How do you modernise a critical system without breaking customer commitments?',
    answer: `Incrementally and reversibly. I start by measuring the current system, including latency, error rates and cost, so we know what "no worse" means. Then I use the strangler pattern: put a façade in front, move one capability at a time, and run old and new in parallel where correctness matters, comparing outputs before switching traffic. Each step ships behind feature flags, with a tested rollback path, and to pilot tenants first.

Database changes follow expand, migrate, contract, so every step is backward-compatible. A concrete example: before a major MongoDB version upgrade, I inventoried every service's driver and connection capabilities across the estate, identified the incompatible and deprecated ones, and sequenced their fixes before the upgrade, so the upgrade itself became uneventful. Similarly, when we moved search to Atlas Search, we kept the old path hot until the new one was proven.`,
    source: 'Maps to JD: "modernise products while protecting customer commitments".' },
  { key: 'vx-own5', track: T, order: 14, category: 'Ownership & Production', kind: 'scenario',
    question: 'A key customer escalates that tax results (or reports) look wrong. What do you do?',
    answer: `Treat it as both a customer and a correctness incident. First, contain it: identify the scope (which tenant, which transactions, since when) and whether other customers are affected. If a recent change is the likely cause, roll it back or flag it off immediately, because wrong financial numbers are worse than a missing feature.

Then reproduce it exactly. This is why every calculation should record its inputs and the rule or content version it used: I can re-run the transaction as of that date and see which rule produced the answer. Once I know the cause, whether it's a data issue, a configuration issue, a code bug or a content error, I fix it, quantify the impact for the customer and support any corrections they need.

Afterwards, the case goes into the golden regression suite so it can't happen again, and the post-mortem looks at why our tests didn't catch it. I'd keep the customer updated throughout, with candour about what we know and don't know yet.`,
    source: 'Shows you understand auditability and reproducibility.' },

  // ══════════════ 3. SYSTEM DESIGN & ARCHITECTURE ══════════════
  { key: 'vx-sd1', track: T, order: 20, category: 'System Design & Architecture', kind: 'scenario',
    question: 'Design a real-time tax calculation service called from ERP and checkout systems.',
    answer: `I'd clarify requirements first: synchronous calls inside the customer's transaction, p99 under about 100 ms, 99.99% availability, very spiky peaks such as Black Friday, thousands of tenants, and audit retention of 7 to 10 years.

The request carries the seller, buyer, addresses, line items with product codes, and the transaction date. The service authenticates the tenant and loads its cached configuration (registrations, product mappings, exemptions). It then resolves the address to its stack of jurisdictions and evaluates the rules effective on that date for each line: taxability, then rate, then caps and exemptions. It returns tax per jurisdiction with a calculation ID, and writes the audit record asynchronously.

The key design choice is that global rule and rate content is read-only and versioned, so I compile each published version and load it into memory on every node. The hot path makes no database calls, scales horizontally, and runs active-active across regions easily. New content versions are activated blue-green, and every calculation records the version it used, so results are reproducible. On top of that: idempotency by document ID, separate capacity for batch and real-time traffic so a bulk job can't starve checkout, and golden-transaction regression tests on every content release. AI stays off this path.`,
    source: 'Lesson 8 of the Vertex course has the full walkthrough.' },
  { key: 'vx-sd2', track: T, order: 21, category: 'System Design & Architecture', kind: 'scenario',
    question: 'Design a global e-invoicing platform that clears invoices with government systems.',
    answer: `It's an asynchronous, document-heavy pipeline with country-specific adapters. The ingest API accepts an invoice, stores the raw document, and returns an acknowledgement immediately. The idempotency key is tenant plus invoice number, so retries from the ERP never create duplicates. The invoice is normalised into a canonical model, validated (schema, business rules, and tax totals checked against the determination engine), transformed into the country format such as UBL, FatturaPA or CFDI, signed, and submitted by that country's adapter or through a Peppol access point.

Each invoice has a durable state machine: received, validated, submitted, then cleared, rejected or error. Every transition is an event, written with the outbox pattern, and that event history doubles as the audit trail. Government portals are slow and unreliable, so I'd use retries with exponential backoff and jitter, a circuit breaker per authority, and a dead-letter queue with an operations console for replays. Large documents go in object storage with references on the queues, and signed originals plus authority responses are archived immutably.

Country adapters are plugins with configuration-driven validation, so a new mandate means a new adapter, not a change to the core. I'd monitor clearance success and time to clearance per country, because a spike in rejections usually means a specification change.`,
    source: 'Lesson 9 of the Vertex course.' },
  { key: 'vx-sd3', track: T, order: 22, category: 'System Design & Architecture', kind: 'concept',
    question: 'How do you handle rules and rates that change over time, and prove what applied on a given date?',
    answer: `With effective dating and immutable versions, never by overwriting. Every rule and rate has effective-from and effective-to dates, and content is published as numbered, immutable releases. A calculation selects rules by the transaction date, not the processing date, and stores the content version it used alongside its inputs and outputs.

That gives three properties auditors care about: I can reproduce any past result exactly, I can explain it from the trail of rules applied, and a future-dated change (a new rate effective 1 January) can be published ahead of time and activates on its own. It's the same principle we use in payroll, where pay rules and statutory rates are effective-dated, and you must be able to recompute a past period exactly.`,
    source: 'Fowler — temporal patterns.' },
  { key: 'vx-sd4', track: T, order: 23, category: 'System Design & Architecture', kind: 'scenario',
    question: 'How do you scale a data store that is becoming a bottleneck?',
    answer: `Profile before you change the architecture: most scaling problems are a missing index, an inefficient query pattern or no cache. Then climb the ladder from cheapest to most disruptive. That's my day-to-day with a 75 TB MongoDB Atlas estate of 20+ clusters.

What worked for us: an AI-assisted engine that analyses the query profiler and slow logs across 15K+ query patterns and recommends index and query fixes. Moving read-heavy traffic to secondary nodes. Moving search to Atlas Search instead of hammering the primary. Archiving cold data to S3 through Atlas Data Federation, so the working set stays small. And decoupling regional stacks, so each region scales independently. Together these deferred planned cluster-tier upgrades and contributed to our cost savings.

For writes, the next steps are partitioning or sharding on a key that matches the access pattern, often tenant plus time, and moving work to asynchronous paths with queues.`,
    source: 'Your strongest data story; bring the numbers.' },
  { key: 'vx-sd5', track: T, order: 24, category: 'System Design & Architecture', kind: 'concept',
    question: 'How do you keep data consistent across microservices?',
    answer: `Avoid distributed transactions and design for eventual consistency with clear guarantees. Each service owns its data. To change state and publish an event atomically, I use the transactional outbox: write the change and the event in the same local transaction, and have a relay publish it. For workflows spanning services I use sagas with compensating actions instead of locks.

Delivery is at least once, so every consumer is idempotent and deduplicates by event ID. I've had to push for exactly this in reviews: for example, an audit-log design where queue redeliveries would have created duplicate rows. Poison messages go to a dead-letter queue after limited retries, and for financial data I add reconciliation jobs that compare systems and flag drift, because "eventually consistent" needs a way to prove it actually converged.`,
    source: 'microservices.io — outbox and saga patterns.' },
  { key: 'vx-sd6', track: T, order: 25, category: 'System Design & Architecture', kind: 'concept',
    question: 'How do you design APIs for ERP and partner integrations?',
    answer: `Contract first, backward compatible, and boring. I define the contract (OpenAPI for REST, schema for GraphQL) before implementation and treat it as a promise. Changes are additive, meaning new optional fields and new endpoints, and breaking changes get a new version with a published deprecation window. Partners such as SAP or Oracle connectors upgrade slowly, so supporting several versions is normal.

Operationally: idempotency keys on every write, consistent error models, pagination, rate limits per tenant, and webhooks with signed payloads and retries for asynchronous results. I also provide SDKs, which reduce integration mistakes: our Spotlight SDK, embedded in every customer page, taught me how much a good client library lowers support load.`,
    source: 'Maps to JD: reusable services, frameworks and APIs.' },
  { key: 'vx-sd7', track: T, order: 26, category: 'System Design & Architecture', kind: 'scenario',
    question: 'How would you design for multi-region availability and disaster recovery?',
    answer: `Start from the business requirements, not the technology: RTO and RPO per capability, and residency constraints. For a stateless calculation tier with read-only content, I'd run active-active in several regions with health-based routing, since there's little to reconcile. For tenant data with residency rules, a region is the tenant's home: data is pinned there and replicated within the region or to an approved DR region, and only global control-plane metadata is shared.

At Darwinbox we run decoupled regional stacks across six regions for exactly this reason: residency, plus failures that stay inside one region. Then the unglamorous parts: tested backups with regular restore drills, runbooks, and HA/DR game days, because a DR plan you've never exercised is only a hope.`,
    source: 'HA/DR design is on your resume. Be ready with specifics.' },
  { key: 'vx-sd8', track: T, order: 27, category: 'System Design & Architecture', kind: 'scenario',
    question: 'Walk me through how you would evaluate replacing a database for a high-volume workload.',
    answer: `I review it like any one-way-door decision: evidence first. A proposal I reviewed recently suggested moving a high-volume audit log from MongoDB to a columnar store. It was well structured, but not ready for a decision, and my feedback is a good checklist.

First, a baseline: the current cost, write rate, p95 of the slow queries, and how often timeouts happen, so "3x cheaper" and "fixes the slow query" can be verified. Second, the write path: columnar stores want batched inserts, so the batching, flush latency and deduplication of redelivered queue messages must be designed. Third, mutability: if a field is updated after insert, that becomes an expensive mutation in a columnar engine. Fourth, a fair comparison: compare managed with managed and include HA and on-call costs, and consider improving the current store first, for example native archiving or time-series collections. Finally, a migration plan with dual writes, backfill, verification and rollback.

The outcome I aim for is the right decision with evidence, which sometimes means not migrating at all.`,
    source: 'Shows principal-level review rigour. Describe it generically.' },

  // ══════════════ 4. AI IN PRODUCTS ══════════════
  { key: 'vx-ai1', track: T, order: 30, category: 'AI in Products', kind: 'behavioral',
    question: 'Tell me about an AI capability you took from experiment to trusted production use.',
    answer: `Our AI diagnostics engine for MongoDB Atlas. The problem: 15,000+ unique query patterns and slow queries pushing us towards expensive cluster upgrades, too many for people to review. The engine feeds query-profiler data, slow-query logs and index metadata to an LLM, which proposes index and query fixes.

What made it trustworthy was the system around the model. Every suggestion passes deterministic validation: we run explain plans to prove the new index is actually used and better. Changes roll out automatically to QA, where they can be rolled back, and reach production only after a person approves them. Indexes are hidden rather than dropped, so every removal can be reversed instantly. Everything is logged.

The result: it deferred planned cluster-tier upgrades, and engineers trust it because they can see why each change was made and undo it. The principle carries straight over to tax: AI proposes, deterministic checks validate, people approve, and every action can be undone.`,
    source: 'Your single most relevant story for Vertex. Lead with it in the AI round.' },
  { key: 'vx-ai2', track: T, order: 31, category: 'AI in Products', kind: 'concept',
    question: 'Where should AI be used in a tax product, and where should it not?',
    answer: `The final tax number, the filing and anything legally binding must be deterministic, reproducible and explainable. I wouldn't put an LLM in the calculation path. AI earns its place around that core, where it removes human effort and a person or a deterministic check reviews its output.

Good uses: mapping a customer's product catalogue to tax codes with confidence scores; turning natural-language policies into structured rules that are then validated against test transactions before publishing; configuration and ERP-mapping assistants; extracting data from invoices and exemption certificates; detecting anomalies in transactions before filing; and explaining in plain language why a line was taxed, generated from the deterministic rule trace.

The pattern is: AI drafts, deterministic software validates, people approve for anything material, and everything is logged. That matches Vertex's own principle of AI that is governed, transparent and reviewable.`,
    source: 'Maps to JD: "where AI creates differentiation and where deterministic software remains essential".' },
  { key: 'vx-ai3', track: T, order: 32, category: 'AI in Products', kind: 'concept',
    question: 'How do you evaluate an LLM feature before and after release?',
    answer: `Like any other critical code: with tests, but statistical ones. Before release I build a golden dataset of real, representative cases with expected outcomes (for product mapping, SKUs with correct tax codes reviewed by experts) and measure precision and recall, especially at the auto-accept threshold, because that's where errors reach customers unreviewed. Every change to prompt, model or retrieval reruns the eval as a regression gate.

After release I track online signals: acceptance and override rates, the confidence distribution, latency and cost per request, and samples of reviewed outputs. Overrides feed back into the golden set. I also pin model versions and log the version with each decision, so a change in quality can be traced to its cause.`,
    source: 'Ties to JD: "AI capabilities progress from experimentation to trusted production use".' },
  { key: 'vx-ai4', track: T, order: 33, category: 'AI in Products', kind: 'scenario',
    question: 'Design an AI feature that assigns tax codes to a customer\'s 200,000 products.',
    answer: `First, candidate generation. I'd embed product descriptions and the tax-code taxonomy and retrieve the top candidates for each SKU, plus use exact matches from any existing mappings. Then an LLM ranks the candidates with structured output: a code, a confidence and a short rationale citing the product attributes it used.

Next, thresholds. Above a threshold set from measured precision on the golden set, results are auto-accepted. Below it, they go to a review queue grouped by similarity, so an expert can approve hundreds of similar items at once. Every decision stores the model version, the candidates and the rationale, so it's auditable, and customers can switch automatic acceptance off.

Corrections feed back into the examples and the eval set. For scale, it runs as a batch job with rate limiting and retries, which is cheap enough to re-run when the taxonomy changes. It's the same governance pattern as my Atlas engine: AI proposes, thresholds and people decide, everything is logged.`,
    source: 'Lesson 10 of the Vertex course.' },
  { key: 'vx-ai5', track: T, order: 34, category: 'AI in Products', kind: 'concept',
    question: 'How do you handle hallucinations, prompt injection and data privacy in LLM features?',
    answer: `Hallucination: ground the model in authoritative data through retrieval, ask for citations, constrain the output with a schema, and validate it deterministically before use. If the answer must be right, a person or a rule checks it.

Prompt injection: uploaded documents and catalogue text are untrusted input, so I keep them clearly separated from instructions, give the model only the minimum tools and permissions it needs, never let model output trigger material actions without validation, and test with adversarial inputs.

Privacy: minimise what's sent, mask PII where possible, respect tenant data residency (an EU tenant's data shouldn't go to a model endpoint outside approved regions), use providers' no-training and retention terms, and keep a per-tenant AI policy so customers control what's enabled. Having built a PII encryption and localisation framework, I'd treat model calls as just another place sensitive data can leak.`,
    source: 'OWASP Top 10 for LLM applications.' },
  { key: 'vx-ai6', track: T, order: 35, category: 'AI in Products', kind: 'behavioral',
    question: 'How do you use AI coding tools yourself, and how have you driven adoption in a team?',
    answer: `I use Cursor and agentic workflows daily: for codebase analysis across large services, code review support, test generation, and drafting migration scripts that I then verify. I've also built internal MCP integrations so assistants can pull context from our own tools, which made them much more useful than generic chat.

For team adoption, the approach that works is norms plus enablement plus measurement. Norms: where AI-written code is welcome, the review standard stays the same, no secrets in prompts, tests required. Enablement: shared rules files, prompts and MCP servers so everyone starts from good defaults, plus sessions where people show what worked and what didn't. Measurement: cycle time, review time and defect escape rate, plus a developer survey, and we iterate on usage patterns based on the results.`,
    source: 'Be honest about which metrics you have actually tracked.' },

  // ══════════════ 5. MULTI-TENANCY, SECURITY & COMPLIANCE ══════════════
  { key: 'vx-mt1', track: T, order: 40, category: 'Multi-Tenancy, Security & Compliance', kind: 'concept',
    question: 'How do you guarantee one tenant can never see another tenant\'s data?',
    answer: `With several layers, so no single bug can leak data. The tenant identity comes from the authenticated token at the edge and is propagated on every request and message. The data-access layer applies the tenant filter automatically, so a developer can't forget it. Caches and search indexes are keyed by tenant too.

On top of that, per-tenant encryption keys mean even a faulty query can't decrypt another tenant's data. Our framework uses AES with HashiCorp Vault, supports BYOK, and rotates keys with zero downtime. Analytics follows the same rule: one semantic model per tenant, with row- and column-level security.

Finally, verification: automated tests that deliberately try to read across tenants, and regular penetration tests. IDOR, the classic multi-tenant bug, is one of the issues we've found and fixed through VAPT.`,
    source: 'Your home ground; go deep.' },
  { key: 'vx-mt2', track: T, order: 41, category: 'Multi-Tenancy, Security & Compliance', kind: 'concept',
    question: 'Pool, silo or hybrid tenancy? How do you choose?',
    answer: `Per data class and tier rather than one model for everything. Pooled infrastructure with tenant IDs is the most efficient and right for most tenants. Silos (dedicated databases or stacks) are worth their cost for very large tenants, tenants with contractual isolation requirements, or strict residency. Most real platforms end up hybrid: pooled by default, regional silos for residency, and dedicated capacity for the largest customers.

The deciding factors are isolation requirements, noisy-neighbour risk, residency, cost and operational overhead. At Darwinbox, regional stacks give us residency silos, while within a region we pool and protect against noisy neighbours with per-tenant tuning, quotas and separate queues for batch work.`,
    source: 'AWS SaaS Architecture Fundamentals.' },
  { key: 'vx-mt3', track: T, order: 42, category: 'Multi-Tenancy, Security & Compliance', kind: 'behavioral',
    question: 'Tell me about security work that helped win customers.',
    answer: `I designed our PII encryption framework. Enterprise customers in banking and the Big Four needed assurances we couldn't give with standard encryption at rest. The framework encrypts sensitive fields with AES, keeps keys in HashiCorp Vault, supports bring-your-own-key so customers control their own keys, enforces data localisation, and rotates keys with zero downtime. It covers data at rest, in transit and in cache, which is the part many designs miss.

It became a selling point: it helped us win enterprise customers in banking, logistics and Big Four consulting. Alongside it I run VAPT audits and lead remediation of findings such as DDoS exposure, IDOR, XSS and weak header and cookie settings. Security, for me, is a product feature in high-trust domains, not just a checklist.`,
    source: 'STAR story 3.' },
  { key: 'vx-mt4', track: T, order: 43, category: 'Multi-Tenancy, Security & Compliance', kind: 'concept',
    question: 'What does auditability mean for a system like Vertex\'s, and how do you build it in?',
    answer: `Auditability means you can show, years later, exactly what the system decided, why, based on which inputs and rules, and who changed what. Tax outputs feed customers' financial statements, so this underpins SOC reporting and audit defence.

I build it in from the start rather than bolting it on: append-only, immutable records of every calculation and every state change, including the content or rule version used; an audit log of configuration changes and approvals, including approvals of AI suggestions; tamper evidence through write-once storage or hash chains; and retention policies that match legal requirements, with cold tiers to keep costs down. Just as important, the records must be queryable, so support and customers can answer "why" quickly.`,
    source: 'Vertex: "audit-defensible source of truth".' },

  // ══════════════ 6. HANDS-ON ENGINEERING ══════════════
  { key: 'vx-he1', track: T, order: 50, category: 'Hands-on Engineering', kind: 'behavioral',
    question: 'The JD lists Java/Spring Boot or C#/.NET. Your background is TypeScript and Python. How do you see that?',
    answer: `I'll be direct: my production languages for the last several years have been TypeScript/Node and Python, and before that PHP. Java and C# aren't my daily languages. What transfers is the hard part: object-oriented design, design patterns, concurrency, data modelling and distributed-systems judgement. NestJS, which I've built large services with, is modelled closely on Spring: dependency injection, modules, decorators and guards map almost one to one.

I've been refreshing Java, including concurrency, CompletableFuture and virtual threads, and I'd expect to be productive in a Spring codebase within weeks and reviewing at depth soon after. As a principal I'd also be honest with the team about where I'm still learning a language, while contributing immediately on architecture, debugging and design.`,
    source: 'Honest bridge. Don\'t over-claim; show quick learning.' },
  { key: 'vx-he2', track: T, order: 51, category: 'Hands-on Engineering', kind: 'concept',
    question: 'Explain race conditions, and how you would make a shared counter or cache thread-safe in Java.',
    answer: `A race condition happens when the result depends on how threads interleave. The classic example is count++, which is really three steps (read, add, write), so two threads can both read 5 and both write 6. Fixes in Java: a synchronized method or block, which makes it mutually exclusive and visible to other threads; AtomicInteger, which uses compare-and-swap without locks; or LongAdder, which is faster when many threads contend.

For a cache, I'd use ConcurrentHashMap with computeIfAbsent for atomic get-or-load. For an LRU cache, either a LinkedHashMap with access order wrapped in a lock, or a ReentrantReadWriteLock if reads dominate. Other things to name: volatile guarantees visibility but not atomicity, deadlocks are avoided with a consistent lock order, and Java 21 virtual threads make blocking I/O cheap.

Coming from Node, the mindset shift is that Node's event loop has no shared-memory races in JavaScript code, but in Java every shared mutable object needs a deliberate concurrency strategy.`,
    source: 'Lesson 12 of the Vertex course.' },
  { key: 'vx-he3', track: T, order: 52, category: 'Hands-on Engineering', kind: 'scenario',
    question: 'Design the classes for a tax rule engine (low-level design).',
    answer: `I'd start with an immutable TaxContext holding the line item, product tax code, jurisdiction, customer exemption status and transaction date. Rules implement a common interface with two methods: appliesTo(context) and apply(context, result). I'd organise them as a chain of responsibility in stages: taxability, then rate selection, then caps and thresholds, then exemptions. Each rule carries effectiveFrom and effectiveTo dates, so the engine only considers rules valid on the transaction date.

Rate calculation uses the strategy pattern: flat, tiered and capped are separate strategies, so new rate types don't change the engine. The output is an immutable TaxResult with tax per jurisdiction, plus a trace listing every rule that fired. That trace is what makes the result explainable and auditable.

Rules are loaded from versioned content and cached in memory. I'd unit-test each rule in isolation and have golden end-to-end transactions for the chain. I'd mention extension points too: a new jurisdiction is new data, not new code.`,
    source: 'Practise drawing this in 20 minutes.' },
  { key: 'vx-he4', track: T, order: 53, category: 'Hands-on Engineering', kind: 'scenario',
    question: 'p99 latency doubled at 2 a.m. Walk me through your investigation.',
    answer: `Mitigate first, then diagnose. I check the alert and dashboards for scope: one endpoint or everything, one region or tenant or all. Then I look for changes, since most incidents follow one: a deploy, a feature flag, a configuration change, a traffic spike or a scheduled job. If a recent deploy lines up, I roll it back.

Then I narrow down with APM traces (New Relic for us) to find which span grew: the database, a downstream call, or CPU in our own code. If it's the database, I check the Atlas profiler and slow-query logs for a new or regressed query shape, a missing index, or a plan change after data growth. Mitigations depending on cause: shift reads to secondaries, add or unhide an index, scale out, turn off the expensive feature, or limit an abusive tenant.

Once stable, I find the root cause, add an alert on the symptom (an SLO burn-rate alert), and write a blameless post-mortem with prevention items.`,
    source: 'Screening answer 11. Use your real tools.' },
  { key: 'vx-he5', track: T, order: 54, category: 'Hands-on Engineering', kind: 'behavioral',
    question: 'How hands-on are you today? What did you last write or debug yourself?',
    answer: `Very hands-on on the critical path. Recent examples: I built the Spotlight backend and SDK architecture myself, wrote the Python AI diagnostics engine for MongoDB, built PySpark Delta ingestion for the Fabric analytics platform, and built our k6/JMeter load-testing framework. I also do deep code and design reviews and am usually in the room for SEV-1s, reading traces and query plans myself.

Have one recent, concrete debugging story ready with details: the symptom, the false leads, the tool that cracked it (an explain plan, a heap snapshot, a trace), and the fix.`,
    source: 'Maps to JD: hands-on capability designing, building, troubleshooting.' },

  // ══════════════ 7. PLATFORM, DEVOPS & DATA ══════════════
  { key: 'vx-pl1', track: T, order: 60, category: 'Platform, DevOps & Data', kind: 'concept',
    question: 'What deployment strategies have you used, and when would you choose each?',
    answer: `Rolling deployments on Kubernetes are our default for stateless services: readiness probes, tuned surge and unavailability settings, and automatic rollback when health checks fail. For riskier changes we use gradual exposure, releasing to a small set of tenants or a percentage of traffic behind feature flags and watching metrics before widening. That's canary in practice, and I built percentage-based allocation for an experimentation platform earlier in my career. For major platform moves such as a search migration, we keep the old path running and switch over when the new one is proven, which is effectively blue-green.

My rule: rolling for routine changes, canary when there's real risk and good metrics, and blue-green when instant cutover and rollback matter more than the cost of double capacity. Database changes always go through expand, migrate, contract.`,
    source: 'Describe what you actually did; don\'t claim tools you haven\'t used.' },
  { key: 'vx-pl2', track: T, order: 61, category: 'Platform, DevOps & Data', kind: 'concept',
    question: 'Describe a CI/CD pipeline you designed.',
    answer: `Build once and promote the same artefact through every environment. Our stages: build and unit tests, a SonarQube quality gate, security and image scanning, build the Docker image, deploy to QA and run integration tests, then the k6 performance gate, which blocks the release if latency regresses against the baseline, then an approval and the production rollout with health-based rollback.

For Spotlight I set up independent pipelines so the backend, admin console and SDK release separately. For the AI index engine, the pipeline itself is the safety system: explain-plan validation, automatic QA rollout, and manual approval for production. I'd add DORA metrics to judge the pipeline itself: deployment frequency, lead time, change failure rate and time to restore.`,
    source: 'Screening answer 5.' },
  { key: 'vx-pl3', track: T, order: 62, category: 'Platform, DevOps & Data', kind: 'concept',
    question: 'How do you approach observability for a platform like this?',
    answer: `Instrument for the questions you'll ask during an incident. Metrics, logs and traces are all tied together by a trace ID that flows through every service and queue. I use RED metrics (rate, errors, duration) for services and USE metrics (utilisation, saturation, errors) for resources, plus business metrics. For tax that means calculations per second, errors by jurisdiction, and clearance success by country.

I define SLOs for what customers feel, alert on burn rate rather than every spike, and use error budgets to balance feature work against reliability work. OpenTelemetry keeps instrumentation vendor-neutral. Today I use New Relic for APM and the Atlas profiler for the database, and I've automated part of the analysis with the AI diagnostics engine. Per-tenant breakdowns matter a lot in multi-tenant systems: an average can hide one customer having a terrible day.`,
    source: 'Google SRE book — SLOs.' },
  { key: 'vx-pl4', track: T, order: 63, category: 'Platform, DevOps & Data', kind: 'concept',
    question: 'Have you used Terraform? How do you manage infrastructure as code?',
    answer: `Answer honestly about your Terraform depth, then show the principles. Infrastructure is declared in code, reviewed like code, and applied by the pipeline, never by hand. With Terraform that means reusable modules, remote state with locking (for example S3 plus DynamoDB), a plan posted on every pull request, apply only from CI, separate state per environment, drift detection, and policy as code for guardrails. Secrets come from a secret manager, never from state or variables in plain text.

My hands-on infrastructure work has been provisioning and operating AWS and Azure services, Kubernetes workloads, a 20+ cluster MongoDB Atlas estate across six regions, Vault and Cloudflare. The IaC concepts carry over, and I'd ramp up quickly on Vertex's specific Terraform setup.`,
    source: 'Screening answer 4. Be precise about what you have used.' },
  { key: 'vx-pl5', track: T, order: 64, category: 'Platform, DevOps & Data', kind: 'concept',
    question: 'The JD mentions Snowflake and data pipelines. What is your experience?',
    answer: `My recent data-platform work is on Microsoft Fabric, plus Redshift earlier in my career. On Fabric I'm architecting per-tenant lakehouses with PySpark Delta ingestion from MongoDB every two hours, Direct Lake semantic models, and dynamic row- and column-level security. Earlier I built a big-data platform on AWS and Redshift serving 5B+ customer-journey requests a month, and I've used Airflow for orchestration.

Snowflake maps closely: storage separated from compute, virtual warehouses sized per workload, micro-partitions and clustering, Time Travel and zero-copy cloning for safe changes, Snowpipe for ingestion, and row-access policies for tenant security. The design questions are the same: incremental ingestion, idempotent loads, governed metrics, and tenant isolation in the analytics layer.`,
    source: 'Bridge from Fabric and Redshift to Snowflake.' },

  // ══════════════ 8. LEADERSHIP & INFLUENCE ══════════════
  { key: 'vx-ld1', track: T, order: 70, category: 'Leadership & Influence', kind: 'behavioral',
    question: 'Tell me about a time you changed technical direction across several teams.',
    answer: `Through the Architecture Review Board, on cloud cost. We had a $12M cloud footprint growing faster than revenue, and every team saw its own piece as reasonable. I couldn't order teams to change priorities, so I made the cost visible and specific: per service and per team, with concrete fixes ranked by savings and effort. These included moving reads to secondaries, archiving cold data, moving search to Atlas Search and right-sizing clusters.

I made the right way easy, with shared patterns, tooling and help from my side, and tracked progress openly. Teams took it on because the case was clear and the work was well defined. The result was about $750K in recurring annual savings. Separately, mentored intern teams built in-house replacements for commercial SaaS tools that save another $1M a year.`,
    source: 'STAR story 4. Themes: influence through data, not authority.' },
  { key: 'vx-ld2', track: T, order: 71, category: 'Leadership & Influence', kind: 'behavioral',
    question: 'Describe a disagreement with a senior colleague or stakeholder. How did it resolve?',
    answer: `Pick a real one, for example a proposal to migrate a high-volume store that you felt wasn't ready. I start from shared goals: we both want lower cost and faster queries. Then I make my concerns specific and testable rather than a matter of opinion: "We don't have a baseline", "the write path isn't designed", "the cost comparison isn't like for like". I propose a way to resolve it, such as a timeboxed benchmark with agreed success criteria.

If the data supports their approach, I change my mind and say so. If we still disagree after the evidence, the decision owner decides, and I commit fully and help make it succeed. What I avoid is winning an argument and losing the relationship: the next design review needs that trust.`,
    source: 'Show respect, evidence, and commitment.' },
  { key: 'vx-ld3', track: T, order: 72, category: 'Leadership & Influence', kind: 'behavioral',
    question: 'How do you mentor senior engineers, not just juniors?',
    answer: `Seniors don't need answers, they need scope and sharper judgement. I give them ownership of a meaningful design end to end and review it, asking the questions they'll need to ask themselves: what breaks at 10x, what happens when this dependency is down, what are we giving up? I resist rewriting their designs. I pair with them on the hardest debugging, because that's where intuition transfers, and I give them visibility, such as presenting at the Architecture Review Board.

At scale: I've led hiring for more than 70% of our current engineering team and designed training programmes that have trained 200+ engineers. Success for me is engineers who no longer need me in the room for decisions in their area.`,
    source: 'STAR story 9.' },
  { key: 'vx-ld4', track: T, order: 73, category: 'Leadership & Influence', kind: 'scenario',
    question: 'How do you make a big technical decision with incomplete information?',
    answer: `First, decide what kind of decision it is. If it's reversible, I move quickly with the best information available, set checkpoints and adjust. If it's hard to reverse, such as a data model, a public API or a vendor commitment, I slow down: I find the one or two unknowns that would change the decision, run timeboxed spikes to reduce them, and write an ADR covering the options, the trade-offs and what would make us revisit.

I state assumptions explicitly, so if one turns out wrong we know which part of the decision to revisit. And I communicate the confidence level honestly to stakeholders: "we're 80% sure; here's how we'll know by month two."`,
    source: 'Maps to JD: "comfortable making decisions with incomplete information".' },
  { key: 'vx-ld5', track: T, order: 74, category: 'Leadership & Influence', kind: 'concept',
    question: 'How do you raise quality without slowing delivery?',
    answer: `Make quality automatic and cheap instead of a gate someone has to remember. Automated gates in the pipeline (tests, SonarQube, security scans, performance budgets with k6) catch problems in minutes, not in review or production. Paved roads, such as shared libraries, templates and our encryption framework, make the secure, reliable way the easiest way. Small batches behind feature flags reduce the blast radius of any one change.

Then close the loop: blameless post-mortems turn incidents into backlog items, and I track DORA metrics to show that quality and speed improve together, rather than trading off against each other.`,
    source: 'Maps to JD: "quality culture without sacrificing delivery velocity".' },
  { key: 'vx-ld6', track: T, order: 75, category: 'Leadership & Influence', kind: 'behavioral',
    question: 'How do you balance product value, cost, reliability and speed in a trade-off?',
    answer: `Make the trade-off explicit and quantify it as far as possible, then decide with the people who own the outcome. Build vs buy for Spotlight is a good example: $300K a year against engineering effort, against the risk of running it ourselves, against the product value of owning our data. I put those side by side, recommended building with a phased plan, and we tracked whether the assumptions held.

I always state what we're giving up, because a recommendation with no downside isn't credible. And I favour options that keep future choices open, so a wrong call is cheap to correct.`,
    source: 'Maps to JD: "lead difficult decisions involving product value, scale, reliability, security, performance, cost".' },

  // ══════════════ 9. TAX & COMPLIANCE DOMAIN ══════════════
  { key: 'vx-tx1', track: T, order: 80, category: 'Tax & Compliance Domain', kind: 'behavioral',
    question: 'You have no direct tax experience. Why should we believe you can be effective here?',
    answer: `Fair question. I haven't worked in tax, but I've spent years in a closely related domain. Payroll and statutory HR compliance across 80 countries have the same engineering properties: rules that change by date, country-specific regulations, numbers that must be exactly right, and audits. I've built for data residency, encryption and key ownership for regulated customers, and AI with governance and audit trails.

I learn domains fast by working with experts and reading the regulations behind the requirements. I've already been reading about indirect tax determination, CTC e-invoicing models and ViDA. And the JD itself says tax experience is valuable but not required: what you need from a principal engineer is the engineering judgement to make accuracy, scale and trust work together, and that's my core strength.`,
    source: 'Honest, then bridge, then curiosity.' },
  { key: 'vx-tx2', track: T, order: 81, category: 'Tax & Compliance Domain', kind: 'concept',
    question: 'Explain indirect tax determination as you understand it.',
    answer: `Indirect tax is tax on transactions, collected by the seller and passed to the government: sales and use tax in the US, VAT or GST in most of the world. Determination means working out, for each line of a transaction, whether it's taxable, in which jurisdictions, at what rate, and with which exemptions.

The inputs are the product (via a tax code), the parties (is the buyer exempt or a reseller?), the ship-from and ship-to addresses or place of supply, and the date, since rules are effective-dated. Nexus decides where a seller must collect at all, and since the Wayfair ruling, sales volume alone can create it in US states. The output is tax per jurisdiction plus a record that can be defended in an audit.

It's hard because of scale and change: 20,000+ jurisdictions, overlapping local rates, frequent rule changes, and a synchronous call inside customers' checkout and ERP flows.`,
    source: 'Lesson 2 of the Vertex course.' },
  { key: 'vx-tx3', track: T, order: 82, category: 'Tax & Compliance Domain', kind: 'concept',
    question: 'What is CTC e-invoicing, and why does it change the engineering problem?',
    answer: `Continuous transaction controls mean governments get invoice data in real time or near real time, instead of only through periodic returns. In clearance models, used in Italy, Mexico and India, an invoice isn't legally valid until the tax authority approves it. In real-time reporting models the data is reported in parallel. Peppol is a network standard for exchanging e-invoices through certified access points, and the EU's ViDA package moves cross-border B2B reporting to digital by 2030.

For engineering, invoicing becomes an integration with dozens of government systems, each with its own format, signatures, availability and changing specifications. That demands asynchronous pipelines, durable state machines, idempotency, retries and circuit breakers, immutable archiving, and an architecture where new countries are added through adapters rather than core changes. It's also mission-critical: if clearance fails, the customer can't invoice.`,
    source: 'Vertex e-invoicing page; ViDA.' },
  { key: 'vx-tx4', track: T, order: 83, category: 'Tax & Compliance Domain', kind: 'scenario',
    question: 'A new country mandate goes live in six months. How would you deliver support for it?',
    answer: `Start from the regulation and work backwards. With tax and product experts, I'd break the mandate down into format, transport, signature, clearance flow, deadlines, archiving and penalties. I'd check what our adapter framework already covers and identify what's genuinely new, so the plan is mostly configuration and a new adapter rather than core changes.

I'd plan delivery around the authority's test environment and certification timeline, which is usually the critical path. That means building against the sandbox early, with automated conformance tests generated from the official specification and sample files. I'd onboard pilot customers well before the go-live date, with monitoring and runbooks per country, and keep buffer time, because authorities often publish specification changes late. I'd also keep customers informed early, since they need time to adapt their ERP flows.`,
    source: 'Shows planning under regulatory deadlines.' },
];
