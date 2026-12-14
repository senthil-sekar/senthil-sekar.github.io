// Projects shown on /projects and (featured ones) on the home page.

export type Project = {
  name: string;
  description: string;
  repo: string;
  tags: string[];
  links?: { label: string; href: string }[];
  featured?: boolean;
};

const gh = (name: string) => `https://github.com/senthil-sekar/${name}`;

export const projects: Project[] = [
  {
    name: 'AgentAtlas',
    description:
      'Maps how your services connect and hands that map to AI agents, so they understand your whole system before they touch it.',
    repo: gh('agent-atlas'),
    tags: ['TypeScript', 'AI agents', 'npm'],
    links: [{ label: 'npm', href: 'https://www.npmjs.com/package/@senthil-sekar/agentatlas' }],
    featured: true,
  },
  {
    name: 'Draftsman',
    description:
      'A plugin for AI IDEs that turns a rough idea into a right-sized system design: drill-down questions, explained trade-offs, design docs, ADRs and diagrams.',
    repo: gh('draftsman'),
    tags: ['JavaScript', 'Claude Code', 'System design'],
    featured: true,
  },
  {
    name: 'Tracescribe',
    description:
      'OpenTelemetry extensions (intent, outcome, failure class, decisions) plus an MCP server, so AI agents can read your traces and triage failures.',
    repo: gh('Tracescribe'),
    tags: ['C#', 'OpenTelemetry', 'MCP'],
    featured: true,
  },
  {
    name: 'TurnROI',
    description:
      'Was that agent turn worth its tokens? Per-turn spend, waste findings and ROI for Claude Code, GitHub Copilot and Cursor. Local-first .NET CLI.',
    repo: gh('TurnROI'),
    tags: ['C#', '.NET CLI', 'AI cost'],
    featured: true,
  },
  {
    name: 'Fibo AI',
    description:
      'A personal AI journal assistant that remembers your entries, skills, education and experience, and answers questions about your life.',
    repo: gh('fibo-ai'),
    featured: true,
    tags: ['Swift', 'iOS', 'AI'],
  },
  {
    name: 'AI Engineer Learning Path',
    description: 'A curated learning path for becoming an AI engineer.',
    repo: gh('ai-learning-path'),
    tags: ['Learning'],
  },
  {
    name: 'ASP.NET MVC OpenID Connect with PKCE',
    description: 'Setting up an OpenID Connect client with the PKCE flow in ASP.NET MVC.',
    repo: gh('aspnet-mvc-openid-pkce'),
    tags: ['ASP.NET MVC', 'OAuth'],
  },
  {
    name: 'ASP.NET MVC multi-tenant sample',
    description: 'Implementing multi-tenancy in an ASP.NET MVC project.',
    repo: gh('aspnet-mvc-multi-tenant-app-sample'),
    tags: ['ASP.NET MVC', 'Architecture'],
  },
  {
    name: 'ASP.NET MVC tab-specific session',
    description: 'Browser-tab-specific session variables in ASP.NET MVC.',
    repo: gh('aspnet-mvc-tab-specific-session'),
    tags: ['ASP.NET MVC'],
  },
  {
    name: 'Kendo Grid AdvancedSort',
    description: 'An advanced multi-column sort component for the Kendo UI Grid, for both .NET MVC and .NET Core.',
    repo: gh('kendo-component-advancedsort-mvc-core'),
    tags: ['Kendo UI', '.NET Core'],
  },
  {
    name: 'Algorithms & Data Structures',
    description: 'Classic algorithms and data structures implemented in C#.',
    repo: gh('algorithms-data-structures'),
    tags: ['C#'],
  },
];
