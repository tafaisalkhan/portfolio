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
  /** Structured architectural decision records. */
  decisions?: { title: string; detail: string }[]
  /** Theme-aware reference architecture diagram. */
  diagram?: { light: string; dark: string; alt: string; caption: string }
}

export const projects: Project[] = [
  {
    slug: 'cloud7',
    name: 'Cloud7',
    category: 'Multi-Cloud Orchestration & Billing',
    featured: true,
    purpose:
      'Enterprise multi-cloud platform supporting cloud provisioning, management, billing, contracts, IAM, and third-party integrations on Kubernetes.',
    role: 'Software Architect — hands-on architecture and backend development',
    contributions: [
      'Designed and implemented Java/Spring Boot microservices across API Gateway, BFF, Orchestrator, Billing, Contract, and User services',
      'Implemented SSO authentication on Keycloak (OIDC & SAML) while engineering fine-grained authorization directly inside Cloud7',
      'Built Redis-backed caching and API rate limiting to protect services and stabilize response times under load',
      'Integrated Apache Kafka for decoupled, event-driven messaging across internal microservices',
      'Architected OpenStack, Huawei Cloud, and VMware integrations using abstract classes and the Factory Method pattern',
      'Implemented payment gateway integrations with the Strategy pattern so billing workflows stay decoupled from specific payment providers',
      'Containerized microservices and automated Kubernetes deployments using Jenkins CI/CD pipelines and Argo CD',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Microservices',
      'Apache Kafka',
      'Redis',
      'Keycloak',
      'OIDC',
      'SAML',
      'Kubernetes',
      'Jenkins',
      'Argo CD',
      'OpenStack',
      'Huawei Cloud',
      'VMware',
    ],
    architecture: [
      'API Gateway with Redis-backed rate limiting as the single entry point for client traffic',
      'Backend for Frontend (BFF) layer tailoring responses to web and client applications',
      'Keycloak handling enterprise authentication (OIDC & SAML SSO), paired with fine-grained domain authorization managed inside Cloud7',
      'Orchestrator, Billing, Contract, and User microservices built in Java/Spring Boot and deployed on Kubernetes via Jenkins CI/CD and Argo CD',
      'Apache Kafka event backbone for asynchronous internal microservice communication',
      'Multi-cloud provider abstraction using abstract classes and the Factory Method pattern (OpenStack, Huawei Cloud, VMware)',
      'Payment gateway abstraction using the Strategy pattern to swap or add payment providers without modifying core billing logic',
    ],
    decisions: [
      {
        title: 'Authentication on Keycloak, Authorization in Cloud7',
        detail:
          'Delegated identity federation and SSO (OIDC & SAML) to Keycloak while keeping domain-level authorization inside Cloud7 for full control over multi-tenant roles, contracts, and resource permissions.',
      },
      {
        title: 'Factory Method for Multi-Cloud Providers',
        detail:
          'Encapsulated OpenStack, Huawei Cloud, and VMware behind abstract base classes and a Factory Method so onboarding a new cloud provider requires no changes to orchestration callers.',
      },
      {
        title: 'Strategy Pattern for Payment Gateways',
        detail:
          'Modeled payment processors as interchangeable strategies, decoupling the Billing service from provider-specific checkout, webhook, and settlement APIs.',
      },
      {
        title: 'Event-Driven Messaging with Apache Kafka',
        detail:
          'Used Kafka for internal asynchronous messaging across provisioning, billing, contract, and user workflows to keep services loosely coupled.',
      },
      {
        title: 'Redis Caching & Rate Limiting',
        detail:
          'Applied Redis for distributed caching and request rate limiting to safeguard upstream APIs and maintain predictable latency.',
      },
      {
        title: 'Kubernetes Deployment with Jenkins & Argo CD',
        detail:
          'Automated container builds and CI/CD pipelines with Jenkins and declarative GitOps deployments to Kubernetes using Argo CD for independent scaling and resilient rollouts.',
      },
    ],
    diagram: {
      light: '/images/architecture-light.png',
      dark: '/images/architecture-dark.png',
      alt: 'Reference Cloud7 microservices architecture featuring BFF, Keycloak (OIDC/SAML), Spring Boot services, Apache Kafka, Redis caching and rate limiting, multi-cloud Factory Method providers, Strategy Pattern payment gateways, MySQL, and Kubernetes.',
      caption: 'Reference architecture pattern reflecting the Cloud7 microservices stack. Click to enlarge.',
    },
  },
  {
    slug: 'cloudways',
    name: 'Cloudways',
    category: 'Managed Cloud Hosting',
    featured: true,
    purpose:
      'Managed cloud hosting platform enabling customers to deploy, scale, and monitor web applications across cloud providers.',
    role: 'Lead Engineer — full-stack platform development and AWS cloud integrations',
    contributions: [
      'Built and maintained managed cloud hosting platform features using PHP (Laravel) on the backend and Angular on the frontend',
      'Containerized development and service workflows with Docker',
      'Implemented scheduled AWS Lambda functions for daily product heartbeat checks and operational visibility',
      'Used Amazon SQS for asynchronous, decoupled cloud resource provisioning workflows',
      'Managed relational application data and backend integrations backed by Amazon RDS',
      'Led engineering delivery and backend integrations across the platform',
    ],
    technologies: ['PHP', 'Laravel', 'Angular', 'Docker', 'AWS Lambda', 'Amazon SQS', 'Amazon RDS', 'Cloud Hosting'],
    architecture: [
      'PHP/Laravel backend APIs paired with an Angular web application for managing servers and hosted applications',
      'Amazon SQS queues decoupling user-facing requests from asynchronous cloud resource provisioning jobs',
      'Scheduled AWS Lambda functions executing daily product heartbeat checks',
      'Amazon RDS serving as the managed relational database layer for platform state and configuration',
      'Dockerized environments supporting consistent builds and service delivery',
    ],
    decisions: [
      {
        title: 'Asynchronous Provisioning with Amazon SQS',
        detail:
          'Decoupled long-running cloud resource provisioning from synchronous web requests using SQS queues, improving reliability, retry handling, and user responsiveness.',
      },
      {
        title: 'Serverless Daily Heartbeats with AWS Lambda',
        detail:
          'Offloaded recurring daily product heartbeat checks to AWS Lambda so scheduled monitoring runs reliably without consuming core application server capacity.',
      },
      {
        title: 'Managed Relational Persistence on Amazon RDS',
        detail:
          'Used Amazon RDS for durable, managed relational storage alongside Dockerized PHP/Laravel services and an Angular frontend.',
      },
    ],
  },
  {
    slug: 'eureka',
    name: 'Eureka',
    category: 'Atlassian Confluence Plugin',
    featured: true,
    purpose:
      'An Atlassian Confluence plugin extending collaboration workflows and integrating with Confluence and Jira.',
    role: 'Team Lead & Software Engineer — Confluence plugin development',
    contributions: [
      'Developed the Eureka Confluence plugin using Java and the Confluence Plugin Framework',
      'Led engineering delivery and plugin development for Atlassian Confluence',
      'Engineered integrations with Atlassian Confluence and Jira APIs',
    ],
    technologies: ['Java', 'J2EE', 'Confluence Plugin Framework', 'Confluence API', 'Jira API'],
    architecture: [
      'Atlassian Confluence plugin built in Java / J2EE on top of the Confluence Plugin Framework',
      'Direct integrations with Atlassian Confluence and Jira APIs',
    ],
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
    role: 'Frontend Engineer',
    contributions: ['Frontend web application development using JavaScript'],
    technologies: ['JavaScript'],
  },
  {
    slug: 'media-morph',
    name: 'Media Morph',
    category: 'Media Industry SaaS',
    featured: false,
    purpose: 'A software-as-a-service product for the media industry.',
    role: 'Software Engineer',
    contributions: ['Backend Java application development using the Struts and Hibernate frameworks'],
    technologies: ['Java', 'Struts', 'Hibernate'],
  },
  {
    slug: 'websilo',
    name: 'Websilo',
    category: 'Secure Document Delivery',
    featured: false,
    purpose: 'A product focused on secure delivery of documents.',
    role: 'Software Engineer',
    contributions: ['Enterprise portal development for secure document delivery using Java and Apache Jetspeed'],
    technologies: ['Java', 'Apache Jetspeed'],
  },
  {
    slug: 'kabuto',
    name: 'Kabuto',
    category: 'Mobile Team Workspace',
    featured: false,
    purpose: 'A mobile workspace for teams.',
    role: 'Android Developer',
    contributions: ['Android mobile application development for the team workspace'],
    technologies: ['Android'],
  },
  {
    slug: 'walking-adventure',
    name: 'Walking Adventure',
    category: 'Location-Based Mobile Game',
    featured: false,
    purpose: 'A location-based mobile game.',
    role: 'Software Engineer',
    contributions: ['Developed Struts-based RESTful backend APIs powering the location-based mobile game'],
    technologies: ['Java', 'Struts', 'REST API'],
  },
]

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
