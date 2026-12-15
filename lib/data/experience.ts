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
      'Hands-on architecture and Java/Spring Boot microservices development for Cloud7, deployed on Kubernetes via Jenkins CI/CD and Argo CD',
      'Implemented enterprise authentication on Keycloak (OIDC & SAML) paired with domain-level authorization in Cloud7',
      'Built asynchronous internal microservice communication with Apache Kafka and Redis-backed caching & API rate limiting',
      'Architected multi-cloud provisioning (OpenStack, Huawei Cloud, VMware) using abstract classes and the Factory Method pattern',
      'Designed extensible payment gateway integrations using the Strategy pattern to decouple billing from providers',
      'Led technical mentoring, architecture reviews, and code reviews',
    ],
  },
  {
    company: 'Cloudways',
    role: 'Lead Engineer',
    period: 'November 2018 – December 2020',
    highlights: [
      'Led full-stack development on the managed cloud hosting platform using PHP (Laravel), Angular, and Docker',
      'Implemented asynchronous cloud resource provisioning workflows powered by Amazon SQS',
      'Built scheduled AWS Lambda functions for daily product heartbeat monitoring',
      'Worked with Amazon RDS for managed relational database operations and backend integrations',
    ],
  },
  {
    company: '10Pearls',
    role: 'Senior Software Engineer',
    period: 'July 2018 – October 2018',
    highlights: ['Java backend development', 'Salesforce-related integrations', 'JavaScript frontend development'],
  },
  {
    company: 'Mauqah Technology LLC',
    role: 'Team Lead / Senior Software Engineer',
    period: 'September 2015 – January 2018',
    highlights: ['Technical leadership', 'Project delivery', 'Client collaboration'],
  },
  {
    company: 'Folio3',
    role: 'Software Engineer / Senior Software Engineer',
    period: 'July 2008 – April 2015',
    highlights: ['Enterprise web and mobile development', 'Full software development lifecycle'],
  },
]
