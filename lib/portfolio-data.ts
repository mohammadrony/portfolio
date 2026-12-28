export type CaseStudyCategory =
  | 'All'
  | 'AI Infrastructure'
  | 'Cloud & Kubernetes'
  | 'DevSecOps';

export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  category: Exclude<CaseStudyCategory, 'All'>;
  summary: string;
  built: string;
  outcome: string;
  stack: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface CapabilityModel {
  id: string;
  name: string;
  focus: string;
  summary: string;
  outcomes: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  url: string;
  summary: string;
}

export const SITE_CONFIG = {
  name: 'Mohammad Rony',
  fullName: 'Mohammad Rony',
  domain: 'mohammadrony.com',
  email: 'contact@mohammadrony.com',
  links: {
    github: 'https://github.com/mohammadrony',
    linkedin: 'https://linkedin.com/in/mohammadrony',
    youtube: 'https://www.youtube.com/@mohammadrony29',
    admin: 'https://admin.mohammadrony.com',
  },
};

export const SPLIT_FLAP_MESSAGES = [
  'AWS, Azure & GCP',
  'Kubernetes & GitOps',
  'AI & GPU Infrastructure',
  'Observability & OpenTelemetry',
  'SOC 2 & ISO 27001',
];

export const CORE_CAPABILITIES = [
  'Cloud & Kubernetes: AWS, Azure, GCP, Kubernetes (EKS, AKS, OpenShift), Terraform, Bicep, ArgoCD, and Kargo.',
  'AI Infrastructure: Multi-tenant LLM gateways (LiteLLM), MCP integrations, GPU inference, and Document AI / OCR pipelines.',
  'Observability: OpenTelemetry instrumentation, OpenObserve, Grafana (Loki, Tempo), and Prometheus.',
  'Security & Compliance: HashiCorp Vault, Kyverno, automated CI/CD security gates, Trivy, SOC 2, and ISO 27001.',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ai-gateway',
    slug: 'multi-tenant-ai-gateway',
    title: 'Multi-Tenant AI Gateway & Observability Platform',
    category: 'AI Infrastructure',
    summary:
      'Unified LLM gateway, MCP client integrations, and organization-scoped telemetry for multi-tenant AI products.',
    built:
      'Production LiteLLM gateway and MCP tooling on Kubernetes with verified org-level OpenTelemetry spans, privacy-safe prompt controls, and an OpenObserve usage dashboard.',
    outcome:
      'Enabled per-organization cost and usage visibility with reliable multi-provider model routing across product teams.',
    stack: ['LiteLLM', 'MCP', 'OpenTelemetry', 'OpenObserve', 'AWS', 'Kubernetes'],
  },
  {
    id: 'document-ai-ocr',
    slug: 'document-ai-ocr-pipeline',
    title: 'Enterprise GPU OCR & Document AI Pipeline',
    category: 'AI Infrastructure',
    summary:
      'Multi-tenant document ingestion platform combining GPU-accelerated OCR, full-text search, and LLM analysis.',
    built:
      'Async OCR orchestration on NVIDIA GPU infrastructure backed by PostgreSQL, S3, OpenSearch, and a Terraform + AWS EKS scale-out architecture.',
    outcome:
      'Delivered reliable extraction and automated document validation for compliance-sensitive B2B workflows.',
    stack: ['PaddleOCR', 'NVIDIA GPU', 'FastAPI', 'OpenSearch', 'AWS', 'Terraform'],
  },
  {
    id: 'cloud-aks-migration',
    slug: 'cloud-migration-gitops',
    title: 'Multi-Cloud Migration & GitOps Platform',
    category: 'Cloud & Kubernetes',
    summary:
      'Migrated a production microservices platform from AWS to private Azure Kubernetes Service with multi-stage GitOps.',
    built:
      'Private Azure AKS cluster with Cilium CNI, modular Azure Bicep, External Secrets, OAuth2/OIDC SSO, ArgoCD, and Kargo promotion.',
    outcome:
      'Reduced legacy cloud overhead while establishing repeatable, auditable deployments across environments.',
    stack: ['Azure', 'Kubernetes', 'Cilium', 'Bicep', 'ArgoCD', 'Kargo'],
  },
  {
    id: 'devsecops-platform',
    slug: 'kubernetes-devsecops-compliance',
    title: 'Production Kubernetes & Automated DevSecOps',
    category: 'DevSecOps',
    summary:
      'Hardened cloud infrastructure, connection pooling, autoscaling, and automated vulnerability remediation.',
    built:
      'Standardized Terraform and Kubernetes modules, HashiCorp Vault TLS, Kyverno policies, Grafana + OpenTelemetry observability, and automated Trivy CVE workflows.',
    outcome:
      'Improved cluster resilience under load and supported SOC 2 Type II and ISO 27001 readiness.',
    stack: ['AWS', 'Kubernetes', 'Terraform', 'Vault', 'Grafana', 'SOC 2', 'ISO 27001'],
  },
];

export const CAPABILITY_MODELS: CapabilityModel[] = [
  {
    id: 'platform',
    name: 'Cloud & Kubernetes Platform Engineering',
    focus: 'Goal-based architecture',
    summary:
      'Designing and shipping clean cloud foundations across AWS, Azure, and GCP that your team can own long term.',
    outcomes: [
      'Production Kubernetes (EKS, AKS, OpenShift) with Terraform or Bicep',
      'GitOps delivery pipelines with ArgoCD, Kargo, and GitHub Actions',
      'Cloud migrations, autoscaling (Karpenter, KEDA), and cost optimization',
    ],
  },
  {
    id: 'devsecops',
    name: 'DevSecOps, Observability & Compliance',
    focus: 'Reliability & trust',
    summary:
      'Building the visibility and security controls required to pass enterprise reviews without slowing developers down.',
    outcomes: [
      'Full-stack observability with OpenTelemetry, OpenObserve, and Grafana',
      'Zero-trust secrets management (HashiCorp Vault) and policy enforcement',
      'Automated CI/CD security gates, Trivy scanning, and SOC 2 / ISO 27001 controls',
    ],
  },
  {
    id: 'ai-infra',
    name: 'AI & GPU Infrastructure',
    focus: 'Production AI systems',
    summary:
      'Building reliable, observable cloud infrastructure to run LLM gateways, GPU workloads, and AI pipelines in production.',
    outcomes: [
      'Multi-tenant LLM gateways (LiteLLM), MCP integrations, and model routing',
      'GPU inference, Document AI / OCR, and search-backed pipelines',
      'Per-organization telemetry, cost controls, and privacy-safe logging',
    ],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    company: 'Dviz Technologies Inc.',
    role: 'DevOps Engineer',
    period: 'Nov 2025 - Present',
    url: 'https://dviz.tech',
    summary:
      'AWS and Azure infrastructure, Kubernetes (EKS) with Terraform, GitOps CI/CD, observability (OpenTelemetry, Grafana, OpenObserve), HashiCorp Vault, GPU/LLM infrastructure, and SOC 2 Type II controls.',
  },
  {
    company: 'Slangit Technologies FZCO',
    role: 'DevOps Engineer (Part-Time)',
    period: 'Nov 2025 - Present',
    url: 'https://slangit.ai',
    summary:
      'Cloud migration to private Azure AKS with Cilium CNI, modular Azure Bicep IaC, ArgoCD and Kargo GitOps, External Secrets, Microsoft Entra ID, and Red Hat OpenShift.',
  },
  {
    company: 'Dynamic Solution Innovators Ltd.',
    role: 'Junior DevOps Engineer',
    period: 'Sep 2023 - Aug 2025',
    url: 'https://dsinnovators.com',
    summary:
      'CI/CD automation (Jenkins, ArgoCD, GitHub Actions), Kubernetes GitOps, Prometheus, Grafana, and OpenTelemetry observability, AWS, and Linux servers.',
  },
];

export interface BackgroundItem {
  category: 'Training' | 'Education' | 'Certification';
  title: string;
  organization: string;
  url: string;
  period: string;
  details: string;
}

export const BACKGROUND_ITEMS: BackgroundItem[] = [
  {
    category: 'Training',
    title: 'Trainee DevOps & Cloud Engineer',
    organization: 'BJIT Academy Ltd.',
    url: 'https://bjitacademy.com',
    period: 'Apr 2023 - Jul 2023',
    details: 'AWS cloud architecture, Docker, Kubernetes, Jenkins and GitLab CI/CD, and Ansible automation.',
  },
  {
    category: 'Education',
    title: 'B.Sc. in Computer Science and Engineering',
    organization: 'Khulna University',
    url: 'https://ku.ac.bd/discipline/cse',
    period: 'Jan 2018 - Feb 2023',
    details: 'Data structures, algorithms, operating systems, computer networks, database systems, and software engineering.',
  },
  {
    category: 'Certification',
    title: 'Certified Kubernetes Administrator (CKA)',
    organization: 'The Linux Foundation',
    url: 'https://www.credly.com/badges/b075342a-283a-4067-a2d6-cf4c7b114a26',
    period: 'Earned 2024',
    details: 'Cluster architecture, workloads, scheduling, networking, storage, security, and troubleshooting.',
  },
];

export const DOCS_TOPICS = [
  { name: 'Linux', slug: 'linux' },
  { name: 'Kubernetes', slug: 'kubernetes' },
  { name: 'Docker', slug: 'docker' },
  { name: 'Cloud', slug: 'cloud' },
  { name: 'Database', slug: 'database' },
  { name: 'Ansible', slug: 'ansible' },
  { name: 'Virtualization', slug: 'virtualization' },
  { name: 'Windows', slug: 'windows' },
];
