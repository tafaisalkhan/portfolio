export type SkillLevel = 'production' | 'emerging'

export type SkillGroup = {
  id: string
  title: string
  description: string
  level: SkillLevel
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side services, APIs, and enterprise integrations.',
    level: 'production',
    skills: ['Java', 'Spring Boot', 'Spring Framework', 'Node.js', 'PHP', 'Laravel', 'C#'],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    description: 'Patterns for scalable, extensible, and secure systems.',
    level: 'production',
    skills: [
      'Microservices',
      'Distributed Systems',
      'Event-Driven Architecture',
      'Apache Kafka',
      'API Gateway',
      'Backend for Frontend',
      'Keycloak',
      'OIDC',
      'OAuth 2.0',
      'SAML',
      'Rate Limiting',
      'Cloud Integrations',
      'REST API',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description: 'Provisioning, containerization, and delivery pipelines.',
    level: 'production',
    skills: [
      'AWS',
      'AWS Lambda',
      'Amazon SQS',
      'Amazon RDS',
      'Azure',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Argo CD',
      'CI/CD',
      'OpenStack',
      'Huawei Cloud',
      'VMware',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Interfaces for enterprise and customer-facing products.',
    level: 'production',
    skills: ['Angular', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    description: 'Relational stores, document databases, and distributed caching.',
    level: 'production',
    skills: ['Redis', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'],
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Native and cross-platform mobile applications.',
    level: 'production',
    skills: ['Android', 'Ionic', 'Cross-Platform Development'],
  },
  {
    id: 'ai',
    title: 'AI & Emerging Technologies',
    description: 'Active R&D, prototyping, and hands-on exploration.',
    level: 'emerging',
    skills: ['OpenAI APIs', 'Spring AI', 'RAG', 'MCP'],
  },
]
