export type ProjectDetail = {
  label: string;
  value: string;
  href?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  cardTags: string;
  coverSubtitle: string;
  image: string;
  imageAlt: string;
  details: ProjectDetail[];
  paragraphs: readonly [string, string];
  links: readonly ProjectLink[];
};

export const projects: readonly Project[] = [
  {
    slug: 'nullsec-browser',
    title: 'NullSec Browser',
    cardTags: 'cybersecurity, typescript',
    coverSubtitle:
      'A security-focused CTF browser built on Mullvad Browser with an integrated AI assistant.',
    image: '/images/projects/nullsec-browser.png',
    imageAlt: 'NullSec Browser repository card',
    details: [
      { label: 'Project Date', value: '2026' },
      { label: 'Role', value: 'Development, Cybersecurity' },
      { label: 'Technology', value: 'TypeScript' },
      { label: 'License', value: 'MPL 2.0' },
    ],
    paragraphs: [
      'NullSec Browser is a native fork of the Mullvad Browser, rebuilt for capture-the-flag work and security research. It bundles an integrated AI assistant to help with reconnaissance, note-taking, and understanding challenges without leaving the browser.',
      'The project focuses on privacy-preserving defaults, a clean research workflow, and practical tooling for security-focused users.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/uncesaii/nullsec-browser' }],
  },
  {
    slug: 'meetify',
    title: 'Meetify',
    cardTags: 'ai, rust',
    coverSubtitle:
      'An AI meeting transcription and summarization tool built on the open-source Meetily project.',
    image: '/images/projects/meetify.png',
    imageAlt: 'Meetify repository card',
    details: [
      { label: 'Project Date', value: '2026' },
      { label: 'Role', value: 'Software Development' },
      { label: 'Technology', value: 'Rust' },
      { label: 'License', value: 'MIT' },
    ],
    paragraphs: [
      'Meetify is an AI meeting transcription and summarization tool based on the open-source Meetily project. It turns recorded meetings into searchable transcripts and concise summaries.',
      'It uses Groq for fast transcription and supports Gemini, Groq, and OpenRouter for summaries, giving users flexibility in how they process their meetings.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/uncesaii/meetify' }],
  },
  {
    slug: 'itss-web',
    title: 'ITSS Website',
    cardTags: 'web, typescript',
    coverSubtitle: 'Official website of the Information Technology Student Society.',
    image: '/images/projects/itss-web.png',
    imageAlt: 'ITSS Website repository card',
    details: [
      { label: 'Project Date', value: '2026' },
      { label: 'Role', value: 'Web Development, Frontend' },
      { label: 'Technology', value: 'TypeScript' },
      {
        label: 'Live Site',
        value: 'itsswebsite.vercel.app',
        href: 'https://itsswebsite.vercel.app',
      },
    ],
    paragraphs: [
      'The ITSS Website is the official online home of the Information Technology Student Society. It gives students a place to learn about the organization, its activities, and how to get involved.',
      'Built with TypeScript and deployed on Vercel, the site focuses on a clear structure, responsive layouts, and an easy-to-maintain codebase.',
    ],
    links: [
      { label: 'Visit Live Site', href: 'https://itsswebsite.vercel.app' },
      { label: 'View on GitHub', href: 'https://github.com/uncesaii/itss-web' },
    ],
  },
  {
    slug: 'xsec',
    title: 'XSec',
    cardTags: 'security, typescript',
    coverSubtitle: 'A TypeScript security project for learning and experimentation.',
    image: '/images/projects/xsec.png',
    imageAlt: 'XSec repository card',
    details: [
      { label: 'Project Date', value: '2026' },
      { label: 'Role', value: 'Security, Development' },
      { label: 'Technology', value: 'TypeScript' },
      {
        label: 'Source',
        value: 'GitHub',
        href: 'https://github.com/uncesaii/xsec',
      },
    ],
    paragraphs: [
      'XSec is a security-focused project built with TypeScript. It explores practical security tooling and workflows for learning and experimentation.',
      'See the repository for the latest source code, setup instructions, and updates.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/uncesaii/xsec' }],
  },
  {
    slug: 'nae-ga',
    title: 'NAE-GA',
    cardTags: 'project',
    coverSubtitle: 'A personal project by Jeric Septimo.',
    image: '/images/projects/nae-ga.png',
    imageAlt: 'NAE-GA repository card',
    details: [
      { label: 'Project Date', value: '2026' },
      { label: 'Role', value: 'Development' },
      {
        label: 'Source',
        value: 'GitHub',
        href: 'https://github.com/uncesaii/NAE-GA',
      },
    ],
    paragraphs: [
      'NAE-GA is a personal project by Jeric Septimo. More details and documentation are available in the repository.',
      'See the repository for the latest source code, setup instructions, and updates.',
    ],
    links: [{ label: 'View on GitHub', href: 'https://github.com/uncesaii/NAE-GA' }],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
