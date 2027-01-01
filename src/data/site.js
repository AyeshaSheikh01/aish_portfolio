export const SITE_CONFIG = {
  monogram: 'AS.',
  name: 'Ayesha Sheikh',
  role: 'Computer Science Student / Software Developer',
  availability: 'Open to opportunities',
  locationNote: 'Computer Science',
  githubHandle: 'AyeshaSheikh01',
  githubUrl: 'https://github.com/AyeshaSheikh01',
  linkedinHandle: 'ayeshasheikh01',
  linkedinUrl: 'https://www.linkedin.com/in/ayeshasheikh01/',
  // Configurable via VITE_CONTACT_EMAIL environment variable on Vercel or .env
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  // Configurable Formspree or compatible JSON POST endpoint
  contactFormEndpoint: import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '',
  closingStatement: 'Designed with intention. Built with curiosity.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];
