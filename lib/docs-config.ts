export interface TopicConfig {
  label: string;
  description: string;
  longDescription: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  badgeClass: string;
}

const EMERALD_TOPIC_THEME = {
  colorClass: 'text-[var(--accent)]',
  bgClass: 'bg-[var(--accent-soft)]',
  borderClass: 'border-[var(--accent)]/25',
  textClass: 'text-[var(--accent-deep)]',
  badgeClass: 'bg-[var(--accent-soft)] text-[var(--accent-deep)]',
};

export const TOPICS: Record<string, TopicConfig> = {
  linux: {
    label: 'Linux',
    description: 'Commands, scripting, system administration, and internals',
    longDescription: 'Comprehensive Linux documentation covering commands, bash scripting, networking, storage, monitoring, and system administration.',
    ...EMERALD_TOPIC_THEME,
  },
  docker: {
    label: 'Docker',
    description: 'Containers, Dockerfile, Compose, and container workflows',
    longDescription: 'Everything about Docker: building images, writing Dockerfiles, Docker Compose, networking, and production patterns.',
    ...EMERALD_TOPIC_THEME,
  },
  kubernetes: {
    label: 'Kubernetes',
    description: 'Cluster setup, workloads, networking, and certifications',
    longDescription: 'In-depth Kubernetes docs: cluster setup, deployments, services, RBAC, storage, networking, and CKA certification notes.',
    ...EMERALD_TOPIC_THEME,
  },
  database: {
    label: 'Database',
    description: 'MySQL, PostgreSQL, MongoDB, MSSQL, and Oracle guides',
    longDescription: 'Practical database guides for MySQL, PostgreSQL, MongoDB, MSSQL, and Oracle - queries, administration, and configuration.',
    ...EMERALD_TOPIC_THEME,
  },
  cloud: {
    label: 'Cloud',
    description: 'AWS, GCP, Azure, and Alibaba Cloud services',
    longDescription: 'Cloud platform guides covering AWS, Google Cloud, Azure, and Alibaba Cloud - CLI, services, architecture, and projects.',
    ...EMERALD_TOPIC_THEME,
  },
  windows: {
    label: 'Windows',
    description: 'Windows administration, networking, and user management',
    longDescription: 'Windows system administration: user management, networking, memory optimization, and desktop configuration.',
    ...EMERALD_TOPIC_THEME,
  },
  virtualization: {
    label: 'Virtualization',
    description: 'VMware, VirtualBox, Vagrant, LXC, and Proxmox',
    longDescription: 'Virtualization guides for VMware, VirtualBox, Vagrant, LXC containers, OVS networking, and hardware setup.',
    ...EMERALD_TOPIC_THEME,
  },
  ansible: {
    label: 'Ansible',
    description: 'Playbooks for Kubernetes, Jenkins, and automation',
    longDescription: 'Ansible playbooks and automation guides for Kubernetes cluster setup, Jenkins deployment, and infrastructure management.',
    ...EMERALD_TOPIC_THEME,
  },
};

export const TOPIC_ORDER = ['linux', 'docker', 'kubernetes', 'database', 'cloud', 'windows', 'virtualization', 'ansible'];

export const TOPIC_ICONS: Record<string, string> = {
  linux: 'linux',
  docker: 'docker',
  kubernetes: 'kubernetes',
  database: 'database',
  cloud: 'cloud',
  windows: 'windows',
  virtualization: 'virtualization',
  ansible: 'ansible',
};
