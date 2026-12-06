// Your resume. Entries render in the order listed here.
// In highlights, wrap a lead phrase in **double asterisks** to make it bold.

export type Job = {
  role: string;
  company: string;
  location?: string;
  start: string;
  end: string;
  context?: string; // one-line description of the product or platform, shown in italics
  highlights: string[];
  stack?: string;
};

export const title = 'Staff Software Engineer · Platform Architecture & Applied AI';

export const summary =
  'Staff engineer with 15+ years building enterprise-scale distributed systems, now working at the intersection of ' +
  'platform architecture and applied AI. Currently the tech lead behind a low-code insurance product platform serving ' +
  'underwriting and rating across 31+ states, a decomposed microservice mesh, a DSL-to-C# code generation toolchain, ' +
  'durable workflow orchestration, and a production LLM agent platform with human-in-the-loop safety enforced at the platform layer.';

export const experience: Job[] = [
  {
    role: 'Staff Engineer',
    company: 'GEICO',
    location: 'Washington, DC',
    start: 'March 2021',
    end: 'Present',
    context:
      'GEICO Tiering & Rating platform: unified insurance product definition, rating, and underwriting execution across 31+ states, replacing four legacy systems.',
    highlights: [
      '**Architected the product management platform**: an eight-service mesh decomposed from a monolith, spanning authoring, code generation, promotion, deployment, runtime product selection, and triage, running on AKS.',
      '**Designed the insurance product DSL and rule-evaluation engine** using ANTLR grammars, visitor-based transpilation, and T4 templating to emit compilable C# plugins hot-loaded at quote/policy runtime, letting business users author rating logic without engineering cycles.',
      '**Built a YAML-driven durable workflow framework** on Temporal.io, Cosmos DB, and Service Bus with CEL routing expressions, powering a 16-state rate-revision automation.',
      '**Architected the async promotion pipeline** (Service Bus → Azure Functions → Cosmos selection index) that moves versioned product artifacts from authoring through to runtime resolution by line of business, state, channel, and lifecycle stage.',
      '**Built the production AI copilot and agent platform**: LangGraph recursive supervisor graphs assembled from declarative YAML agent profiles, a hosted MCP server (Python / FastAPI / FastMCP) behind an API gateway with per-tool RBAC, and RAG grounding over a self-hosted Qdrant vector store on AKS; built a RAGAS evaluation harness to catch retrieval-quality regressions.',
      '**Designed a four-caller multi-auth model** for a single MCP endpoint: OAuth for IDE clients, JWT verification for headless CI, UI copilot, and tracing callers, with human-in-the-loop mutation policy enforced as a platform invariant rather than prompt-level authorization.',
      '**Shipped an IDE AI agent plugin with 50+ workflow skills** covering authoring, validation, triage, and deployment; cross-platform (macOS/Windows).',
      '**Authored the unified reporting architecture**: an event-sourced medallion design (CloudEvents 1.0 → Kafka → Iceberg → Trino → Power BI) serving business and operational audiences from one backbone against a ≤30-minute end-to-end freshness SLO; defined the event taxonomy and producer instrumentation strategy across ~11 microservices and documented the trade-offs against three rejected alternatives.',
      '**Set technical direction** through ADRs, end-to-end system context documentation for both engineers and AI agents, and enablement roadmaps with measurable SLOs; served as integration point across pricing, rescoring, state filings, and platform engineering teams, and mentored senior and mid-level engineers.',
    ],
  },
  {
    role: 'Senior Application Developer',
    company: 'APEX Analytix',
    location: 'Greensboro, NC',
    start: 'June 2020',
    end: 'March 2021',
    highlights: [
      'Built overpayment protection and fraud investigation software on .NET Core 3.0 and REST APIs with RabbitMQ messaging, helping clients analyze large transaction stores and predict recovery outcomes.',
    ],
    stack: 'C#/.NET, Python, ASP.NET MVC 5, Entity Framework, KendoUI, TypeScript, xUnit, Moq',
  },
  {
    role: 'Web Applications Developer (Consultant)',
    company: 'Jewelers Mutual',
    location: 'Appleton, WI',
    start: 'April 2018',
    end: 'June 2020',
    highlights: [
      'Designed and built web applications and services for the digital and strategic partnership space, enabling external partners to integrate securely with core insurance systems.',
    ],
    stack: 'C#/.NET Core, REST Web API, WCF, Azure Functions, ARM templates, Azure DevOps',
  },
  {
    role: 'Senior Software Developer (Consultant)',
    company: 'Red Arrow Labs',
    location: 'Milwaukee, WI',
    start: 'Feb 2018',
    end: 'April 2018',
    highlights: [
      'Built .NET Core microservices on Azure Service Fabric with Microsoft Orleans and Cosmos DB for a healthcare platform connecting drug manufacturers to patients.',
    ],
    stack: 'C#/.NET Core, REST Web API, Azure Service Fabric, Microsoft Orleans, Cosmos DB',
  },
  {
    role: 'Associate',
    company: 'Cognizant Technology Solutions',
    location: 'Chennai, India & Green Bay, WI',
    start: 'April 2013',
    end: 'Feb 2018',
    highlights: [
      'Full-stack .NET developer on a retrospective health management platform. Designed, built, hosted, and supported web applications and SSIS data packages for operational functions.',
    ],
    stack: 'C#/.NET, ASP.NET MVC 4, REST Web API, AngularJS, SQL Server, SSIS, Teradata',
  },
  {
    role: 'IT Consultant',
    company: 'Logica',
    location: 'Chennai, India',
    start: 'December 2011',
    end: 'April 2013',
    highlights: [
      'Built a self-service request processing portal with custom SharePoint web parts on ASP.NET 4.0, WCF, and SQL Server.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'CG-VAK Software & Exports Ltd',
    location: 'Coimbatore, India',
    start: 'August 2010',
    end: 'October 2011',
    highlights: [
      'Developed research administration software for Canadian research institutions on ASP.NET 3.5, VB.NET, and SQL Server.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C# / .NET 9', 'Python', 'Go', 'TypeScript', 'SQL'] },
  { group: 'Backend & APIs', items: ['ASP.NET Core', 'REST', 'gRPC', 'Azure Functions', 'FastAPI', 'EF Core', 'OpenAPI'] },
  { group: 'Distributed systems', items: ['Microservices', 'Event-driven design', 'Sagas', 'CQRS boundaries', 'Clean Architecture', 'API versioning', 'Idempotency'] },
  { group: 'Messaging & orchestration', items: ['Azure Service Bus', 'Kafka / CloudEvents 1.0', 'Temporal.io', 'Azure Durable Functions', 'LangGraph', 'YAML workflow engines'] },
  { group: 'Cloud & infra', items: ['Azure: AKS, Service Bus, Cosmos DB, Blob, Key Vault, Redis, Entra ID', 'Docker', 'Helm', 'APISIX'] },
  { group: 'Data', items: ['SQL Server', 'Cosmos DB', 'PostgreSQL', 'Redis', 'Snowflake', 'Qdrant'] },
  { group: 'AI / ML platform', items: ['LangChain', 'LangGraph', 'Model Context Protocol (MCP)', 'RAG', 'Vector search', 'Embeddings', 'LangSmith', 'RAGAS', 'Azure OpenAI'] },
  { group: 'Frontend', items: ['React 18', 'TypeScript', 'Vite', 'Module Federation', 'MSAL', 'Zustand'] },
  { group: 'Security', items: ['OAuth 2.0 / OIDC', 'JWT', 'Module-scoped RBAC', 'Service mesh mTLS'] },
  { group: 'Practice', items: ['ADRs', 'System design documentation', 'BDD / SpecFlow', 'CI/CD (Azure DevOps, GitHub Actions)', 'OpenTelemetry', 'SLO definition'] },
];

export const education: { degree: string; school: string; year?: string }[] = [
  { degree: 'Bachelor of Engineering, Electronics and Communication', school: 'Anna University, India' },
];

export const certifications: { name: string; issuer: string; year?: string }[] = [
  { name: 'Azure Developer Associate', issuer: 'Microsoft Certified' },
  { name: 'Azure Fundamentals', issuer: 'Microsoft Certified' },
];

// Optional: put a PDF at public/resume.pdf and set this to '/resume.pdf'.
export const resumePdf = '';
