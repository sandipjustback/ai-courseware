// Engineering Manager & Architect — a JD-aligned course for a role that is half
// people leadership and half platform architecture on a compliance-heavy,
// multi-tenant SaaS (payroll / fintech flavour, agentic-AI features).
// Deep-dive lessons + verified links; management lessons carry interview-prep
// problems, platform/compliance lessons carry Node.js/TypeScript examples.

const B = { course: 'em-architect', priority: 1 };
const MGT = { ...B, section: 'Engineering Management', badge: 'Management' };
const PLAT = { ...B, section: 'Platform Architecture', badge: 'Architecture' };
const SEC = { ...B, section: 'Security & Compliance', badge: 'Compliance' };

export const emArchModules = [
  // -------------------------------------------------- Engineering Management
  { ...MGT, slug: 'em-dual-role', order: 1,
    title: 'The Architect-Manager Dual Role',
    tagline: 'Splitting yourself 50/50 between people and systems.',
    whyItMatters: 'Many architect/EM roles are explicitly half engineering manager and half architect. Panels lose most candidates on the management half, not system design — so the first thing to master is how the job actually divides and what changes when you own both.',
    content: `A combined Architect + Engineering Manager role asks you to be accountable for two different things at once: the technical direction of the platform and the health, growth and output of a team of 6–10 engineers. The trap is treating it as "architect who also runs standups." It is genuinely two jobs, and the hardest skill is time and attention allocation — protecting deep architecture work while never letting people issues wait.

What changes when you take the people half: your output is now the team's output, not your own commits. You trade building for multiplying — unblocking, deciding, coaching, and removing ambiguity. A good week may have very little code in it and still be your most valuable. You also become the owner of outcomes you cannot personally control, which is why delegation, clear expectations, and trust become load-bearing skills rather than nice-to-haves.

Running the 50/50 in practice: block the calendar deliberately (e.g. mornings for architecture deep work, afternoons for people and delivery), make 1:1s and reviews non-negotiable, and use asynchronous written artifacts (ADRs, design docs, decision logs) so your architectural leverage scales without a meeting for every decision. Be explicit with your own manager about the split and where you need backup when one half spikes (an incident, a reorg, a hiring push).

Senior framing: name the dual mandate out loud, measure yourself on team outcomes rather than personal throughput, protect architecture time on the calendar, and lead technically through written decisions so the two halves reinforce instead of starving each other.`,
    objectives: [
      'Articulate how an architect/EM role divides and what "your output is the team" means',
      'Allocate time deliberately so deep architecture work and people work coexist',
      'Lead technical direction through ADRs and design docs to scale your judgment',
    ],
    problems: [
      { key: 'p1', title: 'Defend the 50/50 split', difficulty: 'core',
        statement: 'The interviewer asks how you balance hands-on architecture with managing 8 engineers when both demand your week.',
        deliverable: 'A concrete operating model: how your calendar is structured, what you delegate, and one example where you protected deep work without dropping a people issue.',
        hints: ['Name specific recurring blocks', 'Show a delegation decision', 'Tie leverage to written decisions (ADRs)'] },
      { key: 'p2', title: 'From IC to multiplier', difficulty: 'core',
        statement: 'Describe the moment you stopped measuring yourself by your own commits.',
        deliverable: 'A STAR story about shifting from personal output to team output, with the trade-off you consciously made.',
        hints: ['Pick a real hand-off', 'Quantify the team result, not your code'] },
    ],
    resources: [
      { key: 'r1', title: 'LeadDev — engineering leadership community', url: 'https://leaddev.com/', kind: 'article' },
      { key: 'r2', title: 'StaffEng — the two tracks of senior leadership', url: 'https://staffeng.com/guides/', kind: 'article' },
      { key: 'r3', title: 'Google re:Work — Managers', url: 'https://rework.withgoogle.com/en/subjects/managers', kind: 'docs' },
    ] },

  { ...MGT, slug: 'em-one-on-ones', order: 2,
    title: '1:1s, Coaching & Career Growth',
    tagline: 'The highest-leverage recurring meeting you run.',
    whyItMatters: 'Interview loops for manager roles probe how you run a team week to week: your 1:1 format, how you grow people, and how you build career plans. These are the rituals that make or break retention and performance.',
    content: `The 1:1 is the manager\'s core instrument. It is the engineer\'s meeting, not yours — your job is to listen, unblock, and coach, not to run status (status belongs in async updates and standups). A workable cadence is weekly for 25–30 minutes, with a shared rolling agenda the engineer can add to, and a standing space for "how are you, really." Protect it fiercely; cancelling 1:1s is how managers silently signal that people come last.

Coaching over telling: the senior move is to ask questions that help the engineer reach their own answer rather than handing them yours. It builds judgment and scales you. Reserve directive mode for genuine urgency or clear safety/quality issues. Give feedback close to the event, specific and behavioral (situation → behavior → impact), and balance reinforcing feedback with redirecting feedback so praise is credible.

Career growth is a first-class deliverable. Each engineer should have a growth direction mapped to a career ladder (levels, expected scope, competencies), a few current focus areas, and visible stretch opportunities. Document it, revisit it in 1:1s, and connect day-to-day work to it so growth is intentional rather than accidental. Distinguish the IC track from the management track and support both — not everyone should become a manager.

Senior framing: run 1:1s as the report-owned, coaching-first ritual; give specific, timely feedback; and treat every engineer\'s growth as a documented plan tied to a ladder, with real stretch work to get there.`,
    objectives: [
      'Run a coaching-first 1:1 with a shared agenda and consistent cadence',
      'Give specific, timely feedback using a situation-behavior-impact structure',
      'Build documented career plans mapped to a ladder for both IC and manager tracks',
    ],
    problems: [
      { key: 'p1', title: 'Grow someone into a bigger role', difficulty: 'core',
        statement: 'Tell me about an engineer you developed into a larger role.',
        deliverable: 'A STAR story: where they started, the plan and stretch work you set, and the measurable outcome.',
        hints: ['Name the ladder level jump', 'Show your coaching, not your doing'] },
      { key: 'p2', title: 'Your 1:1 operating model', difficulty: 'warmup',
        statement: 'Walk me through how you run 1:1s and career conversations.',
        deliverable: 'A crisp description of cadence, agenda ownership, feedback style, and how career plans are tracked.',
        hints: ['Engineer owns the agenda', 'Feedback is behavioral and timely'] },
    ],
    resources: [
      { key: 'r1', title: 'Google re:Work — Have effective 1:1 meetings', url: 'https://rework.withgoogle.com/en/guides/managers-coach-managers-to-coach', kind: 'docs' },
      { key: 'r2', title: 'Lara Hogan — Resources for new managers', url: 'https://larahogan.me/blog/first-one-on-one-questions/', kind: 'article' },
      { key: 'r3', title: 'Radical Candor — the framework', url: 'https://www.radicalcandor.com/the-book/', kind: 'article' },
    ] },

  { ...MGT, slug: 'em-performance', order: 3,
    title: 'Performance Reviews & Underperformance',
    tagline: 'Writing fair reviews and handling the hard conversations.',
    whyItMatters: 'The management loop almost always includes a performance scenario — a struggling engineer, a conflict, a hard review. How you handle underperformance humanely and decisively is a direct signal of management maturity.',
    content: `Performance management is continuous, not a twice-a-year surprise. A fair review summarizes feedback the person has already heard; if a rating shocks them, the manager failed earlier. Write reviews against the career ladder\'s expectations for the person\'s level, grounded in specific examples and outcomes rather than personality, and separate impact from effort. Guard against bias: recency, halo/horns, and similarity-to-me all distort ratings, so calibrate with peers.

Underperformance is where managers earn their title. Diagnose before acting: is it skill (needs training/mentoring), will (motivation, unclear expectations), or fit (wrong role or environment)? Each has a different remedy. Set explicit, written expectations with a timeframe and concrete success criteria, meet frequently, and document. A formal performance improvement plan (PIP) should never be the first the person hears of a problem — it is the escalation after direct feedback has not moved things. Be clear, kind, and specific; ambiguity is the cruelty here.

Managing a conflict between engineers: get both sides separately, focus on behavior and impact rather than character, find the shared goal, and set a concrete agreement with a follow-up. Escalate only when safety, respect, or repeated breaches are involved.

Senior framing: make reviews a no-surprises summary against the ladder, calibrate against bias, diagnose underperformance as skill/will/fit before choosing a remedy, document expectations in writing, and treat clarity as the kindest option.`,
    objectives: [
      'Write bias-calibrated reviews grounded in ladder expectations and examples',
      'Diagnose underperformance as skill, will, or fit and apply the right remedy',
      'Run a fair conflict resolution and know when a PIP is the right escalation',
    ],
    problems: [
      { key: 'p1', title: 'The underperformer', difficulty: 'advanced',
        statement: 'Tell me about a time you managed someone who was not meeting expectations.',
        deliverable: 'A STAR story: how you diagnosed it, the written expectations you set, the support given, and the outcome (recovery or exit).',
        hints: ['Skill vs will vs fit', 'Show documentation and humane clarity', 'Own the result either way'] },
      { key: 'p2', title: 'A hire you got wrong', difficulty: 'advanced',
        statement: 'Describe a hire that did not work out and what you changed afterward.',
        deliverable: 'A STAR story that shows self-awareness and a concrete change to your process.',
        hints: ['No blame-shifting', 'Name the process fix'] },
    ],
    resources: [
      { key: 'r1', title: 'Google re:Work — Give feedback to managers', url: 'https://rework.withgoogle.com/en/guides/managers-give-feedback-to-managers', kind: 'docs' },
      { key: 'r2', title: 'Rands — The Update, The Vent, and The Disaster', url: 'https://randsinrepose.com/archives/the-update-the-vent-and-the-disaster/', kind: 'article' },
      { key: 'r3', title: 'Google re:Work — Guide: Managers', url: 'https://rework.withgoogle.com/en/subjects/managers', kind: 'docs' },
    ] },

  { ...MGT, slug: 'em-hiring', order: 4,
    title: 'Hiring & Interview Programs',
    tagline: 'Building a repeatable, fair, high-signal hiring machine.',
    whyItMatters: 'Scaling a team (e.g. 5 to 20+ engineers) means hiring is a core responsibility. If you have run a large share of a team\'s interviews, that is a strong story — but only if you can describe its structure, rubric, and results.',
    content: `Great hiring is a system, not a gut feel. It starts from a role scorecard: the outcomes the hire must deliver and the competencies required, agreed before sourcing. A structured interview loop assesses each competency with consistent questions and a written rubric, so candidates are compared on the same axes and interviewer bias is reduced. Unstructured "chat and vibe" interviews are the lowest-signal, highest-bias option — avoid them.

Design the loop deliberately: a mix of technical depth (system design, hands-on coding or a realistic work sample), collaboration/behavioral signal, and values/ways-of-working, with each interviewer owning a competency so they don\'t all probe the same thing. Debrief with independent written feedback submitted before discussion (to avoid anchoring), then decide against the scorecard. Track funnel metrics — pass-through rates at each stage, offer-accept rate, and quality-of-hire over time — and tune the loop from data.

Inclusive hiring widens the pipeline and reduces bias: structured questions, diverse panels, and consistent rubrics measurably improve both fairness and signal. Onboarding is part of hiring — a 30/60/90 plan with a first meaningful ship, a buddy, and clear early wins decides whether a good hire becomes a productive one.

Senior framing: run hiring as a structured, scorecard-driven program with per-competency interviewers, independent written debriefs, and funnel metrics you tune — then close the loop with a real onboarding plan.`,
    objectives: [
      'Design a structured, rubric-based interview loop from a role scorecard',
      'Reduce bias with per-competency interviewers and independent written debriefs',
      'Track funnel and quality-of-hire metrics and run a 30/60/90 onboarding plan',
    ],
    problems: [
      { key: 'p1', title: 'Your interview program', difficulty: 'core',
        statement: 'You have run a large share of your team\'s interviews. Walk me through the program you built.',
        deliverable: 'The loop structure, per-stage rubric, debrief process, and the pass/accept rates you track.',
        hints: ['Scorecard first', 'Written debriefs before discussion', 'Quote real funnel numbers'] },
    ],
    resources: [
      { key: 'r1', title: 'Google re:Work — Hiring (structured interviewing)', url: 'https://rework.withgoogle.com/en/subjects/hiring', kind: 'docs' },
      { key: 'r2', title: 'First Round Review — Hiring', url: 'https://review.firstround.com/', kind: 'article' },
      { key: 'r3', title: 'Lethain — Hiring engineers', url: 'https://lethain.com/hiring-funnel/', kind: 'article' },
    ] },

  { ...MGT, slug: 'em-delivery', order: 5,
    title: 'Agile Delivery & Release Management',
    tagline: 'Sprint planning, estimation, and shipping predictably.',
    whyItMatters: 'The role owns delivery: agile ceremonies, estimation, and release management. Architects moving into management often have thin evidence here, so being able to describe how you run delivery is a differentiator.',
    content: `Delivery leadership is about making shipping predictable and sustainable. Whether the team runs Scrum (fixed sprints, planning, review, retro) or Kanban (continuous flow with WIP limits), the goal is the same: a visible pipeline, small batch sizes, and a steady cadence. Pick the method that fits the work — Scrum for roadmap-driven feature teams, Kanban for interrupt-heavy platform or on-call teams — and avoid cargo-cult ceremonies that don\'t earn their time.

Estimation is for planning, not punishment. Relative estimation (story points, t-shirt sizes) plus historical velocity gives a forecast range, not a promise; communicate dates as ranges with confidence, and protect the team from estimates being weaponized. Break work down until stories are small and independently shippable — large, vague stories are the main cause of blown sprints. Keep a visible backlog, a clear definition of ready and definition of done, and a healthy ratio of feature work to tech-debt and reliability work.

Release management de-risks the last mile: trunk-based development with feature flags, CI that gates quality, and progressive delivery (canary or blue/green with automated rollback) so releases are boring. Decouple deploy from release (ship dark, enable with a flag), and keep a lightweight change log and on-call handoff. The retro is the engine of improvement — run it blamelessly and actually act on one or two items each time.

Senior framing: choose Scrum or Kanban by the work, forecast with ranges not promises, keep stories small and the pipeline visible, make releases boring with flags and progressive delivery, and let retros drive continuous improvement.`,
    objectives: [
      'Choose and run Scrum or Kanban fit to the team\'s work',
      'Forecast with relative estimation and velocity, communicating ranges not promises',
      'De-risk releases with feature flags, CI gates, and progressive delivery',
    ],
    problems: [
      { key: 'p1', title: 'How you run delivery', difficulty: 'core',
        statement: 'How do you plan sprints, estimate, and manage releases for your team?',
        deliverable: 'A concrete description of your cadence, estimation approach, definition of done, and release/rollback strategy.',
        hints: ['Dates as ranges', 'Small shippable stories', 'Flags + canary + rollback'] },
    ],
    resources: [
      { key: 'r1', title: 'Atlassian Agile Coach', url: 'https://www.atlassian.com/agile', kind: 'docs' },
      { key: 'r2', title: 'The Scrum Guide', url: 'https://scrumguides.org/scrum-guide.html', kind: 'docs' },
      { key: 'r3', title: 'Martin Fowler — Feature Toggles (Flags)', url: 'https://martinfowler.com/articles/feature-toggles.html', kind: 'article' },
    ] },

  { ...MGT, slug: 'em-metrics', order: 6,
    title: 'DORA & Engineering Metrics',
    tagline: 'Measure delivery health without gaming it.',
    whyItMatters: 'The JD asks how you would set up delivery metrics and what targets you would aim for. DORA is the industry-standard answer, and knowing how to use metrics without weaponizing them signals maturity.',
    content: `The four DORA metrics are the research-backed measure of software delivery performance. Two measure throughput: deployment frequency (how often you ship to production) and lead time for changes (commit to production). Two measure stability: change failure rate (share of deploys causing a failure) and failed-deployment recovery time (how fast you restore service). Elite teams ship on demand, have lead times under an hour, keep change failure low, and recover in minutes. Crucially, throughput and stability rise together — speed and safety are not a trade-off when the system is healthy.

Use metrics to find bottlenecks, not to rank people. The cardinal sin is turning a metric into a target for individuals (Goodhart\'s Law: a measure that becomes a target stops being a good measure). Lead time ballooning points you at code review latency, flaky tests, or oversized batches; a high change failure rate points at thin test coverage or risky release practice. Track trends at the team/system level, pair the numbers with qualitative signal (developer experience surveys like the SPACE framework), and watch for vanity metrics (lines of code, raw commit counts) that measure motion, not value.

Setting targets: start by measuring your current baseline, then aim to move one constraint at a time. Reasonable starting goals for a scaling team: deploy at least daily, lead time under a day, change failure rate under 15%, recovery under an hour — then ratchet. Make the dashboards visible and review them in retros.

Senior framing: adopt the four DORA metrics to see delivery health, improve one bottleneck at a time, never make them individual targets, and pair them with developer-experience signal so you optimize value, not motion.`,
    objectives: [
      'Define the four DORA metrics and what elite performance looks like',
      'Use metrics to find system bottlenecks without turning them into individual targets',
      'Set baseline-driven targets and pair quantitative with developer-experience signal',
    ],
    problems: [
      { key: 'p1', title: 'Stand up delivery metrics', difficulty: 'core',
        statement: 'You join a team with no delivery metrics. How do you set them up and what targets do you aim for?',
        deliverable: 'A plan: which metrics, how you instrument them, initial targets, and how you avoid gaming.',
        hints: ['Baseline first', 'One constraint at a time', 'Team-level, not individual'] },
    ],
    resources: [
      { key: 'r1', title: 'DORA — the four keys', url: 'https://dora.dev/guides/dora-metrics-four-keys/', kind: 'docs' },
      { key: 'r2', title: 'Google Cloud — Use four keys to measure DevOps', url: 'https://cloud.google.com/blog/products/devops-sre/using-the-four-keys-to-measure-your-devops-performance', kind: 'article' },
      { key: 'r3', title: 'The SPACE of Developer Productivity (Microsoft Research)', url: 'https://www.microsoft.com/en-us/research/publication/the-space-of-developer-productivity/', kind: 'paper' },
    ] },

  { ...MGT, slug: 'em-stakeholders', order: 7,
    title: 'Stakeholder & Executive Communication',
    tagline: 'Partnering with Product, Sales, CS — and translating up.',
    whyItMatters: 'The role partners with Product, Sales, and Customer Success and reports to executives. Architects often have thin evidence here, yet the ability to translate technical reality into business terms is central to the job.',
    content: `An architect/EM sits at the seam between engineering and the rest of the business. Product gives you the "what" and "why"; you own the "how" and "when" and must push back with data when scope and timeline collide. Sales and Customer Success bring customer and revenue pressure — enterprise deals that hinge on a feature, security questionnaires, escalations — and your job is to translate those into realistic engineering commitments without over-promising. The skill is managing expectations early and in writing, so surprises are rare.

Communicating upward is a different register. Executives care about outcomes — revenue enablement, risk, cost, and speed — not implementation detail. Lead with the decision or ask, then the business impact, then just enough technical context; use the pyramid principle (answer first, support after). Make trade-offs explicit and quantified ("option A is 3 weeks and buys us X; option B is 6 weeks and also unlocks Y"). When you bring a problem, bring options and a recommendation. The classic test: can you explain the same system to a CFO and to a staff engineer, each in their own language?

Written communication scales you: a crisp one-pager or decision memo reaches more stakeholders, more consistently, than any meeting. For cross-functional delivery, a shared roadmap and a regular, honest status (including risks and what you need) builds the trust that lets engineering push back credibly when it matters.

Senior framing: translate between Product/Sales/CS pressure and engineering reality by managing expectations early and in writing, communicate upward in outcomes with quantified trade-offs and a recommendation, and use written artifacts to scale trust across functions.`,
    objectives: [
      'Partner with Product, Sales, and CS by converting pressure into realistic commitments',
      'Communicate upward in business outcomes with quantified trade-offs and a recommendation',
      'Use written one-pagers and honest status to build cross-functional trust',
    ],
    problems: [
      { key: 'p1', title: 'Push back on a deadline', difficulty: 'core',
        statement: 'Sales promised a customer a feature by a date engineering cannot safely hit. How do you handle it?',
        deliverable: 'A STAR-style answer showing how you surfaced data, offered options, and managed the stakeholder relationship.',
        hints: ['Options + recommendation', 'Quantify the trade-off', 'Early, written expectation-setting'] },
    ],
    resources: [
      { key: 'r1', title: 'The Pragmatic Engineer — engineering leadership', url: 'https://blog.pragmaticengineer.com/', kind: 'article' },
      { key: 'r2', title: 'The Minto Pyramid Principle (overview)', url: 'https://www.barbaraminto.com/', kind: 'article' },
      { key: 'r3', title: 'The Architect Elevator (Gregor Hohpe)', url: 'https://architectelevator.com/', kind: 'article' },
    ] },

  // -------------------------------------------------- Platform Architecture
  { ...PLAT, slug: 'arch-multitenant', order: 8,
    title: 'Multi-Tenant SaaS Architecture',
    tagline: 'Isolation models, tenant-aware RBAC, and noisy neighbors.',
    whyItMatters: 'The platform is a multi-tenant B2B SaaS, and interviews will probe shared vs isolated data, tenant-aware access control, and blast-radius control. This is the architectural backbone of the product.',
    content: `Multi-tenancy is about serving many customers (tenants) from one system while keeping their data and performance isolated. The central decision is the isolation model, a spectrum: pooled (all tenants share schema and tables, rows tagged by tenant_id — cheapest, hardest to isolate), bridge (shared database, separate schema per tenant), and silo (dedicated database or stack per tenant — strongest isolation, highest cost). Most platforms tier this: pooled for the long tail, siloed for the largest/regulated enterprise customers. Choose per segment, and make tenant placement a first-class concept.

The non-negotiable in a pooled model is that every data access is scoped by tenant. A single missing WHERE tenant_id is a cross-tenant data leak — the worst bug a B2B SaaS can ship. Enforce it in depth: a tenant context carried through the request (from the authenticated token), repository/ORM middleware that injects the filter automatically, and database row-level security (RLS) as a backstop so even a buggy query cannot cross tenants. Tenant-aware RBAC layers roles within each tenant on top of tenant isolation.

Noisy neighbors — one tenant degrading others on shared resources — are controlled with per-tenant rate limits and quotas, fair scheduling, connection-pool caps, and, at the strongest end, shuffle sharding or cell-based architecture so a heavy tenant\'s blast radius is bounded to a small cell. Per-tenant observability (metrics and cost tagged by tenant) is what lets you even see the problem, and it feeds usage-based billing.

Senior framing: pick an isolation tier per customer segment, make tenant scoping defense-in-depth (context + repository filter + RLS), layer tenant-aware RBAC, and bound blast radius with per-tenant limits and cell-based isolation.`,
    objectives: [
      'Compare pooled, bridge, and silo isolation and tier them by segment',
      'Enforce tenant scoping in depth with context, repository filters, and RLS',
      'Control noisy neighbors with per-tenant limits and cell-based isolation',
    ],
    resources: [
      { key: 'r1', title: 'AWS SaaS Architecture Fundamentals — tenant isolation', url: 'https://docs.aws.amazon.com/whitepapers/latest/saas-architecture-fundamentals/tenant-isolation.html', kind: 'docs' },
      { key: 'r2', title: 'PostgreSQL Row Security Policies (RLS)', url: 'https://www.postgresql.org/docs/current/ddl-rowsecurity.html', kind: 'docs' },
      { key: 'r3', title: 'Shuffle sharding — workload isolation (AWS)', url: 'https://aws.amazon.com/builders-library/workload-isolation-using-shuffle-sharding/', kind: 'article' },
    ] },

  { ...PLAT, slug: 'arch-payroll', order: 9,
    title: 'Payroll & Money-Movement Correctness',
    tagline: 'Idempotent pay runs, double-entry ledgers, and reconciliation.',
    whyItMatters: 'For a payroll/fintech platform, correctness of money movement is the whole game. Expect deep questions on idempotency, exactly-once effects, ledgers, and audit trails — mistakes here mean real financial and legal harm.',
    content: `Moving money correctly is a distinct discipline from ordinary CRUD. The foundational rule: never represent money as a float (rounding errors compound into real losses) — use integer minor units (cents) or a decimal type, and always carry the currency. Every monetary event must be idempotent so a retry, a duplicate webhook, or a replayed message cannot pay someone twice. The standard mechanism is an idempotency key per operation, stored and checked before effect, so the same request always yields the same single result.

The system of record for balances is a double-entry ledger: every transaction is a set of entries that sum to zero (a debit to one account, a credit to another), the ledger is append-only (you correct with a reversing entry, never an update or delete), and account balances are derived from entries. This gives you a complete, tamper-evident audit trail — essential for payroll, tax, and SOC 2 — and makes reconciliation possible. "Exactly-once money movement" in a distributed system is really at-least-once delivery plus idempotent, ledgered effects: the effect happens once even if the message arrives many times.

A pay run is a long, multi-step workflow (gather inputs, compute gross/deductions/net, approve, disburse, report). Model it as a durable, resumable workflow (a state machine or a saga with compensations) so a failure mid-run resumes rather than double-pays, and so each step is auditable. Reconciliation closes the loop: compare your ledger against the bank/payment-provider statement on a schedule, and alert on any drift. Human approval gates belong before disbursement.

Senior framing: use integer money with currency, make every monetary effect idempotent and recorded in an append-only double-entry ledger, run pay runs as durable resumable workflows with approval gates, and reconcile against external statements continuously.`,
    objectives: [
      'Represent money safely and make every monetary effect idempotent',
      'Model balances as an append-only double-entry ledger with a full audit trail',
      'Run pay runs as durable, resumable workflows and reconcile against statements',
    ],
    resources: [
      { key: 'r1', title: 'Stripe — Idempotent requests', url: 'https://docs.stripe.com/api/idempotent_requests', kind: 'docs' },
      { key: 'r2', title: 'Martin Fowler — Accounting patterns (Event Sourcing / ledgers)', url: 'https://martinfowler.com/eaaDev/EventSourcing.html', kind: 'article' },
      { key: 'r3', title: 'Pattern: Saga (microservices.io)', url: 'https://microservices.io/patterns/data/saga.html', kind: 'article' },
    ] },

  { ...PLAT, slug: 'arch-slo', order: 10,
    title: 'SLOs, Error Budgets & Incident Response',
    tagline: 'Set reliability targets you own, and recover calmly.',
    whyItMatters: 'The role owns reliability: uptime and p95 latency targets, error budgets, and blameless post-incident reviews. Being able to name SLOs you owned and how you ran incidents is exactly what the loop looks for.',
    content: `Reliability is engineered through SLIs, SLOs, and error budgets. An SLI is a measured indicator (availability, p95/p99 latency, error rate). An SLO is the target for that indicator over a window (e.g. 99.9% of requests succeed over 30 days; p95 latency under 300 ms). The error budget is the inverse of the SLO — 99.9% availability allows roughly 43 minutes of downtime a month — and it is a decision tool: budget remaining means you can take release risk; budget exhausted means you slow down and invest in reliability. Measure SLOs from the user\'s perspective (the tail, p99, is what users feel), not from server averages.

Incident management is a practiced process, not improvisation. Define severity levels, a clear incident commander role, communication channels, and status updates on a cadence. The goals in order are: mitigate (restore service — often rollback or feature-flag off) first, diagnose second. Fast recovery (low MTTR) usually matters more than preventing every failure, which is why rollbacks, flags, and runbooks are worth the investment.

The post-incident review must be blameless: humans operating in good faith are not the root cause — the system that let a single human error cause an outage is. Focus on contributing factors and systemic fixes, assign owned action items, and track them to done. A blameless culture is what makes people report problems early instead of hiding them.

Senior framing: define user-centric SLIs/SLOs with error budgets that govern release risk, run incidents with clear roles and mitigate-before-diagnose, and close every incident with a blameless review whose action items you track to completion.`,
    objectives: [
      'Define SLIs/SLOs and use error budgets to govern release risk',
      'Run incidents with severity levels, an incident commander, and mitigate-first',
      'Facilitate blameless post-incident reviews with tracked systemic fixes',
    ],
    resources: [
      { key: 'r1', title: 'Google SRE Book — Service Level Objectives', url: 'https://sre.google/sre-book/service-level-objectives/', kind: 'article' },
      { key: 'r2', title: 'Google SRE Workbook — Implementing SLOs', url: 'https://sre.google/workbook/implementing-slos/', kind: 'article' },
      { key: 'r3', title: 'Google SRE Book — Postmortem Culture', url: 'https://sre.google/sre-book/postmortem-culture/', kind: 'article' },
    ] },

  { ...PLAT, slug: 'arch-iac', order: 11,
    title: 'Infrastructure as Code with Terraform',
    tagline: 'State, modules, and plan/apply in CI — the IaC gap, closed.',
    whyItMatters: 'The JD lists infrastructure as code, and Terraform/CloudFormation is a common gap for architects who grew up on consoles and Kubernetes. Even working fluency in Terraform fundamentals turns a weakness into a competent answer.',
    content: `Infrastructure as Code means your infrastructure — networks, databases, clusters, IAM — is defined in version-controlled, declarative files and provisioned by a tool, not clicked together in a console. The benefits are repeatability (spin up an identical staging or DR environment on demand), reviewability (infra changes go through pull requests), and auditability (git history is the change log). Terraform is the dominant cross-cloud tool; CloudFormation is the AWS-native equivalent.

Terraform\'s core concepts: you declare desired state in HCL; terraform plan diffs desired against actual and shows what will change; terraform apply makes it so. The linchpin is state — Terraform records what it manages in a state file that must be stored remotely (e.g. S3 with a lock via DynamoDB) so a team shares one source of truth and two applies cannot race. Treat state as sensitive (it can contain secrets) and never edit it by hand. Modules package reusable infrastructure (a "standard VPC", a "service") with inputs and outputs, so you compose environments instead of copy-pasting.

Operating IaC well: run plan on every pull request so reviewers see the diff, and apply only from CI on merge (never from laptops), with least-privilege credentials. Separate state per environment, keep secrets out of code (inject from a secrets manager), and use policy-as-code (OPA/Sentinel) to enforce guardrails. The mental model to carry into an interview: declarative desired state, remote locked state, modules for reuse, and plan/apply gated through CI.

Senior framing: define infra declaratively in version control, keep remote locked state as the shared source of truth, package reuse as modules, and gate plan/apply through CI with least-privilege credentials and policy-as-code.`,
    objectives: [
      'Explain declarative desired state and the plan/apply workflow',
      'Manage remote, locked Terraform state safely and split it per environment',
      'Operate IaC through CI with modules, least privilege, and policy-as-code',
    ],
    resources: [
      { key: 'r1', title: 'Terraform — What is Terraform?', url: 'https://developer.hashicorp.com/terraform/intro', kind: 'docs' },
      { key: 'r2', title: 'Terraform — State documentation', url: 'https://developer.hashicorp.com/terraform/language/state', kind: 'docs' },
      { key: 'r3', title: 'Terraform — Modules', url: 'https://developer.hashicorp.com/terraform/language/modules', kind: 'docs' },
    ] },

  { ...PLAT, slug: 'arch-agentic', order: 12,
    title: 'Agentic AI in Production (Human-in-the-Loop)',
    tagline: 'Guarding an AI agent that touches money and compliance.',
    whyItMatters: 'The platform is "powered by agentic AI". Expect to be asked how you would safely run an AI agent that performs consequential actions (e.g. filing payroll taxes) — human approval, evaluation, and audit are the heart of the answer.',
    content: `An AI agent that takes real-world actions is a production system with a non-deterministic component, and it must be engineered for safety, not just capability. The core pattern for consequential actions is human-in-the-loop: the agent proposes, a human approves, the system executes. The higher the stakes and the lower the model\'s confidence, the more approval you require — low-risk, high-confidence actions can auto-execute, while anything that moves money or files a legal document waits for explicit sign-off. This graduated autonomy, keyed to confidence and blast radius, is exactly how you\'d run an agent that files payroll taxes.

Guardrails wrap the agent: constrain its tools (least privilege — it can only call the specific, scoped APIs it needs), validate its outputs against business rules before acting, and put hard limits and circuit breakers on anything irreversible. Every proposed and executed action must be logged with its inputs, the model\'s reasoning/confidence, who approved it, and the outcome — an immutable audit trail that satisfies compliance and enables debugging. Prefer reversible actions and staged rollouts (do it in a sandbox or dry-run first, require manual approval to promote to production) over all-or-nothing automation.

Evaluation is continuous, not a one-time test. Maintain an eval set of representative cases with known-good outcomes, measure the agent against it on every change, and monitor live quality (approval override rates, error rates, drift). Treat prompts, tools, and models as versioned artifacts you can roll back. The whole design mirrors safe automation generally: automate the routine, gate the consequential, and keep a human accountable.

Senior framing: run consequential AI actions on graduated human-in-the-loop autonomy keyed to confidence and risk, wrap the agent in least-privilege tools and output validation, log every action to an immutable audit trail, and evaluate continuously with versioned, rollback-able prompts and models.`,
    objectives: [
      'Design graduated human-in-the-loop autonomy keyed to confidence and blast radius',
      'Constrain agents with least-privilege tools, output validation, and circuit breakers',
      'Audit every action immutably and evaluate continuously with versioned artifacts',
    ],
    resources: [
      { key: 'r1', title: 'OWASP Top 10 for LLM Applications', url: 'https://owasp.org/www-project-top-10-for-large-language-model-applications/', kind: 'docs' },
      { key: 'r2', title: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', kind: 'docs' },
      { key: 'r3', title: 'Anthropic — Building effective agents', url: 'https://www.anthropic.com/engineering/building-effective-agents', kind: 'article' },
    ] },

  // --------------------------------------------------- Security & Compliance
  { ...SEC, slug: 'sec-soc2', order: 13,
    title: 'SOC 2 & ISO 27001',
    tagline: 'The controls that let enterprises buy from you.',
    whyItMatters: 'Enterprise payroll/HR platforms live or die on compliance. SOC 2 Type II and ISO 27001 are named requirements and deal-makers; knowing the controls (access reviews, change management, logging) is expected at this level.',
    content: `SOC 2 is an attestation, by an independent auditor, that your controls meet the AICPA Trust Services Criteria — Security (always), and optionally Availability, Confidentiality, Processing Integrity, and Privacy. Type I attests the controls are designed well at a point in time; Type II attests they operated effectively over a period (typically 6–12 months) — Type II is what enterprise buyers actually want, because it proves the controls were lived, not just written. ISO 27001 is the international standard for an Information Security Management System (ISMS): a certified, risk-based, continuously-improving program rather than a point attestation. The two overlap heavily; many orgs pursue both.

The controls an architect must know and build for: access management (least privilege, SSO/MFA, and periodic access reviews that prove only the right people had access), change management (every production change is reviewed, tested, approved, and traceable — your CI/CD, PR reviews, and ticket links are the evidence), logging and monitoring (tamper-resistant audit logs of who did what, retained and alertable), vendor/risk management, encryption in transit and at rest, and incident response with documented procedures. The theme: auditors want evidence that controls run continuously, so design systems that produce that evidence automatically.

Practically, compliance is an engineering concern you design in, not a document you bolt on. Automate evidence collection (access reviews, change logs, infrastructure config) rather than screenshotting things quarterly. Treat the audit as a byproduct of good engineering hygiene: version-controlled infra, reviewed changes, immutable logs, and least-privilege access make SOC 2 Type II a reporting exercise rather than a scramble.

Senior framing: aim for SOC 2 Type II (continuous operation) and/or ISO 27001 (a certified ISMS), build the named controls — access reviews, change management, immutable logging, encryption — into the platform, and automate evidence so compliance is a byproduct of engineering hygiene.`,
    objectives: [
      'Distinguish SOC 2 Type I vs Type II and SOC 2 vs ISO 27001',
      'Name and build the core controls: access reviews, change management, logging, encryption',
      'Automate evidence collection so continuous compliance is an engineering byproduct',
    ],
    resources: [
      { key: 'r1', title: 'AICPA — SOC 2 / Trust Services Criteria', url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2', kind: 'docs' },
      { key: 'r2', title: 'ISO/IEC 27001 — overview', url: 'https://en.wikipedia.org/wiki/ISO/IEC_27001', kind: 'article' },
      { key: 'r3', title: 'NIST SP 800-53 — Security controls catalog', url: 'https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final', kind: 'docs' },
    ] },

  { ...SEC, slug: 'sec-gdpr', order: 14,
    title: 'GDPR & Data Privacy',
    tagline: 'Lawful handling of personal data, localization, and DSRs.',
    whyItMatters: 'Handling employee and payroll data across countries puts GDPR and data-localization squarely in scope. These are named JD requirements and a frequent gap, so fluency in the principles and the engineering they imply matters.',
    content: `GDPR governs the personal data of people in the EU/EEA, and similar laws now exist worldwide (UK GDPR, CCPA/CPRA, India\'s DPDP Act). Its principles drive real engineering requirements: lawfulness and purpose limitation (collect data for a stated reason only), data minimization (collect only what you need), storage limitation (retain only as long as needed, then delete), accuracy, integrity and confidentiality (security), and accountability (be able to demonstrate compliance). For a payroll platform processing special-category and financial data about employees, the bar is high.

The data-subject rights translate directly into features you must build: access (export a person\'s data), rectification (correct it), erasure ("right to be forgotten" — delete it, including from backups and derived stores, within a deadline), portability, and objection. Supporting erasure and export cleanly means knowing where every copy of a person\'s data lives — which is why a data map/inventory is foundational. Two architectural ideas help: privacy by design (build in minimization, encryption, and access control from the start) and techniques like pseudonymization/tokenization and crypto-shredding (delete the key to render data unrecoverable) to make erasure tractable across backups.

Cross-border and localization: GDPR restricts transferring personal data outside the EEA without safeguards, and many countries mandate data residency (store citizens\' data in-country). Architecturally this pushes you toward regional data isolation — per-region storage and processing, tenant/region-aware routing — which connects back to multi-tenant isolation. Roles matter: know whether you are a data controller or processor (a SaaS is usually a processor acting on the customer\'s instructions) because it changes your obligations and contracts (DPAs).

Senior framing: turn GDPR principles into engineering — minimize and inventory personal data, build data-subject rights (especially export and erasure) as real features backed by a data map and crypto-shredding, and satisfy localization with region-aware isolation while knowing your controller/processor role.`,
    objectives: [
      'Translate GDPR principles into minimization, retention, and security requirements',
      'Implement data-subject rights (export, erasure) backed by a data map and crypto-shredding',
      'Satisfy cross-border/localization rules with region-aware data isolation',
    ],
    resources: [
      { key: 'r1', title: 'GDPR — official regulation text (EUR-Lex)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', kind: 'docs' },
      { key: 'r2', title: 'Principles of the GDPR (European Commission)', url: 'https://commission.europa.eu/law/law-topic/data-protection/reform/rules-business-and-organisations/principles-gdpr_en', kind: 'docs' },
      { key: 'r3', title: 'GDPR.eu — What is GDPR?', url: 'https://gdpr.eu/what-is-gdpr/', kind: 'article' },
    ] },

  { ...SEC, slug: 'sec-identity', order: 15,
    title: 'SSO/SAML, OIDC, RBAC, SCIM & Audit Logs',
    tagline: 'Enterprise identity: the table stakes for B2B SaaS.',
    whyItMatters: 'The JD names SSO/SAML, RBAC, and audit logging; SCIM is the other half of enterprise identity. These are the exact terms a panel listens for, and they gate every enterprise deal.',
    content: `Enterprise customers expect to manage access to your product from their own identity provider (Okta, Azure AD/Entra, Google). Single Sign-On delivers that through two protocols. SAML is the older, XML-based standard still ubiquitous in enterprise: the IdP asserts the user\'s identity to your app (the service provider) via a signed assertion, and your job is to validate the signature, issuer, audience, and timestamps rigorously. OIDC (OpenID Connect, built on OAuth 2.0) is the modern, JSON/JWT-based equivalent, simpler for new integrations. Supporting both, with per-tenant IdP configuration, is standard for B2B SaaS.

SSO handles authentication (who you are); authorization is RBAC — roles grant permissions, enforced server-side and scoped by tenant so a user in one tenant can never act in another. Map IdP groups to your roles so customers manage entitlements centrally. SCIM (System for Cross-domain Identity Management) is the provisioning counterpart to SSO: it lets the customer\'s IdP automatically create, update, and — critically — deactivate user accounts in your system as people join, change roles, or leave. Without SCIM, deprovisioning is manual and a security hole; with it, an offboarded employee loses access automatically, which auditors and security teams require.

Audit logging ties it together and is itself a compliance control: record who did what, when, and from where, for security-relevant and data-access events, in a tamper-resistant, retained, queryable store. Enterprises expect to export these logs or stream them to their SIEM. Design audit logging as an append-only, structured stream from day one — retrofitting it is painful, and it is evidence for SOC 2, GDPR, and incident response alike.

Senior framing: offer SSO via SAML and OIDC with per-tenant IdP config and strict assertion validation, enforce tenant-scoped RBAC mapped from IdP groups, automate lifecycle with SCIM (especially deprovisioning), and emit append-only structured audit logs that enterprises can export.`,
    objectives: [
      'Integrate SSO via SAML and OIDC with per-tenant IdP config and strict validation',
      'Enforce tenant-scoped RBAC mapped from IdP groups and automate lifecycle with SCIM',
      'Emit tamper-resistant, exportable audit logs as a first-class compliance control',
    ],
    resources: [
      { key: 'r1', title: 'Okta — SAML vs OIDC / what is SAML', url: 'https://developer.okta.com/docs/concepts/saml/', kind: 'docs' },
      { key: 'r2', title: 'OpenID Connect — specifications', url: 'https://openid.net/developers/how-connect-works/', kind: 'docs' },
      { key: 'r3', title: 'SCIM — System for Cross-domain Identity Management', url: 'https://scim.cloud/', kind: 'docs' },
    ] },
];
