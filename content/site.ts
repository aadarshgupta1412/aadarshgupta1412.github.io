export const SITE = {
  url: 'https://aadarshgupta1412.github.io',
  name: 'Aadarsh Gupta',
  title: 'Aadarsh Gupta, Founding AI Engineer at Neatlogs',
  description:
    'Founding AI engineer at Neatlogs in Bangalore, building tools that find where AI agents go wrong. Previously built customer support agents at Thena. IIT Delhi.',
};

export const PROFILE = {
  role: 'Founding AI Engineer',
  company: 'Neatlogs',
  companyUrl: 'https://neatlogs.com',
  location: 'Bangalore, India',
  cv: '/resume.pdf',
  portrait: '/images/portrait.webp',
};

export const NAV_ITEMS = [
  { label: 'Work', href: '/projects/' },
  { label: 'About', href: '/about/' },
  { label: 'Experience', href: '/vitae/' },
  { label: 'Notes', href: '/blog/' },
  { label: 'Photos', href: '/photography/' },
  { label: 'Contact', href: '/contact/' },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/aadarshgupta1412/', icon: 'linkedin', about: 'Where I’ve worked, and an easy place to message me' },
  { name: 'GitHub', url: 'https://github.com/aadarshgupta1412', icon: 'github', about: 'Code, including this site' },
  { name: 'Google Scholar', url: 'https://scholar.google.com/citations?user=lfjj5T4AAAAJ', icon: 'scholar', about: 'The research side' },
  { name: 'CV', url: PROFILE.cv, icon: 'document', about: 'All of it in a PDF' },
] as const;
