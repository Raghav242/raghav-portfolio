/**
 * Single source of truth for every piece of copy on the site.
 * Edit here — no component needs to change.
 *
 * Skill entries carry a `slug` that maps to a Simple Icons brand logo. After
 * changing any slug, run `npm run icons` to regenerate `src/data/brandIcons.js`.
 * A `null` slug (or one with no matching logo) falls back to a colored monogram
 * tile using the entry's `hex`.
 */

export const profile = {
  name: 'Raghavendra Kulkarni',
  shortName: 'Raghavendra',
  initials: 'RK',
  role: 'AI Software Engineer',
  // The hero's fuller version of `role`; the footer keeps the short one.
  headline: 'AI Software Engineer · LLMs, RAG & Distributed Systems',
  tagline: 'I take LLM-powered products and distributed backends from design to production — built for reliability and measurable impact.',
  location: 'Boston, MA',
  photo: '/profile1.jpg',
  resume: '/Raghavendra-Kulkarni-Resume.pdf',
  email: 'raghavendrahk242@gmail.com',
  phone: '857-654-2114',
  links: {
    github: 'https://github.com/Raghav242',
    linkedin: 'https://www.linkedin.com/in/raghavendra-kulkarni-599815185/',
  },
}

/** Career-wide reach. Per-role numbers live with each role in `experience`. */
export const stats = [
  { value: '3+', label: 'Years building production software' },
  { value: '300K+', label: 'Users on systems I’ve improved' },
  { value: '500+', label: 'Enterprise tenants on platforms I’ve built' },
]

export const about = {
  intro: "I’m Raghav, a software engineer based in Boston. I’m curious about how things work and enjoy turning messy problems into software that feels simple to use.",
  approach: "I keep the design simple, measure how it performs, and make it easy to see what’s happening once it’s running.",
  facts: [
    { label: 'Location', value: 'Boston, MA' },
    { label: 'Graduated', value: 'December 2026' },
    { label: 'Status', value: 'Open to full-time roles' },
  ],
}

export const education = [
  {
    school: 'Northeastern University',
    degree: 'Master of Science in Computer Science',
    detail: 'GPA 3.88',
    location: 'Boston, MA',
    period: 'Aug 2024 – Dec 2026',
    current: false,
  },
  {
    school: 'Visvesvaraya Technological University',
    degree: 'Bachelor’s in Information Science and Engineering',
    detail: 'GPA 8.73/10',
    location: 'Bengaluru, India',
    period: 'Aug 2018 – Jul 2022',
    current: false,
  },
]

/**
 * Ordered most-recent first, so the current role leads. `role` and `period`
 * label the company's tab or accordion header; the detail comes from
 * `positions`. A company with more than one position (Cognizant) shows each
 * with its own title and dates, so the progression stays visible.
 *
 * Each position is written problem → solution → impact, in plain language:
 *   summary — one or two sentences anyone can follow
 *   metrics — two or three outcomes, shown as large figures
 *   points  — the main problems solved (optional)
 *   story   — an optional extra paragraph behind "Read more"
 * Technology names stay out of this section; Skills and the resume carry them.
 */
export const experience = [
  {
    id: 'dash',
    role: 'AI Software Engineer — DASH Lab',
    company: 'Northeastern University',
    initials: 'NU',
    logo: '/logos/northeastern.png',
    location: 'Boston, MA',
    period: 'Sep 2025 – Dec 2025 · Sep 2026 – Dec 2026',
    positions: [
      {
        summary:
          'I build AI tools that take slow, manual academic work off the plates of faculty and students — and make them dependable enough for everyday use.',
        metrics: [
          { value: '1,000+', label: 'Presentations graded by Lyra' },
          { value: '8h → 30m', label: 'Grading time with Ava' },
          { value: '300+', label: 'Students and 10+ faculty' },
        ],
        points: [
          'Getting honest feedback on a presentation is hard. I led development of Lyra, an AI presentation coach that has graded 1,000+ presentations against a 12-category rubric — from speech, content, and delivery.',
          'Faculty were losing a full working day to grading. I built Ava, an AI teaching assistant used by 300+ students and 10+ faculty, that grounds its evaluations in the rubric and gets the same work done in under 30 minutes.',
        ],
        story:
          'The hard part of AI tools isn’t the demo — it’s making them trustworthy. Answers need to stay grounded in the right sources, and slow GPU work like voice synthesis can’t hold up someone’s feedback, so I built the queueing that keeps them apart. I also own Lyra’s release pipeline, with promotion gates from development to production.',
      },
    ],
  },
  {
    id: 'vicor',
    role: 'Software Engineer Co-op',
    company: 'Vicor Corporation',
    initials: 'VC',
    logo: '/logos/vicor.svg',
    location: 'Andover, MA',
    period: 'Jan 2026 – Aug 2026',
    positions: [
      {
        summary:
          'Engineers were losing time to slow internal tools. I helped make them fast, and made the code behind them safer to change.',
        metrics: [
          { value: '80s → 2s', label: 'Key workflow load time' },
          { value: '500+', label: 'Engineers who rely on it' },
          { value: '−50%', label: 'Production regressions' },
        ],
        points: [
          'A circuit-board request platform 500+ engineers depend on took over 80 seconds to load. I rebuilt how it fetches attachments — it now opens in about 2 seconds.',
          'Shipping changes was slow and risky. I automated deployments, added failure alerting, and brought critical services to 95%+ test coverage — releases got 45% faster and regressions fell by half.',
        ],
        story:
          'I also built the services that bring data from the company’s core business systems into one engineering platform, which handles 10,000+ transactions a day. Untangling tightly coupled code along the way made that platform easier — and safer — for the next engineer to work on.',
      },
    ],
  },
  {
    id: 'cognizant',
    role: 'Software Engineer',
    company: 'Cognizant Technology Solutions',
    initials: 'CT',
    logo: '/logos/cognizant.png',
    location: 'Bengaluru, India',
    period: 'Oct 2022 – Aug 2024',
    positions: [
      {
        summary:
          'Every new enterprise environment meant days of repetitive, hands-on server setup. I helped automate it, so teams could stand up environments quickly and ship more often.',
        metrics: [
          { value: '40+ hrs', label: 'Manual setup saved per environment' },
          { value: '500+', label: 'Enterprise tenants onboarded' },
          { value: '3×', label: 'Faster release cadence' },
        ],
        points: [
          'Environments took days to set up by hand. I owned the event-driven services that automate provisioning across three clouds, onboarding 500+ enterprise tenants.',
          'Releases were infrequent and inconsistent. I standardized deployments for 15+ services and helped build blue-green release pipelines that tripled how often we shipped.',
          'An aging, high-traffic platform kept timing out. I moved core modules onto a modern stack and fixed the slow queries underneath, cutting page latency 40% for 300,000+ users.',
        ],
        story:
          'The provisioning platform replaced a patchwork of manual server sessions and runbooks with a self-service tool. Beyond the automation, I worked on its web app and APIs, adding caching that cut API latency by 60%.',
      },
    ],
  },
]

/**
 * Cards show `art`, `name`, `blurb` and `stack` up front; `details` sit behind
 * "Explore project". `status: 'in-progress'` adds the badge, and splits the
 * stack into `stack` (in use today) and `planned`. A showcase uses a larger visual.
 *
 * `art` picks a conceptual line illustration from ProjectArt.jsx — none of
 * them are screenshots. Links stay null until a repo or demo is public.
 */
export const projects = [
  {
    name: 'Daybook',
    art: 'dashboard',
    image: { src: "/daybook-dashboard.png", alt: "Daybook dashboard with a weekly calendar, schedule, spending, and meals" },
    showcase: 'daybook',
    blurb:
      'One dashboard for tasks, budgets, bills, and groceries, with an AI assistant that answers questions about your data.',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    details: {
      problem:
        'Everyday life is spread across a to-do app, a grocery list, a spreadsheet of bills, and a budget — none of which talk to each other.',
      solution:
        'Daybook brings them into a single dashboard, with an account for each person who uses it, and a context-aware assistant you can ask questions in plain language.',
      features: [
        'Tasks, budgets, bills, and grocery lists in one unified dashboard',
        'Natural-language AI assistant that answers questions over your own data',
        'Secure multi-user accounts with each user’s data isolated',
        'Built and deployed — live to try',
      ],
      tech: 'A Next.js and TypeScript front end over a FastAPI and PostgreSQL backend.',
    },
    links: { github: null, demo: 'https://daybook-u91p.onrender.com/' },
  },
  {
    name: 'PlanVoyage',
    art: 'route',
    image: { src: '/planvoyage-hero.png', alt: 'PlanVoyage’s blue coastal illustration with palm trees and boats' },
    blurb: 'A trip planner for discovering destinations and turning them into day-by-day itineraries.',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
    details: {
      problem: 'Trip ideas tend to end up scattered across browser tabs, notes, and group chats.',
      solution:
        'PlanVoyage puts discovery and planning in one place: find destinations, build out the days, and save the trip to share.',
      features: [
        'Day-by-day itinerary builder with saved trips',
        'Shared trips with role-based access',
        'Secure sign-in',
      ],
      tech: 'React and Node.js on PostgreSQL, containerized with Docker and deployed through automated pipelines.',
    },
    links: { github: null, demo: 'https://planvoyage-phi.vercel.app/' },
  },
  {
    name: 'OrderStream',
    art: 'server',
    image: { src: "/orderstream-architecture.svg", alt: "The REST API calls the Order Service, which publishes to three Kafka brokers. Payment, Inventory, and Notification services consume the events. PostgreSQL is planned." },
    showcase: 'orderstream',
    status: 'in-progress',
    blurb:
      'Order processing over Kafka, with a Saga that releases reserved stock when a payment fails.',
    stack: ['Java', 'Spring Boot', 'Apache Kafka', 'Docker'],
    planned: ['PostgreSQL', 'Prometheus', 'Grafana'],
    details: {
      problem:
        'An order touches inventory, payment, and notifications — and coordinating them with distributed database transactions is fragile and hard to scale.',
      solution:
        'Each step runs as its own service and reacts to events, with a Saga workflow that keeps everything eventually consistent: a failed payment releases the reserved stock.',
      features: [
        'Saga workflow with compensating actions, such as releasing inventory when a payment fails',
        'Transactional outbox, so a saved order and its published event never drift apart',
        'At-least-once delivery with idempotent consumers, bounded retries, and dead-letter topics',
        'Topics partitioned by order ID across replicated brokers for ordering and horizontal scale',
      ],
      tech: 'Java 17 and Spring Boot with Spring Kafka on Apache Kafka (KRaft), run locally with Docker Compose; PostgreSQL per service and Prometheus/Grafana monitoring are planned.',
    },
    links: { github: 'https://github.com/Raghav242/OrderStream', demo: null },
  },
  {
    name: 'LedgerFlow AI',
    showcase: 'ledgerflow',
    art: 'score',
    image: { src: "/ledgerflow-topology.png", alt: "LedgerFlow topology showing the API instances, databases, queue, and workers" },
    blurb:
      'A distributed financial ledger with idempotent payments and real-time anomaly detection on every transaction.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Scikit-learn'],
    details: {
      problem:
        'Under concurrent load, a retried request can charge someone twice — and fraud is easy to miss when nobody is watching each transaction.',
      solution:
        'An ACID ledger with idempotent APIs, so a duplicate request never becomes a duplicate payment, plus event-driven anomaly detection that scores every transaction.',
      features: [
        'ACID transactions and idempotency keys that prevent duplicate payments under concurrency',
        'Isolation Forest anomaly detection triggered by ledger events',
        'Durable RabbitMQ workers with dead-letter recovery',
      ],
      tech: 'FastAPI on PostgreSQL, with Redis, RabbitMQ workers, and a Scikit-learn Isolation Forest model.',
    },
    links: { github: 'https://github.com/Raghav242/LedgerAI', demo: null },
  },
  {
    name: 'Adaptive RAG for Healthcare',
    art: 'tutor',
    blurb: 'A medical question-answering system that grounds every answer in retrieved evidence.',
    stack: ['Python', 'BM25', 'Sentence Transformers', 'NLP'],
    details: {
      problem:
        'In healthcare, a fluent but unsupported answer is worse than no answer — a general LLM can hallucinate with confidence.',
      solution:
        'It retrieves the most relevant medical evidence first, then generates an answer grounded in it, and measures how often that grounding holds.',
      features: [
        'Adaptive chunking tuned to the structure of medical text',
        'Hybrid sparse-dense retrieval with cross-encoder reranking',
        'Evaluated for retrieval accuracy, hallucination rate, and latency',
      ],
      tech: 'Python, combining BM25 and Sentence Transformers embeddings for retrieval, with a cross-encoder reranker ahead of LLM generation.',
    },
    links: { github: 'https://github.com/Raghav242/Adaptive-MedRAG', demo: null },
  },
  {
    name: 'Food Calorie Prediction',
    art: 'vision',
    blurb: 'Take a photo of a meal and get the dish identified, with an estimate of its calories.',
    stack: ['Python', 'TensorFlow'],
    details: {
      problem: 'Logging calories by hand is tedious enough that most people give up on it.',
      solution:
        'A vision model recognizes the dish from a photo, then looks up its nutrition data to estimate the calories.',
      features: ['Recognizes 101 food categories', 'Calorie estimates from USDA FoodData'],
      tech: 'An EfficientNetV2-B0 model trained on Food-101 with TensorFlow, paired with the USDA FoodData API.',
    },
    links: { github: 'https://github.com/Raghav242/food-calorie-prediction-system', demo: null },
  },
  {
    name: 'Image Editing App',
    art: 'editor',
    blurb: 'A desktop image editor with filters, color tools, and compression — usable from a GUI or a script.',
    stack: ['Java', 'Swing', 'JUnit'],
    details: {
      problem:
        'Most edits are a quick tweak, but some are the same steps on image after image — one tool should handle both.',
      solution:
        'The same editing engine sits behind a Swing interface and a command line that runs scripts, so a batch of edits can be replayed automatically.',
      features: [
        'Blur, sharpen, sepia, grayscale, flips, and brightness',
        'Color correction, levels, and RGB histograms',
        'Split view to compare an edit against the original',
        'Image compression built on a Haar wavelet transform',
      ],
      tech: 'Plain Java in a Model-View-Controller design, with a Swing GUI and JUnit tests that use mock models and controllers.',
    },
    links: { github: 'https://github.com/Raghav242/ImageEditingApp', demo: null },
  },
]

/**
 * Grouped by what the work needs rather than by tool type. `featured` items
 * are the default view (16 of them, four per group); "View all technologies"
 * adds the rest. Groups with no featured items, like Testing, only appear in
 * the full view.
 *
 * `slug` maps to a Simple Icons logo. `hex` is only needed as a fallback color
 * for names that have no brand logo available (trademark removals, generic
 * concepts) — those render as a colored monogram tile instead.
 */
export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'Java', slug: 'openjdk', hex: 'E76F00', featured: true },
      { name: 'Python', slug: 'python', featured: true },
      { name: 'TypeScript', slug: 'typescript', featured: true },
      { name: 'SQL', slug: null, hex: '4479A1', featured: true },
      { name: 'JavaScript', slug: 'javascript' },
    ],
  },
  {
    group: 'Backend & Frontend',
    items: [
      { name: 'Spring Boot', slug: 'springboot', featured: true },
      { name: 'React', slug: 'react', featured: true },
      { name: 'Next.js', slug: 'nextdotjs', featured: true },
      { name: 'FastAPI', slug: 'fastapi', featured: true },
      { name: 'Angular', slug: 'angular' },
      { name: 'Flask', slug: 'flask' },
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'JPA/Hibernate', slug: 'hibernate' },
    ],
  },
  {
    group: 'AI & Data',
    items: [
      { name: 'LangGraph', slug: 'langgraph', featured: true },
      { name: 'Qdrant', slug: 'qdrant', featured: true },
      { name: 'PostgreSQL', slug: 'postgresql', featured: true },
      { name: 'Redis', slug: 'redis', featured: true },
      { name: 'LlamaIndex', slug: null, hex: '7B61FF' },
      { name: 'vLLM', slug: null, hex: '30A2FF' },
      { name: 'Claude', slug: 'claude' },
      { name: 'Pinecone', slug: null, hex: '1C17FF' },
      { name: 'Whisper', slug: null, hex: '412991' },
      { name: 'MongoDB', slug: 'mongodb' },
      { name: 'Oracle', slug: null, hex: 'F80000' },
    ],
  },
  {
    group: 'Cloud & Infrastructure',
    items: [
      { name: 'AWS', slug: null, hex: 'FF9900', featured: true },
      { name: 'Docker', slug: 'docker', featured: true },
      { name: 'Kubernetes', slug: 'kubernetes', featured: true },
      { name: 'RabbitMQ', slug: 'rabbitmq', featured: true },
      { name: 'Azure', slug: null, hex: '0078D4' },
      { name: 'Kafka', slug: 'apachekafka' },
      { name: 'Celery', slug: 'celery' },
      { name: 'Terraform', slug: 'terraform' },
      { name: 'Helm', slug: 'helm' },
      { name: 'Splunk', slug: null, hex: '65A637' },
      { name: 'Jenkins', slug: 'jenkins' },
      { name: 'GitHub Actions', slug: 'githubactions' },
      { name: 'Grafana', slug: 'grafana' },
      { name: 'Linux', slug: 'linux' },
      { name: 'Git', slug: 'git' },
    ],
  },
  {
    group: 'Testing',
    items: [
      { name: 'JUnit 5', slug: 'junit5' },
      { name: 'Mockito', slug: null, hex: '78A641' },
    ],
  },
]

/** Ways of working rather than tools — shown as plain text in the full view. */
export const practices = ['Microservices', 'Distributed Systems', 'Agile']

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
