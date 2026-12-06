// Your resume. Every entry marked TODO is a placeholder: replace it with your
// real details before publishing. Entries render in the order listed here.

export type Job = {
  role: string;
  company: string;
  location?: string;
  start: string; // e.g. 'Jan 2020'
  end: string; // e.g. 'Present'
  highlights: string[];
  todo?: boolean;
};

export const summary =
  'Software engineer with 15+ years of experience designing and shipping production systems on .NET and the web. ' +
  'Lately focused on developer tooling for AI coding agents: service maps, observability built for agents, ' +
  'and measuring what agent work actually costs.';

export const experience: Job[] = [
  {
    todo: true,
    role: 'TODO: Your current role',
    company: 'TODO: Company',
    location: 'Washington DC, USA',
    start: 'TODO',
    end: 'Present',
    highlights: [
      'TODO: An outcome you delivered, with a number if you have one.',
      'TODO: A system you designed or led.',
    ],
  },
  {
    todo: true,
    role: 'TODO: Previous role',
    company: 'TODO: Company',
    start: 'TODO',
    end: 'TODO',
    highlights: ['TODO: Key achievement.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Swift', 'SQL'] },
  { group: 'Platforms', items: ['.NET / ASP.NET Core', 'ASP.NET MVC', 'Node.js', 'iOS'] },
  { group: 'AI & agents', items: ['Model Context Protocol (MCP)', 'Claude Code', 'Agent tooling', 'LLM cost analysis'] },
  { group: 'Practices', items: ['System design', 'OpenTelemetry', 'OpenID Connect / OAuth', 'Multi-tenant architecture'] },
];

export const education: { degree: string; school: string; year?: string; todo?: boolean }[] = [
  { todo: true, degree: 'TODO: Degree', school: 'TODO: University', year: 'TODO' },
];

export const certifications: { name: string; issuer: string; year?: string }[] = [
  // { name: 'Azure Solutions Architect Expert', issuer: 'Microsoft', year: '2024' },
];

// Optional: put a PDF at public/resume.pdf and set this to '/resume.pdf'.
export const resumePdf = '';
