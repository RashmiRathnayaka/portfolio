export type TimelineItem = {
  date: string;
  title: string;
  place: string;
  description: string;
  kind: 'work' | 'education';
};

export const timeline: TimelineItem[] = [
  {
    date: 'Jun 2026 – Dec 2026',
    title: 'Software Engineer Intern',
    place: 'Sri Lanka Telecom (SLT) · Colombo',
    description:
      'Built Public Service Management modules with an MVP approach: analysed business requirements, prepared process flow diagrams, designed UI prototypes in Figma and implemented the Trade License and Appointment Management modules in React and TypeScript, working with the team through Jira and GitHub pull requests.',
    kind: 'work',
  },
  {
    date: '2023 – 2027 (expected)',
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

export const allCertificatesUrl = 'https://github.com/RashmiRathnayaka/My-Certificates';

export const certificates: Certificate[] = [
  {
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services',
    date: 'September 2026',
    logo: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/aws-academy-graduate-cloud-foundations-training-bad.png',
    image: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/AWS_Academy_Graduate___Cloud_Foundations___Training_Badge_Badge20260922-20-xzosrc_page-0001.jpg',
  },
  {
    title: 'AWS SimuLearn: Cloud Computing Essentials',
    issuer: 'AWS Training & Certification',
    date: 'September 2026',
    logo: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/AWS%20SimuLearn-Cloud%20Computing%20Essentials.jpg',
    image: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/AWS%20SimuLearn-Cloud%20Computing%20Essentials.jpg',
  },
  {
    title: 'OpenAPI Fundamentals',
    issuer: 'Linux Foundation',
    date: 'May 2026',
    logo: '/certificates/the-linux-foundation.webp',
    image: '/certificates/OpenAPI-certificate.jpg',
  },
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
    title: 'Python for Beginners',
    issuer: 'University of Moratuwa (CODL)',
    date: 'August 2025',
    logo: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/UOM%20python%20certificate.jpg',
    image: 'https://raw.githubusercontent.com/RashmiRathnayaka/My-Certificates/main/certificates/UOM%20python%20certificate.jpg',
  },
];
