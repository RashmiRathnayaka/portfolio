export type TimelineItem = {
  date: string;
  title: string;
  place: string;
  description: string;
  kind: 'work' | 'education';
};

export const timeline: TimelineItem[] = [
  {
    date: 'Jun 2026 – Present',
    title: 'Software Engineer Intern',
    place: 'Sri Lanka Telecom (SLT) · Colombo',
    description:
      'Contributing to Public Service Management modules using an MVP-based approach — analysing business requirements, preparing process flow diagrams, designing UI prototypes in Figma and building frontend modules with React.js, working with the team through Jira and GitHub.',
    kind: 'work',
  },
  {
    date: '2023 – Present',
    title: 'BSc (Hons) in Information Technology',
    place: 'Sri Lanka Institute of Information Technology',
    description:
      'Currently advancing my tech expertise with hands-on projects, aiming to build a career as a full-stack software engineer.',
    kind: 'education',
  },
  {
    date: '2021',
    title: 'G.C.E (A/L) | Physical Science',
    place: 'Kirindiwela Central College',
    description:
      'Successfully completed advanced studies in physics and chemistry, demonstrating strong analytical and problem-solving skills.',
    kind: 'education',
  },
  {
    date: '2018',
    title: 'G.C.E (O/L)',
    place: 'Sangamiththa Balika Vidyalaya',
    description: 'Achieved full completion of secondary education with focus on core competencies.',
    kind: 'education',
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  logo: string;
  image: string;
};

export const certificates: Certificate[] = [
  {
    title: 'MongoDB Node.js Developer Path',
    issuer: 'MongoDB',
    date: 'January 2026',
    logo: '/certificates/Mongodb.jpg',
    image: '/certificates/MongoDB-certificate.jpg',
  },
  {
    title: 'Mapping to Learn with Figma',
    issuer: 'LinkedIn Learning',
    date: 'September 2025',
    logo: '/certificates/LinkedIn.avif',
    image: '/certificates/figma-mapping.jpg',
  },
  {
    title: 'OpenAPI Fundamentals',
    issuer: 'Linux Foundation',
    date: 'May 2026',
    logo: '/certificates/the-linux-foundation.webp',
    image: '/certificates/OpenAPI-certificate.jpg',
  },
];
