// Vertex · Principal Engineer Prep — a targeted 3-day interview-prep course
// (course='vertex-prep'). Built from vertexinc.com (read Dec 2026), the Vertex
// India Principal Software Engineer JD, the v5 resume and the screening answers.
// Four sections: Company & Role, Your Story, Technical Deep-Dives, Practice.

const B = { course: 'vertex-prep', priority: 1 };
const CO = { ...B, section: 'A · Company & Role', badge: 'Company' };
const ST = { ...B, section: 'B · Your Story', badge: 'Your Story' };
const TD = { ...B, section: 'C · Technical Deep-Dives', badge: 'Deep Dive' };
const PR = { ...B, section: 'D · Practice & Logistics', badge: 'Practice' };

export const vertexPrepModules = [
  // ================================================================ A. Company & Role
  { ...CO, slug: 'vx-company', order: 1,
    title: 'Vertex in 10 Minutes',
    tagline: `What they sell, who buys it, where they are heading, and the facts to check before the call.`,
    whyItMatters: `Principal-level candidates are expected to talk about the business, not just the stack. Naming their products, their AI direction and their customers' pain in your own words signals that you will own outcomes, which is the core of this JD.`,
    content: `Positioning: Vertex calls itself the "Decision-to-Defense" global indirect tax and compliance company. Founded in 1978 (45+ years in tax technology), it covers the whole indirect-tax lifecycle: deciding the right tax on a transaction (determination), issuing compliant invoices (e-invoicing), reporting and filing returns, and defending the numbers in an audit.

Scale to quote:

- 60%+ of the Fortune 500 and 4,500+ companies as customers
- Tax logic for 20,000+ jurisdictions in 195 countries, with 1B+ rates and rules
- A Dec 2026 press release on Black Friday / Cyber Monday cites roughly 1.27 billion transactions processed

Products and platform:

- Vertex Cloud: the platform that connects ERP and source systems into an "audit-defensible source of truth"
- Vertex Sōl (launched 26 Oct 2026): a connected, AI-powered tax and compliance experience. Expect questions here, because it is their newest platform bet
- O Series: the flagship tax-determination engine, now Oracle Validated and on Oracle Cloud Marketplace (Oct 2026)
- E-invoicing: clearance, validation, reporting and archiving across ~41 countries; Peppol Access Point and ISO 27001 certified
- TaxInsight: analytics for audit readiness and planning
- Taxamo and Brinta also appear as brands on the site

AI strategy (Vertex AI): named agents for Configuration, Product mapping, ERP & Workflow, and Text-to-tax (writing tax rules from natural language), plus an AI Control Center and AI Policies. Their stated principle is that AI must be "governed, transparent, and reviewable", with human oversight. In Oct 2026 DataRobot's CEO joined the board as the company "advances its AI-first transformation". The JD's line "determine where AI creates differentiation and where deterministic software remains essential" is exactly this tension.

Customers and ecosystem: enterprise ERP and commerce estates such as SAP, Oracle, Microsoft Dynamics, Workday, NetSuite and Shopify. Named customers include Ford, Microsoft, Siemens, Walmart and DoorDash.

Values (use their words in behavioural answers): play to win or don't play; work as a team and put the customer at the core; communicate with care, candor and transparency; achieve excellence with integrity, speed and agility; innovate boldly with a growth mindset.

Verify before the interview (not confirmed from the site): the India engineering centre's location and charter, latest revenue (check the Q3 2026 results), recent acquisitions, and the exact scope of Sōl. Ask the recruiter or look at LinkedIn and investor relations.`,
    objectives: [
      'Explain Decision-to-Defense and the indirect-tax lifecycle in 30 seconds',
      'Name 4 products, the Sōl launch and the Vertex AI agents',
      'Quote 3 scale numbers and 2 company values naturally',
    ],
    resources: [
      { key: 'r1', title: 'Vertex — Homepage', url: 'https://www.vertexinc.com/', kind: 'docs' },
      { key: 'r2', title: 'Vertex — Platform', url: 'https://www.vertexinc.com/platform', kind: 'docs' },
      { key: 'r3', title: 'Vertex AI', url: 'https://www.vertexinc.com/vertex-ai', kind: 'docs' },
      { key: 'r4', title: 'Vertex — About us (values)', url: 'https://www.vertexinc.com/company/about-us', kind: 'docs' },
      { key: 'r5', title: 'Vertex — Newsroom', url: 'https://www.vertexinc.com/company/news', kind: 'docs' },
    ] },

  { ...CO, slug: 'vx-tax-primer', order: 2,
    title: 'Indirect Tax & E-Invoicing Primer',
    tagline: `The domain vocabulary that makes you sound like you already work there.`,
    whyItMatters: `Tax domain is "valuable but not required" in the JD, so you won't be failed for lacking it, but fluency in the basics turns a gap into a strength. It also shows why accuracy, auditability and explainability dominate their engineering decisions.`,
    content: `Indirect tax is tax on transactions (consumption), collected by the seller and paid to the government, as opposed to income tax. The main forms:

- US sales and use tax: set by states, counties, cities and special districts, so a single address can have several overlapping rates. That is why there are 20,000+ jurisdictions.
- VAT/GST (EU, UK, India, most of the world): charged at every stage of the supply chain, with input-tax credits, so only the value added is taxed.

Nexus: the connection that obliges a seller to collect tax in a jurisdiction. Since South Dakota v. Wayfair (2018), economic nexus (sales volume) is enough, which made US multi-state compliance much harder overnight and grew this market.

Tax determination: for each line item, decide the taxability of the product (via a product tax code), the jurisdiction (ship-from, ship-to, place of supply), the rate, and any exemptions. Inputs: product, customer (exempt? reseller?), addresses, and date (rules are effective-dated). Output: tax per jurisdiction plus an audit record. It is called synchronously from ERP or checkout, so it must be fast and always available.

Exemption certificates: buyers such as resellers and non-profits present certificates. Sellers must store, validate and renew them, and produce them in an audit.

Compliance and reporting: aggregating transactions into returns per jurisdiction and filing them on schedule.

E-invoicing and CTC: governments increasingly require invoices in a structured format (UBL/XML), sent through or reported to a government platform in real time or near real time. This is called Continuous Transaction Controls (CTC). Models:

- Clearance: the invoice is invalid until the tax authority approves it (Italy SDI, Mexico CFDI, India IRN/IRP).
- Real-time reporting: the invoice is reported in parallel.
- Post-audit (PTC): the traditional model.
- Peppol: a network standard for exchanging e-invoices through certified Access Points.
- ViDA (VAT in the Digital Age): the EU mandate moving cross-border B2B to digital reporting by 2030.

Why it matters for engineering: rules change constantly and are effective-dated, so you need versioned rule data and the ability to re-run "what was the answer on that date". A wrong number is a financial and legal liability for the customer, so every calculation needs an explainable, immutable audit trail. Government portals are slow, flaky and country-specific, so e-invoicing is an asynchronous, retry-heavy integration problem with per-country adapters.

Your bridge: payroll is also effective-dated, statutory, multi-country and audit-sensitive. Use that link, but don't over-claim it.`,
    objectives: [
      'Define nexus, tax determination, exemption certificates and CTC',
      'Explain clearance vs real-time reporting vs Peppol vs ViDA',
      'Connect domain properties to engineering needs: effective dating, audit trail, async integration',
    ],
    resources: [
      { key: 'r1', title: 'Value-added tax (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Value-added_tax', kind: 'article' },
      { key: 'r2', title: 'South Dakota v. Wayfair (Wikipedia)', url: 'https://en.wikipedia.org/wiki/South_Dakota_v._Wayfair,_Inc.', kind: 'article' },
      { key: 'r3', title: 'Electronic invoicing (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Electronic_invoicing', kind: 'article' },
      { key: 'r4', title: 'EU — VAT in the Digital Age (ViDA)', url: 'https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en', kind: 'docs' },
      { key: 'r5', title: 'Vertex — E-Invoicing', url: 'https://www.vertexinc.com/solutions/e-invoicing', kind: 'docs' },
    ] },

  { ...CO, slug: 'vx-jd-decoded', order: 3,
    title: 'The JD Decoded: Probes, Evidence and Gaps',
    tagline: `Every JD line, what they'll ask about it, and your best evidence.`,
    whyItMatters: `Interviewers build their questions from the JD. If you know which lines are strengths (green), partial (amber) or gaps (red), you can steer towards green and prepare honest bridges for red.`,
    content: `GREEN: strong evidence; lead with these.

- Multi-tenant SaaS at enterprise scale: HRMS for 3M+ users in 80 countries, 15K–20K RPS, decoupled regional stacks in six regions.
- Distributed systems, data design and scalability: 75 TB MongoDB Atlas across 20+ clusters; search moved to Atlas Search, cold data to S3 via Data Federation, reads to secondaries.
- AI in production with governance: the Atlas diagnostics engine (AI proposes, explain-plan validates, rollout to QA with rollback, a human approves production). This maps directly to "where AI vs deterministic software".
- Security and high-trust: PII encryption framework (AES, Vault, BYOK, key rotation, data localisation) and VAPT remediation.
- Reusable foundations: Spotlight (SDK plus platform), Studio iPaaS, the load-testing framework.
- Influence and mentoring: founding Architecture Review Board member, hired 70%+ of the team, trained 200+ engineers.
- Cost and simplification: ~$750K recurring cloud savings, $300K Pendo licence replaced with a $30K in-house build.
- AI coding tools: daily use of Cursor and agentic workflows; MCP.

AMBER: real experience, needs sharper framing.

- Kubernetes, CI/CD and observability: you have used them for years (New Relic, k6 gates). Prepare concrete examples of pipelines and deployment strategies.
- Data pipelines: Fabric PySpark Delta ingestion every 2 hours into per-tenant lakehouses, plus Airflow. Map this to Snowflake concepts.
- Driving AI tool adoption across a team (setting norms, measuring impact): prepare a story with numbers, even approximate ones.

RED: be honest and bridge.

- Java/Spring Boot or C#/.NET as primary: your core is TypeScript/Node and Python. Bridge: deep OOP, design patterns and concurrency fundamentals; you have shipped PHP and Node services at scale; refresh Java over the next 2 days (lesson 12).
- Terraform: not on the resume. If you haven't used it, say so; show IaC concepts (modules, state, plan/apply, drift) and how quickly you would ramp up.
- Snowflake: similar lakehouse concepts from Fabric and Redshift.
- Tax domain: no direct experience; bridge with payroll, statutory compliance, data residency and auditability.

Likely probes by JD theme:

- "Tell me about a system you owned end to end, including in production."
- "Where would you NOT use AI in a tax product?"
- "How do you make a multi-tenant system safe from noisy neighbours?"
- "Describe a time you changed technical direction across teams."
- "How have you simplified a complex system?"
- "Design a tax calculation service" or "Design an e-invoicing pipeline."
- "Write thread-safe code for X" (the JD names multithreading and synchronisation).`,
    objectives: [
      'Know your green strengths and steer answers towards them',
      'Have a one-line honest bridge for each red gap',
      'Predict the 7 probe themes',
    ],
    resources: [
      { key: 'r1', title: 'StaffEng — Staff archetypes', url: 'https://staffeng.com/guides/staff-archetypes', kind: 'article' },
      { key: 'r2', title: 'StaffEng — Guides', url: 'https://staffeng.com/guides/', kind: 'article' },
    ] },

  // ================================================================ B. Your Story
  { ...ST, slug: 'vx-pitch', order: 4,
    title: 'The 2-Minute Pitch',
    tagline: `"Tell me about yourself", tailored to Vertex.`,
    whyItMatters: `The first two minutes set the frame for the whole interview. A pitch that maps you to the JD's three pillars (enterprise SaaS ownership, AI that customers can trust, high-trust domains) makes every later answer land harder.`,
    content: `Structure: present → proof → pattern → why Vertex. Rehearse it out loud until it takes 1:45–2:00.

Draft (say it out loud):

"I'm a software architect with 15 years of building SaaS products, the last several at Darwinbox, where I lead technical design for a multi-tenant HR platform used by over 3 million people in 80 countries. It runs at 15 to 20 thousand requests a second on a 75-terabyte MongoDB estate across six regions.

My work sits at three intersections that I think match this role. First, owning platforms end to end: for example, I architected and built our in-house replacement for Pendo, which serves 14 million requests a day and turned a $300K licence into a $30K cost. Second, AI in production where correctness matters: I built an AI engine that recommends database index and query fixes, but every change goes through deterministic explain-plan validation, rolls out to QA with rollback, and needs human approval for production. AI proposes, deterministic checks and people decide. Third, high-trust, regulated data: I designed our PII encryption framework with BYOK and data localisation, which helped us win banking and Big Four customers.

As a founding member of our Architecture Review Board I set engineering standards, own reliability and cloud cost (about $750K in recurring savings), and I've hired most of our current engineering team.

Vertex interests me because tax and compliance is the same problem I enjoy solving, with higher stakes: global scale, effective-dated rules, auditability, and AI that has to be explainable before customers will trust it. Sōl and your AI agents are exactly the kind of platform I want to help build."

Tips: say numbers slowly. Stop at 2 minutes and let them pick the thread. Have a 30-second version ready for panels.`,
    objectives: [
      'Deliver the pitch in under 2 minutes without notes',
      'Include 3 numbers and the "AI proposes, deterministic checks decide" line',
      'Close with a specific reason for choosing Vertex',
    ],
    problems: [
      { key: 'p1', title: 'Record and review', difficulty: 'core',
        statement: `Record yourself giving the pitch on your phone. Play it back once.`,
        deliverable: `A version under 2:00 with no filler at the start, and the three pillars clearly audible.`,
        hints: ['Cut any sentence that does not map to the JD', 'End on Vertex, not on yourself'] },
    ] },

  { ...ST, slug: 'vx-star-stories', order: 5,
    title: 'STAR Story Bank (9 Stories)',
    tagline: `Situation, Task, Action, Result: one story per JD theme, ready to tell.`,
    whyItMatters: `Behavioural and "tell me about a time" questions decide principal-level offers. Prepared stories with numbers beat improvised ones every time, and one story can answer several questions.`,
    content: `1. Spotlight: build vs buy, end-to-end ownership.

- S: Pendo cost $300K a year and limited our product analytics and in-app guidance.
- T: Replace it without disrupting customers.
- A: Architected a TypeScript/NestJS GraphQL backend, a React admin console and an embeddable SDK as independently deployed services; led hands-on delivery.
- R: 14M requests a day at measured peak; $30K a year to run.
- Themes: ownership, reusable platform, cost.

2. AI diagnostics engine for MongoDB Atlas: AI with deterministic guardrails.

- S: 15K+ unique query patterns; slow queries driving costly cluster-tier upgrades.
- A: An LLM analyses profiler data, slow logs and index metadata and recommends fixes. Guardrails: explain-plan validation, automatic QA rollout with rollback, manual approval for production, indexes hidden before they are dropped.
- R: Deferred planned tier upgrades.
- Themes: AI vs deterministic, trust, safety. Your strongest story for Vertex.

3. PII encryption framework: security, high-trust domain.

- A: AES, HashiCorp Vault, BYOK, data localisation, zero-downtime key rotation; covers data at rest, in transit and in cache.
- R: Helped win enterprise customers in banking, logistics and Big Four consulting.
- Themes: security, compliance, customer trust.

4. FinOps across a $12M cloud footprint: cost and simplification.

- A: Initiatives led through the ARB: right-sizing, read offload to secondaries, cold-data archival to S3, moving search to Atlas Search.
- R: ~$750K in recurring savings, plus $1M from intern-built replacements for SaaS tools.
- Themes: business outcomes, simplification.

5. SEV-1 recovery and HA/DR: production ownership.

- Prepare one concrete incident: detection → mitigation → root cause → prevention.
- Themes: operating production, calm under pressure.

6. People analytics on Microsoft Fabric: data platform, multi-tenant, AI.

- A: Replaced one Power BI model per dashboard with one governed semantic model per tenant. MongoDB → PySpark Delta every 2 hours → per-tenant OneLake → Direct Lake with dynamic row- and column-level security. A natural-language analytics agent sits on top.
- Themes: data pipelines, governance, AI.

7. Database major-version upgrade readiness: large-scale risk management.

- A: Inventoried every service's driver and connection capabilities across the estate, identified incompatible and deprecated services, and sequenced remediation before the upgrade.
- Themes: modernising while protecting stability. Describe it generically.

8. Evaluating a new store for a high-volume audit log: architecture review rigour.

- A: Reviewed a proposal to migrate from MongoDB to a columnar store. Pushed for baseline metrics, write-path design (batching, deduplicating redelivered queue messages), the cost of mutable fields, a fair comparison that includes improving the current store, and a cutover and rollback plan.
- Themes: technical judgement, influence without authority, audit data.

9. Hiring and training: raising the bar.

- R: Hired 70%+ of the current engineering team; designed programmes that trained 200+ engineers; mentored intern pods.
- Themes: culture and mentoring.

Map questions to stories: failure → 5; conflict or disagreement → 8; ambiguity → 2; influence → 4 or 8; simplification → 4 or 6; mentoring → 9; trade-off → 1 (build vs buy).`,
    objectives: [
      'Tell each story in 90 seconds with a number in the result',
      'Map any behavioural question to a story within 5 seconds',
      'Have a failure story with a clear lesson',
    ],
    problems: [
      { key: 'p1', title: 'Write your failure story', difficulty: 'core',
        statement: `"Tell me about a time something you designed failed in production."`,
        deliverable: `A STAR answer that owns the mistake, shows the fix and names what you changed in the process afterwards.`,
        hints: ['Pick a real SEV-1', 'Spend most of the time on what you learned and changed'] },
      { key: 'p2', title: 'Disagree and commit', difficulty: 'core',
        statement: `"Describe a time you disagreed with a senior stakeholder on a technical direction."`,
        deliverable: `A story where you used data to influence, and show that you committed once the decision was made.`,
        hints: ['Story 8 or an ARB decision', 'Show respect plus evidence'] },
    ] },

  { ...ST, slug: 'vx-screening-defend', order: 6,
    title: 'Defending Your Screening Answers',
    tagline: `They have read your answers; expect follow-ups on each one.`,
    whyItMatters: `Screening answers become the interviewer's question list. Anything you claimed will be probed in depth, so make sure you can expand on it, and be ready to frame the weaker spots honestly.`,
    content: `Q1 Current organisation: Darwinbox, a product-based HR-tech SaaS. Know the headcount you gave and be ready for "why leave?" Keep it positive: a bigger canvas, a global high-trust domain, AI-first platform building.

Q2 Large-scale SaaS architecture. Follow-up: "Draw it." Practise a 5-box diagram: edge (Cloudflare) → services on Kubernetes → queues (SQS/RabbitMQ) → MongoDB Atlas per region plus Redis plus search → analytics (Fabric). Then add tenancy and the regional stacks.

Q3 Cloud-native from scratch. Follow-up: "What would you do differently at Vertex?" Mention effective-dated data, an audit trail for every decision, and contract-first APIs for ERP partners.

Q4 Infrastructure provisioning. Follow-up: "Terraform?" Be honest about your level. Talk about IaC principles (modules, remote state, plan in CI, drift detection) and Atlas and Kubernetes provisioning.

Q5 CI/CD. Follow-up: "Walk me through a pipeline you built." Stages: build → unit → SonarQube gate → image scan → QA → k6 performance gate → approval → production. Also the AI engine's gated pipeline.

Q6 Deployment strategies. Follow-up: "Which have you personally run?" Say exactly what you did: rolling on Kubernetes, tenant or percentage-based rollouts with flags, keeping the old path hot during search migrations. Don't claim Argo Rollouts unless you have used it.

Q7 Multi-tenant. Follow-up: "Pool or silo? How do you stop data leaks between tenants?" Tenant context enforced in the data-access layer, per-tenant keys (BYOK), regional silos for residency, a per-tenant semantic model with row-level security.

Q8 AI/GenAI. Follow-up: "How did you evaluate it? What happens when it's wrong?" Explain-plan is the deterministic oracle, QA rollout measures the effect, rollback is guaranteed by hiding indexes, and a human approves. For the NL analytics agent: the semantic model limits what it can query and RLS limits who sees what.

Q9 Tax and compliance domain: "Not in tax directly." Bridge with payroll and statutory compliance, data residency, auditability and VAPT. Then show curiosity: "I've been reading about CTC mandates and ViDA."

Q10 Hands-on coding. Follow-up: a live coding round in Java or C# is possible. Ask the recruiter which languages are allowed. If any language is fine, use TypeScript or Python and narrate your OOP and concurrency choices.

Q11 Observability. Follow-up: "Your p99 doubled at 2 a.m. Walk me through it." APM traces → which service or endpoint → DB profiler → a recent deploy or a data change → mitigate (roll back, flag off, scale, shift reads) → root cause → blameless post-mortem.`,
    objectives: [
      'Expand every screening answer to 3 minutes with an example',
      'State the honest position on Java/C#, Terraform and tax in one sentence each',
      'Confirm with the recruiter which languages the coding round allows',
    ],
    problems: [
      { key: 'p1', title: 'The 2 a.m. p99 drill', difficulty: 'core',
        statement: `Talk through, out loud, a latency incident from alert to post-mortem, using your real tools.`,
        deliverable: `A 3-minute walkthrough naming the tools, the decision points and one prevention action.`,
        hints: ['Mitigate first, diagnose second', 'Mention change correlation (deploys, flags)'] },
    ] },

  { ...ST, slug: 'vx-leadership', order: 7,
    title: 'Leadership & Influence as a Principal IC',
    tagline: `How you lead without managing: standards, decisions, mentoring, AI adoption.`,
    whyItMatters: `The JD repeatedly asks for influence across teams, mentoring senior engineers, building engineering culture and driving adoption of AI tools. At principal level these are evaluated as heavily as technical depth.`,
    content: `Operating model to describe:

- Write it down: architecture decision records and design docs, reviewed in the Architecture Review Board. Decisions and standards scale; you don't.
- Guardrails over gatekeeping: paved roads such as the load-testing framework, the encryption library and shared SDKs, so the right way is also the easy way.
- Spend time where the leverage is: the riskiest design, the hardest incident, the most important customer commitment. Stay hands-on on the critical path, not on everything.

Influence without authority: start from the customer or business outcome, bring data (cost, latency, incident counts), make the trade-offs explicit, offer options rather than verdicts, and commit once the decision is made. Example: an ARB cost initiative that got teams to move reads and archive cold data because the savings were measured per team.

Mentoring senior engineers: give them ownership of a design end to end and review it rather than rewrite it. Pair on the hardest debugging. Run design reviews that teach ("what breaks at 10×?"). Evidence: 200+ engineers trained, intern pods delivering $1M in SaaS replacements.

Driving AI-tool adoption (a specific JD line), as a framework:

- Norms: where AI-generated code is welcome, review rules, no secrets in prompts, tests required.
- Enablement: shared prompts, rules files and MCP servers for internal context.
- Measurement: cycle time, PR throughput, review time, defect escape rate, developer survey.
- Iteration: weekly show-and-tell of wins and failures.

Speak from your own use of Cursor and agentic workflows (code review, test generation, codebase analysis), with honest numbers or an honest "we measured qualitatively".

Quality without slowing delivery: automated gates (SonarQube, performance budgets with k6), blameless post-mortems that turn into backlog items, and small batches with feature flags.`,
    objectives: [
      'Describe your operating model in 60 seconds',
      'Give a concrete AI-adoption story with norms and metrics',
      'Show influence through data, not authority',
    ],
    resources: [
      { key: 'r1', title: 'Architecture Decision Records (adr.github.io)', url: 'https://adr.github.io/', kind: 'docs' },
      { key: 'r2', title: 'DORA — Four key metrics', url: 'https://dora.dev/guides/dora-metrics-four-keys/', kind: 'docs' },
    ] },

  // ================================================================ C. Technical Deep-Dives
  { ...TD, slug: 'vx-sd-tax-engine', order: 8,
    title: 'System Design: Real-Time Tax Calculation Engine',
    tagline: `The most likely design question: low latency, effective-dated rules, multi-tenant, auditable.`,
    whyItMatters: `This is Vertex's core product. A strong answer shows you understand the domain constraints (correctness, audit, rule churn) as well as scale.`,
    content: `Clarify first:

- Callers: ERP and checkout, synchronous, inside the customer's transaction.
- Targets: p99 under about 100 ms, 99.99% availability, peak load (Black Friday: billions of transactions a season).
- Multi-tenant, with per-customer configuration.
- Audit retention of 7–10 years.

Core flow: a request arrives with the seller, buyer, addresses, line items (product codes, amounts) and the transaction date.

- 1. Authenticate the tenant and load its configuration (nexus registrations, product-to-taxability mappings, exemptions).
- 2. Resolve jurisdictions: geocode the address to the stack of jurisdictions (state, county, city, district) using a pre-built geospatial index.
- 3. For each line, evaluate the rules effective on the transaction date: taxability → rate → caps and thresholds → exemptions.
- 4. Return tax per jurisdiction, with a calculation ID.

5. Write the audit record asynchronously.

Data design:

- Rule and rate content is global, read-heavy, effective-dated and versioned. Store it as immutable published versions (content releases). Each calculation records the content version it used, so it can be reproduced exactly later.
- Tenant configuration is small and cached per tenant.
- The audit log is append-only and immutable: event-sourced or WORM storage, partitioned by tenant and time, then tiered to cold storage.

Performance: load the compiled rule content into memory on each calculation node (it is effectively a read-only dataset), so the hot path makes no database calls. Push new content versions out with blue-green activation. Cache jurisdiction resolution by normalised address. Keep the service stateless and horizontally scaled.

Reliability: multi-region active-active (content is replicated read-only, so this is easy). Make calls idempotent with the caller's document ID. Fall back gracefully, for example to a cached jurisdiction if the geocoder is down, and flag the result. Use bulkheads per tenant so one huge batch can't starve real-time traffic, with separate pools for batch and real-time work.

Correctness and trust: regression suites of golden transactions run on every content release; publish content through canary tenants; make every result explainable with a trace of the rules applied.

Where AI fits: off the hot path. Product mapping (suggesting tax codes for a customer's catalogue), configuration assistants, anomaly detection on returns. The calculation itself stays deterministic.

Your proof points: per-request tenant context, regional stacks, Redis caching, read offload, and the load-testing gates from Darwinbox.`,
    objectives: [
      'Drive a 45-minute design: requirements → API → data → hot path → scale → reliability → audit',
      'Explain effective-dated, versioned rule content and reproducibility',
      'Place AI off the deterministic hot path, and say why',
    ],
    resources: [
      { key: 'r1', title: 'Martin Fowler — Temporal patterns (effective dating)', url: 'https://martinfowler.com/eaaDev/timeNarrative.html', kind: 'article' },
      { key: 'r2', title: 'Patterns of Distributed Systems', url: 'https://martinfowler.com/articles/patterns-of-distributed-systems/', kind: 'article' },
      { key: 'r3', title: 'AWS Builders Library — Idempotent APIs', url: 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/', kind: 'article' },
    ],
    problems: [
      { key: 'p1', title: 'Timed design: tax engine', difficulty: 'advanced',
        statement: `In 45 minutes on a whiteboard, design a tax calculation API for 50K requests per second at peak, used by 4,000 tenants, with a p99 under 100 ms.`,
        deliverable: `A diagram, an API contract, the data model (content versions, tenant config, audit log) and 3 failure scenarios with your mitigations.`,
        hints: ['Rule content is read-only: put it in memory', 'Record the content version in each audit row', 'Separate batch from real-time capacity'] },
      { key: 'p2', title: 'A rate changes at midnight', difficulty: 'core',
        statement: `A state changes a rate effective 1 Jan. How do you publish it with no downtime, and how do you prove what rate applied to an invoice dated 31 Dec?`,
        deliverable: `A content release and activation flow, plus an explanation of how effective dating gives reproducibility.`,
        hints: ['Use effective-from and effective-to dates, not overwrites', 'Choose rules by transaction date, not processing date'] },
    ] },

  { ...TD, slug: 'vx-sd-einvoicing', order: 9,
    title: 'System Design: Global E-Invoicing Platform',
    tagline: `A document-heavy asynchronous pipeline with country adapters and strict compliance.`,
    whyItMatters: `E-invoicing is Vertex's growth area, and the JD mentions "hardening data or document-heavy systems". The question tests async design, idempotency, external integration and immutability.`,
    content: `Requirements: accept invoices from ERPs in many formats; transform them to country formats (UBL, Peppol BIS, FatturaPA, CFDI); validate them; submit for clearance or reporting; return the authority's response (approval ID, QR code, rejection); archive for years; support ~40+ countries with changing specifications.

Pipeline (asynchronous and event-driven):

- 1. Ingest API: accept the invoice, persist it raw, return an acknowledgement with an ID. Idempotency key = tenant + invoice number.
- 2. Normalise to a canonical invoice model.
- 3. Validate (schema, business rules, tax totals checked against the determination engine).
- 4. Transform to the country format, then sign.
- 5. A country adapter submits it to the government portal or Peppol Access Point.
- 6. Poll or receive the response, update the state machine, notify the ERP by webhook.

7. Archive the signed original plus the response in immutable storage.

Key design points:

- State machine per invoice (RECEIVED → VALIDATED → SUBMITTED → CLEARED, REJECTED or ERROR) stored durably, with every transition recorded as an event for the audit trail.
- Outbox pattern so that state changes and events are written atomically.
- Retries with exponential backoff and jitter; circuit breakers per authority, since portals have outages and rate limits; a dead-letter queue with an operations console.
- A plugin architecture for country adapters, with configuration-driven validation rules, so a new mandate is a new adapter rather than a core change.
- Large documents: store blobs in object storage and pass references through queues.
- Immutability: WORM storage with retention policies, plus a hash chain or signatures for tamper evidence.
- Multi-tenant fairness: queues partitioned by tenant, with quotas.
- Observability: per-country success rates, time to clearance, DLQ depth, alerts on rejection spikes (often caused by a spec change).

Where AI fits: extracting data from PDF or paper invoices (OCR plus LLM, with confidence scores and human review), explaining rejections in plain language, suggesting fixes. Never for the legally binding submission itself.

Your proof points: queue-based async processing (SQS/RabbitMQ), document conversion and OCR-style services, idempotent consumers, archival to S3.`,
    objectives: [
      'Design the invoice state machine and async pipeline',
      'Handle unreliable government portals: retries, circuit breakers, DLQ',
      'Use plugin country adapters to absorb regulatory change',
    ],
    resources: [
      { key: 'r1', title: 'Transactional outbox (microservices.io)', url: 'https://microservices.io/patterns/data/transactional-outbox.html', kind: 'docs' },
      { key: 'r2', title: 'Peppol BIS Billing 3.0', url: 'https://docs.peppol.eu/poacc/billing/3.0/', kind: 'docs' },
      { key: 'r3', title: 'AWS Builders Library — Timeouts, retries and backoff with jitter', url: 'https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/', kind: 'article' },
    ],
    problems: [
      { key: 'p1', title: 'Timed design: e-invoicing', difficulty: 'advanced',
        statement: `Design an e-invoicing service that clears invoices with 3 countries' tax authorities and supports adding a 4th in under a month.`,
        deliverable: `A pipeline diagram, the state machine, the adapter interface and a failure-handling plan.`,
        hints: ['Use a canonical model in the middle', 'Use the invoice number as the idempotency key', 'Use a DLQ plus a replay tool'] },
    ] },

  { ...TD, slug: 'vx-ai-trust', order: 10,
    title: 'AI Where Accuracy Matters',
    tagline: `Where AI belongs, where deterministic code is required, and how to combine them.`,
    whyItMatters: `This is the headline idea of the JD ("AI capabilities progress from experimentation to trusted production use") and of Vertex AI ("governed, transparent, reviewable"). It is also your strongest story. Expect a full round on it.`,
    content: `Principle: in tax, the final number must be deterministic, reproducible and explainable. AI earns its place around that core by reducing human effort in setup, mapping, data quality and insight, with people approving its output.

Good AI use cases in this domain:

- Product mapping: suggest product tax codes from catalogue descriptions (embeddings plus an LLM classifier). Show confidence; auto-accept above a threshold, send the rest to human review; learn from corrections.
- Text-to-tax: turn a natural-language policy into a structured rule definition, then validate it against golden test transactions before a human publishes it. The output is a deterministic rule, not a runtime LLM call.
- Configuration and ERP mapping agents: propose configuration, a person approves it.
- Anomaly detection on transactions or returns before filing.
- Data extraction from documents (invoices, exemption certificates), with confidence scores and a human check.
- Explanations: write up in plain language "why was this taxed" from the deterministic rule trace.

Controls to describe (an operating model, not slogans):

- Human in the loop with clear approval points, and an audit log of who approved which AI suggestion.
- Evaluation: golden datasets, offline evals before release, online metrics (acceptance rate, override rate), regression evals on model or prompt changes.
- Grounding: retrieval over authoritative tax content, citing sources.
- Guardrails: structured output with schema validation, prompt-injection defences for untrusted documents, least-privilege tool access, PII handling.
- Governance: model and prompt versioning, an AI policy per tenant (customers can switch features off), cost and latency budgets.

Tie it to your Atlas engine: "AI proposes, deterministic validation (explain-plan) checks, staged rollout measures, a human approves, and every action can be reversed (hidden indexes)." It is the same pattern Vertex needs for configuration and mapping agents.

Agent architecture: prefer workflows (fixed chains) over open-ended agents where you can; use MCP or tool interfaces with scoped permissions; observe every step (traces).`,
    objectives: [
      'State the AI vs deterministic boundary for tax in one sentence',
      'Describe evals, approval points and an audit trail for an AI feature',
      'Map your Atlas engine to a Vertex AI agent',
    ],
    resources: [
      { key: 'r1', title: 'Anthropic — Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', kind: 'article' },
      { key: 'r2', title: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', kind: 'docs' },
      { key: 'r3', title: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', kind: 'docs' },
    ],
    problems: [
      { key: 'p1', title: 'Design the product-mapping agent', difficulty: 'advanced',
        statement: `A customer uploads 200K SKUs. Design an AI feature that assigns tax codes, with accuracy the customer can trust and audit.`,
        deliverable: `An architecture with confidence thresholds, a review UI, evals, a feedback loop and an audit log.`,
        hints: ['Embeddings for candidate generation, then an LLM to rank', 'Measure precision at the auto-accept threshold', 'Log the model version per decision'] },
    ] },

  { ...TD, slug: 'vx-multitenancy', order: 11,
    title: 'Multi-Tenancy, Residency & Security at Enterprise Scale',
    tagline: `Isolation models, noisy neighbours, BYOK, regional stacks, compliance.`,
    whyItMatters: `The JD says "highly available, observable, multi-tenant systems at enterprise scale". This is your home ground: go deep with real examples.`,
    content: `Isolation models:

- Silo: a stack or database per tenant. Strong isolation, high cost.
- Pool: shared everything, with a tenant ID on every row. Efficient, but needs strict enforcement.
- Bridge or hybrid: pool by default, silo for large or regulated tenants, regional silos for residency.

Choose per tier and per data class, not one model for everything.

Enforcement: tenant context taken from the auth token at the edge and propagated everywhere; the data-access layer injects the tenant filter so developers can't forget it; tests that try to read across tenants; per-tenant encryption keys, so even a query bug can't decrypt another tenant's data.

Noisy neighbours: rate limits and quotas per tenant, separate queues and worker pools for batch work, per-tenant metrics to spot a hot tenant, and moving very large tenants to dedicated capacity. Your Darwinbox example: tuning per tenant on MongoDB, read offload, regional stacks.

Residency: regional deployments (six at Darwinbox) with data pinned to its region, and only global control-plane metadata replicated. Watch for the leaks: logs, backups, analytics copies and LLM calls to providers in another region.

Encryption and keys: envelope encryption, a key per tenant, BYOK or HYOK held in the customer's KMS, zero-downtime rotation (re-wrap the data keys, decrypt lazily on read). Your PII framework covers data at rest, in transit and in cache.

Compliance language: SOC 1 and SOC 2 (relevant to financial controls, since tax output feeds financial statements), ISO 27001 (Vertex shows this certification), GDPR, audit logging, least privilege, VAPT. Mention the security issues you have actually fixed: IDOR, which is the classic multi-tenant bug, XSS, and header and cookie hardening.

Analytics per tenant: your Fabric design (a lakehouse and semantic model per tenant, dynamic row- and column-level security) shows that tenancy extends into the data platform and AI layers.`,
    objectives: [
      'Compare silo, pool and bridge and choose per data class',
      'Explain enforcement layers that prevent cross-tenant leaks',
      'Describe BYOK with zero-downtime key rotation',
    ],
    resources: [
      { key: 'r1', title: 'AWS — SaaS Architecture Fundamentals', url: 'https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/saas-architecture-fundamentals.html', kind: 'docs' },
      { key: 'r2', title: 'Azure — Multitenant architecture guide', url: 'https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview', kind: 'docs' },
    ] },

  { ...TD, slug: 'vx-java-dotnet', order: 12,
    title: 'Java / Spring Boot & C# / .NET Refresh for a Node Architect',
    tagline: `Enough fluency to read, discuss and write idiomatic code, with concurrency in depth.`,
    whyItMatters: `The JD lists Java/Spring Boot or C#/.NET and asks for strong multithreading and synchronisation skills. Your stack is Node and Python, so close the vocabulary gap quickly and show that your fundamentals transfer.`,
    content: `Node → Java mental map:

- npm → Maven/Gradle
- Express or NestJS controllers → Spring @RestController
- NestJS DI → Spring IoC (@Service, @Component, constructor injection)
- TypeORM or Mongoose → Spring Data JPA or Spring Data MongoDB repositories
- class-validator → Bean Validation (@Valid, @NotNull)
- config files → application.yml with profiles
- health endpoints → Spring Boot Actuator
- Jest → JUnit 5 with Mockito

NestJS was modelled on Spring and Angular, so the concepts carry over almost one to one.

Concurrency, the big difference: Node runs on a single-threaded event loop (no shared-memory races in JavaScript, but you can block the loop). Java and .NET are truly multi-threaded with shared memory, so you must reason about visibility and atomicity.

- Threads and pools: ExecutorService (fixed or cached pools). Java 21 virtual threads (Executors.newVirtualThreadPerTaskExecutor) give cheap blocking I/O, much like async without callbacks.
- CompletableFuture: supplyAsync, thenApply, thenCompose, allOf. The equivalent of Promise chains and Promise.all.
- Synchronisation: the synchronized keyword (an intrinsic lock), ReentrantLock and ReadWriteLock, volatile for visibility, the Atomic* classes (CAS), ConcurrentHashMap, BlockingQueue for producer-consumer, CountDownLatch and Semaphore.
- Pitfalls: race conditions (check-then-act), deadlock (lock ordering), contention, thread-pool starvation, ThreadLocal leaks.
- Java memory model: "happens-before". volatile, locks and thread start/join establish visibility.

.NET equivalents: async/await with Task (very close to JavaScript async/await), Task.WhenAll as Promise.all, the lock statement, SemaphoreSlim for async throttling, ConcurrentDictionary, Channels for producer-consumer, Parallel.ForEach and the Task Parallel Library, ASP.NET Core minimal APIs or controllers, Entity Framework Core, built-in DI.

What to say: "My production language for the last few years has been TypeScript, but I'm fluent in OOP, patterns and concurrency. Concepts such as idempotent consumers, backpressure and thread-safe caches are language-agnostic. I've read and reviewed Java services, and I'd be productive in Spring within weeks." Only claim the parts that are true.

Practice tonight: write a thread-safe LRU cache and a token-bucket rate limiter in Java (lesson 15).`,
    objectives: [
      'Map NestJS concepts to Spring Boot one to one',
      'Explain synchronized, volatile, atomics, ConcurrentHashMap and virtual threads',
      'Write a small thread-safe class in Java from memory',
    ],
    resources: [
      { key: 'r1', title: 'Spring — Building a RESTful Web Service', url: 'https://spring.io/guides/gs/rest-service', kind: 'docs' },
      { key: 'r2', title: 'Oracle — Virtual Threads (Java 21)', url: 'https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html', kind: 'docs' },
      { key: 'r3', title: 'Baeldung — Guide to CompletableFuture', url: 'https://www.baeldung.com/java-completablefuture', kind: 'article' },
      { key: 'r4', title: 'Microsoft — Asynchronous programming in C#', url: 'https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/', kind: 'docs' },
    ],
    problems: [
      { key: 'p1', title: 'Fix the race', difficulty: 'core',
        statement: `A Java counter "count++" is called from 100 threads and the total comes out wrong. Explain why, then fix it 3 ways.`,
        deliverable: `An explanation (read-modify-write is not atomic) and fixes with synchronized, AtomicInteger and LongAdder, with the trade-offs of each.`,
        hints: ['count++ is three operations', 'LongAdder wins under high contention'] },
    ] },

  { ...TD, slug: 'vx-platform-ops', order: 13,
    title: 'Kubernetes, Terraform, CI/CD & Observability Refresh',
    tagline: `Platform vocabulary at principal depth: deployment strategies, IaC, SLOs, OpenTelemetry, Snowflake.`,
    whyItMatters: `The JD names Docker, Kubernetes on AWS, DevOps, Terraform, observability and Snowflake. Expect rapid-fire depth checks, so have crisp, accurate answers.`,
    content: `Kubernetes essentials:

- Deployment → ReplicaSet → Pods; Service and Ingress or Gateway
- HPA (CPU or custom metrics) and the cluster autoscaler or Karpenter
- Readiness vs liveness probes; resource requests vs limits (requests drive scheduling, limits cause CPU throttling or out-of-memory kills)
- PodDisruptionBudgets; ConfigMaps and Secrets (prefer an external secret store such as Vault)
- Namespaces and NetworkPolicies, often per team or tier

Deployment strategies:

- Rolling (the default; maxSurge and maxUnavailable)
- Blue-green (two environments, switch traffic, instant rollback; costs double capacity)
- Canary (a small percentage of traffic or tenants first, automated analysis of metrics, then ramp up; Argo Rollouts or Flagger)
- Feature flags separate deploying code from releasing it

Database changes: expand → migrate → contract, so each step is backward-compatible.

Terraform: declarative IaC. Providers and resources; modules for reuse; remote state (S3 plus DynamoDB locking, or Terraform Cloud); plan in the PR, apply in the pipeline; workspaces or directories per environment; drift detection; policy as code (OPA or Sentinel); never store secrets in state in plain text.

CI/CD: trunk-based development with short-lived branches; build once and promote the same artefact through environments; quality gates (tests, SonarQube, SAST, image scanning, performance budgets); GitOps (Argo CD) for Kubernetes; DORA metrics (deployment frequency, lead time, change failure rate, time to restore).

Observability: the three signals (metrics, logs, traces) correlated by trace ID; OpenTelemetry as the vendor-neutral standard for instrumentation; RED (rate, errors, duration) for services and USE (utilisation, saturation, errors) for resources; SLIs → SLOs → error budgets that decide release speed versus reliability work; alert on symptoms (SLO burn rate), not causes. Your tools: New Relic APM and the Atlas profiler.

Snowflake basics (to map from Fabric and Redshift): storage separated from compute; virtual warehouses that scale independently; micro-partitions and clustering; Time Travel and zero-copy cloning; Snowpipe for ingestion; secure data sharing; RBAC with row-access policies. Equivalent to your Fabric per-tenant lakehouse with RLS.`,
    objectives: [
      'Explain rolling vs blue-green vs canary, and expand/contract migrations',
      'Describe a Terraform workflow with remote state and plan in CI',
      'Define SLO, error budget and burn-rate alerting',
    ],
    resources: [
      { key: 'r1', title: 'Argo Rollouts — Progressive delivery', url: 'https://argo-rollouts.readthedocs.io/en/stable/', kind: 'docs' },
      { key: 'r2', title: 'Terraform — Get started on AWS', url: 'https://developer.hashicorp.com/terraform/tutorials/aws-get-started', kind: 'docs' },
      { key: 'r3', title: 'OpenTelemetry — Concepts', url: 'https://opentelemetry.io/docs/concepts/', kind: 'docs' },
      { key: 'r4', title: 'Google SRE Book — Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/', kind: 'docs' },
      { key: 'r5', title: 'Snowflake — Key concepts & architecture', url: 'https://docs.snowflake.com/en/user-guide/intro-key-concepts', kind: 'docs' },
    ] },

  // ================================================================ D. Practice & Logistics
  { ...PR, slug: 'vx-question-bank', order: 14,
    title: 'Likely Question Bank (30) with Answer Cues',
    tagline: `Rapid-fire practice: answer each out loud in 60–120 seconds.`,
    whyItMatters: `Practising retrieval out loud is what makes answers fluent on the day. The cues point to the story or lesson to use, so you never start from a blank page. For full model answers to 47 questions, open the "Vertex · Principal Engineer Q&A" tile on the home page.`,
    content: `Motivation and fit:

- Why Vertex? → a high-trust domain at global scale, the AI-first platform (Sōl, agents), the mission of trust. (Lesson 1)
- Why leave Darwinbox? → growth and a bigger canvas, not escape. Keep it positive.
- What does a principal engineer do? → owns outcomes, sets direction, multiplies others, stays hands-on on the critical path. (Lesson 7)
- Where do you see yourself in 3 years? → shaping AI-first compliance platforms and growing principal-level engineers.

Behavioural:

- A system you owned end to end → Spotlight (story 1)
- A failure → a SEV-1 (story 5)
- Disagreement → the audit-store review (story 8)
- Ambiguity → the AI diagnostics engine (story 2)
- Influence across teams → ARB FinOps (story 4)
- Simplification → Fabric semantic models (story 6)
- Mentoring a senior engineer → story 9; give someone ownership and review rather than rewrite
- A hard trade-off → build vs buy (story 1), or speed vs safety in the AI engine's approval gates
- A decision with incomplete information → choose what can be reversed, set checkpoints, measure

Architecture:

- Design a tax engine → lesson 8
- Design e-invoicing → lesson 9
- Monolith to microservices without breaking customers → strangler fig, contract tests, dual-run, feature flags
- Data consistency across services → outbox, sagas, idempotency, reconciliation jobs
- Scale reads vs writes → caching, replicas, CQRS, partitioning; your Atlas work
- Multi-region active-active trade-offs → conflicts, latency, residency; read-only content is the easy case
- Prevent tenant data leaks → lesson 11
- Cut cloud cost 20% → measure per service and tenant, right-size, tier storage, offload reads; your $750K
- API versioning for ERP partners → additive changes, versioned contracts, deprecation windows, SDKs

AI:

- Where not to use AI in tax → the final calculation and filing; use it for mapping, extraction and insight (lesson 10)
- How do you evaluate an LLM feature → golden sets, offline and online metrics, regression on changes
- Handling hallucination → grounding, structured output, validation, human approval
- Prompt injection from uploaded documents → separate instructions from data, least-privilege tools, output validation
- AI coding tools on your team → norms, enablement, metrics (lesson 7)

Hands-on and operations:

- p99 latency spike → lesson 6, Q11 drill
- Debug a memory leak → heap snapshots, allocation tracking, recent changes, reproduce under load
- A thread-safety bug → lesson 12
- Your CI/CD pipeline → lesson 6, Q5`,
    objectives: [
      'Answer all 30 out loud at least once',
      'Time yourself: 60–120 seconds each',
      'Mark the 5 weakest and redo them on Day 3',
    ],
    resources: [
      { key: 'r1', title: 'Strangler Fig Application (Martin Fowler)', url: 'https://martinfowler.com/bliki/StranglerFigApplication.html', kind: 'article' },
      { key: 'r2', title: 'Saga pattern (microservices.io)', url: 'https://microservices.io/patterns/data/saga.html', kind: 'docs' },
    ] },

  { ...PR, slug: 'vx-coding', order: 15,
    title: 'Coding Round Prep: DSA Patterns & LLD Drills',
    tagline: `Hands-on proof for a hands-on IC role: patterns, object-oriented design, thread safety.`,
    whyItMatters: `"This is a hands-on Principal Engineer IC role." Expect a coding or LLD round. At this level they look for clean decomposition, tests, complexity awareness and concurrency, not tricky puzzles.`,
    content: `DSA patterns to refresh (one problem each):

- hash map counting
- two pointers or sliding window
- intervals (merge, insert)
- heap or top-K
- BFS/DFS on graphs (dependency ordering = topological sort)
- binary search on answer
- prefix sums
- LRU cache (hash map plus doubly linked list)
- tries (prefix lookups)
- dynamic programming basics

How to run the round: restate the problem and constraints → state examples and edge cases → describe brute force, then the better approach → state the complexity → write clean code with good names → test with your examples → discuss extensions.

LLD drills relevant to Vertex:

- Tax rule engine: interfaces Rule (appliesTo, apply), TaxContext (line, jurisdiction, date, customer), RuleChain. Strategy for rate types (flat, tiered, capped); Chain of Responsibility for taxability → rate → exemption; effective dating on each rule; an immutable result with a trace of the rules applied, for explainability.
- Rate limiter: token bucket per tenant; thread-safe in Java with ConcurrentHashMap plus synchronized refill or atomics; the distributed version uses Redis with a Lua script.
- LRU cache: thread-safe with a ReentrantLock, or LinkedHashMap with accessOrder and Collections.synchronizedMap. Discuss read-write locks versus striping.
- Invoice state machine: enum states, allowed transitions, idempotent event handling.

Concurrency mini-drills (Java): producer-consumer with BlockingQueue; parallel fan-out with CompletableFuture.allOf and a timeout; a thread-safe singleton (holder idiom); a bounded worker pool.

If you code in TypeScript: show interfaces, discriminated unions and pure functions, and explain how you would make it thread-safe in a multi-threaded runtime.`,
    objectives: [
      'Solve 5 pattern problems in under 25 minutes each',
      'Whiteboard the tax rule engine LLD in 30 minutes',
      'Write a thread-safe token bucket in Java',
    ],
    resources: [
      { key: 'r1', title: 'LeetCode — Top Interview 150', url: 'https://leetcode.com/studyplan/top-interview-150/', kind: 'course' },
      { key: 'r2', title: 'LRU Cache — LeetCode #146', url: 'https://leetcode.com/problems/lru-cache/', kind: 'docs' },
      { key: 'r3', title: 'Refactoring.Guru — Strategy', url: 'https://refactoring.guru/design-patterns/strategy', kind: 'article' },
      { key: 'r4', title: 'Refactoring.Guru — Chain of Responsibility', url: 'https://refactoring.guru/design-patterns/chain-of-responsibility', kind: 'article' },
    ],
    problems: [
      { key: 'p1', title: 'LLD: tax rule engine', difficulty: 'advanced',
        statement: `Design the classes for a tax engine that applies taxability, rate and exemption rules to an invoice line, effective-dated, with an explainable result.`,
        deliverable: `A class diagram and core code for Rule, RuleChain, TaxContext and TaxResult (with trace), plus 3 unit tests.`,
        hints: ['Chain of Responsibility for the stages', 'Strategy for rate types', 'Rules carry effectiveFrom and effectiveTo'] },
      { key: 'p2', title: 'Thread-safe token bucket', difficulty: 'core',
        statement: `Implement tryAcquire(tenantId) allowing N requests per second per tenant, safe under concurrent calls.`,
        deliverable: `Java or TypeScript code, an explanation of its thread safety, and how you would make it distributed.`,
        hints: ['Refill lazily based on elapsed time', 'ConcurrentHashMap.computeIfAbsent for buckets', 'Redis with Lua for the distributed version'] },
    ] },

  { ...PR, slug: 'vx-schedule', order: 16,
    title: '3-Day Schedule, Questions to Ask & Day-of Checklist',
    tagline: `The plan that ties it all together.`,
    whyItMatters: `With under 3 days, sequencing matters: story and company first (they affect every round), then design depth, then rehearsal. Good questions at the end show principal-level thinking.`,
    content: `Day 1: company and story (~5 hours)

- Lessons 1–3 (90 min): company, domain primer, JD map. Write your 3 bridge sentences for the red gaps.
- Lesson 4 (45 min): record the pitch 3 times.
- Lesson 5 (90 min): write each STAR story in bullet form and tell each out loud once.
- Lessons 6–7 (60 min): screening follow-ups and the leadership operating model.
- Evening: message the recruiter to confirm the rounds, the interviewers and the languages allowed in coding.

Day 2: technical depth (~6 hours)

- Lesson 8 (90 min): read, then a timed 45-minute tax-engine design on paper.
- Lesson 9 (75 min): timed e-invoicing design.
- Lesson 10 (45 min): AI in a high-trust domain; practise the product-mapping design.
- Lessons 11–13 (2 hours): multi-tenancy, the Java concurrency refresh (write the race fix and the token bucket), the platform refresh.

Day 3: rehearse (~4 hours plus the interview)

- Lesson 14 (90 min): all 30 questions out loud; redo the weakest 5.
- Lesson 15 (60 min): 2 pattern problems plus the tax rule engine LLD.
- A mock round (45 min) with a friend or an AI interviewer: pitch, one design, two behavioural questions.
- Re-read lesson 1 an hour before.

Questions to ask Vertex (pick 3–4 for each interviewer):

- How is Sōl architected relative to O Series and Vertex Cloud? What is the modernisation path for on-premise customers?
- How do you decide which AI agent output can be auto-applied and which needs customer review? Who owns AI evals?
- What is the India centre's charter: owning products end to end, or contributing to global teams?
- What does success look like for this role in the first 90 days and the first year?
- What is the hardest reliability or scale challenge right now (peak season? content releases?)
- How are tax content updates engineered and released? How often?
- How are principal engineers expected to influence the roadmap alongside product management?
- Which AI coding tools does the team use today, and how is their impact measured?

Day-of checklist:

- Camera, mic and quiet room tested; a whiteboard tool ready (Excalidraw); water.
- Resume v5, screening answers and this course open in a tab, but don't read from them.
- Talk in numbers; draw before you explain; ask clarifying questions first in designs.
- Close each round with: "Is there anything about my background you'd like me to expand on?"
- Within 24 hours, send a thank-you note referencing one specific discussion point.`,
    objectives: [
      'Follow the day-by-day schedule',
      'Pick 3–4 questions to ask for each interviewer',
      'Complete the day-of checklist',
    ],
    resources: [
      { key: 'r1', title: 'Excalidraw — whiteboard for design rounds', url: 'https://excalidraw.com/', kind: 'tool' },
      { key: 'r2', title: 'Vertex — Careers', url: 'https://www.vertexinc.com/company/careers', kind: 'docs' },
    ] },
];
