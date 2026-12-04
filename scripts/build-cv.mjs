// Generates print-ready CV PDFs (EN + RU) into public/cv/.
//
// Content is the full résumé (richer than the site copy): every job carries
// project groups referencing Key Achievements, Responsibilities and Technical Contributions. A "Key Learnings"
// block was dropped — it added length without keywords an ATS can match.
//
// Plain, single-column layout: black Arial text, full-width dates and contacts,
// literal list markers, visible contact URLs, restrained metric emphasis, no columns or ligatures.
// Text extraction still needs verification; no layout guarantees every ATS parser.
// Rendered from a styled HTML template via the system Chrome in headless mode —
// no Puppeteer/Chromium download. Run with: npm run cv
//
// Source of truth for the copy: ../resume/resume.md and ../resume/resume.ru.md.
// When the résumé changes, update the data below and re-run this script.

import { writeFileSync, readFileSync, copyFileSync, mkdirSync, existsSync, mkdtempSync } from 'node:fs';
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

// Keep compound terms and numeric ranges together without replacing their literal
// hyphens/dashes with special Unicode characters. Only wrap text nodes; never
// touch tag attributes or visible URLs. Long tokens remain wrappable to avoid overflow.
function keepCompoundsTogether(html) {
  return html.split(/(<[^>]*>)/).map((part, index) => index % 2 ? part : part.replace(
    /https?:\/\/[^\s<>]+|[\p{L}\p{N}]+(?:[-–][\p{L}\p{N}]+)+/gu,
    token => token.startsWith('http') || [...token].length > 48
      ? token : `<span class="compound">${token}</span>`,
  )).join('');
}

// Use restrained emphasis for metrics; keep ordinary text and literal characters.
// Escape all source text before interpreting the supported link markup.
function inline(s) {
  return keepCompoundsTogether(String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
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
    "Senior Backend Engineer and Tech Lead with 7+ years of experience, specializing in Go and high-load distributed systems. My experience spans search, recommendations and personalization, e-commerce and B2B, development of low-code workflow automation platforms, as well as infrastructure and platform engineering. I combine hands-on development with technical leadership, from architecture design to operating and evolving services in production. I take an AI-native approach to software development, orchestrating agents through design, implementation and validation while retaining responsibility for technical decisions and the quality of the outcome.",
  ],
  topSkills: ['Go (Golang)', 'PostgreSQL', 'Kafka', 'Redis', 'S3', 'Kubernetes', 'Elasticsearch', 'Software Architecture', 'Scalability', 'Microservices', 'High Availability', 'Distributed Systems'],
  experience: [
    {
      company: 'Tabby', href: 'https://www.linkedin.com/company/tabbypay/', unit: 'Marketplace · Search & Recommendations',
      role: 'Tech Lead / Feature Lead, Senior Backend Developer', period: 'Jul 2025 — Present',
      location: 'Abu Dhabi, UAE — Remote', team: '7 people',
      achievements: [
        "Built a universal blender combining organic and advertising items/merchants into a ranked feed, with template-based source mixing, cross-window deduplication and caching for faster responses. Increased advertising coverage across product screens from **24.3%** to **88.1%**.",
        "Accelerated catalog update delivery to users from **13–16** hours to **2** hours (a reduction of approximately **87%**) by decoupling pipeline stages and building a dedicated delivery orchestrator.",
        "Raised successful delivery-process runs from **73.12%** to **95.6%** by adding dynamic validation rules and dry-run validation.",
        "Built a process- and system-state monitoring tool, cutting incident detection time from **30–60** minutes to **1–15** minutes.",
        "Partnered with the ML team to implement dynamic, contract-based loading of product, user and merchant embeddings, plus loading and indexing of multiple CTR-model versions from GCS. Enabled comparison and switching within experiments without code releases, reducing new ML-experiment setup time by **~71%**.",
        "Implemented incremental user-embedding refresh instead of full reindexing, lowering embedding update cost by **~63%**.",
        "Country-based filtering per shard reduced average search latency by **~38%** and documents scanned per query by **~55%**, while maintaining **99.95%** Elasticsearch cluster availability throughout the migration.",
      ],
      responsibilities: [
        "Acted as Feature/Tech Lead across initiatives, owning solution architecture, delivery and hands-on development. For the catalog pipeline redesign, managed a project team of two other backend engineers and QA, agreed on timelines, managed scope and coordinated implementation.",
        "Designed and developed search and recommendation engines, including improvements to merchant suggestions and result limiting.",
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
        "Extracted B2B logic from a Ruby/Rails monolith into Golang microservices with PostgreSQL and Kafka, applying Event Storming and Domain-Driven Design (DDD). Reduced deployment times by **34.5%** and bug rates by **20.4%** by decoupling B2C/B2B workflows and improving modularity.",
        "Delivered an admin workflow for creating wholesale orders on behalf of B2B customers, using Redis caching and S3 storage, contributing to **427%** B2B sales growth within six months.",
        "Built a loyalty program with tiered rewards, personalized offers and gRPC inter-service communication, improving client retention by **21.8%**.",
        "Maintained **99.9%** uptime through Kubernetes container orchestration, fault tolerance and proactive monitoring.",
      ],
      responsibilities: [
        "Acted as feature lead for assisted B2B ordering: gathered requirements and developed a workflow with custom wholesale prices and mandatory supervisor approval through the Jira API, replacing managers logging into customer accounts.",
        "Conducted technical interviews, onboarded 5 specialists and supported SLAs through on-call rotations.",
      ],
      contributions: [
        "Implemented event-driven communication using Kafka.",
        "Applied Test-Driven Development (TDD) to maintain code quality.",
        "Managed GitLab CI/CD pipelines and tracked tasks in Jira.",
      ],
      stack: 'Microservices, PostgreSQL, Kubernetes, S3, Redis, Kafka, Scalability, Software Architecture, REST API, gRPC, DDD, Golang, High Availability, Distributed Systems, Observability, Grafana, VictoriaMetrics, Kibana, Jaeger, Sentry, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'ELMA365', href: 'https://www.linkedin.com/company/elmabpm/', unit: 'Workflow Automation · Low-code Platform',
      role: 'Senior Full Stack Developer', period: 'Nov 2022 — Dec 2023',
      location: 'Tbilisi, Georgia — Remote', team: '6 people',
      achievements: [
        "Identified backend bottlenecks and optimized document generation, reducing processing time by **25.5%** and improving operational efficiency.",
        "Achieved **97%** test coverage using TDD with unit, integration and end-to-end tests, reducing runtime errors, improving stability and maintainability, and limiting technical debt.",
        "Delivered responsive Angular interfaces integrated with the backend: a low-code process-editor block for document generation and a client component for retrieving and viewing results, improving document-workflow usability.",
      ],
      responsibilities: [
        "Developed a low-code business process automation platform across Golang backend and Angular frontend using microservices; document generation and templating were one of the projects.",
        "Implemented backend document-templating functionality for plaintext, DOCX and XLSX. Helped select the template syntax using user feedback and the architecture separating Go parameter handling from C# document generation for Microsoft ecosystem integration.",
        "Mentored junior developers, conducted code reviews and shared engineering practices.",
      ],
      contributions: [
        "Used Kubernetes for container orchestration, fault tolerance, high availability and scaling as workloads grew.",
        "Integrated Redis caching and S3 storage to improve application performance.",
        "Used GitLab CI/CD to streamline development and deployment.",
      ],
      stack: 'Golang, MongoDB, Kubernetes, Angular, Distributed Systems, High Availability, Scalability, Microservices, REST API, S3, Redis, Observability, Grafana, Prometheus, Loki, Jaeger, TDD, GitLab',
    },
    {
      company: 'Rainbowsoft', href: 'https://www.linkedin.com/company/%D0%BD%D0%BF%D0%BE-rbs-rainbowsoft-/', unit: 'Research & Development',
      role: 'Middle Full Stack Developer', period: 'Oct 2020 — Nov 2022',
      location: 'Tbilisi, Georgia — Remote', team: '8 people',
      achievements: [
        "Designed and built a microcomponent-management SDK from scratch using Golang and gRPC for robotics integration, with cgo for hardware interaction.",
        "Built a remote-control system from scratch: Golang backend, React.js client interface and WebSockets for real-time device control, improving device management and usability.",
        "Used Docker to simplify deployment and scaling of the remote-control system and reduce maintenance complexity.",
        "Contributed database design and application logic in PHP and MySQL to the [SPECTR Traffic Rules](https://spectr-pdd.ru/) system, improving usability for traffic-rules education.",
        "Tested operating-system options and configured software for the [RepkaPi](https://repka-pi.ru/) single-board computer, refining its software configuration.",
      ],
      responsibilities: [
      ],
      contributions: [
        "Used Jenkins for CI/CD pipelines.",
        "Modeled architecture with UML and BPMN to support clarity and team alignment.",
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
    { label: 'Backend Runtime & Interoperability', items: 'Node.js, cgo' },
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
    { label: 'Design Methodologies & Principles', items: 'Software Architecture, Domain-Driven Design (DDD), Event Storming, Clean Architecture, CQRS, Outbox Pattern, Idempotency, Rate Limiting, Event-Driven Architecture, Microservices, Scalability, High Availability, Distributed Systems, Retries & Backoff, Circuit Breakers, Backpressure, Deduplication' },
    { label: 'Development Practices', items: 'Test-Driven Development (TDD)' },
    { label: 'Leadership & Collaboration', items: 'Technical Leadership, Mentoring, System Design, Code Review, Hiring, Technical Interviewing, Stakeholder Management, Agile, RFCs, ADRs, Technical Planning, Cross-team Collaboration' },
    { label: 'AI-Assisted Development', items: 'Cursor, Claude Code, Codex, GitHub Spec Kit, Claude Design, OpenCode, Model Context Protocol (MCP), Claude Skills, AI Harnesses' },
    { label: 'CI/CD Tools', items: 'GitLab CI/CD, Jenkins' },
    { label: 'Project Management', items: 'Jira' },
    { label: 'Modeling & Documentation', items: 'UML, BPMN, C4, Mermaid' },
    { label: 'Cloud & Other', items: 'Google Cloud Platform, BigQuery, Figma' },
  ],
  awards: [
    { title: 'Sales Growth Excellence Award', date: 'Sep 2024', org: 'Kuper', text: 'Contributed to 427% B2B sales growth within six months by delivering an admin workflow for assisted wholesale ordering, using Redis and S3.' },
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
    "Senior Backend Engineer и Tech Lead с опытом более 7 лет, специализирующийся на Go и высоконагруженных распределённых системах. Опыт охватывает поиск, рекомендации и персонализацию, электронную коммерцию и B2B, разработку low-code платформ автоматизации бизнес-процессов, а также инфраструктуру и платформенную инженерию. Совмещаю непосредственную разработку с техническим лидерством — от проектирования архитектуры до эксплуатации и развития сервисов в production. Применяю AI-native подход к разработке: организую работу агентов на этапах проектирования, реализации и проверки, сохраняя ответственность за технические решения и качество результата.",
  ],
  topSkills: ['Go (Golang)', 'PostgreSQL', 'Kafka', 'Redis', 'S3', 'Kubernetes', 'Elasticsearch', 'Software Architecture', 'Scalability', 'Microservices', 'High Availability', 'Distributed Systems'],
  experience: [
    {
      company: 'Tabby', href: 'https://www.linkedin.com/company/tabbypay/', unit: 'Marketplace · Поиск и рекомендации',
      role: 'Tech Lead / Feature Lead, Senior Backend Developer', period: 'Июл 2025 — наст. время',
      location: 'Абу-Даби, ОАЭ — Удалённо', team: '7 человек',
      achievements: [
        "Разработал универсальный блендер товаров и мерчантов из органических и рекламных источников в единую ранжированную выдачу: шаблонное смешивание, устранение повторов между окнами выдачи и кэширование для быстрого ответа. Повысил покрытие рекламой экранов продукта с **24.3%** до **88.1%**.",
        "Ускорил доставку обновлений каталога пользователям с **13–16** часов до **2** часов (на **~87%**), разделив этапы пайплайна и разработав отдельный оркестратор доставки.",
        "Увеличил долю успешных запусков процесса доставки с **73.12%** до **95.6%**, добавив динамические правила валидации и dry-run проверки.",
        "Разработал инструмент мониторинга состояния процессов и системы, сократив время обнаружения инцидентов с **30–60** минут до **1–15** минут.",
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
        "Выделил B2B-логику из Ruby/Rails-монолита в микросервисы на Golang с PostgreSQL и Kafka, применяя Event Storming и Domain-Driven Design (DDD). Сократил время деплоя на **34.5%** и количество ошибок на **20.4%**, разделив B2C/B2B-сценарии и улучшив модульность.",
        "Разработал процесс создания оптовых заказов за B2B-клиентов через админку с кэшированием в Redis и хранением данных в S3, внеся вклад в рост B2B-продаж на **427%** за шесть месяцев.",
        "Разработал программу лояльности с уровнями вознаграждений, персонализированными предложениями и gRPC-взаимодействием сервисов, повысив удержание клиентов на **21.8%**.",
        "Поддерживал **99.9%** аптайма за счёт оркестрации контейнеров в Kubernetes, обеспечения отказоустойчивости и проактивного мониторинга.",
      ],
      responsibilities: [
        "Выступал feature lead процесса B2B-заказов за клиента: собрал требования и разработал решение с индивидуальными оптовыми ценами и обязательным согласованием руководителем через Jira API вместо входа менеджеров в клиентские аккаунты.",
        "Проводил технические интервью, участвовал в онбординге 5 специалистов и обеспечивал SLA через on-call дежурства.",
      ],
      contributions: [
        "Реализовал событийное взаимодействие с использованием Kafka.",
        "Применял Test-Driven Development (TDD) для поддержания качества кода.",
        "Управлял GitLab CI/CD пайплайнами и вёл задачи в Jira.",
      ],
      stack: 'Microservices, PostgreSQL, Kubernetes, S3, Redis, Kafka, Scalability, Software Architecture, REST API, gRPC, DDD, Golang, High Availability, Distributed Systems, Observability, Grafana, VictoriaMetrics, Kibana, Jaeger, Sentry, OpenTelemetry, TDD, GitLab, Jira',
    },
    {
      company: 'ELMA365', href: 'https://www.linkedin.com/company/elmabpm/', unit: 'Автоматизация бизнес-процессов · Low-code-платформа',
      role: 'Senior Full Stack Developer', period: 'Ноя 2022 — Дек 2023',
      location: 'Тбилиси, Грузия — Удалённо', team: '6 человек',
      achievements: [
        "Выявил узкие места backend и оптимизировал генерацию документов, сократив время обработки на **25.5%** и повысив операционную эффективность.",
        "Достиг **97%** покрытия тестами, применяя TDD с unit-, интеграционными и end-to-end тестами: снизил количество runtime-ошибок, повысил стабильность и сопровождаемость, ограничил рост технического долга.",
        "Разработал отзывчивые Angular-интерфейсы с backend-интеграцией: блок low-code редактора для генерации документов и клиентский компонент получения и просмотра результатов, улучшив удобство автоматизации документооборота.",
      ],
      responsibilities: [
        "Разрабатывал low-code-платформу автоматизации бизнес-процессов: backend на Golang и frontend на Angular в микросервисной архитектуре. Генерация и шаблонизация документов были одним из проектов.",
        "Реализовал backend-функциональность шаблонизации документов для plaintext, DOCX и XLSX. Участвовал в выборе синтаксиса по обратной связи пользователей и архитектуры с обработкой параметров на Go и генерацией документов на C# для интеграции с экосистемой Microsoft.",
        "Менторил junior-разработчиков, проводил code review и распространял инженерные практики.",
      ],
      contributions: [
        "Использовал Kubernetes для оркестрации контейнеров, отказоустойчивости, высокой доступности и масштабирования при росте нагрузки.",
        "Интегрировал кэширование Redis и хранилище S3 для повышения производительности приложения.",
        "Использовал GitLab CI/CD для упрощения разработки и развёртывания.",
      ],
      stack: 'Golang, MongoDB, Kubernetes, Angular, Distributed Systems, High Availability, Scalability, Microservices, REST API, S3, Redis, Observability, Grafana, Prometheus, Loki, Jaeger, TDD, GitLab',
    },
    {
      company: 'Rainbowsoft', href: 'https://www.linkedin.com/company/%D0%BD%D0%BF%D0%BE-rbs-rainbowsoft-/', unit: 'Research & Development',
      role: 'Middle Full Stack Developer', period: 'Окт 2020 — Ноя 2022',
      location: 'Тбилиси, Грузия — Удалённо', team: '8 человек',
      achievements: [
        "Спроектировал и разработал с нуля SDK управления микрокомпонентами на Golang и gRPC для робототехнических проектов, используя cgo для взаимодействия с аппаратной частью.",
        "Разработал с нуля систему удалённого управления: backend на Golang, клиентский интерфейс на React.js и WebSockets для управления устройствами в реальном времени, повысив эффективность и удобство работы.",
        "Использовал Docker для упрощения развёртывания и масштабирования системы удалённого управления и снижения сложности сопровождения.",
        "Участвовал в разработке системы [SPECTR ПДД](https://spectr-pdd.ru/): проектировал БД и прикладную логику на PHP и MySQL, улучшая удобство обучения правилам дорожного движения.",
        "Тестировал варианты операционных систем и настраивал ПО для одноплатного компьютера [RepkaPi](https://repka-pi.ru/), улучшая его настройку.",
      ],
      responsibilities: [
      ],
      contributions: [
        "Использовал Jenkins для CI/CD пайплайнов.",
        "Моделировал архитектуру с помощью UML и BPMN для ясности и согласованности работы команды.",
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
    { label: 'Среда выполнения и интеграция backend', items: 'Node.js, cgo' },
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
    { label: 'Методологии и принципы проектирования', items: 'Software Architecture, Domain-Driven Design (DDD), Event Storming, Clean Architecture, CQRS, Outbox Pattern, Idempotency, Rate Limiting, Event-Driven Architecture, Microservices, Scalability, High Availability, Distributed Systems, Retries & Backoff, Circuit Breakers, Backpressure, Deduplication' },
    { label: 'Практики разработки', items: 'Test-Driven Development (TDD)' },
    { label: 'Лидерство и взаимодействие', items: 'Technical Leadership, Mentoring, System Design, Code Review, Hiring, Technical Interviewing, Stakeholder Management, Agile, RFCs, ADRs, Technical Planning, Cross-team Collaboration' },
    { label: 'AI-разработка', items: 'Cursor, Claude Code, Codex, GitHub Spec Kit, Claude Design, OpenCode, Model Context Protocol (MCP), Claude Skills, AI Harnesses' },
    { label: 'CI/CD инструменты', items: 'GitLab CI/CD, Jenkins' },
    { label: 'Управление проектами', items: 'Jira' },
    { label: 'Моделирование и документация', items: 'UML, BPMN, C4, Mermaid' },
    { label: 'Облако и прочее', items: 'Google Cloud Platform, BigQuery, Figma' },
  ],
  awards: [
    { title: 'Sales Growth Excellence Award', date: 'Сен 2024', org: 'Kuper', text: 'Вклад в рост B2B-продаж на 427% за шесть месяцев: процесс оптовых заказов за клиента через админку с Redis и S3.' },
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

// Presentation-only grouping: every experience bullet must be used exactly once.
const experienceGroups = {
  "Tabby": [
    ["Catalog pipeline", "Каталожный пайплайн", ["r0", "c0", "a1", "a2"]],
    ["Search, recommendations & blending", "Поиск, рекомендации и смешивание выдачи", ["r1", "a0", "c2", "c3"]],
    ["Elasticsearch geo-sharding", "Geo-sharding Elasticsearch", ["r2", "a6"]],
    ["ML experiments & data delivery", "ML-эксперименты и доставка данных", ["a4", "a5", "c5"]],
    ["Configuration platform", "Платформа управления конфигурациями", ["c1"]],
    ["Reliability & team development", "Надёжность и развитие команды", ["a3", "c4", "r3"]],
    ["AI-native development", "AI-native разработка", ["c6"]],
  ],
  "Kuper": [
    ["Assisted B2B ordering", "B2B-заказы за клиента", ["r0", "a1"]],
    ["Monolith decomposition", "Декомпозиция монолита", ["a0", "c0"]],
    ["Loyalty program", "Программа лояльности", ["a2"]],
    ["Reliability, delivery & team", "Надёжность, разработка и команда", ["a3", "r1", "c1", "c2"]],
  ],
  "ELMA365": [
    ["Low-code platform", "Low-code-платформа", ["r0"]],
    ["Document generation", "Генерация документов", ["r1", "a2", "a0"]],
    ["Quality & mentoring", "Качество и менторство", ["a1", "r2"]],
    ["Infrastructure & delivery", "Инфраструктура и доставка", ["c0", "c1", "c2"]],
  ],
  "Rainbowsoft": [
    ["Robotics SDK", "SDK для робототехники", ["a0"]],
    ["Remote device control", "Удалённое управление устройствами", ["a1", "a2"]],
    ["SPECTR & RepkaPi", "SPECTR и RepkaPi", ["a3", "a4"]],
    ["Engineering practices", "Инженерные практики", ["c0", "c1"]],
  ],
};
const skillGroups = [
  ["Areas of Expertise", "Области экспертизы", [0]],
  ["Languages", "Языки", [1]],
  ["Programming & Web", "Языки программирования и веб", [2, 3, 4]],
  ["Databases & Data Engineering", "Хранилища и проектирование БД", [5, 7]],
  ["Search & Data Pipelines", "Поиск и пайплайны данных", [6, 9]],
  ["Performance & Testing", "Производительность и тестирование", [8, 17]],
  ["APIs & Messaging", "API и обмен сообщениями", [12, 13]],
  ["Infrastructure & Delivery", "Инфраструктура и доставка", [11, 20, 10]],
  ["Observability & Reliability", "Наблюдаемость и надёжность", [14, 15]],
  ["Architecture", "Архитектура", [16]],
  ["Leadership, Planning & Documentation", "Лидерство, планирование и документация", [18, 21, 22]],
  ["AI-Assisted Development", "AI-разработка", [19]],
  ["Cloud & Design Tools", "Облако и инструменты дизайна", [23]],
];

function groupedExperience(job, lang) {
  const layout = experienceGroups[job.company];
  if (!layout) return null;
  const fields = { a: job.achievements, r: job.responsibilities, c: job.contributions };
  const used = new Set();
  const groups = layout.map(([enTitle, ruTitle, refs]) => ({
    title: lang === 'ru' ? ruTitle : enTitle,
    items: refs.map(ref => {
      const item = fields[ref[0]]?.[Number(ref.slice(1))];
      if (!item || used.has(ref)) throw new Error(`Invalid/duplicate experience reference: ${job.company} ${ref}`);
      used.add(ref);
      return item;
    }),
  }));
  if (used.size !== Object.values(fields).flat().length) throw new Error(`Ungrouped experience: ${job.company}`);
  return groups;
}

function groupedSkills(data) {
  const used = skillGroups.flatMap(([, , indexes]) => indexes);
  if (new Set(used).size !== data.skills.length || used.length !== data.skills.length) {
    throw new Error('Skills grouping must cover every source category exactly once');
  }
  return skillGroups.map(([enLabel, ruLabel, indexes]) => ({
    label: data.lang === 'ru' ? ruLabel : enLabel,
    items: indexes.length === 1 ? data.skills[indexes[0]].items
      : [...new Set(indexes.flatMap(i => data.skills[i].items.split(', ')))].join(', '),
  }));
}

// --------------------------------------------------------------------- styles
const css = `
  *{box-sizing:border-box}
  @page{size:A4;margin:15mm}
  body{margin:0;font-family:Arial,sans-serif;font-size:10.5pt;line-height:1.3;
    color:#000;font-kerning:none;font-variant-ligatures:none;
    font-feature-settings:"kern" 0,"liga" 0,"clig" 0;
    letter-spacing:normal;word-spacing:normal;hyphens:none;text-align:left}
  a{color:inherit;text-decoration:none}
  h1{font-size:22pt;margin:0 0 5pt}
  h2{font-size:14pt;margin:15pt 0 7pt;break-after:avoid}
  h3{font-size:10.5pt;margin:9pt 0 4pt;break-after:avoid}
  p{margin:0 0 4pt;orphans:3;widows:3}
  .role{font-weight:bold;margin-bottom:4pt}
  .domains{margin-bottom:4pt;color:#333}
  .contacts{margin:6pt 0;font-size:10pt;color:#333}
  .contacts p{margin:0;line-height:1.15}
  /* Keep the email at the previously verified 10.5pt size, independent of the
     smaller contact metadata. PDFKit split the underscore at 10pt. */
  .contacts .contact-email{white-space:nowrap;font-size:10.5pt;color:#000;
    font-weight:normal;font-style:normal;line-height:1.15}
  .job{margin-bottom:16pt}
  .job__heading{break-inside:avoid;break-after:avoid}
  .job__co{font-weight:bold;font-size:13.5pt;line-height:1.15;margin:0 0 4pt}
  .job__role{font-style:italic;margin:0 0 3pt}
  .job__period,.job__unit,.job__meta{font-size:10pt;color:#444;margin:0 0 2pt}
  .block{margin:9pt 0 0 8pt}
  .block--compact{break-inside:avoid}
  .block__label{font-size:10.5pt;font-weight:bold;margin:0 0 4pt;break-after:avoid}
  ul{list-style:none;padding:0;margin:0}
  li{margin:0 0 4pt;padding-left:8pt;text-indent:-8pt;break-inside:avoid;orphans:3;widows:3}
  /* A continuation should contain at least two bullets, not a single orphan. */
  li:nth-last-child(2){break-after:avoid}
  .stack{font-size:10pt;line-height:1.3;color:#444;margin:8pt 0 0 8pt;break-inside:avoid;break-before:avoid}
  .project{margin:9pt 0 0 8pt}
  .project .stack{margin-left:0}
  .edu__row,.cert,.award{break-inside:avoid;margin-bottom:6pt}
  .row__title,.row__date{display:block}
  .row__title{font-weight:bold}
  .row__sub,.row__text,.row__tags{margin-top:3pt}
  .row__date,.row__sub,.row__tags{font-size:10pt;color:#444}
  .skill__row{margin-bottom:4pt;break-inside:avoid}
  /* Keep the heading with its paragraph, but allow links to continue on the next
     page instead of moving the whole section and leaving a large empty area. */
  .brand{break-inside:auto}
  .brand p{break-inside:avoid}
  .compound{white-space:nowrap}
  .brand__links p{margin:0 0 1pt;line-height:1.2}
  .brand__links p:nth-last-child(2){break-after:avoid}
`;

// --------------------------------------------------------------------- render
function list(label, items) {
  if (!items || !items.length) return '';
  // Keep short project groups together; let long groups flow to avoid large gaps.
  const compact = items.length <= 3 && items.join(' ').length <= 900;
  return `<div class="block${compact ? ' block--compact' : ''}"><div class="block__label">${label}</div><ul>${
    items.map((i) => `<li>- ${inline(i)}</li>`).join('')}</ul></div>`;
}

function render(d) {
  const head = `
    <div class="header">
      <h1>${inline(d.name)}</h1>
      <div class="role">${inline(d.roleLine.replaceAll(' · ', '; '))}</div>
      <div class="domains">${inline(d.domains.replaceAll(' · ', '; '))}</div>
      <div class="contacts">
        <p>${d.lang === 'ru' ? 'Сайт' : 'Website'}: <a href="${d.website.href}">${inline(d.website.href)}</a></p>
        <p>${d.lang === 'ru' ? 'Телефон' : 'Phone'}: ${inline(d.phone.label)}</p>
        <p class="contact-email">Email: ${inline(d.email)}</p>
        <p>LinkedIn: <a href="${d.linkedin.href}">${inline(d.linkedin.href)}</a></p>
        <p>GitHub: <a href="${d.github.href}">${inline(d.github.href)}</a></p>
        <p>${d.lang === 'ru' ? 'Часовой пояс' : 'Time zone'}: ${inline(d.timezone)}</p>
      </div>
    </div>`;

  const about = `<section class="about"><h2>${d.lang === 'en' ? 'Professional Summary' : d.L.about}</h2>${
    d.about.map((p) => `<p>${inline(p)}</p>`).join('')}</section>`;

  // Comma-separated, not visual chips: a flex row of pills leaves no delimiter
  // in the PDF text layer, so ATS keyword extraction glues the terms together.
  const top = `<section><h2>${d.L.topSkills}</h2><div class="chips">${
    d.topSkills.map((s) => inline(s)).join(', ')}</div></section>`;

  const exp = `<section><h2>${d.lang === 'en' ? 'Work Experience' : d.L.experience}</h2>${d.experience.map((j) => `
    <div class="job">
      <div class="job__heading">
      <h3 class="job__co">${d.lang === 'ru' ? 'Компания' : 'Company'}: ${j.href ? `<a href="${j.href}">${inline(j.company)}</a>` : inline(j.company)}</h3>
      <div class="job__role">${inline(j.role)}</div>
      <div class="job__period">${inline(j.period.replaceAll(' — ', ' - '))}</div>
      ${j.unit ? `<div class="job__unit">${inline(j.unit.replaceAll(' · ', '; '))}</div>` : ''}
      <div class="job__meta">${inline(j.location.replaceAll(' — ', '; ').replaceAll(' · ', '; '))}${j.team ? `; ${d.L.team}: ${inline(j.team)}` : ''}</div>
      </div>
      ${j.summary ? `<p>${inline(j.summary)}</p>` : ''}
      ${(j.projects || []).map((project) => `<div class="project">
        <h3 class="project__title">${inline(project.title)}</h3>
        <ul>${project.details.map((detail) => `<li>- ${inline(detail)}</li>`).join('')}</ul>
        <div class="stack">${d.L.stack}: ${project.skills.map(inline).join(', ')}</div>
      </div>`).join('')}
      ${groupedExperience(j, d.lang)?.map(group => list(group.title, group.items)).join('')
        ?? (list(d.L.achievements, j.achievements) + list(d.L.responsibilities, [...j.responsibilities, ...j.contributions]))}
      ${j.stack ? `<p class="stack">${d.L.stack}: ${inline(j.stack.replace(/[.\s]+$/, ''))}.</p>` : ''}
    </div>`).join('')}</section>`;

  const edu = `<section><h2>${d.L.education}</h2>
    <div class="edu__row">
      <div class="row__top"><span class="row__title">${inline(d.education.degree)}</span>
        <span class="row__date">${inline(d.education.period.replaceAll(' — ', ' - '))}</span></div>
      <div class="row__sub">${inline(d.education.school)}; ${inline(d.education.location)}</div>
    </div></section>`;

  const certs = `<section><h2>${d.L.certs}</h2>${d.certs.map((c) => `
    <div class="cert">
      <div class="credential"><strong><a href="${c.href}">${inline(c.title)}</a></strong> — ${inline(c.issuer)}; ${inline(c.date)}</div>
      <div class="row__tags">${inline(c.tags)}</div>
    </div>`).join('')}</section>`;

  const skills = `<section><h2>${d.L.skills}</h2><div class="skills__grid">${
    groupedSkills(d).map((s) => `<div class="skill__row"><strong>${inline(s.label)}:</strong> ${inline(s.items)}</div>`).join('')}</div></section>`;

  const awards = `<section><h2>${d.L.awards}</h2>${d.awards.map((a) => `
    <div class="award">
      <div class="credential"><strong>${inline(a.title)}</strong> — ${inline(a.org)}; ${inline(a.date)}</div>
      <div class="row__text">${inline(a.text)}</div>
    </div>`).join('')}</section>`;

  const brand = `<section class="brand"><h2>${d.L.brand}</h2><p>${inline(d.brand.text)}</p>
    <div class="brand__links">${d.brand.links.map((l) => `<p>${inline(l.label)}: <a href="${l.href}">${inline(l.href)}</a></p>`).join('')}</div></section>`;

  return `<!doctype html><html lang="${d.lang}"><head><meta charset="utf-8"><title>${inline(d.name)} — CV</title>
    <style>${css}</style></head><body>
    ${head}${about}${top}${exp}${edu}${certs}${skills}${awards}${brand}
    </body></html>`;
}

// ----------------------------------------------------------------------- main
// Render both languages before invoking Chrome, and only publish after both PDFs
// have been generated. A browser failure must not leave a mixed-language release.
const work = mkdtempSync(join(tmpdir(), 'cv-'));
const targets = [
  { data: en, html: 'cv-en.html', pdf: 'Nikita-Rykhlov-CV-EN.pdf' },
  { data: ru, html: 'cv-ru.html', pdf: 'Nikita-Rykhlov-CV-RU.pdf' },
];
for (const t of targets) writeFileSync(join(work, t.html), render(t.data), 'utf8');
console.log(`HTML previews: ${work}`);

if (!process.argv.includes('--html-only')) {
  const chrome = findChrome();
  try {
    for (const t of targets) {
      const pdfPath = join(work, t.pdf);
      execFileSync(chrome, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--no-pdf-header-footer',
        '--export-tagged-pdf',
        `--print-to-pdf=${pdfPath}`, pathToFileURL(join(work, t.html)).href,
      ], { stdio: 'pipe' });
      const pdf = readFileSync(pdfPath);
      if (pdf.length < 1000 || pdf.subarray(0, 5).toString() !== '%PDF-') {
        throw new Error(`Invalid PDF output: ${t.pdf}`);
      }
    }
  } catch (error) {
    console.error(`PDF generation failed (${error.signal || error.message}). Existing PDFs were not replaced.`);
    process.exitCode = 1;
  }
  if (!process.exitCode) {
    mkdirSync(outDir, { recursive: true });
    for (const t of targets) {
      copyFileSync(join(work, t.pdf), join(outDir, t.pdf));
      console.log(`✓ ${t.pdf}`);
    }
    console.log(`\nCV PDFs written to ${outDir}`);
  }
}
