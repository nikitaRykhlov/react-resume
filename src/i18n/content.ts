// All résumé copy (EN + RU) and shared social links.
// Ported verbatim from the handoff design source (Nikita Rykhlov.dc.html).

export type IconId =
  | 'github' | 'linkedin' | 'telegram' | 'whatsapp' | 'facebook' | 'x'
  | 'devto' | 'medium' | 'mail' | 'copy' | 'check' | 'external'
  | 'sun' | 'moon' | 'arrow' | 'down' | 'clock' | 'download';

export interface Social {
  href: string;
  label: string;
  icon: IconId;
}

export interface Highlight {
  value: string;
  text: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  unit: string;
  team: string;
  highlights: Highlight[];
  summary?: string;
  projects?: { title: string; details: string[]; skills: string[] }[];
  details: string[];
  skills: string[];
}

export interface SkillCategory {
  name: string;
  desc: string;
  chips: string[];
}

export interface Award {
  metric: string;
  title: string;
  org: string;
  text: string;
}

export interface Cert {
  title: string;
  issuer: string;
  date: string;
  href: string;
}

export interface WritingLink {
  label: string;
  href: string;
  icon: IconId;
}

export interface Content {
  ui: {
    about: string; experience: string; skills: string; awards: string;
    education: string; certifications: string; writing: string; contact: string;
    responsibilities: string; team: string; email: string; phone: string; timezone: string;
    downloadCv: string;
  };
  nav: { about: string; experience: string; skills: string; awards: string; contact: string };
  hero: {
    status: string; role: string; first: string; last: string; tagline: string;
    years: string; yearsLabel: string; ctaPrimary: string; ctaSecondary: string;
    location: string; domains: string[]; mainSkills: string[];
  };
  about: { title: string; paras: string[] };
  metrics: { value: string; label: string }[];
  experience: { items: ExperienceItem[] };
  skills: { title: string; items: SkillCategory[] };
  awards: { items: Award[] };
  education: { degree: string; school: string; period: string; skills: string[]; certs: Cert[] };
  writing: { title: string; text: string; links: WritingLink[] };
  contact: { title: string; subtitle: string; email: string; phone: string };
  footer: { left: string; backToTop: string };
}

export type Lang = 'en' | 'ru';

export const socials: Social[] = [
  { href: 'https://www.linkedin.com/in/nikita-rykhlov/', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://github.com/nikitaRykhlov', label: 'GitHub', icon: 'github' },
  { href: 'https://t.me/nikitaRykhlov', label: 'Telegram', icon: 'telegram' },
  { href: 'https://wa.me/995599390961', label: 'WhatsApp', icon: 'whatsapp' },
  { href: 'https://www.facebook.com/nikitaRykhlovDev/', label: 'Facebook', icon: 'facebook' },
  { href: 'https://x.com/NikitaRykhlov', label: 'X', icon: 'x' },
];

const tabbySkills = ['Golang', 'Mermaid', 'Python', 'React', 'BigQuery', 'Apache Airflow', 'Elasticsearch', 'Microservices', 'PostgreSQL', 'GCP', 'GCS', 'Pub/Sub', 'Redis', 'Kubernetes', 'Software Architecture', 'REST API', 'gRPC', 'DDD', 'High Availability', 'Distributed Systems', 'Datadog', 'OpenTelemetry', 'TDD'];
const kuperSkills = ['Microservices', 'PostgreSQL', 'Kubernetes', 'S3', 'Redis', 'Kafka', 'Scalability', 'Software Architecture', 'REST API', 'gRPC', 'DDD', 'Golang', 'High Availability', 'Distributed Systems', 'Grafana', 'VictoriaMetrics', 'Kibana', 'Jaeger', 'Sentry', 'OpenTelemetry', 'TDD', 'GitLab'];
const elmaSkills = ['Golang', 'MongoDB', 'Kubernetes', 'Angular', 'Distributed Systems', 'High Availability', 'Scalability', 'Microservices', 'REST API', 'S3', 'Redis', 'Grafana', 'Prometheus', 'Loki', 'Jaeger', 'TDD', 'GitLab'];
const rbsSkills = ['Golang', 'Node.js', 'REST API', 'gRPC', 'Jenkins', 'MySQL', 'UML', 'BPMN', 'WebSockets', 'React.js', 'Docker', 'PHP', 'Prometheus', 'Grafana', 'Graylog', 'Jaeger', 'Full Stack'];
const eduSkills = ['Information Security', 'Network Security', 'Golang', 'Algorithms', 'Data Structures'];

const en: Content = {
  ui: { about: 'About', experience: 'Experience', skills: 'Skills', awards: 'Honors & Awards', education: 'Education', certifications: 'Certifications', writing: 'Writing', contact: 'Contact', responsibilities: 'Responsibilities', team: 'Team', email: 'Email', phone: 'Phone', timezone: 'Time zone', downloadCv: 'Download CV' },
  nav: { about: 'About', experience: 'Experience', skills: 'Skills', awards: 'Awards', contact: 'Contact' },
  hero: {
    status: 'Available for new projects', role: 'AI-Native Software Engineer · Senior Backend Engineer · Tech Lead', first: 'Nikita', last: 'Rykhlov',
    tagline: 'I design and maintain high-load distributed systems where performance, reliability and fault tolerance come first.',
    mainSkills: ['Software Architecture', 'Golang', 'Distributed Systems', 'Elasticsearch', 'PostgreSQL'],
    domains: [
      'Search, Recommendations & Personalization',
      'E-commerce & B2B Commerce',
      'Workflow Automation & Low-code Platforms',
      'Platform Engineering & Infrastructure',
    ],
    years: '7+', yearsLabel: 'years in software', ctaPrimary: 'Get in touch', ctaSecondary: 'See experience',
    location: 'Tbilisi · UTC+04:00',
  },
  about: {
    title: 'I build systems meant to last.',
    paras: [
      'Over 7 years of software development experience across search, recommendations and personalization, e-commerce and B2B commerce, workflow automation and low-code platforms, as well as internal engineering platforms and infrastructure. My focus is high-load distributed systems where performance, reliability and fault tolerance are essential under intense workloads. I take an AI-native approach to software development, guiding AI agents from design through implementation and validation while owning architecture, code quality, and production reliability.',
      'I care about architectures that are scalable and flexible, but also easy to support and evolve over time. Years in large technology companies with rigorous standards gave me a strategic mindset and the habit of crafting long-lasting, efficient solutions.',
      'Alongside back-end work I have hands-on front-end experience, so I approach projects full-stack. When I take ownership of a task, I deliver on time, with high quality — whatever the scope.',
    ],
  },
  metrics: [
    { value: '7+', label: 'years of experience' },
    { value: '4', label: 'product companies' },
    { value: '99.95%', label: 'uptime maintained' },
    { value: '88.1%', label: 'ad coverage built' },
  ],
  experience: {
    items: [
      {
        company: 'Tabby', role: 'Tech Lead · Feature Lead · Senior Back End Developer', location: 'Abu Dhabi, UAE · Remote', period: 'Jul 2025 — Present', unit: 'Search & Recommendations', team: '7',
        highlights: [
          { value: '88.1%', text: 'ad coverage across product screens (from 24.3%) via a universal source blender for ranked feeds' },
          { value: '~87%', text: 'faster update delivery to users — from 13–16 hours down to 2 — by decoupling the pipeline and adding an orchestrator' },
          { value: '~38%', text: 'lower search latency by migrating the Elasticsearch cluster to geo-sharding for a new-country launch' },
          { value: '99.95%', text: 'Elasticsearch cluster availability maintained throughout the migration' },
        ],
        details: [
          "Acted as Feature/Tech Lead across initiatives, owning solution architecture, delivery and hands-on development. For the catalog pipeline redesign, managed a project team of two other backend engineers and QA, agreed timelines, managed scope and coordinated implementation.",
          "Designed and developed search and recommendation engines, including merchant suggest improvements and result limiting.",
          "Led the Elasticsearch geo-sharding migration for a new-country launch: requirements gathering, functional and load testing, HA/failover validation and recovery-scenario documentation. Country-based filtering per shard reduced documents scanned per query by ~55%.",
          "Handled on-call rotations, authored incident documentation and postmortems in English, and mentored colleagues, including writing performance reviews.",
          "Personally built a React UI for catalog pipeline management and debugging.",
          "Delivered centralized configuration per A/B experiment group with a versioned management API, enabling other product teams to independently change their search, catalog and recommendation surfaces through experiments.",
          "Rebuilt the category tree as a facet-based structure with counters and facet logic.",
          "Diagnosed an Elasticsearch performance bottleneck in JSON deserialization within the ES client and evaluated a custom marshaller.",
          "Stabilized Elasticsearch indexing during Pub/Sub update spikes by introducing backpressure and switching consumption from push to pull.",
          "Authored Apache Airflow DAGs for BigQuery-to-GCS delivery and implemented application-side ingestion from GCS into Elasticsearch/PostgreSQL.",
          "Used Cursor, Claude Code, GitHub Spec Kit, OpenCode and MCP for prototyping, spec-driven development and delivery. Built custom Skills and MCP integrations to provide agents with team conventions and search-service/API context.",
          "Implemented template-based blending of organic and advertising items/merchants, cross-window deduplication and caching for faster responses.",
          "Raised successful delivery-process runs from 73.12% to 95.6% by adding dynamic validation rules and dry-run validation.",
          "Built a process- and system-state monitoring tool, cutting incident detection time from 30–60 minutes to 1–15 minutes.",
          "Partnered with the ML team to implement dynamic, contract-based loading of product, user and merchant embeddings, plus loading and indexing of multiple CTR-model versions from GCS. Enabled comparison and switching within experiments without code releases, reducing new ML-experiment setup time by ~71%.",
          "Implemented incremental user-embedding refresh instead of full reindexing, lowering embedding update cost by ~63%.",
        ], skills: tabbySkills,
      },
      {
        company: 'Kuper', role: 'Senior Back End Developer', location: 'Abu Dhabi, UAE · Remote', period: 'Dec 2023 — Jun 2025', unit: 'B2B · Growth & Engagement', team: '5',
        highlights: [
          { value: '34.5%', text: 'faster deployments by extracting B2B logic into microservices (Golang, PostgreSQL, Kafka)' },
          { value: '427%', text: 'B2B sales growth in six months, supported by an admin workflow for assisted wholesale ordering' },
          { value: '21.8%', text: 'higher client retention through a tiered loyalty program' },
          { value: '99.9%', text: 'uptime via Kubernetes orchestration and proactive monitoring' },
        ],
        details: [
          "Applied Event Storming and DDD to extract B2B logic from a Ruby/Rails monolith; decoupling B2C/B2B workflows reduced bug rates by 20.4%.",
          "As feature lead, gathered requirements and developed assisted B2B ordering in the admin interface, with custom wholesale prices and mandatory supervisor approval through the Jira API instead of logging into customer accounts. Used Redis caching and S3 storage.",
          "Built a loyalty program with tiered rewards, personalized offers and gRPC inter-service communication; used Kafka for event-driven communication.",
          "Conducted technical interviews, onboarded 5 specialists and supported SLAs through on-call rotations.",
          "Applied TDD, managed GitLab CI/CD pipelines and tracked tasks in Jira.",
        ], skills: kuperSkills,
      },
      {
        company: 'ELMA365', role: 'Senior Full Stack Developer', location: 'Tbilisi, Georgia · Remote', period: 'Nov 2022 — Dec 2023', unit: 'Workflow Automation · Low-code Platform', team: '6',
        highlights: [
          { value: '25.5%', text: 'faster document generation, improving operational efficiency' },
          { value: '97%', text: 'test coverage, reducing runtime errors and improving stability' },
        ],
        details: [
          "Developed a low-code business process automation platform across Golang backend and Angular frontend using microservices; document generation and templating were one of the projects.",
          "Implemented backend document-templating functionality for plaintext, DOCX and XLSX. Helped select the template syntax using user feedback and the architecture separating Go parameter handling from C# document generation for Microsoft ecosystem integration.",
          "Delivered responsive Angular interfaces integrated with the backend: a low-code process-editor block for document generation and a client component for retrieving and viewing results, improving document-workflow usability.",
          "Applied TDD across unit, integration and end-to-end tests to support stability and maintainability; mentored junior developers and conducted code reviews.",
          "Used Kubernetes for container orchestration, fault tolerance, high availability and scaling as workloads grew.",
          "Integrated Redis caching and S3 storage to improve application performance.",
          "Used GitLab CI/CD to streamline development and deployment.",
        ], skills: elmaSkills,
      },
      {
        company: 'Rainbowsoft', role: 'Middle Full Stack Developer', location: 'Tbilisi, Georgia · Remote', period: 'Oct 2020 — Nov 2022', unit: 'Research & Development', team: '8',
        highlights: [
          { value: 'SDK', text: 'built an SDK for microcomponent management, integrated into robotics projects' },
          { value: 'RC', text: 'created a remote-control system with Golang, WebSockets and React.js' },
          { value: 'Docker', text: 'simplified deployment and reduced maintenance complexity' },
        ],
        details: [
          "Used gRPC for communication between SDK components and cgo for hardware interaction.",
          "Implemented both the Golang server and React.js client interface for real-time device control.",
          "Contributed database design and application logic to the SPECTR traffic-rules system using PHP and MySQL.",
          "Tested operating-system options and configured software for the RepkaPi single-board computer.",
          "Modeled architecture with UML and BPMN and used Jenkins for CI/CD.",
        ], skills: rbsSkills,
      },
      {
        company: 'Multiple Companies or Clients', role: 'Junior Full Stack Developer', location: 'Russia, Moscow · Remote', period: 'Oct 2019 — Sep 2020', unit: '', team: '',
        highlights: [],
        details: [],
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
      ], skills: [],
      },
    ],
  },
  skills: {
    title: 'A full-stack toolkit, with a back-end core.',
    items: [
      { name: 'Areas of Expertise', desc: 'Building search and recommendation systems, e-commerce products, business process automation platforms, and internal engineering platforms and infrastructure.', chips: ['Search & Recommendations', 'Personalization', 'E-commerce', 'B2B Commerce', 'Workflow Automation', 'Low-code Platforms', 'Platform Engineering & Infrastructure'] },
      { name: 'Languages', desc: 'English and Russian — comfortable with professional communication, technical writing and documentation.', chips: ['English', 'Russian'] },
      { name: 'Back End', desc: 'Reliable, high-performance backend systems: API design, databases, and service-to-service communication, with a focus on scalability and security.', chips: ['Golang', 'C#', 'Python', 'Node.js', 'PHP', 'PostgreSQL', 'Elasticsearch', 'OpenSearch', 'Redis', 'Kafka', 'S3', 'MySQL', 'REST API', 'gRPC', 'Protocol Buffers', 'OpenAPI/Swagger', 'JWT', 'OAuth 2.0', 'WebSockets', 'MongoDB', 'API Versioning', 'Backward Compatibility', 'Schema Evolution'] },
      { name: 'Search & Ranking', desc: 'Large-scale search, ranking and recommendation systems: relevance tuning, blending multiple sources into one feed, and running experiments over it.', chips: ['Search Relevance', 'Ranking', 'Information Retrieval', 'Recommendation Systems', 'Personalization', 'Embeddings', 'A/B Testing', 'Experimentation', 'Search Indexing', 'Search Query Optimization', 'Faceted Search', 'Autocomplete', 'Feature Engineering Pipelines', 'Vector Search'] },
      { name: 'Database Engineering', desc: 'Optimizing queries and indexes, managing transactions and isolation levels, and evolving database schemas.', chips: ['Query Optimization', 'Indexing', 'Transactions & Isolation Levels', 'Database Migrations'] },
      { name: 'Performance & Concurrency', desc: 'Profiling, benchmarking and concurrent programming to identify bottlenecks and improve system performance.', chips: ['Profiling', 'Benchmarking', 'Concurrency'] },
      { name: 'Messaging & Streaming', desc: 'Delivery semantics, consumer groups, partitioning and dead-letter queues in messaging systems.', chips: ['Delivery Semantics', 'Consumer Groups', 'Partitioning', 'Dead-Letter Queues'] },
      { name: 'Data Pipelines', desc: 'Orchestrating data workflows, building ETL/ELT pipelines and validating data quality.', chips: ['Workflow Orchestration', 'Data Pipelines', 'ETL/ELT', 'Data Quality'] },
      { name: 'Front End', desc: 'User interfaces with clean structure, responsive design and a smooth experience; complex frontend logic integrated with backends.', chips: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SASS'] },
      { name: 'Development', desc: 'Architecting complex systems with maintainability, scalability and clean-code practices at the core.', chips: ['Software Architecture', 'DDD', 'Clean Architecture', 'CQRS', 'Outbox Pattern', 'Idempotency', 'Rate Limiting', 'Event-Driven Architecture', 'FSD', 'Microservices', 'Scalability', 'High Availability', 'Distributed Systems', 'TDD', 'Retries & Backoff', 'Circuit Breakers', 'Backpressure', 'Deduplication'] },
      { name: 'DevOps & Cloud', desc: 'Building and maintaining CI/CD pipelines, containerizing apps and running infrastructure on the cloud with a focus on automation and reliability.', chips: ['Bash', 'Kubernetes', 'Docker', 'Helm', 'IaC', 'ArgoCD', 'Nginx', 'GCP', 'GCS', 'Pub/Sub', 'Apache Airflow', 'GitLab CI/CD', 'Jenkins'] },
      { name: 'Observability & Reliability', desc: 'Metrics, logs and distributed tracing across services — dashboards, alerting and early incident detection that cut time to diagnosis.', chips: ['Prometheus', 'Grafana', 'VictoriaMetrics', 'Datadog', 'OpenTelemetry', 'Jaeger', 'Loki', 'Graylog', 'Kibana', 'Sentry', 'SLO', 'Alerting', 'Incident Management', 'Postmortems', 'On-call', 'Disaster Recovery', 'Load Testing', 'Fault Tolerance Testing', 'Zero-Downtime Deployments'] },
      { name: 'AI-Assisted Development', desc: 'Speeding up prototyping, spec-driven workflows and delivery with modern AI development tooling.', chips: ['Claude Code', 'Codex', 'Cursor', 'GitHub Spec Kit', 'OpenCode', 'MCP', 'Claude Skills', 'AI Harnesses'] },
      { name: 'Leadership', desc: 'Owning solution architecture end to end, growing engineers through mentoring and code review, and aligning technical decisions with business goals.', chips: ['Technical Leadership', 'Mentoring', 'System Design', 'Code Review', 'Hiring', 'Technical Interviewing', 'Stakeholder Management', 'Agile', 'RFCs', 'ADRs', 'Technical Planning', 'Cross-team Collaboration'] },
      { name: 'Other', desc: 'Project management, system modelling and design collaboration — task tracking, architecture visualisation and API testing.', chips: ['Jira', 'UML', 'BPMN', 'C4 Model', 'Mermaid', 'Figma', 'Postman'] },
    ],
  },
  awards: {
    items: [
      { metric: '427%', title: 'Sales Growth Excellence', org: 'Kuper', text: 'Contributed to 427% B2B sales growth in six months by delivering an admin workflow for assisted wholesale ordering, using Redis and S3.' },
      { metric: '97%', title: 'Code Quality Champion', org: 'ELMA365', text: 'Reached 97% test coverage through rigorous TDD, minimizing runtime errors and improving system stability.' },
      { metric: '25.5%', title: 'Operational Efficiency', org: 'ELMA365', text: 'Cut document generation time by 25.5% by optimizing backend workflows with Golang and microservices.' },
    ],
  },
  education: {
    degree: 'Computer & Information Systems Security / Information Assurance',
    school: 'Saratov State Technical University', period: '2016 — 2020', skills: eduSkills,
    certs: [
      { title: 'Web3 General Proficiency Certification', issuer: 'Chainstack', date: 'Jul 2025', href: 'https://cert.chainstack.com/certificates/certificates.php?id=6A608CC76AD24' },
      { title: 'SQL & PostgreSQL: The Complete Developer’s Guide', issuer: 'Udemy', date: 'Mar 2024', href: 'https://ude.my/UC-891c03c5-be4a-4d5e-931b-3a34e0c26bd5/' },
      { title: 'Redis: The Complete Developer’s Guide', issuer: 'Udemy', date: 'Jan 2024', href: 'https://ude.my/UC-54fb98de-5a87-494b-a812-814f59e286a5/' },
      { title: 'Go — The Complete Guide', issuer: 'Udemy', date: 'May 2023', href: 'https://ude.my/UC-cd6c145e-d53b-4fcc-a8b6-0339bd6cccf8/' },
    ],
  },
  writing: {
    title: 'I share what I learn.',
    text: 'I keep a technical blog where I document insights, explore new technologies and contribute to the developer community.',
    links: [
      { label: 'dev.to', href: 'https://dev.to/nikita_rykhlov', icon: 'devto' },
      { label: 'Medium', href: 'https://medium.com/@nikita_rykhlov', icon: 'medium' },
      { label: 'Facebook', href: 'https://www.facebook.com/groups/nikitarykhlov', icon: 'facebook' },
      { label: 'Telegram', href: 'https://t.me/nikitaRykhlovBlog', icon: 'telegram' },
    ],
  },
  contact: {
    title: 'Let’s build something that flows.',
    subtitle: 'Open to senior back-end and architecture roles. The fastest way to reach me is email or WhatsApp.',
    email: 'nikita_rykhlov@outlook.com', phone: '+995 599 390 961',
  },
  footer: { left: '© 2026 Nikita Rykhlov · Designed & built with care', backToTop: 'Back to top' },
};

const ru: Content = {
  ui: { about: 'О себе', experience: 'Опыт', skills: 'Навыки', awards: 'Награды', education: 'Образование', certifications: 'Сертификаты', writing: 'Блог', contact: 'Контакты', responsibilities: 'Обязанности', team: 'Команда', email: 'Почта', phone: 'Телефон', timezone: 'Часовой пояс', downloadCv: 'Скачать CV' },
  nav: { about: 'О себе', experience: 'Опыт', skills: 'Навыки', awards: 'Награды', contact: 'Контакты' },
  hero: {
    status: 'Открыт к новым проектам', role: 'AI-Native Software Engineer · Senior Backend Engineer · Tech Lead', first: 'Никита', last: 'Рыхлов',
    tagline: 'Проектирую и поддерживаю высоконагруженные распределённые системы, где на первом месте производительность, надёжность и отказоустойчивость.',
    mainSkills: ['Software Architecture', 'Golang', 'Distributed Systems', 'Elasticsearch', 'PostgreSQL'],
    domains: [
      'Поиск, рекомендации и персонализация',
      'Электронная коммерция и B2B',
      'Автоматизация бизнес-процессов и low-code-платформы',
      'Платформенная инженерия и инфраструктура',
    ],
    years: '7+', yearsLabel: 'лет в разработке', ctaPrimary: 'Связаться', ctaSecondary: 'Смотреть опыт',
    location: 'Тбилиси · UTC+04:00',
  },
  about: {
    title: 'Создаю системы, которые живут долго.',
    paras: [
      'Более 7 лет опыта в разработке ПО в области поиска, рекомендаций и персонализации, электронной и B2B-коммерции, автоматизации бизнес-процессов, low-code-платформ, а также внутренних инженерных платформ и инфраструктуры. Мой фокус — высоконагруженные распределённые системы, где под нагрузкой критичны производительность, надёжность и отказоустойчивость. Использую AI-native подход к разработке: выстраиваю работу AI-агентов от проектирования до проверки реализации, отвечая за архитектуру, качество кода и надёжность решений в production.',
      'Мне важны архитектуры, которые легко масштабировать и развивать, но при этом удобно поддерживать. Годы в крупных технологических компаниях со строгими стандартами дали стратегическое мышление и привычку делать долговечные эффективные решения.',
      'Помимо backend у меня есть практика на frontend, поэтому подхожу к проектам full-stack. Когда беру задачу — довожу её в срок и с высоким качеством, независимо от масштаба.',
    ],
  },
  metrics: [
    { value: '7+', label: 'лет опыта' },
    { value: '4', label: 'продуктовые компании' },
    { value: '99.95%', label: 'аптайм систем' },
    { value: '88.1%', label: 'покрытие рекламой' },
  ],
  experience: {
    items: [
      {
        company: 'Tabby', role: 'Tech Lead · Feature Lead · Senior Back End разработчик', location: 'Абу-Даби, ОАЭ · Удалённо', period: 'Июл 2025 — наст. время', unit: 'Поиск и рекомендации', team: '7',
        highlights: [
          { value: '88.1%', text: 'покрытие рекламой по экранам продукта (с 24.3%) за счёт универсального блендера источников для ранжированной выдачи' },
          { value: '~87%', text: 'быстрее доставка обновлений до пользователя — с 13–16 часов до 2 — за счёт decoupling пайплайна и оркестратора' },
          { value: '~38%', text: 'ниже latency поиска благодаря миграции кластера Elasticsearch на geo-sharding для запуска в новой стране' },
          { value: '99.95%', text: 'доступность кластера Elasticsearch в ходе всей миграции' },
        ],
        details: [
          "Выступал Feature/Tech Lead в нескольких инициативах, отвечая за архитектуру, доставку и личную разработку. В проекте переработки каталожного пайплайна управлял работой двух других backend-инженеров и QA, согласовывал сроки, управлял скоупом и координировал реализацию.",
          "Проектировал и разрабатывал движки поиска и рекомендаций, включая улучшение подсказок мерчантов и ограничение результатов.",
          "Руководил миграцией Elasticsearch на geo-sharding для запуска продукта в новой стране: сбор требований, функциональные и нагрузочные проверки, проверка HA/отказоустойчивости и документирование сценариев восстановления. Пошардовая фильтрация по странам сократила число сканируемых документов на запрос на ~55%.",
          "Участвовал в on-call дежурствах, писал документацию инцидентов и постмортемы на английском, менторил коллег, в том числе писал performance review.",
          "Лично разработал React-интерфейс управления каталожным пайплайном и его отладки.",
          "Разработал централизованную конфигурацию по A/B-группам с версионируемым API управления, позволив другим продуктовым командам самостоятельно менять конфигурации поиска, каталога и рекомендаций через эксперименты.",
          "Перестроил дерево категорий в фасетную структуру со счётчиками и фасетной логикой.",
          "Диагностировал узкое место производительности Elasticsearch в десериализации JSON внутри ES-клиента и оценил вариант с собственным marshaller.",
          "Стабилизировал индексацию Elasticsearch при всплесках обновлений из Pub/Sub, внедрив backpressure и переведя потребление с push- на pull-модель.",
          "Описывал DAG в Apache Airflow для доставки данных из BigQuery в GCS и реализовал загрузку данных приложением из GCS в Elasticsearch/PostgreSQL.",
          "Использовал Cursor, Claude Code, GitHub Spec Kit, OpenCode и MCP для прототипирования, spec-driven разработки и доставки. Создавал собственные Skills и MCP-интеграции, передающие агентам соглашения команды и контекст поискового сервиса/API.",
          "Реализовал шаблонное смешивание органических и рекламных товаров/мерчантов, устранение повторов между окнами выдачи и кэширование для быстрого ответа.",
          "Увеличил долю успешных запусков процесса доставки с 73.12% до 95.6%, добавив динамические правила валидации и dry-run проверки.",
          "Разработал инструмент мониторинга состояния процессов и системы, сократив время обнаружения инцидентов с 30–60 минут до 1–15 минут.",
          "Совместно с ML-командой реализовал динамическую загрузку по контракту эмбеддингов товаров, пользователей и мерчантов, а также загрузку и индексацию нескольких версий CTR-моделей из GCS. Это позволило сравнивать и переключать версии в экспериментах без релизов кода и сократило время подготовки нового ML-эксперимента на ~71%.",
          "Реализовал инкрементальное обновление пользовательских эмбеддингов вместо полного переиндексирования, снизив стоимость обновления на ~63%.",
        ], skills: tabbySkills,
      },
      {
        company: 'Kuper', role: 'Senior Back End разработчик', location: 'Абу-Даби, ОАЭ · Удалённо', period: 'Дек 2023 — Июн 2025', unit: 'B2B · Рост и вовлечение', team: '5',
        highlights: [
          { value: '34.5%', text: 'быстрее деплой за счёт выделения B2B-логики в микросервисы (Golang, PostgreSQL, Kafka)' },
          { value: '427%', text: 'рост B2B-продаж за полгода, которому способствовал процесс оптовых заказов за клиента через админку' },
          { value: '21.8%', text: 'выше удержание клиентов благодаря программе лояльности с уровнями' },
          { value: '99.9%', text: 'аптайм за счёт оркестрации Kubernetes и проактивного мониторинга' },
        ],
        details: [
          "Применял Event Storming и DDD при выделении B2B-логики из Ruby/Rails-монолита; разделение B2C/B2B-сценариев сократило количество ошибок на 20.4%.",
          "Как feature lead собрал требования и разработал процесс B2B-заказов за клиента через админку с индивидуальными ценами и обязательным согласованием руководителем через Jira API вместо входа в клиентские аккаунты. Использовал кэширование Redis и хранилище S3.",
          "Разработал программу лояльности с уровнями вознаграждений, персонализированными предложениями и gRPC-взаимодействием сервисов; использовал Kafka для событийных коммуникаций.",
          "Проводил технические интервью, участвовал в онбординге 5 специалистов и обеспечивал SLA через on-call дежурства.",
          "Применял TDD, управлял GitLab CI/CD пайплайнами и вёл задачи в Jira.",
        ], skills: kuperSkills,
      },
      {
        company: 'ELMA365', role: 'Senior Full Stack разработчик', location: 'Тбилиси, Грузия · Удалённо', period: 'Ноя 2022 — Дек 2023', unit: 'Автоматизация бизнес-процессов · Low-code-платформа', team: '6',
        highlights: [
          { value: '25.5%', text: 'быстрее генерация документов — выше операционная эффективность' },
          { value: '97%', text: 'покрытие тестами — меньше ошибок и выше стабильность' },
        ],
        details: [
          "Разрабатывал low-code-платформу автоматизации бизнес-процессов: backend на Golang и frontend на Angular в микросервисной архитектуре. Генерация и шаблонизация документов были одним из проектов.",
          "Реализовал backend-функциональность шаблонизации документов для plaintext, DOCX и XLSX. Участвовал в выборе синтаксиса по обратной связи пользователей и архитектуры с обработкой параметров на Go и генерацией документов на C# для интеграции с экосистемой Microsoft.",
          "Разработал отзывчивые Angular-интерфейсы с backend-интеграцией: блок low-code редактора для генерации документов и клиентский компонент получения и просмотра результатов, улучшив удобство автоматизации документооборота.",
          "Применял TDD с unit-, интеграционными и end-to-end тестами для стабильности и сопровождаемости; менторил junior-разработчиков и проводил code review.",
          "Использовал Kubernetes для оркестрации контейнеров, отказоустойчивости, высокой доступности и масштабирования при росте нагрузки.",
          "Интегрировал кэширование Redis и хранилище S3 для повышения производительности приложения.",
          "Использовал GitLab CI/CD для упрощения разработки и развёртывания.",
        ], skills: elmaSkills,
      },
      {
        company: 'Rainbowsoft', role: 'Middle Full Stack разработчик', location: 'Тбилиси, Грузия · Удалённо', period: 'Окт 2020 — Ноя 2022', unit: 'Research & Development', team: '8',
        highlights: [
          { value: 'SDK', text: 'разработал SDK для управления микрокомпонентами для робототехнических проектов' },
          { value: 'RC', text: 'создал систему удалённого управления на Golang, WebSockets и React.js' },
          { value: 'Docker', text: 'упростил развёртывание и снизил сложность поддержки' },
        ],
        details: [
          "Использовал gRPC для взаимодействия компонентов SDK и cgo для работы с аппаратной частью.",
          "Реализовал серверную часть на Golang и клиентский интерфейс на React.js для управления устройствами в реальном времени.",
          "Участвовал в системе SPECTR ПДД: проектировал БД и прикладную логику на PHP и MySQL.",
          "Тестировал варианты операционных систем и настраивал ПО для одноплатного компьютера RepkaPi.",
          "Моделировал архитектуру с UML и BPMN и использовал Jenkins для CI/CD.",
        ], skills: rbsSkills,
      },
      {
        company: 'Multiple Companies or Clients', role: 'Junior Full Stack Developer', location: 'Россия, Москва · Удалённо', period: 'Окт 2019 — Сен 2020', unit: '', team: '',
        highlights: [],
        details: [],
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
      ], skills: [],
      },
    ],
  },
  skills: {
    title: 'Full-stack-набор с backend-ядром.',
    items: [
      { name: 'Области экспертизы', desc: 'Разработка систем поиска и рекомендаций, e-commerce-продуктов, платформ автоматизации бизнес-процессов, внутренних инженерных платформ и инфраструктуры.', chips: ['Поиск и рекомендации', 'Персонализация', 'E-commerce', 'B2B Commerce', 'Workflow Automation', 'Low-code Platforms', 'Platform Engineering & Infrastructure'] },
      { name: 'Языки', desc: 'Английский и русский — свободно для профессионального общения, технической переписки и документации.', chips: ['Английский', 'Русский'] },
      { name: 'Back End', desc: 'Надёжные высокопроизводительные backend-системы: проектирование API, работа с базами и взаимодействие сервисов с упором на масштабируемость и безопасность.', chips: ['Golang', 'C#', 'Python', 'Node.js', 'PHP', 'PostgreSQL', 'Elasticsearch', 'OpenSearch', 'Redis', 'Kafka', 'S3', 'MySQL', 'REST API', 'gRPC', 'Protocol Buffers', 'OpenAPI/Swagger', 'JWT', 'OAuth 2.0', 'WebSockets', 'MongoDB', 'API Versioning', 'Backward Compatibility', 'Schema Evolution'] },
      { name: 'Поиск и ранжирование', desc: 'Крупномасштабный поиск, ранжирование и рекомендации: настройка релевантности, смешивание источников в единую выдачу и эксперименты над ней.', chips: ['Search Relevance', 'Ranking', 'Information Retrieval', 'Recommendation Systems', 'Personalization', 'Embeddings', 'A/B Testing', 'Experimentation', 'Search Indexing', 'Search Query Optimization', 'Faceted Search', 'Autocomplete', 'Feature Engineering Pipelines', 'Vector Search'] },
      { name: 'Проектирование БД', desc: 'Оптимизация запросов и индексов, работа с транзакциями и уровнями изоляции, миграции схем БД.', chips: ['Query Optimization', 'Indexing', 'Transactions & Isolation Levels', 'Database Migrations'] },
      { name: 'Производительность и конкурентность', desc: 'Профилирование, бенчмаркинг и конкурентное программирование для поиска узких мест и повышения производительности.', chips: ['Profiling', 'Benchmarking', 'Concurrency'] },
      { name: 'Обмен сообщениями', desc: 'Семантика доставки, группы потребителей, партиционирование и очереди необработанных сообщений.', chips: ['Delivery Semantics', 'Consumer Groups', 'Partitioning', 'Dead-Letter Queues'] },
      { name: 'Пайплайны данных', desc: 'Оркестрация обработки данных, построение ETL/ELT-пайплайнов и контроль качества данных.', chips: ['Workflow Orchestration', 'Data Pipelines', 'ETL/ELT', 'Data Quality'] },
      { name: 'Front End', desc: 'Интерфейсы с чистой структурой, адаптивной вёрсткой и плавным UX; сложная frontend-логика в связке с backend.', chips: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SASS'] },
      { name: 'Разработка', desc: 'Проектирование сложных систем с упором на поддерживаемость, масштабируемость и чистый код.', chips: ['Software Architecture', 'DDD', 'Clean Architecture', 'CQRS', 'Outbox Pattern', 'Idempotency', 'Rate Limiting', 'Event-Driven Architecture', 'FSD', 'Microservices', 'Scalability', 'High Availability', 'Distributed Systems', 'TDD', 'Retries & Backoff', 'Circuit Breakers', 'Backpressure', 'Deduplication'] },
      { name: 'DevOps и облако', desc: 'CI/CD-пайплайны, контейнеризация и инфраструктура в облаке с упором на автоматизацию и надёжность.', chips: ['Bash', 'Kubernetes', 'Docker', 'Helm', 'IaC', 'ArgoCD', 'Nginx', 'GCP', 'GCS', 'Pub/Sub', 'Apache Airflow', 'GitLab CI/CD', 'Jenkins'] },
      { name: 'Observability и надёжность', desc: 'Метрики, логи и распределённая трассировка по сервисам — дашборды, алертинг и раннее обнаружение инцидентов.', chips: ['Prometheus', 'Grafana', 'VictoriaMetrics', 'Datadog', 'OpenTelemetry', 'Jaeger', 'Loki', 'Graylog', 'Kibana', 'Sentry', 'SLO', 'Alerting', 'Incident Management', 'Postmortems', 'On-call', 'Disaster Recovery', 'Load Testing', 'Fault Tolerance Testing', 'Zero-Downtime Deployments'] },
      { name: 'AI-разработка', desc: 'Ускоряю прототипирование, spec-driven процессы и доставку с помощью современных AI-инструментов разработки.', chips: ['Claude Code', 'Codex', 'Cursor', 'GitHub Spec Kit', 'OpenCode', 'MCP', 'Claude Skills', 'AI Harnesses'] },
      { name: 'Лидерство', desc: 'Владение архитектурой решения от начала до конца, развитие инженеров через менторство и код-ревью, увязка технических решений с целями бизнеса.', chips: ['Technical Leadership', 'Mentoring', 'System Design', 'Code Review', 'Hiring', 'Technical Interviewing', 'Stakeholder Management', 'Agile', 'RFCs', 'ADRs', 'Technical Planning', 'Cross-team Collaboration'] },
      { name: 'Прочее', desc: 'Управление проектами, моделирование систем и работа с дизайном — трекинг задач, визуализация архитектуры и тестирование API.', chips: ['Jira', 'UML', 'BPMN', 'C4 Model', 'Mermaid', 'Figma', 'Postman'] },
    ],
  },
  awards: {
    items: [
      { metric: '427%', title: 'За рост продаж', org: 'Kuper', text: 'Вклад в рост B2B-продаж на 427% за полгода: процесс оптовых заказов за клиента через админку с Redis и S3.' },
      { metric: '97%', title: 'За качество кода', org: 'ELMA365', text: 'Достиг 97% покрытия тестами благодаря строгому TDD — меньше ошибок и выше стабильность системы.' },
      { metric: '25.5%', title: 'За эффективность', org: 'ELMA365', text: 'Сократил время генерации документов на 25.5% за счёт оптимизации backend на Golang и микросервисах.' },
    ],
  },
  education: {
    degree: 'Безопасность компьютерных и информационных систем',
    school: 'Саратовский государственный технический университет', period: '2016 — 2020', skills: eduSkills,
    certs: [
      { title: 'Web3 General Proficiency Certification', issuer: 'Chainstack', date: 'Июль 2025', href: 'https://cert.chainstack.com/certificates/certificates.php?id=6A608CC76AD24' },
      { title: 'SQL & PostgreSQL: The Complete Developer’s Guide', issuer: 'Udemy', date: 'Март 2024', href: 'https://ude.my/UC-891c03c5-be4a-4d5e-931b-3a34e0c26bd5/' },
      { title: 'Redis: The Complete Developer’s Guide', issuer: 'Udemy', date: 'Янв 2024', href: 'https://ude.my/UC-54fb98de-5a87-494b-a812-814f59e286a5/' },
      { title: 'Go — The Complete Guide', issuer: 'Udemy', date: 'Май 2023', href: 'https://ude.my/UC-cd6c145e-d53b-4fcc-a8b6-0339bd6cccf8/' },
    ],
  },
  writing: {
    title: 'Делюсь тем, что узнаю.',
    text: 'Веду технический блог: фиксирую инсайты, исследую новые технологии и помогаю сообществу разработчиков.',
    links: [
      { label: 'dev.to', href: 'https://dev.to/nikita_rykhlov', icon: 'devto' },
      { label: 'Medium', href: 'https://medium.com/@nikita_rykhlov', icon: 'medium' },
      { label: 'Facebook', href: 'https://www.facebook.com/groups/nikitarykhlov', icon: 'facebook' },
      { label: 'Telegram', href: 'https://t.me/nikitaRykhlovBlog', icon: 'telegram' },
    ],
  },
  contact: {
    title: 'Сделаем что-то, что работает само.',
    subtitle: 'Открыт к ролям senior back-end и архитектора. Быстрее всего — почта или WhatsApp.',
    email: 'nikita_rykhlov@outlook.com', phone: '+995 599 390 961',
  },
  footer: { left: '© 2026 Никита Рыхлов · Сделано с заботой', backToTop: 'Наверх' },
};

export const content: Record<Lang, Content> = { en, ru };

// Raw values used by the copy buttons (no spaces / formatting).
export const COPY_EMAIL = 'nikita_rykhlov@outlook.com';
export const COPY_PHONE = '+995599390961';

// Pre-generated CV PDFs (see scripts/build-cv.mjs), one per language.
export const cvFiles: Record<Lang, string> = {
  en: '/cv/Nikita-Rykhlov-CV-EN.pdf',
  ru: '/cv/Nikita-Rykhlov-CV-RU.pdf',
};
