export type Project = {
  slug: string
  name: string
  category: string
  featured: boolean
  /** Problem or purpose of the product. */
  purpose: string
  /** Personal role on the engagement. */
  role: string
  contributions: string[]
  technologies: string[]
  /** Only populated when the architecture is documented. */
  architecture?: string[]
}

export const projects: Project[] = [
  {
    slug: 'cloud7',
    name: 'Cloud7',
    category: 'Multi-Cloud Orchestration & Billing',
    featured: true,
    purpose:
      'Enterprise platform supporting cloud provisioning, management, billing, contracts, users, and third-party integrations.',
    role: 'Software Architect — hands-on architecture and backend development',
    contributions: [
      'Designed and implemented Java/Spring Boot microservices',
      'Integrated OpenStack, Huawei Cloud, and VMware',
      'Used abstract classes and the Factory Pattern for extensible provider integrations',
      'Designed payment gateway integration abstractions',
      'Worked on API Gateway, BFF, Orchestrator, Billing, Contract, and User services',
    ],
    technologies: ['Java', 'Spring Boot', 'Microservices', 'OpenStack', 'Huawei Cloud', 'VMware'],
    architecture: [
      'API Gateway as the single entry point for client traffic',
      'Backend for Frontend (BFF) layer tailoring APIs to client applications',
      'Orchestrator service coordinating provisioning workflows across providers',
      'Dedicated Billing, Contract, and User services',
      'Provider integrations built on abstract classes and the Factory Pattern so new clouds can be added without changing callers',
      'Payment gateway abstraction decoupling billing from individual payment providers',
    ],
  },
  {
    slug: 'cloudways',
    name: 'Cloudways',
    category: 'Managed Cloud Hosting',
    featured: true,
    purpose:
      'Engineering contributions to a managed cloud hosting platform, backend integrations, and scalable service delivery.',
    role: 'Lead Engineer',
    contributions: ['Managed cloud hosting platform development', 'Backend integrations and engineering delivery'],
    technologies: ['Backend Integrations', 'Cloud Hosting'],
  },
  {
    slug: 'eureka',
    name: 'Eureka',
    category: 'Web & Mobile Collaboration',
    featured: true,
    purpose: 'A collaboration product involving web and mobile interfaces.',
    role: 'Team leadership and engineering',
    contributions: [
      'Led the engineering team across web and mobile interfaces',
      'Engineering for integrations with Confluence and JIRA APIs',
    ],
    technologies: ['J2EE', 'Spring', 'Angular', 'Ionic', 'Android', 'iOS', 'Confluence API', 'JIRA API'],
  },
  {
    slug: 'mercedes-benz-van-configurator',
    name: 'Mercedes-Benz Van Configurator',
    category: 'Automotive Web Application',
    featured: true,
    purpose: 'A vehicle configuration experience for Mercedes-Benz vans.',
    role: 'Frontend team lead',
    contributions: ['Frontend team leadership for the vehicle configuration experience'],
    technologies: ['Spring', 'Thymeleaf', 'jQuery'],
  },
  {
    slug: 'progressive-beef',
    name: 'Progressive Beef (Zoetis)',
    category: 'Enterprise Quality Assurance',
    featured: true,
    purpose: 'An enterprise quality assurance application.',
    role: 'Software engineering',
    contributions: ['Java/J2EE application development with Spring and Apache CXF services'],
    technologies: ['Java/J2EE', 'Spring', 'Apache CXF', 'JDBC', 'MySQL'],
  },
  {
    slug: 'plumgrid',
    name: 'PlumGrid',
    category: 'Network Virtualization',
    featured: true,
    purpose: 'A web application in the network virtualization domain.',
    role: 'Software engineering',
    contributions: ['J2EE application development using Struts 2 and Hibernate'],
    technologies: ['J2EE', 'Struts 2', 'Hibernate', 'MySQL'],
  },
  {
    slug: 'media-morph',
    name: 'Media Morph',
    category: 'Media Industry SaaS',
    featured: false,
    purpose: 'A software-as-a-service product for the media industry.',
    role: 'Software engineering',
    contributions: ['Engineering contributions as part of the delivery team'],
    technologies: [],
  },
  {
    slug: 'websilo',
    name: 'Websilo',
    category: 'Secure Document Delivery',
    featured: false,
    purpose: 'A product focused on secure delivery of documents.',
    role: 'Software engineering',
    contributions: ['Engineering contributions as part of the delivery team'],
    technologies: [],
  },
  {
    slug: 'kabuto',
    name: 'Kabuto',
    category: 'Mobile Team Workspace',
    featured: false,
    purpose: 'A mobile workspace for teams.',
    role: 'Software engineering',
    contributions: ['Engineering contributions as part of the delivery team'],
    technologies: [],
  },
  {
    slug: 'walking-adventure',
    name: 'Walking Adventure',
    category: 'Location-Based Mobile Game',
    featured: false,
    purpose: 'A location-based mobile game.',
    role: 'Software engineering',
    contributions: ['Engineering contributions as part of the delivery team'],
    technologies: [],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
