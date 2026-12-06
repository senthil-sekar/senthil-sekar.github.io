// Site-wide settings. Edit these first.

export const SITE = {
  name: 'Senthil Sekar',
  title: 'Senthil Sekar · Staff Software Engineer',
  description:
    'Senthil Sekar is a staff software engineer with 15+ years building enterprise-scale distributed systems, working where platform architecture meets applied AI.',
  headline: 'Staff software engineer working where platform architecture meets applied AI.',
  location: 'Washington, DC',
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
  linkedin: 'https://www.linkedin.com/in/senthilsekar',
  huggingface: 'https://huggingface.co/ssekar',
  npm: 'https://www.npmjs.com/~senthil-sekar',
  email: '', // e.g. 'you@example.com' (it will be public)
};
