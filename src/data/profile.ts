/** Hero and closing call-to-action copy for the home page. */
export const profile = {
  kicker: 'Software engineer',
  /** With `features.hero.rotatingKicker`: the kicker cycles through these, starting with the first. */
  kickers: [
    'Software engineer',
    'Full‑stack developer',
    'React · TypeScript',
    'Java · Spring Boot',
    'Python · FastAPI',
  ],
  /** With `features.hero.stats`: headline figures from the projects, counted up on arrival. */
  stats: [
    { value: 14473, suffix: '', label: 'UGA courses parsed into SQL' },
    { value: 120, suffix: '+', label: 'automated tests in CI' },
    { value: 8, suffix: 'x', label: 'faster course search' },
  ],
  lead: 'I build full‑stack web apps and care about the parts users never see: caching, failure handling, tests, and CI.',
  /** At-a-glance facts under the hero: the details a recruiter scans for first. */
  facts: [
    { label: 'Degree', value: 'B.S. Computer Science, University of Georgia' },
    { label: 'Graduating', value: 'December 2026' },
    { label: 'Focus', value: 'Full‑stack web with React, TypeScript, Python, and Java' },
    { label: 'Open to', value: 'New‑grad software engineering roles and internships' },
  ],
  cta: {
    title: "Let's build something.",
    subtitle: 'Open to new‑grad software engineering roles and internships.',
  },
};

/** Copy for the contact page. */
export const contactCopy = {
  title: 'Say hello.',
  lead: "Whether it's a role, a project, or a conversation about software, I'd like to hear from you.",
  formTitle: 'Send a message',
  formNote: 'I usually reply within a day or two.',
};
