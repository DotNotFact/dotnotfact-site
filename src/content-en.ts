// English version of content.ts (same shape, same array lengths).

import type { Direction, HarnessBlock, Icon, Layer, Package, Project, Story } from "@/content";

export const person = {
  name: "Danila Pobedinsky",
  role: "Senior AI Engineer",
  place: "Yessentuki, UTC+3 · remote",
  telegram: "dotnotfact",
  email: "apxauk@gmail.com",
  github: "DotNotFact",
  site: "https://dotnotfact.github.io/dotnotfact-site/",
  status: "Taking on projects",
};

export const nav = [
  { href: "#directions", label: "What I build" },
  { href: "#stack", label: "How I build" },
  { href: "#pipeline", label: "Pipeline" },
  { href: "#tech", label: "Tech" },
  { href: "#harness", label: "Harness" },
  { href: "#packages", label: "How we work" },
];

export const hero = {
  title: ["Real AI Engineering"],
  lead:
    "Engineering fundamentals are not obsolete - they are your main advantage. The process of " +
    "working with coding agents: from idea to verified, reviewed code.",
  note: "Harness, evals and proof instead of «trust the neural network».",
};

export const manifesto = {
  title: "You don't need a neural network. You need a result",
  body:
    "Less manual work, faster answer to the client, fewer mistakes. I start with a process where " +
    "the pain is real and measurable, and take the solution to production, with logs, quality " +
    "evaluation and a human where the price of error is high. A demo that impresses on three " +
    "examples is not a delivery.",
};

export const directions: Direction[] = [
  {
    icon: "book",
    title: "AI knowledge base (RAG)",
    body: "A bot or search over your contracts, regulations and tickets, with a quote from the source in every answer.",
    result: "Simple questions: fast search; complex ones: an agent. Accuracy where it is needed, without extra costs.",
    tags: ["pgvector", "Qdrant", "BM25 + embeddings", "Reranker"],
    example: "Lawyers search for an answer in hundreds of contracts: the bot finds the clause, quotes it and links to the document.",
    start: "A review of your documents and 50 real questions. They show the accuracy even before the prototype.",
  },
  {
    icon: "agent",
    title: "AI agents",
    body: "An agent plans, calls tools and does the work: requests, returns, mail triage, first line.",
    result: "What the agent does on its own, what it suggests, and what waits for human approval is decided before the code.",
    tags: ["LangGraph", "MCP", "Claude Agent SDK", "Guardrails"],
    example: "The agent triages incoming requests, fills the CRM and drafts a reply; dangerous actions wait for approval.",
    start: "A process map and the agent's autonomy boundaries: rights, confirmations, action log.",
  },
  {
    icon: "flow",
    title: "Automation on n8n",
    body: "Working processes with a model inside: they read mail, classify, draft answers, and hand complex cases to people.",
    result: "Routine goes away, and you see and edit the scenario yourself, without a programmer for every change.",
    tags: ["n8n", "Make", "Telegram", "CRM and 1C"],
    example: "Real estate agency: requests from the site and mail are processed, qualified and land with a manager.",
    start: "We count how many hours a week go to routine: that is the measure of benefit.",
  },
  {
    icon: "spark",
    title: "AI features in your product",
    body: "Data extraction from invoices and contracts, summarization, reply drafts, smart search.",
    result: "This is ordinary reliable backend, only with a model inside: response schema, retry, fallback.",
    tags: ["ASP.NET Core", "Semantic Kernel", "OCR", "JSON Schema"],
    example: "Accounting receives invoices in PDF: fields are extracted, checked and enter the books without manual entry.",
    start: "A set of real documents and validation rules, before the first line of code.",
  },
  {
    icon: "layers",
    title: "Turnkey MVP AI-SaaS",
    body: "The whole product: interface, backend, subscriptions and payments, AI layer and deploy.",
    result: "You get a working product with billing, not a prototype that still has to be finished.",
    tags: ["Next.js", ".NET", "PostgreSQL", "YooKassa"],
    example: "A service for experts: upload materials, get an assistant for your clients by subscription.",
    start: "One main function and its metric. We build the rest around it.",
  },
  {
    icon: "compass",
    title: "Audit and part-time CTO",
    body: "Why your bot lies, what a token really costs, what to build and what not to build at all.",
    result: "A written review with risks, cost and a plan, even if you build it without me.",
    tags: ["AI audit", "Cost estimation", "152-FZ"],
    example: "A support bot answers wrong in every fifth dialog: we find the cause, usually in data, not in the model.",
    start: "Access to logs and 30 disputed dialogs. They show where it breaks.",
  },
];

export const layers: Layer[] = [
  {
    icon: "spark",
    title: "Models",
    body: "Foreign APIs for text quality, Russian and own models for data that must not leave.",
    tech: ["Claude", "GPT", "Gemini", "YandexGPT", "GigaChat", "Qwen", "Llama"],
    detail:
      "Routing by price and privacy: complex steps go to strong APIs, private ones to local models on " +
      "your own hardware (RTX 5070 Ti, 16 GB). Changing provider is a config, not rewriting code; a " +
      "provider failure is picked up by a backup model.",
  },
  {
    icon: "flow",
    title: "Orchestration",
    body: "Agents with state, chains and routing between models, or a thin custom wrapper where a framework is extra.",
    tech: ["LangGraph", "Semantic Kernel", "Pydantic AI", "Claude Agent SDK", "n8n"],
    detail:
      "An agent with state and queues: long tasks go through a queue with a time/token/money budget, " +
      "not into an infinite loop. Every step has a done criterion and a log; a budget overrun stops the worker.",
  },
  {
    icon: "plug",
    title: "Tools and protocols",
    body: "Own MCP servers over your CRM, database and internal APIs; the agent works with your data natively.",
    tech: ["MCP", "A2A", "Function calling", "REST", "Webhooks"],
    detail:
      "MCP servers with least privileges: read by default, write and dangerous operations only through " +
      "human confirmation. Secrets live outside the model context; third-party content (documents, mail) " +
      "is data, not instructions.",
  },
  {
    icon: "book",
    title: "Memory and search",
    body: "Vector and hybrid search, reranking, splitting and parsing PDFs and scans. If you have Postgres, it is often enough.",
    tech: ["pgvector", "Qdrant", "BM25", "Rerankers", "OCR"],
    detail:
      "Hybrid search: BM25 + embeddings + reranker; every answer quotes the source with a link to the " +
      "document. pgvector is an index over Postgres, not a task tracker; «no answer» beats a made-up one.",
  },
  {
    icon: "shield",
    title: "Quality and security",
    body: "A golden set of real cases is run at every change. Protection against prompt injection and data leaks.",
    tech: ["Evals", "RAGAS", "Guardrails", "PII redaction", "Human-in-the-loop"],
    detail:
      "The golden set of real cases runs at every change of model/prompt/skill; held-out cases are kept " +
      "separately, the gate is checked by diversity. PII is masked before sending to the model; a human " +
      "is there where the price of error is high.",
  },
  {
    icon: "gauge",
    title: "Operations",
    body: "Tracing of every call, limits and cache, backup models, queues for long tasks, costs in rubles.",
    tech: ["Langfuse", "Docker", "Redis", "RabbitMQ", "CI/CD"],
    detail:
      "A trace of every call: what was requested, what came back, what it cost. Limits per request and " +
      "per user, cache for typical steps, backup providers. Costs are visible in rubles before and after " +
      "launch - the bill is not a surprise.",
  },
];

export const stories: Story[] = [
  {
    lead: "I removed a rule I wrote myself",
    body: "A link to a 3 GB file worked once: it broke at 90 %, and everything started over. Now it resumes.",
    price: "Price: the link can be forwarded while it is alive.",
  },
  {
    lead: "I didn't trust money to «it will probably arrive»",
    body: "A problem notification is written in one transaction with the data and is not lost.",
    price: "Price: it does not arrive instantly.",
  },
  {
    lead: "I removed what I could not fix at the client",
    body: "Documents are parsed on the server in advance; the client no longer sees an empty screen.",
    price: "Price: their text is no longer searchable.",
  },
  {
    lead: "I dropped a popular library",
    body: "Four own interfaces instead of MediatR, no magic, F12 leads to the right class.",
    price: "Price: logging and transactions are wired by hand.",
  },
  {
    lead: "I gave up two long-lived branches",
    body: "Instead of eternal «development» and «test» - merge queue: every MR is tested in the combined result, main is always alive.",
    price: "Price: every MR waits in a shared queue.",
  },
  {
    lead: "Documents live in files, not in chats",
    body: "One fact - one place: decisions and numbers live in the repository, not in the correspondence. A session can change, a file cannot.",
    price: "Price: part of the knowledge was first lost in chats - and came back into files.",
  },
];

export const packages: Package[] = [
  {
    title: "Process audit",
    time: "3–5 days",
    body: "We find a process with a measurable pain, review the data, count benefit and cost.",
    get: "A written plan: what we build, what we don't build and why.",
  },
  {
    title: "Prototype with evaluation",
    time: "2–3 weeks",
    body: "A working prototype on your data and a golden set we measure quality with.",
    get: "Accuracy and cost-per-answer numbers before the launch decision.",
  },
  {
    title: "Production",
    time: "4–8 weeks",
    body: "Integrations, rights, logs, limits, backup models and human confirmations.",
    get: "A working system in your infrastructure and documents.",
  },
  {
    title: "Support",
    time: "monthly",
    body: "Models, APIs and business rules change; quality slips over time.",
    get: "Regular set runs, a spending report and improvements.",
  },
];

export const faq = [
  {
    q: "How much does a project cost?",
    a: "It depends on the process and the data, so I name the price after a 30-minute call and a written estimate within a working day. I give the package range right away. I work in packages, not hourly: you pay for the result, not for my hours.",
  },
  {
    q: "Can the data stay out of other countries?",
    a: "Yes. YandexGPT and GigaChat work in Russia, and a model can be deployed on your own server. I mask personal data before sending it to the model; storage of correspondence is agreed under 152-FZ.",
  },
  {
    q: "What if the model makes a mistake?",
    a: "The answer is checked against a schema, sources are quoted, an unsure answer goes to a human. Dangerous actions the agent only suggests and performs after approval. I measure quality with a set of real cases, not by eye.",
  },
  {
    q: "How much will the model itself cost per month?",
    a: "I calculate it before launch: number of calls, answer length, provider price. I set a spending cap per request and per user; the bill will not be a surprise. Simple questions go to cheap models, complex ones to strong ones.",
  },
  {
    q: "Who owns the code and data?",
    a: "You. The code is in your repository from day one, the system is in your infrastructure or on your provider account. After delivery: documents, accesses and instructions for the team.",
  },
  {
    q: "Do you work with existing systems, CRM, 1C, mail?",
    a: "Yes, integrations are a large part of the work. I connect CRM, 1C, mail, messengers, spreadsheets and internal APIs; for agents through own MCP servers with the minimum needed rights.",
  },
  {
    q: "What if I already tried AI and it didn't work?",
    a: "Usually the problem is not the model but the process: no done criteria, no data to verify, no human where the price of error is high. We start by reviewing why it failed last time: that is cheaper than building from scratch.",
  },
  {
    q: "Can we work without constant access to production systems?",
    a: "Yes, when possible: first a review on logs and exports, integrations get the minimum needed rights, dangerous operations only through confirmations. Access is granted for the work period and revoked after delivery.",
  },
];

export const cta = {
  title: "Tell me where your routine is",
  body: "I answer within a working day: what can be given to AI, what the first step will be and what it costs.",
};

export const evals = {
  title: "Proof instead of confidence",
  lead:
    "A model can make mistakes - that is normal. What is not normal is not noticing it. " +
    "So quality is measured with sets, not a demo on three examples.",
  numbers: [
    { n: "28", label: "skills with eval checks" },
    { n: "16", label: "agent tasks (E01–G08) run at every change" },
    { n: "17", label: "gates in verify: green - no merge" },
  ],
  rules: [
    {
      title: "Golden set",
      body:
        "The client's real cases become prompts with reference answers. " +
        "A change of model, prompt or skill runs the whole set: if it slipped - not Released.",
    },
    {
      title: "Held-out and diversity",
      body:
        "Part of a case is kept separately from the set so we don't overfit to it. " +
        "The gate is checked with deliberate breakage: if a test doesn't go red on a knowingly broken " +
        "thing - the test is broken.",
    },
    {
      title: "Acceptance rule",
      body:
        "One fact - one place. A number in a report references the source (file:line or run log). " +
        "What is not measured is marked «unverified», not passed off as a result.",
    },
    {
      title: "Task budgets",
      body:
        "Every task has a budget: time, tokens, money. An overrun stops the worker, " +
        "it does not become a surprise in the end-of-month bill.",
    },
  ],
};

export const localModels = {
  title: "Local models and adapters",
  lead: "Data that must not leave is processed locally. The rest - by price and quality.",
  facts: [
    {
      title: "Own hardware",
      body:
        "RTX 5070 Ti, 16 GB VRAM: quantized Qwen and Gemma run on my own machine. " +
        "Image, video and 3D generation - also local, without cloud.",
    },
    {
      title: "LoRA and distillation",
      body:
        "For a specific task a small adapter (LoRA) is fine-tuned, a heavy model is distilled " +
        "into a light one for typical pipeline steps. Cheap in production, fast in response.",
    },
    {
      title: "Honest limits",
      body:
        "16 GB is not a data center: we can't run big models and don't pretend we can. " +
        "For complex tasks - strong APIs; for private and typical ones - local. The route is chosen in advance.",
    },
    {
      title: "Adapters and routing",
      body:
        "One interface - several providers: a local adapter, an external API, a backup model. " +
        "Changing provider is a config, not rewriting code; one failure is not a system stop.",
    },
  ],
};

export const harness: { title: string; lead: string; blocks: HarnessBlock[] } = {
  title: "Harness: everything around the model",
  lead:
    "The model is only one layer of the system. The rest is rules, tools and checks " +
    "that make its behavior predictable and verifiable.",
  blocks: [
    { name: "Model", body: "Strong for complex steps, local and cheap for typical ones. The choice is by task and price." },
    { name: "Rules", body: "Instructions loaded by paths: where writing is allowed, what is forbidden, how to name branches and commits." },
    { name: "Skills", body: "Folders with procedures: how to do a typical step. Loaded lazily, each has its own eval." },
    { name: "Hooks", body: "Checks before and after a step: formatting, tests, gates. A red hook stops the work." },
    { name: "Gates", body: "Deterministic checks in CI: build, lint, contracts, eval sets. Without green - no merge." },
    { name: "MCP / ACP", body: "Protocols: agent ↔ tools and editor ↔ agent. Own servers over CRM, database and APIs." },
    { name: "Evals", body: "Sets of real cases with references: quality is measured by running them, not by demo." },
    { name: "Budgets", body: "Limits of time, tokens and money per task. An overrun is a stop, not a surprise in the bill." },
  ],
};

export const projects: Project[] = [
  {
    name: "Istok",
    role: "product for interactive stands",
    body:
      "A modular monolith on .NET 10, web on Next.js, desktop shell on Rust/Tauri. " +
      "Ten packages, merge queue, CI layers T0–T3: every MR passes tests of the combined result.",
    tags: ["Next.js", ".NET 10", "C#", "Rust", "Tauri", "PostgreSQL", "GitLab CI"],
    detail:
      "Ten monolith packages, CI layers T0–T3 and merge queue: every MR is tested in the combined " +
      "result, main is always alive. The stand's desktop shell is Rust/Tauri, the web showcase is Next.js.",
  },
  {
    name: "AIS / AI Studio",
    role: "local AI studio",
    body:
      "Generation of images, video, 3D and sound on own hardware (Rust + GPUI). " +
      "Agent harness: 17 MCP tools, skills, evals, task budgets, rerender and queue.",
    tags: ["Rust", "GPUI", "MCP", "ComfyUI", "LoRA", "evals"],
    detail:
      "17 MCP tools around the model: task queue, time/token/money budgets, rerender and " +
      "eval sets. Generation of images, video, 3D and sound on own hardware (RTX 5070 Ti, 16 GB).",
  },
  {
    name: "personal-wiki",
    role: "home harness",
    body:
      "Rules, agents, skills and a verify hook in one repository; projects are connected by links. " +
      "A new project is started from this folder and immediately gets the whole environment.",
    tags: ["rules", "agents", "skills", "hooks"],
    pipeline: true,
    detail:
      "The verify hook runs the repository gates; skills are connected junction-canonically; a new " +
      "project gets rules, agents and environment with one folder. The AI Engineer course lives here too.",
  },
  {
    name: "istok-pack",
    role: "master session pack",
    body:
      "A self-contained context pack: briefs, review cycles, session journal and handoff. " +
      "A new session picks up the project from files, not from correspondence.",
    tags: ["handoff", "review cycles", "journal", "gates"],
    detail:
      "Task briefs, review cycle reports, session journal and MASTER-HANDOFF: the frontier model gets " +
      "the whole project context in one self-contained file, without correspondence.",
  },
  {
    name: "AI Engineer course",
    role: "learning track in personal-wiki",
    body:
      "Seven modules: from engineering fundamentals to turnkey AI systems - specs, evals, harness, " +
      "price of decisions. Every theory is immediately checked by practice on real tasks.",
    tags: ["course", "7 modules", "practice", "wiki"],
    detail:
      "Modules 0–6: engineering fundamentals, data, LLM applications, turnkey AI systems, evals and " +
      "harness, price of decisions. Full drafts of all modules are already in personal-wiki.",
  },
];