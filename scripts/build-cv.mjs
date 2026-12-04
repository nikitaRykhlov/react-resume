// Generates print-ready CV PDFs (EN + RU) into public/cv/.
//
// Content is the full résumé (richer than the site copy): every job carries
// Key Achievements, Responsibilities and Technical Contributions. A "Key Learnings"
// block was dropped — it added length without keywords an ATS can match.
//
// The layout is deliberately ATS-oriented: single column throughout, no absolutely
// positioned text (it paints out of reading order in the PDF content stream), real
// list markers, ligatures disabled, no justified text.
// Rendered from a styled HTML template via the system Chrome in headless mode —
// no Puppeteer/Chromium download. Run with: npm run cv
//
// Source of truth for the copy: ../resume/resume.md and ../resume/resume.ru.md.
// When the résumé changes, update the data below and re-run this script.

import { writeFileSync, mkdirSync, existsSync, mkdtempSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'public', 'cv');

const CHROME_CANDIDATES = [
  process.env.CHROME_BIN,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findChrome() {
  for (const p of CHROME_CANDIDATES) if (existsSync(p)) return p;
  throw new Error('No Chrome/Chromium found. Set CHROME_BIN to a Chromium binary.');
}

// Hyphenated compounds (full-stack, event-driven, on-call) are keywords an ATS
// matches whole. A line break at the hyphen splits them across two lines in the
// PDF text layer, and parsers that join lines with a space lose the term. A
// non-breaking hyphen (U+2011) would break matching just as badly, so pin the
// word with nowrap instead and keep a plain ASCII hyphen in the text.
// Applied outside tags only, so hyphens inside href="..." are left alone.
function nowrapCompounds(html) {
  return html.split(/(<[^>]*>)/).map((seg, i) => (i % 2 ? seg : seg.replace(
    /\b[A-Za-z]{2,}(?:-[A-Za-z0-9]{1,})+\b/g,
    (m) => (m.length <= 24 ? `<span class="nb">${m}</span>` : m),
  ))).join('');
}

// --- tiny inline-markdown renderer: escapes HTML, then **bold** and [text](url) ---
function inline(s) {
  return nowrapCompounds(String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'));
}

// ---------------------------------------------------------------- shared data
const shared = {
  name: 'Nikita Rykhlov',
  website: { label: 'rykhlov.tech', href: 'https://rykhlov.tech' },
  phone: { label: '+995 599-390-961', href: 'https://wa.me/995599390961' },
  email: 'nikita_rykhlov@outlook.com',
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikita-rykhlov/' },
  github: { label: 'GitHub', href: 'https://github.com/nikitaRykhlov' },
  timezone: 'UTC+04:00',
  roleLine: 'AI-Native Software Engineer · Senior Backend Engineer · Tech Lead',
};

// ---------------------------------------------------------------- English copy
const en = {
  ...shared,
  lang: 'en',
  domains: 'Search, Recommendations & Personalization · E-commerce & B2B Commerce · Workflow Automation & Low-code Platforms · Platform Engineering & Infrastructure',
  L: {
    about: 'About', topSkills: 'Top Skills', experience: 'Experience',
    achievements: 'Key Achievements', responsibilities: 'Responsibilities & Technical Contributions',
    team: 'Team', education: 'Education', certs: 'Certifications',
    skills: 'Skills', awards: 'Honors & Awards', brand: 'Personal Brand', stack: 'Stack',
  },
  about: [
    'Over 7 years of software development experience across search, recommendations and personalization, e-commerce and B2B commerce, workflow automation and low-code platforms, as well as internal engineering platforms and infrastructure. My expertise lies in designing and maintaining high-load distributed systems, where performance, reliability and fault tolerance are essential under intense workloads. I emphasize architectures that are not only scalable and flexible but also easy to support and evolve over time. I take an AI-native approach to software development, guiding AI agents from design through implementation and validation while owning architecture, code quality, and production reliability.',
    'Throughout my career I’ve worked in large technology companies known for their rigorous standards, which helped me develop a strategic mindset and the ability to craft long-lasting, efficient solutions. In addition to back-end development, I have hands-on experience in front-end technologies, allowing me to approach projects from a full-stack perspective.',
    'I enjoy sharing knowledge and best practices, which is why I actively maintain and develop a technical blog. When entrusted with a task, I take full ownership and ensure timely delivery with high efficiency and quality, regardless of the project’s scope or audience.',
  ],
  topSkills: ['Go (Golang)', 'PostgreSQL', 'Kafka', 'Redis', 'S3', 'Kubernetes', 'Elasticsearch', 'Software Architecture', 'Scalability', 'Microservices', 'High Availability', 'Distributed Systems'],
  experience: [
    {
      company: 'Tabby', href: 'https://www.linkedin.com/company/tabbypay/', unit: 'Marketplace · Search & Recommendations',
      role: 'Tech Lead / Feature Lead, Senior Backend Developer', period: 'Jul 2025 — Present',
      location: 'Abu Dhabi, UAE — Remote', team: '7 people',
      achievements: [
        "Built a universal blender combining organic and advertising items/merchants into a ranked feed, with template-based source mixing, cross-window deduplication and caching for faster responses. Increased advertising coverage across product screens from **24.3% to 88.1%**.",
        "Accelerated catalog update delivery to users from **13–16 hours to 2 hours** (an **~87% reduction**) by decoupling pipeline stages and building a dedicated delivery orchestrator.",
        "Raised successful delivery-process runs from **73.12% to 95.6%** by adding dynamic validation rules and dry-run validation.",
        "Built a process- and system-state monitoring tool, cutting incident detection time from **30–60 minutes to 1–15 minutes**.",
        "Partnered with the ML team to implement dynamic, contract-based loading of product, user and merchant embeddings, plus loading and indexing of multiple CTR-model versions from GCS. Enabled comparison and switching within experiments without code releases, reducing new ML-experiment setup time by **~71%**.",
        "Implemented incremental user-embedding refresh instead of full reindexing, lowering embedding update cost by **~63%**.",
        "Country-based filtering per shard reduced average search latency by **~38%** and documents scanned per query by **~55%**, while maintaining **99.95%** Elasticsearch cluster availability throughout the migration.",
      ],
      responsibilities: [
        "Acted as Feature/Tech Lead across initiatives, owning solution architecture, delivery and hands-on development. For the catalog pipeline redesign, managed a project team of two other backend engineers and QA, agreed timelines, managed scope and coordinated implementation.",
        "Designed and developed search and recommendation engines, including merchant suggest improvements and result limiting.",
        "Led the Elasticsearch geo-sharding migration for a new-country launch: requirements gathering, functional and load testing, HA/failover validation and recovery-scenario documentation.",
        "Handled on-call rotations, authored incident documentation and postmortems in English, and mentored colleagues, including writing performance reviews.",
      ],
      contributions: [
        "Personally built a React UI for catalog pipeline management and debugging.",
        "Delivered centralized configuration per A/B experiment group with a versioned management API, enabling other product teams to independently change their search, catalog and recommendation surfaces through experiments.",
        "Rebuilt the category tree as a facet-based structure with counters and facet logic.",
        "Diagnosed an Elasticsearch performance bottleneck in JSON deserialization within the ES client and evaluated a custom marshaller.",
        "Stabilized Elasticsearch indexing during Pub/Sub update spikes by introducing backpressure and switching consumption from push to pull.",
        "Authored Apache Airflow DAGs for BigQuery-to-GCS delivery and implemented application-side ingestion from GCS into Elasticsearch/PostgreSQL.",
        "Used Cursor, Claude Code, GitHub Spec Kit, OpenCode and MCP for prototyping, spec-driven development and delivery. Built custom Skills and MCP integrations to provide agents with team conventions and search-service/API context.",
      ],
      stack: 'Microservices, Golang, Python, React, Apache Airflow, Mermaid, Elasticsearch, PostgreSQL, GCP, BigQuery, GCS, Pub/Sub, Redis, Kubernetes, Scalability, Software Architecture, REST API, gRPC, DDD, High Availability, Distributed Systems, Observability, Datadog, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'Kuper', href: 'https://www.linkedin.com/company/kuper-ru/', unit: 'B2B · Growth & Engagement',
      role: 'Senior Backend Developer', period: 'Dec 2023 — Jun 2025',
      location: 'Abu Dhabi, UAE — Remote', team: '5 people',
      achievements: [
        'Reduced deployment times by **34.5%** by extracting B2B logic into microservices using Golang, PostgreSQL and Kafka.',
        'Increased B2B sales volume by **427%** within six months by launching a scalable wholesale orders platform with Redis and S3.',
        'Improved client retention by **21.8%** through a loyalty program with tiered rewards and personalized offers.',
        'Decreased bug rates by **20.4%** by decoupling B2C/B2B workflows, enhancing system modularity.',
        'Maintained **99.9% uptime** via Kubernetes orchestration and proactive monitoring.',
      ],
      responsibilities: [
        'Extracted B2B logic from the monolith into microservices, applying Domain-Driven Design (DDD) principles for scalability.',
        'Designed and built a wholesale orders platform, integrating Redis for caching and S3 for storage.',
        'Developed a loyalty program with gRPC for inter-service communication and high availability.',
        'Led efforts to separate B2C/B2B scenarios, streamlining business processes.',
        'Conducted technical interviews, onboarded 5 specialists and ensured SLAs through on-call support.',
      ],
      contributions: [
        'Implemented event-driven architectures using Kafka for real-time communication.',
        'Utilized Kubernetes for container orchestration and fault tolerance.',
        'Applied Test-Driven Development (TDD) practices to ensure code quality.',
        'Managed CI/CD pipelines with GitLab and tracked tasks in Jira.',
      ],
      stack: 'Microservices, PostgreSQL, Kubernetes, S3, Redis, Kafka, Scalability, Software Architecture, REST API, gRPC, DDD, Golang, High Availability, Distributed Systems, Observability, Grafana, VictoriaMetrics, Kibana, Jaeger, Sentry, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'ELMA365', href: 'https://www.linkedin.com/company/elmabpm/', unit: 'Document Management',
      role: 'Senior Full Stack Developer', period: 'Nov 2022 — Dec 2023',
      location: 'Tbilisi, Georgia — Remote', team: '6 people',
      achievements: [
        'Reduced document generation time by **25.5%**, improving operational efficiency.',
        'Achieved **97% test coverage**, reducing runtime errors and enhancing stability.',
        'Enabled seamless scalability to handle growing workloads with high availability.',
        'Delivered an intuitive Angular-based UI, praised for responsiveness and usability.',
        'Automated document management processes, addressing critical business needs.',
      ],
      responsibilities: [
        'Developed document generation and templating capabilities within a low-code business process automation platform using Golang, Angular and microservices.',
        'Optimized workflows by identifying bottlenecks and implementing performance improvements.',
        'Ensured code quality through TDD, covering unit, integration and end-to-end tests.',
        'Developed a user-friendly UI/UX with smooth backend integration for optimal interactions.',
        'Mentored junior developers, conducted code reviews and promoted best practices.',
      ],
      contributions: [
        'Implemented Kubernetes for container orchestration, ensuring fault tolerance and scalability.',
        'Integrated Redis for caching and S3 for storage, boosting system performance.',
        'Applied TDD principles to minimize technical debt and ensure maintainability.',
        'Used GitLab for CI/CD pipelines, streamlining development and deployment.',
      ],
      stack: 'Golang, MongoDB, Kubernetes, Angular, Distributed Systems, High Availability, Scalability, Microservices, REST API, S3, Redis, Observability, Grafana, Prometheus, Loki, Jaeger, TDD, GitLab',
    },
    {
      company: 'Rainbowsoft', href: 'https://www.linkedin.com/company/%D0%BD%D0%BF%D0%BE-rbs-rainbowsoft-/', unit: 'Research & Development',
      role: 'Middle Full Stack Developer', period: 'Oct 2020 — Nov 2022',
      location: 'Tbilisi, Georgia — Remote', team: '8 people',
      achievements: [
        'Developed an SDK for microcomponent management, enabling seamless integration into robotics projects.',
        'Built a remote control system using Golang, WebSockets and React.js, improving device management efficiency.',
        'Simplified deployment with Docker, reducing maintenance complexity.',
        'Contributed to the [SPECTR Traffic Rules](https://spectr-pdd.ru/) system, enhancing its usability for teaching traffic rules.',
        'Optimized [RepkaPi](https://repka-pi.ru/) setup by testing OS options and selecting optimal software.',
      ],
      responsibilities: [
        'Designed and implemented an SDK for microcomponents using Golang and gRPC.',
        'Developed the server-side RC system with Golang, WebSockets and Docker for scalability.',
        'Built the client-side RC interface with React.js, ensuring intuitive user interactions.',
        'Tested operating systems and configured software for the RepkaPi single-board computer.',
        'Contributed to the SPECTR Traffic Rules system, handling database design and logic with PHP and MySQL.',
      ],
      contributions: [
        'Integrated gRPC for efficient communication between components.',
        'Used Docker to streamline deployment and scaling processes.',
        'Applied WebSockets for real-time device control in the RC system.',
        'Utilized Jenkins for CI/CD pipelines, ensuring smooth workflows.',
        'Modeled architecture with UML and BPMN for clarity and alignment.',
      ],
      stack: 'Golang, Node.js, REST API, gRPC, Jenkins, MySQL, UML, BPMN, WebSockets, React.js, Docker, PHP, Observability, Prometheus, Grafana, Graylog, Jaeger, Full Stack Development, Web Technologies',
    },
    {
      company: 'Multiple Companies or Clients', href: '', unit: '',
      role: 'Junior Full Stack Developer', period: 'Oct 2019 — Sep 2020',
      location: 'Russia, Moscow · Remote', team: '', achievements: [],
      responsibilities: [],
      summary: "Developed two projects from scratch based on client specifications.",
      projects: [
        {
          "title": "Julia — Flower Shop Support Bot",
          "details": [
            "Developed a Telegram bot for customer support requests.",
            "Implemented functionality for store employees.",
            "Handled project infrastructure."
          ],
          "skills": [
            "Go",
            "Telegram Bot API",
            "Node.js"
          ]
        },
        {
          "title": "Minori — Food Delivery Web Application",
          "details": [
            "Developed the customer-facing interface.",
            "Implemented a separate interface for employees.",
            "Implemented notifications.",
            "Implemented catalog updates.",
            "Automated report generation.",
            "Developed internal automation scripts.",
            "Handled project infrastructure."
          ],
          "skills": [
            "C#",
            "Python",
            "HTML",
            "CSS",
            "Bash",
            "Nginx"
          ]
        }
      ],
      contributions: [], stack: '',
    },
  ],
  education: {
    degree: 'Computer and Information Systems Security / Information Assurance',
    school: 'Saratov State Technical University', location: 'Saratov, Russia', period: 'Sep 2016 — Jan 2020',
  },
  certs: [
    { title: 'Web3 General Proficiency Certification', href: 'https://cert.chainstack.com/certificates/certificates.php?id=6A608CC76AD24', issuer: 'Chainstack', date: 'Jul 2025', tags: 'Web3, Blockchain, Web3 Infrastructure' },
    { title: 'SQL and PostgreSQL: The Complete Developer’s Guide', href: 'https://ude.my/UC-891c03c5-be4a-4d5e-931b-3a34e0c26bd5/', issuer: 'Udemy', date: 'Mar 2024', tags: 'SQL, PostgreSQL, Database Design, Software Development' },
    { title: 'Redis: The Complete Developer’s Guide', href: 'https://ude.my/UC-54fb98de-5a87-494b-a812-814f59e286a5/', issuer: 'Udemy', date: 'Jan 2024', tags: 'Redis, Database Design' },
    { title: 'Go — The Complete Guide', href: 'https://ude.my/UC-cd6c145e-d53b-4fcc-a8b6-0339bd6cccf8/', issuer: 'Udemy', date: 'May 2023', tags: 'Golang, Software Development, Programming Languages' },
  ],
  skills: [
    { label: 'Areas of Expertise', items: 'Search, Recommendations & Personalization · E-commerce & B2B Commerce · Workflow Automation & Low-code Platforms · Platform Engineering & Infrastructure' },
    { label: 'Languages', items: 'English (Professional working proficiency), Russian (native)' },
    { label: 'Programming Languages', items: 'Go (Golang), JavaScript, TypeScript, PHP, C#, Python, Bash' },
    { label: 'Backend Runtime', items: 'Node.js' },
    { label: 'Frontend Development', items: 'HTML, CSS, React, Angular' },
    { label: 'Storages', items: 'PostgreSQL, Elasticsearch, OpenSearch, MySQL, Redis, S3, Google Cloud Storage (GCS), MongoDB' },
    { label: 'Search & Ranking', items: 'Search Relevance, Ranking, Information Retrieval, Recommendation Systems, Personalization, Embeddings, A/B Testing, Experimentation, Search Indexing, Search Query Optimization, Faceted Search, Autocomplete, Feature Engineering Pipelines, Vector Search' },
    { label: 'Database Engineering', items: 'Query Optimization, Indexing, Transactions & Isolation Levels, Database Migrations' },
    { label: 'Performance & Concurrency', items: 'Profiling, Benchmarking, Concurrency' },
    { label: 'Data Pipelines', items: 'Workflow Orchestration, Data Pipelines, ETL/ELT, Data Quality' },
    { label: 'Version Control', items: 'Git, GitLab' },
    { label: 'Infrastructure & Orchestration', items: 'Docker, Kubernetes, Helm, Infrastructure as Code (IaC), ArgoCD, Nginx, Apache Airflow' },
    { label: 'APIs & Communication', items: 'REST API, gRPC, Protocol Buffers (protobuf), OpenAPI/Swagger, WebSockets, JWT, OAuth 2.0, API Versioning, Backward Compatibility, Schema Evolution' },
    { label: 'Messaging Systems', items: 'Kafka, Google Cloud Pub/Sub, WebSockets, Delivery Semantics, Consumer Groups, Partitioning, Dead-Letter Queues' },
    { label: 'Observability & Monitoring', items: 'Prometheus, Grafana, VictoriaMetrics, Datadog, OpenTelemetry, Jaeger, Loki, Graylog, Kibana, Sentry' },
    { label: 'Reliability & SRE', items: 'SLO, SLA, Alerting, Incident Management, Postmortems, On-call, Disaster Recovery, Capacity Planning, Load Testing, Fault Tolerance Testing, Zero-Downtime Deployments' },
    { label: 'Design Methodologies & Principles', items: 'Software Architecture, Domain-Driven Design (DDD), Clean Architecture, CQRS, Outbox Pattern, Idempotency, Rate Limiting, Event-Driven Architecture, Microservices, Scalability, High Availability, Distributed Systems, Retries & Backoff, Circuit Breakers, Backpressure, Deduplication' },
    { label: 'Development Practices', items: 'Test-Driven Development (TDD)' },
    { label: 'Leadership & Collaboration', items: 'Technical Leadership, Mentoring, System Design, Code Review, Hiring, Technical Interviewing, Stakeholder Management, Agile, RFCs, ADRs, Technical Planning, Cross-team Collaboration' },
    { label: 'AI-Assisted Development', items: 'Cursor, Claude Code, Codex, GitHub Spec Kit, Claude Design, OpenCode, Model Context Protocol (MCP), Claude Skills, AI Harnesses' },
    { label: 'CI/CD Tools', items: 'GitLab CI/CD, Jenkins' },
    { label: 'Project Management', items: 'Jira' },
    { label: 'Modeling & Documentation', items: 'UML, BPMN, C4, Mermaid' },
    { label: 'Cloud & Other', items: 'Google Cloud Platform, Figma' },
  ],
  awards: [
    { title: 'Sales Growth Excellence Award', date: 'Sep 2024', org: 'Kuper', text: 'Achieved a 427% increase in B2B sales volume within six months by launching a scalable wholesale orders platform powered by Redis and S3.' },
    { title: 'Code Quality Champion Award', date: 'Oct 2023', org: 'ELMA365', text: 'Achieved 97% test coverage through rigorous Test-Driven Development (TDD), minimizing runtime errors and enhancing system stability.' },
    { title: 'Operational Efficiency Excellence Award', date: 'Sep 2023', org: 'ELMA365', text: 'Reduced document generation time by 25.5%, significantly improving operational efficiency through backend optimization with Golang and microservices.' },
  ],
  brand: {
    text: 'I actively maintain a technical blog where I document insights, explore new technologies and contribute to the developer community.',
    links: [
      { label: 'Website', href: 'https://rykhlov.tech/' },
      { label: 'dev.to', href: 'https://dev.to/nikita_rykhlov' },
      { label: 'Medium', href: 'https://medium.com/@nikita_rykhlov' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikita-rykhlov/' },
      { label: 'Telegram', href: 'https://t.me/nikitaRykhlovBlog' },
      { label: 'X', href: 'https://x.com/NikitaRykhlov' },
    ],
  },
};

// ---------------------------------------------------------------- Russian copy
const ru = {
  ...shared,
  lang: 'ru',
  domains: 'Поиск, рекомендации и персонализация · Электронная коммерция и B2B · Автоматизация бизнес-процессов и low-code-платформы · Платформенная инженерия и инфраструктура',
  roleLine: 'AI-Native Software Engineer · Senior Backend Engineer · Tech Lead',
  L: {
    about: 'О себе', topSkills: 'Ключевые навыки', experience: 'Опыт работы',
    achievements: 'Ключевые достижения', responsibilities: 'Обязанности и технический вклад',
    team: 'Команда', education: 'Образование', certs: 'Сертификаты',
    skills: 'Навыки', awards: 'Награды и достижения', brand: 'Личный бренд', stack: 'Стек',
  },
  about: [
    'Более 7 лет опыта в разработке ПО в области поиска, рекомендаций и персонализации, электронной и B2B-коммерции, автоматизации бизнес-процессов, low-code-платформ, а также внутренних инженерных платформ и инфраструктуры. Моя экспертиза — проектирование и поддержка высоконагруженных распределённых систем, где под интенсивными нагрузками критичны производительность, надёжность и отказоустойчивость. Делаю акцент на архитектурах, которые масштабируемы и гибки, но при этом легко поддерживаются и развиваются. Использую AI-native подход к разработке: выстраиваю работу AI-агентов от проектирования до проверки реализации, отвечая за архитектуру, качество кода и надёжность решений в production.',
    'На протяжении карьеры я работал в крупных технологических компаниях с высокими стандартами, что помогло развить стратегическое мышление и способность создавать долговечные, эффективные решения. Помимо backend-разработки, у меня есть практический опыт во frontend, что позволяет подходить к проектам с full-stack перспективы.',
    'Мне нравится делиться знаниями и лучшими практиками, поэтому я активно веду технический блог. Когда мне поручают задачу, я беру на себя полную ответственность и обеспечиваю своевременную доставку с высокой эффективностью и качеством, независимо от масштаба проекта.',
  ],
  topSkills: ['Go (Golang)', 'PostgreSQL', 'Kafka', 'Redis', 'S3', 'Kubernetes', 'Elasticsearch', 'Software Architecture', 'Scalability', 'Microservices', 'High Availability', 'Distributed Systems'],
  experience: [
    {
      company: 'Tabby', href: 'https://www.linkedin.com/company/tabbypay/', unit: 'Marketplace · Поиск и рекомендации',
      role: 'Tech Lead / Feature Lead, Senior Backend Developer', period: 'Июл 2025 — наст. время',
      location: 'Абу-Даби, ОАЭ — Удалённо', team: '7 человек',
      achievements: [
        "Разработал универсальный блендер товаров и мерчантов из органических и рекламных источников в единую ранжированную выдачу: шаблонное смешивание, устранение повторов между окнами выдачи и кэширование для быстрого ответа. Повысил покрытие рекламой экранов продукта с **24.3% до 88.1%**.",
        "Ускорил доставку обновлений каталога пользователям с **13–16 часов до 2 часов** (на **~87%**), разделив этапы пайплайна и разработав отдельный оркестратор доставки.",
        "Увеличил долю успешных запусков процесса доставки с **73.12% до 95.6%**, добавив динамические правила валидации и dry-run проверки.",
        "Разработал инструмент мониторинга состояния процессов и системы, сократив время обнаружения инцидентов с **30–60 минут до 1–15 минут**.",
        "Совместно с ML-командой реализовал динамическую загрузку по контракту эмбеддингов товаров, пользователей и мерчантов, а также загрузку и индексацию нескольких версий CTR-моделей из GCS. Это позволило сравнивать и переключать версии в экспериментах без релизов кода и сократило время подготовки нового ML-эксперимента на **~71%**.",
        "Реализовал инкрементальное обновление пользовательских эмбеддингов вместо полного переиндексирования, снизив стоимость обновления на **~63%**.",
        "Пошардовая фильтрация по странам снизила среднюю задержку поиска на **~38%** и число сканируемых документов на запрос на **~55%**; доступность кластера Elasticsearch во время миграции составила **99.95%**.",
      ],
      responsibilities: [
        "Выступал Feature/Tech Lead в нескольких инициативах, отвечая за архитектуру, доставку и личную разработку. В проекте переработки каталожного пайплайна управлял работой двух других backend-инженеров и QA, согласовывал сроки, управлял скоупом и координировал реализацию.",
        "Проектировал и разрабатывал движки поиска и рекомендаций, включая улучшение подсказок мерчантов и ограничение результатов.",
        "Руководил миграцией Elasticsearch на geo-sharding для запуска продукта в новой стране: сбор требований, функциональные и нагрузочные проверки, проверка HA/отказоустойчивости и документирование сценариев восстановления.",
        "Участвовал в on-call дежурствах, писал документацию инцидентов и постмортемы на английском, менторил коллег, в том числе писал performance review.",
      ],
      contributions: [
        "Лично разработал React-интерфейс управления каталожным пайплайном и его отладки.",
        "Разработал централизованную конфигурацию по A/B-группам с версионируемым API управления, позволив другим продуктовым командам самостоятельно менять конфигурации поиска, каталога и рекомендаций через эксперименты.",
        "Перестроил дерево категорий в фасетную структуру со счётчиками и фасетной логикой.",
        "Диагностировал узкое место производительности Elasticsearch в десериализации JSON внутри ES-клиента и оценил вариант с собственным marshaller.",
        "Стабилизировал индексацию Elasticsearch при всплесках обновлений из Pub/Sub, внедрив backpressure и переведя потребление с push- на pull-модель.",
        "Описывал DAG в Apache Airflow для доставки данных из BigQuery в GCS и реализовал загрузку данных приложением из GCS в Elasticsearch/PostgreSQL.",
        "Использовал Cursor, Claude Code, GitHub Spec Kit, OpenCode и MCP для прототипирования, spec-driven разработки и доставки. Создавал собственные Skills и MCP-интеграции, передающие агентам соглашения команды и контекст поискового сервиса/API.",
      ],
      stack: 'Microservices, Golang, Python, React, Apache Airflow, Mermaid, Elasticsearch, PostgreSQL, GCP, BigQuery, GCS, Pub/Sub, Redis, Kubernetes, Scalability, Software Architecture, REST API, gRPC, DDD, High Availability, Distributed Systems, Observability, Datadog, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'Kuper', href: 'https://www.linkedin.com/company/kuper-ru/', unit: 'B2B · Рост и вовлечение',
      role: 'Senior Backend Developer', period: 'Дек 2023 — Июн 2025',
      location: 'Абу-Даби, ОАЭ — Удалённо', team: '5 человек',
      achievements: [
        'Сократил время деплоя на **34.5%**, выделив B2B-логику в микросервисы на Golang, PostgreSQL и Kafka.',
        'Увеличил объём B2B-продаж на **427%** за шесть месяцев, запустив масштабируемую платформу оптовых заказов на Redis и S3.',
        'Повысил удержание клиентов на **21.8%** за счёт программы лояльности с многоуровневыми наградами и персонализированными предложениями.',
        'Снизил уровень багов на **20.4%**, разделив B2C/B2B-сценарии и повысив модульность системы.',
        'Поддерживал **99.9% аптайма** за счёт оркестрации Kubernetes и проактивного мониторинга.',
      ],
      responsibilities: [
        'Выделял B2B-логику из монолита в микросервисы, применяя принципы Domain-Driven Design (DDD) для масштабируемости.',
        'Спроектировал и построил платформу оптовых заказов, интегрировав Redis для кэширования и S3 для хранения.',
        'Разработал программу лояльности с gRPC для межсервисного взаимодействия и высокой доступности.',
        'Руководил разделением B2C/B2B-сценариев, оптимизируя бизнес-процессы.',
        'Проводил технические интервью, онбордил 5 специалистов и обеспечивал SLA через on-call поддержку.',
      ],
      contributions: [
        'Реализовал event-driven архитектуры с использованием Kafka для коммуникации в реальном времени.',
        'Использовал Kubernetes для оркестрации контейнеров и отказоустойчивости.',
        'Применял практики Test-Driven Development (TDD) для обеспечения качества кода.',
        'Управлял CI/CD пайплайнами в GitLab и вёл задачи в Jira.',
      ],
      stack: 'Microservices, PostgreSQL, Kubernetes, S3, Redis, Kafka, Scalability, Software Architecture, REST API, gRPC, DDD, Golang, High Availability, Distributed Systems, Observability, Grafana, VictoriaMetrics, Kibana, Jaeger, Sentry, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'ELMA365', href: 'https://www.linkedin.com/company/elmabpm/', unit: 'Документооборот',
      role: 'Senior Full Stack Developer', period: 'Ноя 2022 — Дек 2023',
      location: 'Тбилиси, Грузия — Удалённо', team: '6 человек',
      achievements: [
        'Сократил время генерации документов на **25.5%**, повысив операционную эффективность.',
        'Достиг **97% покрытия тестами**, снизив количество runtime-ошибок и повысив стабильность.',
        'Обеспечил бесшовную масштабируемость для обработки растущих нагрузок с высокой доступностью.',
        'Реализовал интуитивный UI на Angular, отмеченный за отзывчивость и удобство.',
        'Автоматизировал процессы управления документами, закрыв критичные бизнес-потребности.',
      ],
      responsibilities: [
        'Разрабатывал функциональность генерации документов и шаблонов в составе low-code-платформы автоматизации бизнес-процессов на Golang, Angular и микросервисах.',
        'Оптимизировал рабочие процессы, выявляя боттлнеки и внедряя улучшения производительности.',
        'Обеспечивал качество кода через TDD, покрывая unit-, интеграционные и end-to-end тесты.',
        'Разрабатывал удобный UI/UX с плавной интеграцией с backend.',
        'Менторил младших разработчиков, проводил код-ревью и продвигал лучшие практики.',
      ],
      contributions: [
        'Внедрил Kubernetes для оркестрации контейнеров, обеспечивая отказоустойчивость и масштабируемость.',
        'Интегрировал Redis для кэширования и S3 для хранения, повысив производительность системы.',
        'Применял принципы TDD для минимизации технического долга и поддержания сопровождаемости.',
        'Использовал GitLab для CI/CD пайплайнов, упрощая разработку и развёртывание.',
      ],
      stack: 'Golang, MongoDB, Kubernetes, Angular, Distributed Systems, High Availability, Scalability, Microservices, REST API, S3, Redis, Observability, Grafana, Prometheus, Loki, Jaeger, TDD, GitLab',
    },
    {
      company: 'Rainbowsoft', href: 'https://www.linkedin.com/company/%D0%BD%D0%BF%D0%BE-rbs-rainbowsoft-/', unit: 'Research & Development',
      role: 'Middle Full Stack Developer', period: 'Окт 2020 — Ноя 2022',
      location: 'Тбилиси, Грузия — Удалённо', team: '8 человек',
      achievements: [
        'Разработал SDK для управления микрокомпонентами, обеспечив бесшовную интеграцию в проекты робототехники.',
        'Построил систему удалённого управления на Golang, WebSockets и React.js, повысив эффективность управления устройствами.',
        'Упростил развёртывание с помощью Docker, снизив сложность сопровождения.',
        'Внёс вклад в систему [SPECTR ПДД](https://spectr-pdd.ru/), улучшив её удобство для обучения правилам дорожного движения.',
        'Оптимизировал настройку [RepkaPi](https://repka-pi.ru/), протестировав варианты ОС и подобрав оптимальное ПО.',
      ],
      responsibilities: [
        'Спроектировал и реализовал SDK для микрокомпонентов на Golang и gRPC.',
        'Разработал серверную часть RC-системы на Golang, WebSockets и Docker для масштабируемости.',
        'Построил клиентский интерфейс RC-системы на React.js, обеспечив интуитивное взаимодействие.',
        'Тестировал операционные системы и настраивал ПО для одноплатного компьютера RepkaPi.',
        'Внёс вклад в систему SPECTR ПДД, занимаясь проектированием БД и логикой на PHP и MySQL.',
      ],
      contributions: [
        'Интегрировал gRPC для эффективного взаимодействия между компонентами.',
        'Использовал Docker для упрощения процессов развёртывания и масштабирования.',
        'Применял WebSockets для управления устройствами в реальном времени в RC-системе.',
        'Использовал Jenkins для CI/CD пайплайнов, обеспечивая бесперебойные процессы.',
        'Моделировал архитектуру с помощью UML и BPMN для ясности и согласованности.',
      ],
      stack: 'Golang, Node.js, REST API, gRPC, Jenkins, MySQL, UML, BPMN, WebSockets, React.js, Docker, PHP, Observability, Prometheus, Grafana, Graylog, Jaeger, Full Stack Development, Web Technologies',
    },
    {
      company: 'Multiple Companies or Clients', href: '', unit: '',
      role: 'Junior Full Stack Developer', period: 'Окт 2019 — Сен 2020',
      location: 'Россия, Москва · Удалённо', team: '', achievements: [],
      responsibilities: [],
      summary: "Разработал с нуля два проекта по техническим заданиям заказчиков.",
      projects: [
        {
          "title": "Julia — Telegram-бот службы поддержки цветочного магазина",
          "details": [
            "Разработал бота для обращений покупателей в службу поддержки.",
            "Реализовал функциональность для сотрудников магазина.",
            "Занимался инфраструктурой проекта."
          ],
          "skills": [
            "Go",
            "Telegram Bot API",
            "Node.js"
          ]
        },
        {
          "title": "Minori — веб-приложение доставки еды",
          "details": [
            "Разработал клиентскую часть.",
            "Реализовал отдельный интерфейс для сотрудников организации.",
            "Реализовал систему уведомлений.",
            "Реализовал обновление каталога.",
            "Автоматизировал формирование отчётности.",
            "Разработал внутренние скрипты автоматизации.",
            "Занимался инфраструктурой проекта."
          ],
          "skills": [
            "C#",
            "Python",
            "HTML",
            "CSS",
            "Bash",
            "Nginx"
          ]
        }
      ],
      contributions: [], stack: '',
    },
  ],
  education: {
    degree: 'Безопасность компьютерных и информационных систем / защита информации',
    school: 'Саратовский государственный технический университет', location: 'Саратов, Россия', period: 'Сен 2016 — Янв 2020',
  },
  certs: [
    { title: 'Web3 General Proficiency Certification', href: 'https://cert.chainstack.com/certificates/certificates.php?id=6A608CC76AD24', issuer: 'Chainstack', date: 'Июль 2025', tags: 'Web3, Blockchain, Web3-инфраструктура' },
    { title: 'SQL and PostgreSQL: The Complete Developer’s Guide', href: 'https://ude.my/UC-891c03c5-be4a-4d5e-931b-3a34e0c26bd5/', issuer: 'Udemy', date: 'Март 2024', tags: 'SQL, PostgreSQL, Database Design, Software Development' },
    { title: 'Redis: The Complete Developer’s Guide', href: 'https://ude.my/UC-54fb98de-5a87-494b-a812-814f59e286a5/', issuer: 'Udemy', date: 'Янв 2024', tags: 'Redis, Database Design' },
    { title: 'Go — The Complete Guide', href: 'https://ude.my/UC-cd6c145e-d53b-4fcc-a8b6-0339bd6cccf8/', issuer: 'Udemy', date: 'Май 2023', tags: 'Golang, Software Development, Programming Languages' },
  ],
  skills: [
    { label: 'Области экспертизы', items: 'Поиск, рекомендации и персонализация · Электронная коммерция и B2B · Автоматизация бизнес-процессов и low-code-платформы · Платформенная инженерия и инфраструктура' },
    { label: 'Языки', items: 'Английский (Professional working proficiency), Русский (родной)' },
    { label: 'Языки программирования', items: 'Go (Golang), JavaScript, TypeScript, PHP, C#, Python, Bash' },
    { label: 'Среда выполнения backend', items: 'Node.js' },
    { label: 'Frontend-разработка', items: 'HTML, CSS, React, Angular' },
    { label: 'Хранилища', items: 'PostgreSQL, Elasticsearch, OpenSearch, MySQL, Redis, S3, Google Cloud Storage (GCS), MongoDB' },
    { label: 'Поиск и ранжирование', items: 'Search Relevance, Ranking, Information Retrieval, Recommendation Systems, Personalization, Embeddings, A/B Testing, Experimentation, Search Indexing, Search Query Optimization, Faceted Search, Autocomplete, Feature Engineering Pipelines, Vector Search' },
    { label: 'Проектирование БД', items: 'Query Optimization, Indexing, Transactions & Isolation Levels, Database Migrations' },
    { label: 'Производительность и конкурентность', items: 'Profiling, Benchmarking, Concurrency' },
    { label: 'Пайплайны данных', items: 'Workflow Orchestration, Data Pipelines, ETL/ELT, Data Quality' },
    { label: 'Контроль версий', items: 'Git, GitLab' },
    { label: 'Инфраструктура и оркестрация', items: 'Docker, Kubernetes, Helm, Infrastructure as Code (IaC), ArgoCD, Nginx, Apache Airflow' },
    { label: 'API и коммуникация', items: 'REST API, gRPC, Protocol Buffers (protobuf), OpenAPI/Swagger, WebSockets, JWT, OAuth 2.0, API Versioning, Backward Compatibility, Schema Evolution' },
    { label: 'Системы обмена сообщениями', items: 'Kafka, Google Cloud Pub/Sub, WebSockets, Delivery Semantics, Consumer Groups, Partitioning, Dead-Letter Queues' },
    { label: 'Observability и мониторинг', items: 'Prometheus, Grafana, VictoriaMetrics, Datadog, OpenTelemetry, Jaeger, Loki, Graylog, Kibana, Sentry' },
    { label: 'Надёжность и SRE', items: 'SLO, SLA, Alerting, Incident Management, Postmortems, On-call, Disaster Recovery, Capacity Planning, Load Testing, Fault Tolerance Testing, Zero-Downtime Deployments' },
    { label: 'Методологии и принципы проектирования', items: 'Software Architecture, Domain-Driven Design (DDD), Clean Architecture, CQRS, Outbox Pattern, Idempotency, Rate Limiting, Event-Driven Architecture, Microservices, Scalability, High Availability, Distributed Systems, Retries & Backoff, Circuit Breakers, Backpressure, Deduplication' },
    { label: 'Практики разработки', items: 'Test-Driven Development (TDD)' },
    { label: 'Лидерство и взаимодействие', items: 'Technical Leadership, Mentoring, System Design, Code Review, Hiring, Technical Interviewing, Stakeholder Management, Agile, RFCs, ADRs, Technical Planning, Cross-team Collaboration' },
    { label: 'AI-разработка', items: 'Cursor, Claude Code, Codex, GitHub Spec Kit, Claude Design, OpenCode, Model Context Protocol (MCP), Claude Skills, AI Harnesses' },
    { label: 'CI/CD инструменты', items: 'GitLab CI/CD, Jenkins' },
    { label: 'Управление проектами', items: 'Jira' },
    { label: 'Моделирование и документация', items: 'UML, BPMN, C4, Mermaid' },
    { label: 'Облако и прочее', items: 'Google Cloud Platform, Figma' },
  ],
  awards: [
    { title: 'Sales Growth Excellence Award', date: 'Сен 2024', org: 'Kuper', text: 'Рост объёма B2B-продаж на 427% за шесть месяцев благодаря масштабируемой платформе оптовых заказов на Redis и S3.' },
    { title: 'Code Quality Champion Award', date: 'Окт 2023', org: 'ELMA365', text: 'Достиг 97% покрытия тестами благодаря строгому Test-Driven Development (TDD), минимизировав runtime-ошибки и повысив стабильность системы.' },
    { title: 'Operational Efficiency Excellence Award', date: 'Сен 2023', org: 'ELMA365', text: 'Сократил время генерации документов на 25.5%, значительно повысив операционную эффективность за счёт оптимизации backend на Golang и микросервисах.' },
  ],
  brand: {
    text: 'Активно веду технический блог: фиксирую инсайты, исследую новые технологии и помогаю сообществу разработчиков.',
    links: [
      { label: 'Website', href: 'https://rykhlov.tech/' },
      { label: 'dev.to', href: 'https://dev.to/nikita_rykhlov' },
      { label: 'Medium', href: 'https://medium.com/@nikita_rykhlov' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikita-rykhlov/' },
      { label: 'Telegram', href: 'https://t.me/nikitaRykhlovBlog' },
      { label: 'X', href: 'https://x.com/NikitaRykhlov' },
    ],
  },
};

// --------------------------------------------------------------------- styles
const css = `
  *{box-sizing:border-box;margin:0;padding:0}
  @page{size:A4;margin:13mm 14mm 14mm}
  html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
  body{font-family:"Helvetica Neue",Arial,"Segoe UI",Roboto,sans-serif;color:#1E293B;
    font-size:10pt;line-height:1.42;font-feature-settings:"kern" 1;
    font-variant-ligatures:none}
  a{color:#0F766E;text-decoration:none}
  strong{color:#0F172A;font-weight:700}
  .header{border-bottom:2px solid #0D9488;padding-bottom:10px;margin-bottom:14px}
  .name{font-size:23pt;font-weight:800;letter-spacing:-.4px;color:#0F172A;line-height:1.05}
  .role{font-size:11pt;font-weight:600;color:#0D9488;margin-top:3px}
  .domains{margin-top:7px;font-size:8.5pt;line-height:1.5;color:#0F766E}
  .contacts{margin-top:8px;font-size:8.6pt;color:#475569;display:flex;flex-wrap:wrap;gap:4px 0}
  .contacts span{white-space:nowrap}
  /* Keep the email in one uniformly spaced text run, including its underscore. */
  .contact-email{display:inline-block;white-space:nowrap;font-family:Arial,sans-serif;
    font-kerning:none;font-feature-settings:"kern" 0;font-variant-ligatures:none}
  .contacts .sep{margin:0 8px;color:#CBD5E1}
  section{margin-top:13px}
  h2{font-size:9.2pt;font-weight:800;text-transform:uppercase;letter-spacing:1.4px;color:#0D9488;
    border-bottom:1px solid #E2E8F0;padding-bottom:3px;margin-bottom:7px;break-after:avoid}
  p{margin-bottom:5px}
  .about p:last-child{margin-bottom:0}
  .chips{font-size:9pt;color:#0F766E;font-weight:600;line-height:1.5}
  /* Allow long jobs to flow across pages; keep only headings and individual bullets together. */
  .job{margin-bottom:11px}
  .job__heading{break-inside:avoid;break-after:avoid}
  .job + .job{padding-top:10px;border-top:1px solid #F1F5F9}
  .job__top{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .job__co{font-size:11.5pt;font-weight:800;color:#0F766E}
  .job__co a{color:inherit}
  .job__unit{font-weight:600;color:#0D9488;font-size:9.2pt;margin-top:1px}
  .job__period{font-size:8.8pt;color:#475569;white-space:nowrap;font-weight:600}
  .job__role{font-size:9.7pt;font-weight:600;color:#334155;margin-top:1px}
  .job__meta{font-size:8.6pt;color:#64748B;margin-top:1px}
  .block{margin-top:6px}
  .block__label{font-size:8.8pt;font-weight:700;color:#475569;margin-bottom:3px;break-after:avoid}
  ul{list-style-type:"\\2022  ";padding-left:11px}
  li{margin-bottom:2.5px;padding-left:2px;break-inside:avoid}
  li::marker{color:#14B8A6;font-size:.62em}
  .project{margin-top:12px}
  .project__title{font-size:10pt;margin:0 0 5px;break-after:avoid}
  .stack{margin-top:6px;font-size:8.6pt;color:#64748B;font-style:italic;line-height:1.4}
  .edu__row,.cert,.award{break-inside:avoid;margin-bottom:8px}
  .row__top{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
  .row__title{font-weight:700;color:#0F172A;font-size:10pt}
  .row__date{font-size:8.8pt;color:#475569;white-space:nowrap;font-weight:600}
  .row__sub{font-size:9pt;color:#475569;margin-top:1px}
  .row__text{font-size:9pt;margin-top:3px}
  .row__tags{font-size:8.3pt;color:#64748B;font-style:italic;margin-top:2px}
  .skills__grid{display:block}
  .skill__row{font-size:9pt;break-inside:avoid;margin-bottom:2px}
  .skill__row b{color:#334155}
  .brand{break-inside:avoid}
  .brand__links{font-size:9pt;margin-top:3px}
  .nb{white-space:nowrap}
`;

// --------------------------------------------------------------------- render
function list(label, items) {
  if (!items || !items.length) return '';
  return `<div class="block"><div class="block__label">${label}</div><ul>${
    items.map((i) => `<li>${inline(i)}</li>`).join('')}</ul></div>`;
}

function render(d) {
  const head = `
    <div class="header">
      <div class="name">${inline(d.name)}</div>
      <div class="role">${inline(d.roleLine)}</div>
      <div class="domains">${inline(d.domains)}</div>
      <div class="contacts">
        <span><a href="${d.website.href}">${d.website.label}</a></span><span class="sep">·</span>
        <span><a href="${d.phone.href}">${d.phone.label}</a></span><span class="sep">·</span>
        <span><a class="contact-email" href="mailto:${d.email}">${d.email}</a></span><span class="sep">·</span>
        <span><a href="${d.linkedin.href}">${d.linkedin.label}</a></span><span class="sep">·</span>
        <span><a href="${d.github.href}">${d.github.label}</a></span><span class="sep">·</span>
        <span>${d.timezone}</span>
      </div>
    </div>`;

  const about = `<section class="about"><h2>${d.L.about}</h2>${
    d.about.map((p) => `<p>${inline(p)}</p>`).join('')}</section>`;

  // Comma-separated, not visual chips: a flex row of pills leaves no delimiter
  // in the PDF text layer, so ATS keyword extraction glues the terms together.
  const top = `<section><h2>${d.L.topSkills}</h2><div class="chips">${
    d.topSkills.map((s) => inline(s)).join(', ')}</div></section>`;

  const exp = `<section><h2>${d.L.experience}</h2>${d.experience.map((j) => `
    <div class="job">
      <div class="job__heading">
      <div class="job__top">
        <div class="job__co">${j.href ? `<a href="${j.href}">${inline(j.company)}</a>` : inline(j.company)}</div>
        <div class="job__period">${inline(j.period)}</div>
      </div>
      ${j.unit ? `<div class="job__unit">${inline(j.unit)}</div>` : ''}
      <div class="job__role">${inline(j.role)}</div>
      <div class="job__meta">${inline(j.location)}${j.team ? ` · ${d.L.team}: ${inline(j.team)}` : ''}</div>
      </div>
      ${j.summary ? `<p>${inline(j.summary)}</p>` : ''}
      ${(j.projects || []).map((project) => `<div class="project">
        <h3 class="project__title">${inline(project.title)}</h3>
        <ul>${project.details.map((detail) => `<li>${inline(detail)}</li>`).join('')}</ul>
        <div class="stack"><b>${d.L.stack}:</b> ${project.skills.map(inline).join(', ')}</div>
      </div>`).join('')}
      ${list(d.L.achievements, j.achievements)}
      ${list(d.L.responsibilities, [...j.responsibilities, ...j.contributions])}
      ${j.stack ? `<div class="stack"><b>${d.L.stack}:</b> ${inline(j.stack)}</div>` : ''}
    </div>`).join('')}</section>`;

  const edu = `<section><h2>${d.L.education}</h2>
    <div class="edu__row">
      <div class="row__top"><span class="row__title">${inline(d.education.degree)}</span>
        <span class="row__date">${inline(d.education.period)}</span></div>
      <div class="row__sub">${inline(d.education.school)} · ${inline(d.education.location)}</div>
    </div></section>`;

  const certs = `<section><h2>${d.L.certs}</h2>${d.certs.map((c) => `
    <div class="cert">
      <div class="row__top"><span class="row__title"><a href="${c.href}">${inline(c.title)}</a></span>
        <span class="row__date">${inline(c.date)}</span></div>
      <div class="row__sub">${inline(c.issuer)}</div>
      <div class="row__tags">${inline(c.tags)}</div>
    </div>`).join('')}</section>`;

  const skills = `<section><h2>${d.L.skills}</h2><div class="skills__grid">${
    d.skills.map((s) => `<div class="skill__row"><b>${inline(s.label)}:</b> ${inline(s.items)}</div>`).join('')}</div></section>`;

  const awards = `<section><h2>${d.L.awards}</h2>${d.awards.map((a) => `
    <div class="award">
      <div class="row__top"><span class="row__title">${inline(a.title)}</span>
        <span class="row__date">${inline(a.date)} · ${inline(a.org)}</span></div>
      <div class="row__text">${inline(a.text)}</div>
    </div>`).join('')}</section>`;

  const brand = `<section class="brand"><h2>${d.L.brand}</h2><p>${inline(d.brand.text)}</p>
    <div class="brand__links">${d.brand.links.map((l) => `<a href="${l.href}">${inline(l.label)}</a>`).join(' · ')}</div></section>`;

  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${inline(d.name)} — CV</title>
    <style>${css}</style></head><body>
    ${head}${about}${top}${exp}${edu}${certs}${skills}${awards}${brand}
    </body></html>`;
}

// ----------------------------------------------------------------------- main
const chrome = findChrome();
mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'cv-'));

const targets = [
  { data: en, html: 'cv-en.html', pdf: 'Nikita-Rykhlov-CV-EN.pdf' },
  { data: ru, html: 'cv-ru.html', pdf: 'Nikita-Rykhlov-CV-RU.pdf' },
];

for (const t of targets) {
  const htmlPath = join(work, t.html);
  const pdfPath = join(outDir, t.pdf);
  writeFileSync(htmlPath, render(t.data), 'utf8');
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer',
    `--print-to-pdf=${pdfPath}`, pathToFileURL(htmlPath).href,
  ], { stdio: 'ignore' });
  console.log(`✓ ${t.pdf}`);
}
console.log(`\nCV PDFs written to ${outDir}`);
