export type PortfolioLink = {
  label: string
  href: string
}

export type PortfolioEntry = {
  id: string
  title: string
  organization?: string
  period?: string
  icon?: string
  achievement?: string
  description?: string
  highlights?: string[]
  tags?: string[]
  links?: PortfolioLink[]
}

type SkillGroup = {
  id: string
  title: string
  tools: string[]
  moreTools?: string[]
}

type Portfolio = {
  name: { first: string; last: string; nickname: string }
  profilePicture: { file: string; alt: string }
  role: string
  intro: string
  location: string
  years: number
  about: string[]
  focus: SkillGroup & { notes: { name: string; text: string }[] }
  skills: SkillGroup[]
  experience: PortfolioEntry[]
  education: PortfolioEntry[]
  projects: PortfolioEntry[]
  certifications: PortfolioEntry[]
  resume: { file: string }
  contact: { email: string; links: (PortfolioLink & { icon?: string })[] }
}

export const portfolio: Portfolio = {
  name: { first: 'Vignesh', last: 'Natarajan', nickname: 'Vin' },
  profilePicture: { file: 'vignesh-natarajan.jpg', alt: 'Portrait of Vignesh Natarajan' },
  role: 'Software Developer & AI UserOps SME',
  intro: 'I’m a software developer and AI UserOps SME at Accenture. I’m prototyping agents that investigate API failures, test fixes, and flag cases for human review.',
  location: 'Ontario, Canada',
  years: 4,
  about: [
    'I work with a leading AI client at Accenture, investigating enterprise issues across application code, SDKs, and APIs. I built a Python and FastAPI tool that replays failed requests and flags errors.',
    'That work shapes what I’m building now. I’m exploring how agents can choose the right diagnostic tool, evaluate the evidence, and know when to involve a person.',
  ],
  focus: {
    id: 'agentic-ai',
    title: 'Agentic AI skills I’m building',
    notes: [
      {name:'Plan an investigation',text:'Break an API failure into checks the agent can perform. Start with the request, the response, and the contract the endpoint expects.'},
      {name:'Choose a tool',text:'Use schema validation for malformed requests. For a rate limit, inspect the retry window before making another call.'},
      {name:'Verify or hand off',text:'Check the result against the original failure. When evidence is missing, stop and pass the trace to an engineer.'},
    ],
    tools: ['Task planning', 'Tool selection', 'Schema validation', 'Retry policies', 'Human handoff'],
  },
  skills: [
    {
      id: 'languages-frameworks',
      title: 'Software Development',
      tools: ['Python', 'C#/.NET', 'SQL', 'FastAPI'],
      moreTools: ['Flask', 'React'],
    },
    {
      id: 'apis-integrations',
      title: 'APIs & Integrations',
      tools: ['REST APIs', 'SDKs', 'Authentication', 'SSO'],
      moreTools: ['Request Replay', '2FA', 'Postman', 'cURL'],
    },
    {
      id: 'diagnostics-support',
      title: 'Debugging & Diagnostics',
      tools: ['Source Code Analysis', 'Log Analysis', 'Root Cause Analysis'],
      moreTools: ['Defect Reproduction', 'SDK Troubleshooting', 'API Integration Testing'],
    },
    {
      id: 'monitoring-userops',
      title: 'Observability',
      tools: ['Grafana', 'Datadog', 'API Latency Analysis'],
      moreTools: ['ServiceNow', 'Jira', 'Salesforce', 'Engineering Escalations'],
    },
    {
      id: 'databases',
      title: 'Databases & SQL',
      tools: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Query Tuning'],
      moreTools: ['Stored Procedures', 'CTEs', 'Data Validation'],
    },
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      tools: ['AWS', 'Azure DevOps', 'Docker', 'Git', 'Linux'],
      moreTools: ['CI/CD', 'GitHub', 'S3', 'IAM', 'Lambda', 'Glue', 'Athena'],
    },
  ],

  experience: [
    {
      id: 'accenture-ai-userops',
      title: 'Enterprise AI UserOps (Technical Support SME)',
      organization: 'Accenture',
      icon: 'organizations/accenture.png',
      period: 'Jan 2026 – Present',
      achievement: 'Built a Python tool to replay and diagnose failed API requests.',
      description: 'I investigate enterprise escalations involving REST API integrations, authentication, single sign-on (SSO), and application performance on an AI platform.',
      highlights: [
        'Built a Python diagnostic application with FastAPI that replays failed API requests, analyzes responses, and flags errors automatically.',
        'Use application logs to trace failed requests through customer code, SDK implementations, and product source code.',
        'Run controlled tests to distinguish configuration errors from software defects. Document reproduction steps, logs, and test results so engineers can verify each defect.',
        'Improved Grafana dashboards and documented how to investigate API latency, helping frontline teams resolve issues without unnecessary engineering escalations.',
      ],
      tags: ['Python', 'API Diagnostics', 'FastAPI', 'REST APIs', 'SDK Debugging', 'SSO', 'Grafana'],
    },
    {
      id: 'windsor-data-engineering-intern',
      title: 'Data Engineer Intern',
      organization: 'University of Windsor',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2025 – Aug 2025',
      achievement: 'Automated data collection from public APIs.',
      description: 'Built a data pipeline and dashboard for Greatlakes Greenhouses Inc. in Ontario.',
      highlights: [
        'Automated data collection from public REST APIs with Python.',
        'Used pandas to clean and structure API responses before loading the data into internal systems.',
        'Refactored the pipeline into reusable modules and optimized data transformations to improve performance.',
        'Built interactive Streamlit dashboards to track operational metrics and trends.',
      ],
      tags: ['Python', 'pandas', 'ETL', 'REST APIs', 'Streamlit'],
    },
    {
      id: 'cognizant-software-engineer',
      title: 'Associate (Software Development)',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Jul 2020 – Apr 2023',
      achievement: 'Helped cut resolution time by 25% with automated validation.',
      description: 'I developed enterprise backend services and resolved integration failures across REST APIs, external systems, and SQL Server.',
      highlights: [
        'Developed REST APIs and implemented business logic in C#/.NET to integrate enterprise applications with external systems.',
        'Traced integration failures to application code, implemented fixes, and verified API behavior during system integration and user acceptance testing.',
        'Investigated ETL failures on AWS and wrote Python scripts to detect inconsistent records automatically, contributing to a 25% reduction in resolution time.',
        'Designed SQL Server schemas and optimized stored procedures, functions, and views using common table expressions (CTEs) and queries spanning 15+ tables.',
      ],
      tags: ['C#/.NET', 'REST APIs', 'Python', 'SQL Server', 'AWS'],
    },
    {
      id: 'cognizant-intern',
      title: 'Data Analyst Intern',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Feb 2020 – Jun 2020',
      achievement: 'Verified data integrity across 500+ files.',
      description: 'I investigated batch processing failures and validated data migrations across source and target systems.',
      highlights: [
        'Traced failed ETL and batch jobs to schema mismatches and inconsistent data values.',
        'Mapped source fields to target schemas and wrote SQL transformations to prepare records for migration.',
        'Compared 1,000+ migrated records with their source values to verify field mappings and transformation logic.',
        'Checked data integrity across 500+ files to identify inconsistencies during integration.',
      ],
      tags: ['SQL', 'Batch Processing', 'Schema Mapping', 'Data Validation'],
    },
  ],
  education: [
    {
      id: 'university-of-windsor-applied-computing',
      title: 'Master of Applied Computing',
      organization: 'University of Windsor · Windsor, ON',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2024 – Aug 2025',
    },
    {
      id: 'srm-computer-science-engineering',
      title: 'Bachelor of Technology in Computer Science & Engineering',
      organization: 'SRM Institute of Science & Technology',
      icon: 'organizations/srm-institute.png',
      period: 'Jul 2016 – Jun 2020',
    },
  ],
  projects: [
    {
      id: 'filterit',
      title: 'FilterIt',
      description: 'A privacy tool that detects and redacts personal information in documents before sending text to a language model.',
      highlights: [
        'Integrated spaCy and OpenAI APIs to automate PII detection and redaction.',
        'Added two-factor authentication and documented the app architecture, API integrations, database interactions, and data flows.',
      ],
      tags: ['Python', 'Flask', 'React', 'MongoDB', 'spaCy', 'OpenAI APIs'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/vicky-vn/filterIt' },
      ],
    },
    {
      id: 'cryptoxtract',
      title: 'CryptoXtract',
      description: 'A containerized ETL pipeline that turns CoinGecko market data into an analytics-ready PostgreSQL dataset.',
      tags: ['Python', 'dbt', 'Apache Airflow', 'PostgreSQL', 'Docker'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/vicky-vn/CryptoXtract' },
      ],
    },
  ],
  certifications: [
    {
      id: 'microsoft-fabric-data-engineer',
      title: 'Microsoft Certified: Fabric Data Engineer Associate',
      organization: 'Microsoft Fabric',
      period: '2025',
      icon: 'badges/microsoft-fabric.svg',
      links: [{ label: 'View credential', href: 'https://learn.microsoft.com/api/credentials/share/en-gb/VigneshNatarajan-9519/F8CABD9BBE75DA01?sharingId=E19FBC24B7352431' }],
    },
    {
      id: 'aws-data-engineer-associate',
      title: 'AWS Certified Data Engineer – Associate',
      organization: 'Amazon Web Services',
      period: '2025',
      icon: 'badges/aws-data-engineer.png',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ec5113dd-c63f-4240-b2e9-87be97fcf259/public_url' }],
    },
    {
      id: 'microsoft-azure-data-fundamentals',
      title: 'Microsoft Certified: Azure Data Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/b96a886b-77e9-494e-a216-720215cb18ba/public_url' }],
    },
    {
      id: 'microsoft-azure-ai-fundamentals',
      title: 'Microsoft Certified: Azure AI Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/77da1e90-07a5-4bec-b983-f3839839bd5e/public_url' }],
    },
    {
      id: 'microsoft-power-platform-fundamentals',
      title: 'Microsoft Certified: Power Platform Fundamentals',
      organization: 'Microsoft Power Platform',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ae1bb6f3-da67-4ac1-a8f9-c322292d3fc7/public_url' }],
    },
    {
      id: 'microsoft-azure-fundamentals',
      title: 'Microsoft Certified: Azure Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/f2c921ea-a486-4f74-bec6-4f8e6d08ed0c/public_url' }],
    },
  ],
  resume: { file: 'Vignesh_Natarajan_Resume.pdf' },
  contact: {
    email: 'vikky33.nv@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/vicky-vn', icon: 'contact/linkedin.svg' },
      { label: 'GitHub', href: 'https://github.com/vicky-vn', icon: 'contact/github.svg' },
      { label: 'Credly', href: 'https://www.credly.com/users/vicky-vn', icon: 'contact/credly.svg' },
    ],
  },
}

export const fullName = [portfolio.name.first, portfolio.name.last].filter(Boolean).join(' ')
export const profilePictureUrl = publicFileUrl(portfolio.profilePicture.file)
export const resumeUrl = publicFileUrl(portfolio.resume.file)

export function publicFileUrl(file: string) {
  const path = file.trim().replace(/^\/+/, '')
  return path ? import.meta.env.BASE_URL + path : ''
}
