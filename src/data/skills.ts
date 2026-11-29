export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Java', 'SQL', 'Python', 'TypeScript', 'JavaScript', 'C / C++', 'HTML', 'CSS'],
  },
  {
    label: 'Frameworks & libraries',
    items: ['Spring Boot', 'React', 'Next.js', 'Node.js', 'FastAPI', 'Mongoose', 'Tailwind CSS'],
  },
  {
    label: 'Databases',
    items: ['MySQL', 'MongoDB'],
  },
  {
    label: 'Tools & testing',
    items: ['Docker', 'Maven', 'Git', 'GitHub Actions', 'REST APIs', 'pytest', 'Vitest'],
  },
  {
    label: 'Spoken languages',
    items: ['English', 'Portuguese (native)', 'Korean (intermediate)'],
  },
];
