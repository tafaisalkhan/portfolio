export type Experience = {
  company: string
  role: string
  period: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    company: 'iVolve Technology',
    role: 'Software Architect',
    period: 'January 2021 – May 2026',
    highlights: [
      'Hands-on architecture and backend development for Cloud7',
      'Java/Spring Boot microservices and enterprise integrations',
      'Multi-cloud provisioning and management',
      'Payment gateway integration architecture',
      'Technical mentoring and code reviews',
    ],
  },
  {
    company: 'Cloudways',
    role: 'Lead Engineer',
    period: 'November 2018 – December 2020',
    highlights: ['Managed cloud hosting platform development', 'Backend integrations and engineering delivery'],
  },
  {
    company: '10Pearls',
    role: 'Senior Software Engineer',
    period: 'July 2018 – October 2018',
    highlights: ['Java backend development', 'Salesforce-related integrations', 'JavaScript frontend development'],
  },
  {
    company: 'Mauqah Technology LLC',
    role: 'Senior Software Developer / Team Lead',
    period: 'September 2015 – January 2018',
    highlights: ['Technical leadership', 'Project delivery', 'Client collaboration'],
  },
  {
    company: 'Folio3',
    role: 'Senior Software Engineer',
    period: 'July 2008 – April 2015',
    highlights: ['Enterprise web and mobile development', 'Full software development lifecycle'],
  },
]
