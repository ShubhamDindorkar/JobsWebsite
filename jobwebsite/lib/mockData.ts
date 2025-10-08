import { Job } from '@/types/job';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120k - $180k',
    description: 'We are looking for a talented Senior Frontend Developer to join our growing team. You will be responsible for building high-quality web applications using modern frameworks.',
    requirements: [
      '5+ years of experience with React',
      'Strong knowledge of TypeScript',
      'Experience with Next.js',
      'Understanding of responsive design',
      'Excellent problem-solving skills'
    ],
    responsibilities: [
      'Develop and maintain web applications',
      'Collaborate with design and backend teams',
      'Write clean, maintainable code',
      'Participate in code reviews',
      'Mentor junior developers'
    ],
    postedDate: '2025-10-01',
    applyLink: 'https://example.com/apply/1',
    category: 'Engineering'
  },
  {
    id: '2',
    title: 'Product Manager',
    company: 'InnovateLab',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130k - $170k',
    description: 'Join our product team to define and execute the product strategy for our flagship SaaS platform.',
    requirements: [
      '3+ years of product management experience',
      'Experience with agile methodologies',
      'Strong analytical skills',
      'Excellent communication skills',
      'B2B SaaS experience preferred'
    ],
    responsibilities: [
      'Define product roadmap and strategy',
      'Work with engineering and design teams',
      'Analyze user feedback and data',
      'Present to stakeholders',
      'Drive product launches'
    ],
    postedDate: '2025-10-03',
    applyLink: 'https://example.com/apply/2',
    category: 'Product'
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'Remote',
    type: 'Remote',
    salary: '$90k - $130k',
    description: 'We\'re seeking a creative UX/UI Designer to craft beautiful and intuitive user experiences.',
    requirements: [
      '4+ years of UX/UI design experience',
      'Proficiency in Figma and Adobe Creative Suite',
      'Strong portfolio demonstrating user-centered design',
      'Understanding of design systems',
      'Experience with user research'
    ],
    responsibilities: [
      'Create wireframes and prototypes',
      'Conduct user research and testing',
      'Design responsive interfaces',
      'Collaborate with developers',
      'Maintain design systems'
    ],
    postedDate: '2025-10-05',
    applyLink: 'https://example.com/apply/3',
    category: 'Design'
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'DataCo',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$140k - $190k',
    description: 'Join our data team to build predictive models and extract insights from large datasets.',
    requirements: [
      'MS/PhD in Computer Science or related field',
      'Strong Python and SQL skills',
      'Experience with ML frameworks (TensorFlow, PyTorch)',
      'Statistical analysis expertise',
      'Experience with big data tools'
    ],
    responsibilities: [
      'Develop machine learning models',
      'Analyze complex datasets',
      'Present findings to stakeholders',
      'Collaborate with engineering teams',
      'Optimize model performance'
    ],
    postedDate: '2025-10-04',
    applyLink: 'https://example.com/apply/4',
    category: 'Data Science'
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$130k - $170k',
    description: 'Help us build and maintain scalable cloud infrastructure and CI/CD pipelines.',
    requirements: [
      '4+ years of DevOps experience',
      'Strong knowledge of AWS/Azure/GCP',
      'Experience with Kubernetes and Docker',
      'Proficiency in Infrastructure as Code',
      'Scripting skills (Python, Bash)'
    ],
    responsibilities: [
      'Manage cloud infrastructure',
      'Build and maintain CI/CD pipelines',
      'Monitor system performance',
      'Implement security best practices',
      'Automate deployment processes'
    ],
    postedDate: '2025-10-02',
    applyLink: 'https://example.com/apply/5',
    category: 'Engineering'
  },
  {
    id: '6',
    title: 'Marketing Manager',
    company: 'GrowthCo',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$100k - $140k',
    description: 'Lead our marketing efforts to drive brand awareness and customer acquisition.',
    requirements: [
      '5+ years of marketing experience',
      'Experience with digital marketing',
      'Strong analytical skills',
      'Content marketing expertise',
      'B2B experience preferred'
    ],
    responsibilities: [
      'Develop marketing strategies',
      'Manage marketing campaigns',
      'Analyze campaign performance',
      'Work with sales team',
      'Manage marketing budget'
    ],
    postedDate: '2025-09-28',
    applyLink: 'https://example.com/apply/6',
    category: 'Marketing'
  },
  {
    id: '7',
    title: 'Backend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$110k - $160k',
    description: 'Build scalable backend services and APIs for our platform.',
    requirements: [
      '4+ years of backend development experience',
      'Strong knowledge of Node.js or Python',
      'Database design expertise',
      'RESTful API development',
      'Microservices architecture experience'
    ],
    responsibilities: [
      'Develop backend services and APIs',
      'Design database schemas',
      'Optimize application performance',
      'Write unit and integration tests',
      'Collaborate with frontend team'
    ],
    postedDate: '2025-10-06',
    applyLink: 'https://example.com/apply/7',
    category: 'Engineering'
  },
  {
    id: '8',
    title: 'Sales Executive',
    company: 'SalesPro',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$80k - $120k + Commission',
    description: 'Drive revenue growth by selling our enterprise solutions to Fortune 500 companies.',
    requirements: [
      '3+ years of B2B sales experience',
      'Proven track record of meeting quotas',
      'Excellent communication skills',
      'Experience with CRM systems',
      'Enterprise sales experience preferred'
    ],
    responsibilities: [
      'Identify and qualify leads',
      'Conduct product demonstrations',
      'Negotiate contracts',
      'Maintain client relationships',
      'Achieve sales targets'
    ],
    postedDate: '2025-10-07',
    applyLink: 'https://example.com/apply/8',
    category: 'Sales'
  },
  {
    id: '9',
    title: 'Mobile Developer',
    company: 'AppWorks',
    location: 'Remote',
    type: 'Remote',
    salary: '$110k - $150k',
    description: 'Create amazing mobile experiences for iOS and Android platforms.',
    requirements: [
      '4+ years of mobile development experience',
      'Proficiency in React Native or Flutter',
      'iOS and Android development knowledge',
      'Experience with mobile UI/UX best practices',
      'App Store deployment experience'
    ],
    responsibilities: [
      'Develop cross-platform mobile apps',
      'Implement new features',
      'Fix bugs and optimize performance',
      'Work with API team',
      'Publish apps to stores'
    ],
    postedDate: '2025-10-05',
    applyLink: 'https://example.com/apply/9',
    category: 'Engineering'
  },
  {
    id: '10',
    title: 'Content Writer',
    company: 'ContentHub',
    location: 'Remote',
    type: 'Part-time',
    salary: '$50k - $70k',
    description: 'Create engaging content for our blog, social media, and marketing materials.',
    requirements: [
      '2+ years of content writing experience',
      'Excellent writing and editing skills',
      'SEO knowledge',
      'Experience with CMS platforms',
      'Tech industry experience preferred'
    ],
    responsibilities: [
      'Write blog posts and articles',
      'Create social media content',
      'Edit and proofread content',
      'Optimize content for SEO',
      'Collaborate with marketing team'
    ],
    postedDate: '2025-10-01',
    applyLink: 'https://example.com/apply/10',
    category: 'Content'
  },
  {
    id: '11',
    title: 'Security Engineer',
    company: 'SecureNet',
    location: 'Washington, DC',
    type: 'Full-time',
    salary: '$150k - $200k',
    description: 'Protect our systems and data from security threats.',
    requirements: [
      '5+ years of security engineering experience',
      'Strong knowledge of security protocols',
      'Penetration testing experience',
      'Security certifications (CISSP, CEH)',
      'Incident response expertise'
    ],
    responsibilities: [
      'Conduct security assessments',
      'Implement security measures',
      'Monitor for security threats',
      'Respond to incidents',
      'Train teams on security best practices'
    ],
    postedDate: '2025-09-30',
    applyLink: 'https://example.com/apply/11',
    category: 'Security'
  },
  {
    id: '12',
    title: 'HR Manager',
    company: 'PeopleFirst',
    location: 'Los Angeles, CA',
    type: 'Full-time',
    salary: '$90k - $120k',
    description: 'Lead our HR department and foster a positive company culture.',
    requirements: [
      '6+ years of HR experience',
      'Strong knowledge of employment law',
      'Experience with HRIS systems',
      'Excellent interpersonal skills',
      'Change management experience'
    ],
    responsibilities: [
      'Manage recruitment process',
      'Handle employee relations',
      'Develop HR policies',
      'Conduct performance reviews',
      'Support organizational development'
    ],
    postedDate: '2025-10-03',
    applyLink: 'https://example.com/apply/12',
    category: 'Human Resources'
  }
];

export const getJobById = (id: string): Job | undefined => {
  return mockJobs.find(job => job.id === id);
};

export const searchJobs = (keyword?: string, location?: string): Job[] => {
  return mockJobs.filter(job => {
    const matchesKeyword = !keyword || 
      job.title.toLowerCase().includes(keyword.toLowerCase()) ||
      job.company.toLowerCase().includes(keyword.toLowerCase()) ||
      job.description.toLowerCase().includes(keyword.toLowerCase());
    
    const matchesLocation = !location || 
      job.location.toLowerCase().includes(location.toLowerCase());
    
    return matchesKeyword && matchesLocation;
  });
};

export const getRelatedJobs = (job: Job, limit: number = 3): Job[] => {
  return mockJobs
    .filter(j => j.id !== job.id && (j.company === job.company || j.category === job.category))
    .slice(0, limit);
};

