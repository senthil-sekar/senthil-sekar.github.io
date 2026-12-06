// Site-wide settings. Edit these first.

export const SITE = {
  name: 'Senthil Sekar',
  title: 'Senthil Sekar · Software Engineer',
  description:
    'Senthil Sekar is a software engineer with 15+ years of experience, building developer tools for AI agents, observability and .NET systems.',
  headline: 'Software engineer building tools that help AI agents understand real systems.',
  location: 'Washington DC, USA',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/resume/', label: 'Resume' },
  { href: '/projects/', label: 'Projects' },
  { href: '/blog/', label: 'Blog' },
  { href: '/articles/', label: 'Articles' },
];

// Contact links shown in the header of the home page, the resume and the footer.
// Leave a value empty ('') to hide that link.
export const LINKS = {
  github: 'https://github.com/senthil-sekar',
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  huggingface: 'https://huggingface.co/ssekar',
  npm: 'https://www.npmjs.com/~senthil-sekar',
  email: '', // e.g. 'you@example.com' (it will be public)
};
