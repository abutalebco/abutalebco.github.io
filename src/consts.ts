export const SITE_TITLE = 'Mohamed Abutaleb';
export const SITE_DESCRIPTION = 'Computer science, statistics, and learning in public';
export const SITE_URL = process.env.SITE_URL || 'https://abutalebco.github.io';

export const PORTRAIT: { light: string; dark?: string } | undefined = {
  light: '/portrait-light.webp',
  dark: '/portrait-dark.webp',
};

export const LINKS = [
  { label: 'GitHub', href: 'https://github.com/abutalebco' },
  { label: 'X', href: 'https://x.com/abutalebco' },
  { label: 'Threads', href: 'https://www.threads.com/@abutalebco' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abutalebco/' },
  { label: 'Hugging Face', href: 'https://huggingface.co/ztsmhmd' },
  { label: 'Kaggle', href: 'https://www.kaggle.com/ztsmhmd' },
  { label: 'ORCID', href: 'https://orcid.org/0009-0006-8381-3358' },
];
