export type SkillGroup = {
  title: string;
  level: string;
  description: string;
  tags: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Full-Stack Web',
    level: 'Advanced',
    description: 'Responsive, accessible interfaces backed by typed REST APIs and relational or document databases.',
    tags: ['React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Mobile Apps',
    level: 'Advanced',
    description: 'Cross-platform and native mobile apps that are fast, friendly and work well in Sinhala and English.',
    tags: ['React Native', 'Expo', 'Kotlin', 'Android Studio', 'Java'],
  },
  {
    title: 'UI/UX Design',
    level: 'Intermediate',
    description: 'Wireframes and prototypes that turn business requirements into clear user flows.',
    tags: ['Figma', 'Adobe XD', 'Prototyping', 'Wireframing'],
  },
];

export const tools = ['Git', 'GitHub', 'Jira', 'Docker', 'Postman', 'VS Code', 'Vitest', 'AWS (fundamentals)'];
