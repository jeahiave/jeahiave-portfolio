// Single source for site copy. Mirrors PORTFOLIO-PROFILE.md — edit that file first, then sync here.

export interface SkillCategory {
  title: string;
  icon: string;
  groups: {
    label: string;
    items: string[];
  }[];
}

/** A bullet. Plain string, or a bolded lead (e.g. a client or role) with optional dates. */
export type Highlight = string | { lead: string; meta?: string; text: string };

export interface ExperienceItem {
  role: string;
  organization?: string;
  period?: string;
  location?: string;
  highlights: Highlight[];
  /** Optional nested list, e.g. selected client engagements. */
  subList?: { title: string; items: Highlight[] };
}

export interface EducationItem {
  degree: string;
  honours?: string;
  institution: string;
  conferred: string;
  courseworkLabel: string;
  coursework: string;
  capstone?: string;
  note?: { label: string; text: string };
}

export interface CertificationItem {
  date: string;
  title: string;
  issuer: string;
  details: string;
  verifyUrl?: string;
}

export interface HonourItem {
  date: string;
  title: string;
  issuer: string;
}

export const publicContact = {
  fullName: 'Joshua Elikplim Ahiave',
  firstName: 'Joshua',
  brand: 'jeahiave.dev',
  domain: 'jeahiave.promarketa.com',
  handles: ['@jeahiave', '@jeahiave.dev'],
  headline: 'Data Engineer, Business Analyst & Digital Management and Executive Operations Strategist',
  location: 'Ghana · Available for Remote & International Roles',
  timezone: 'GMT / UTC+0',
  availabilityAlt: 'Remote Consulting',
  email: 'Jeahiave.dev@gmail.com',
  emailHref: 'mailto:Jeahiave.dev@gmail.com',
  emailSecondary: 'jeahiave@gmail.com',
  emailSecondaryHref: 'mailto:jeahiave@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jeahiave',
  linkedinLabel: 'linkedin.com/in/jeahiave',
  github: 'https://github.com/jeahiave',
  githubLabel: 'github.com/jeahiave',
  agencyWebsite: 'https://promarketa.com',
  agencyLabel: 'promarketa.com',
} as const;

// Strictly for the printable /cv route — do not display on public homepage header/footer.
export const cvOnlyContact = {
  phone: '+233 54 471 3250',
  phoneHref: 'tel:+233544713250',
} as const;

export const heroContent = {
  // Headline segments; `accent: true` renders highlighted.
  headline: [
    { text: 'I build ' },
    { text: 'data systems', accent: true },
    { text: ' that turn scattered ' },
    { text: 'marketing data', accent: true },
    { text: ' into unified ' },
    { text: 'decisions', accent: true },
    { text: '.' },
  ],
  intro:
    'Data Engineer, Business Analyst, and Digital Operations Strategist. Combining an MSc in Business Analytics with a decade of technical and business communication, I design Python analytics pipelines, relational ETL workflows, and explainable ML models—and translate them into clear strategies and digital systems that business development teams can actually execute.',
  ctas: [
    { label: 'See My Work', href: '/#projects', variant: 'primary' },
    { label: 'Full CV / Resume', href: '/resume', variant: 'light' },
    { label: 'Get in Touch', href: '/#contact', variant: 'ghost' },
  ],
} as const;

export const aboutContent = {
  lead: {
    before: 'My career sits at the intersection of three critical modern business areas: ',
    emphasis: 'rigorous analytical engineering, digital marketing, combined with clear, human-centered communication.',
  },
  paragraphs: [
    'I began with a BA (Hons) in English (Second Class Upper Division) from the Kwame Nkrumah University of Science and Technology (KNUST), specializing in advanced composition, textual analysis, syntax and semantic analysis, critical theory analysis, literature and literary studies, mass communication, and public relations. Over the last decade, that foundation grew into practical work spanning business and technical writing, SME strategy, digital publishing, classroom teaching, and youth digital literacy leadership.',
    "Modern business growth depends on turning relevant data into insight, so I made a deliberate move into data analytics, data engineering, and marketing. I built the foundation with Python for Data Science and Statistics at Great Learning, the Complete Data Analyst Bootcamp at 365 Careers, and Google's Foundations of Digital Marketing and E-commerce on Coursera. I then earned an MSc in Business Analytics from the University of Ghana in May 2025, specializing in marketing analytics. Today, through independent consulting and my digital venture, ProMarketa, I turn raw, fragmented operational data into clear, actionable business decisions.",
  ],
  careerObjective:
    'I am targeting roles in organizations or consulting practices where I can work as a Data Analyst, Data Engineer, or Marketing and Business Intelligence Strategist. I bring Python, SQL, relational database and ETL pipeline design, and explainable machine learning, backed by a decade of business writing and digital operations experience. My goal is to build reproducible data workflows, enforce data integrity, and deliver decision-ready insights that improve operational efficiency and support lasting growth.',
  targetRoles: ['Data Analyst', 'Data Engineer', 'Marketing and Business Intelligence Strategist'],
} as const;

export const philosophyIntro =
  'Four operating principles guide how I build systems, analyze data, and communicate with stakeholders:';

export const philosophyPrinciples = [
  {
    number: '01',
    title: 'Decisions First',
    description:
      'Analysis only creates value when it clarifies who should do what, and in what order. Every pipeline, model, and visual should map directly to a business decision someone can act on.',
  },
  {
    number: '02',
    title: 'Honest Evaluation',
    description:
      'Trustworthy analytics requires methodological discipline: chronological train/validation/test splits for time-dependent data, leakage checks, explicit disclosure of synthetic or limited data, and transparent baselines rather than inflated accuracy scores.',
  },
  {
    number: '03',
    title: 'Reproducible by Default',
    description:
      'Whether the job is a four-feed API ETL pipeline or a 1M-row marketing intelligence workflow, the system should be automated, version-controlled, validated on ingest, and reproducible by anyone on the team.',
  },
  {
    number: '04',
    title: 'Precision in Code and Language',
    description:
      'A background in linguistics and technical writing shows up in the engineering: clean schemas, unambiguous definitions, thorough documentation, and stakeholder narratives that non-technical leaders can act on.',
  },
] as const;

export const skillCategories: SkillCategory[] = [
  {
    title: 'Data Engineering & Pipelines',
    icon: 'lucide:database',
    groups: [
      {
        label: 'Languages & Frameworks',
        items: ['Python', 'SQL', 'Pandas', 'Polars', 'NumPy', 'SQLAlchemy'],
      },
      {
        label: 'Databases & Storage',
        items: ['PostgreSQL', 'SQLite', 'Parquet'],
      },
      {
        label: 'Workflow Practices',
        items: [
          'API ingestion',
          'Schema & range validation',
          'Idempotent upserts',
          'Snapshot replacement',
          'SQL migrations',
          'Freshness monitoring',
          'Structured JSON logging',
          'GitHub Actions CI/CD',
        ],
      },
    ],
  },
  {
    title: 'Data Science, Analytics & BI',
    icon: 'lucide:chart-no-axes-combined',
    groups: [
      {
        label: 'Machine Learning & Explainability',
        items: [
          'scikit-learn',
          'LightGBM',
          'XGBoost',
          'SHAP',
          'MICE / model-based imputation',
          'Chronological evaluation',
          'ROC-AUC & calibration diagnostics',
        ],
      },
      {
        label: 'Analytics & Visualization',
        items: [
          'Matplotlib',
          'Seaborn',
          'Power BI (intermediate)',
          'Microsoft Excel (intermediate)',
          'Statistical Testing',
          'Advanced Text Analytics',
          'Marketing & Customer Segmentation',
        ],
      },
    ],
  },
  {
    title: 'Web, Digital Marketing & Executive Operations',
    icon: 'lucide:layout-template',
    groups: [
      {
        label: 'Web & UI',
        items: ['Next.js 15', 'React 19', 'Astro', 'Tailwind CSS', 'WordPress', 'HTML/CSS', 'Responsive Design'],
      },
      {
        label: 'Digital Growth & Content',
        items: [
          'Digital Marketing Analytics',
          'Campaign Measurement (CTR, ROAS, CLV proxies)',
          'SEO & Content Strategy',
          'Social Media Management',
          'Canva Design',
        ],
      },
      {
        label: 'Writing & Advisory',
        items: [
          'Technical & Business Writing',
          'Business Plans & Proposals',
          'Contracts & Governance Constitutions',
          'Executive & Administrative Operations',
          'AI Productivity Workflows',
        ],
      },
    ],
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    role: 'Founder, Data & Digital Strategist',
    organization: 'ProMarketa (promarketa.com)',
    period: '2023 – Present',
    location: 'Remote',
    highlights: [
      'Founded and built ProMarketa, a digital growth and analytics platform uniting marketing intelligence systems, digital agency services, and ecommerce solutions for SMEs.',
      'Designed and shipped the responsive brand web experience across multiple iterations—from custom WordPress theming to a component-based Next.js 15 / React 19 / Tailwind CSS 4 site.',
      'Built reproducible marketing data engineering workflows (including a configurable 1M-row synthetic customer analytics pipeline with Polars, LightGBM, XGBoost, SHAP, and GitHub Actions).',
      'Managed ongoing editorial strategy, technical publishing, performance monitoring, and digital content operations across business, technology, and professional development topics.',
    ],
  },
  {
    role: 'Independent Business Analyst, Technical Writer & SME Consultant',
    period: '2017 – Present',
    location: 'Remote / Ghana',
    highlights: [
      'Over 10 years of professional writing and 7+ years of business communication, research, and SME advisory experience, combining analytical validation (Excel, SQL, Python) with clear executive deliverables.',
    ],
    subList: {
      title: 'Selected Client Engagements',
      items: [
        { lead: 'Beauty-By-Jezz', text: 'Delivered marketing analytics, performance reporting, and business planning.' },
        { lead: 'Grin-Ghana Project', text: 'Developed strategic marketing plans, proposals, and performance documentation.' },
        { lead: 'Ekklesia Multimedia', text: 'Authored a comprehensive business plan and operational framework.' },
        { lead: 'DeBeatBoss Productions', text: 'Drafted commercial contracts, media releases, and brand communications.' },
        {
          lead: 'Organizational Advisory',
          text: 'Authored constitutions, bylaws, webinar materials, and administrative communications for multiple SMEs and community organizations.',
        },
      ],
    },
  },
  {
    role: 'Educator (English Language & Literature) & Youth Digital Literacy Patron',
    organization: 'Anlo Senior High School & Community Initiatives',
    location: 'Volta Region, Ghana',
    highlights: [
      {
        lead: 'English & Literature-in-English Teacher — Anlo Senior High School',
        meta: 'March 2018 – Present',
        text: 'Teach Senior High School English Language and Literature-in-English curricula, lead academic instruction and assessment, and manage structured student performance records.',
      },
      {
        lead: 'Patron, Junior Achievers Club — Anlo Senior High School',
        meta: 'October 2023 – Present',
        text: 'Mentor students in digital literacy, financial literacy, and practical entrepreneurship.',
      },
      {
        lead: 'Secretary, School Entertainment Committee & two external youth career development associations',
        text: 'Coordinate programs, administrative documentation, and stakeholder communications.',
      },
      {
        lead: 'English & Literature Teacher — Keta Academy',
        meta: 'May – Aug 2014',
        text: 'Delivered core SHS English and Literature instruction.',
      },
      {
        lead: 'Founder, Ekklesia Community & Ekklesia Sounds',
        text: 'Established youth development initiatives focused on reading, critical thinking, entrepreneurship, and arts mentorship.',
      },
    ],
  },
  {
    role: 'Editorial, Campus Leadership & Early Commercial Experience',
    highlights: [
      {
        lead: 'President — Anlo Students Union (ANSU-KNUST)',
        meta: '2015 – 2016 · General Secretary 2013 – 2015',
        text: 'Chaired educational and community outreach committees, drafted speeches and minutes, and directed publicity and event execution.',
      },
      {
        lead: 'President — ANSECO Old Students Association (ANSOSA-KNUST)',
        meta: '2014 – 2016',
        text: 'Led homecoming programs and freshman academic orientation and mentorship.',
      },
      {
        lead: 'Editor-in-Chief & Deputy Editor — Association of Students of English (ASEK-KNUST)',
        meta: '2014 – 2015 · Deputy 2013 – 2014',
        text: 'Edited articles, weekly reports, and creative publications; managed departmental social media channels.',
      },
      {
        lead: 'Sales & Marketing Agent — Lady Smart Biscuit Factory',
        meta: '2010 – 2015',
        text: 'Supported product distribution, sales negotiation, and radio advertising campaigns.',
      },
    ],
  },
];

export const educationItems: EducationItem[] = [
  {
    degree: 'MSc in Business Analytics',
    institution: 'University of Ghana',
    conferred: 'Conferred May 12, 2025',
    courseworkLabel: 'Key Coursework',
    coursework:
      'Data Wrangling, Machine Learning, Analytics for Marketing, Advanced Text Analytics, Statistics, Database Management, and Business Intelligence.',
    capstone:
      'Social Media Marketing and Agricultural Products: Enhancing Digital Engagement for Agribusiness Growth.',
  },
  {
    degree: 'BA (Hons) in English',
    honours: 'Second Class Honours (Upper Division)',
    institution: 'Kwame Nkrumah University of Science and Technology (KNUST)',
    conferred: 'Conferred June 24, 2016',
    courseworkLabel: 'Key Focus Areas',
    coursework:
      'Advanced Composition, Syntax & Semantics Analysis, Stylistics and Textual Analysis, Mass Communication (Print & Electronic Media, News Reporting), Public Relations, Human Resource Management Foundations (Borrowed Course), Literature & Pedagogy.',
    note: {
      label: 'Verified English Proficiency',
      text: 'Certified fluent in reading, writing, speaking, and comprehension by KNUST Department of English (May 2017).',
    },
  },
];

// Formal academic CV only (/cv) — omitted from the public homepage summary.
export const secondaryEducation = {
  school: 'Anlo Senior High School',
  programme: 'General Arts with Elective Mathematics, Economics, Government & Literature',
  award: 'WASSCE, June 2012',
} as const;

export const featuredCertifications: CertificationItem[] = [
  {
    date: 'Dec 2025',
    title: 'The Data Analyst Course: Complete Data Analyst Bootcamp (21.5 hrs)',
    issuer: 'Udemy / 365 Careers',
    details: 'UC-8bac2f8b-cbff-44f8-88ef-3f68c8384eaa',
    verifyUrl: 'https://ude.my/UC-8bac2f8b-cbff-44f8-88ef-3f68c8384eaa',
  },
  {
    date: 'Sep 2025',
    title: 'Certified Digital Marketing Manager and Data Analyst',
    issuer: 'micro1',
    details: 'Passed micro1 AI Technical Interview (Sep 19, 2025)',
  },
  {
    date: 'Apr 2025',
    title: 'Co-Creation Workshop: Innovative Use of AI and Digital Tools for Teaching',
    issuer: 'University of Ghana (with Univ. of Education, Winneba)',
    details: 'Intensive Workshop Certificate (Apr 25, 2025)',
  },
  {
    date: 'Dec 2024',
    title: 'Foundations of Digital Marketing and E-commerce',
    issuer: 'Google via Coursera',
    details: 'E6IRDZU2UAIG · Full Professional Certificate in progress',
    verifyUrl: 'https://coursera.org/verify/E6IRDZU2UAIG',
  },
  {
    date: 'Jan 2024',
    title: 'Python for Data Science',
    issuer: 'Great Learning Academy',
    details: 'Verified certificate',
    verifyUrl: 'https://verify.mygreatlearning.com/EPSDZPDE',
  },
  {
    date: 'Jan 2024',
    title: 'Statistics for Data Science',
    issuer: 'Great Learning Academy',
    details: 'Verified certificate',
    verifyUrl: 'https://verify.mygreatlearning.com/KBGEIUJO',
  },
  {
    date: 'Jan 2024',
    title: 'Introduction to Analytics',
    issuer: 'Great Learning Academy',
    details: 'Verified certificate',
    verifyUrl: 'https://verify.mygreatlearning.com/GPKCXHRU',
  },
  {
    date: 'Jan 2024',
    title: 'What is IoT?',
    issuer: 'Great Learning Academy',
    details: 'Verified certificate',
    verifyUrl: 'https://verify.mygreatlearning.com/QVPFXSTP',
  },
];

export const honoursAndWorkshops: HonourItem[] = [
  {
    date: '2017',
    title: 'Commendation Certificate — Outstanding & Exemplary National Service (Keta Municipality, 2016/2017)',
    issuer: 'National Service Secretariat (NASPA)',
  },
  {
    date: '2015',
    title: 'Certificate of Honour — Dedicated Service as Editor (2014/2015)',
    issuer: 'Association of Students of English (ASEK), KNUST',
  },
  {
    date: 'Oct 2014',
    title: '2-Day Empowerment Bootcamp: Web & Internet Business Consulting',
    issuer: 'Empower Ghanaians & OLAMOSH Web Services',
  },
  {
    date: '2014',
    title: 'Volta Entrepreneurship Seminar — Entrepreneurship, Wealth Creation & Business Plan Writing',
    issuer: 'Sabert Consult',
  },
  {
    date: '2014',
    title: 'Sleeping Giants Conference — Leadership & Public Speaking',
    issuer: 'Forerunners (Mr. Kofi Peprah & Prof. Samuel Adei)',
  },
];

// Section 10 of the profile: case-study catalogue. Keyed by content-collection id.
export const caseStudyMeta: Record<string, { category: string; label?: string; linkLabel: string }> = {
  'proj-00-agribusiness': { category: 'Data Science & Analytics', linkLabel: 'GitHub' },
  'proj-01-promarketa': { category: 'Automated Data Engineering', linkLabel: 'GitHub' },
  'proj-02-four-etl-pipelines': { category: 'Data Engineering / ETL', linkLabel: 'GitHub' },
  'proj-03-responsive-website': { category: 'Web Design & Development', linkLabel: 'Live Site' },
};
