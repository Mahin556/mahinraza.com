export interface PrimaryLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface ExternalBlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  tags: string[];
  formattedDate: string;
  readingTimeText: string;
}

export const PORTFOLIO_CONFIG = {
  siteUrl: 'https://mahinraza.com',
  blogUrl: 'https://blogs.mahinraza.com',
  repoUrl: 'https://github.com/Mahin556/mahinraza.com',
  defaultOgImage: '/og-default.png',

  person: {
    name: 'Mahin Raza',
    username: 'Mahin556',
    role: 'DevOps & Cloud Engineer',
    taglinePrefix: 'DevOps & Cloud Engineer. Writing at',
    taglineLinkLabel: 'blogs.mahinraza.com.',
    taglineLinkUrl: 'https://blogs.mahinraza.com',
    shortBio:
      "I'm a DevOps and Cloud Engineer who enjoys working with Linux, Kubernetes, and cloud technologies. I like building things, automating repetitive tasks, exploring new tools, and solving infrastructure problems.",
    email: 'mahinraza317@gmail.com',
    githubUrl: 'https://github.com/Mahin556',
    killercodaUrl: 'https://killercoda.com/mahinraza',
    linkedinUrl: 'https://www.linkedin.com/in/mahinraza/',
    twitterUrl: 'https://x.com/mahinraza317',
    gpgKeyUrl: '/gpg.txt',
    gpgFingerprint: '980D C3A9 640E C4E3 3611  AEB5 257B 2DEC 36F2 253E',
    avatarUrl: 'https://avatars.githubusercontent.com/Mahin556?s=240',
    contactNoteLine1:
      'The best way to reach out to me is by email. However, emails are usually never secure.',
    contactNoteLine2:
      "Please encrypt emails with my GPG Key if you're sending me something important and sensitive.",
  },

  /**
   * Primary vertical link list (styled after nawazdhandala.com).
   */
  links: [
    {
      label: 'Engineering Blog',
      url: 'https://blogs.mahinraza.com',
      external: true,
    },
    {
      label: 'Twitter',
      url: 'https://x.com/mahinraza317',
      external: true,
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/mahinraza/',
      external: true,
    },
    {
      label: 'GitHub',
      url: 'https://github.com/Mahin556',
      external: true,
    },
    {
      label: 'Killercoda',
      url: 'https://killercoda.com/mahinraza',
      external: true,
    },
    {
      label: 'GPG Key',
      url: '/gpg.txt',
      external: true,
    },
    {
      label: 'Email',
      url: 'mailto:mahinraza317@gmail.com',
      external: false,
    },
  ] as PrimaryLink[],
};

export const FALLBACK_BLOG_POSTS: ExternalBlogPost[] = [
  {
    slug: '2026-09-29-queue-backlog-batch-spikes-idle-consumers-alerting',
    title: 'How to Alert on Queue Backlog Without Paging on Batch Spikes or Idle Consumers',
    description:
      'Alert on queue age, deadlines and stalled progress while distinguishing normal batch accumulation from idle or failed consumers.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['Monitoring', 'Queue', 'Prometheus', 'SQS'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
  {
    slug: '2026-09-29-regional-outages-hidden-by-dashboard-aggregation',
    title: 'Why Dashboard Aggregation Hides Regional Outages and How to Detect Them',
    description:
      'Preserve regional failure boundaries in SLIs and dashboards, detect missing regions explicitly, and avoid global aggregates that conceal outages.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['Monitoring', 'Prometheus', 'Dashboard', 'SLO'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
  {
    slug: '2026-09-29-remote-parent-isrecording-false-sampling',
    title: 'Why Remote Parents Have isRecording=false: Sampling and Child Spans',
    description:
      'Distinguish a non-recording remote context from the recording and sampling decisions of the local child span.',
    category: 'Observability & Monitoring',
    categorySlug: 'observability-monitoring',
    tags: ['OpenTelemetry', 'Sampling', 'Distributed Tracing', 'Python'],
    formattedDate: 'Sep 29, 2026',
    readingTimeText: '6 min read',
  },
];
