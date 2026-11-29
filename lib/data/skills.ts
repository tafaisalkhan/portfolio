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
    skills: ['Java', 'Spring Boot', 'Spring Framework', 'Node.js', 'PHP', 'Laravel', 'REST APIs'],
  },
  {
    id: 'architecture',
    title: 'Architecture',
    description: 'Patterns for scalable, extensible, and secure systems.',
    level: 'production',
    skills: [
      'Microservices',
      'Distributed Systems',
      'API Gateway',
      'Backend for Frontend',
      'Factory Pattern',
      'OAuth 2.0',
      'SAML',
      'Cloud Integrations',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    description: 'Provisioning, containerization, and delivery pipelines.',
    level: 'production',
    skills: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'OpenStack', 'Huawei Cloud', 'VMware'],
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
    title: 'Databases',
    description: 'Relational and document data stores.',
    level: 'production',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL Server'],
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
    description: 'Areas of active exploration and hands-on learning, not yet represented as production delivery.',
    level: 'emerging',
    skills: ['OpenAI APIs', 'Spring AI', 'RAG', 'MCP'],
  },
]
