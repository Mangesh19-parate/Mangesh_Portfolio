import mlStudioArt from '../assets/projects/ml-studio.webp';
import sqlAssistantArt from '../assets/projects/sql-assistant.webp';
import lekhanArt from '../assets/projects/lekhan.webp';
import creditRiskArt from '../assets/projects/credit-risk-shap.webp';

export const PROFILE = {
  name: 'Mangesh Parate',
  initials: 'MP',
  title: 'Machine Learning & Python Developer',
  headline:
    'Machine Learning & Python Developer | scikit-learn, SQL, FastAPI | B.Tech IT 2027 | Oracle Certified Data Science Professional',
  location: 'Nagpur, Maharashtra, India',
  phone: '+91 7387785840',
  telHref: 'tel:+917387785840',
  email: 'paratemangesh19@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mangesh-parate-43310827b/',
  github: 'https://github.com/Mangesh19-parate',
  availability:
    'Seeking ML or Data Science internships and entry-level roles starting 2027, ideally on teams that care how models are evaluated before they ship.',
};

export const NAV_ITEMS = [
  { key: 'home', to: 'navbars', label: 'Home' },
  { key: 'about', to: 'about', label: 'About' },
  { key: 'experience', to: 'expMain', label: 'Experience' },
  { key: 'projects', to: 'projectMain', label: 'Projects' },
  { key: 'skills', to: 'skills', label: 'Skills' },
];

export const ACCENT_COLORS = [
  { label: 'Gold', value: '#FFD460', secondary: '#F6AD55' },
  { label: 'Violet', value: '#8B5CF6', secondary: '#A78BFA' },
  { label: 'Cyan', value: '#06B6D4', secondary: '#22D3EE' },
  { label: 'Emerald', value: '#10B981', secondary: '#34D399' },
  { label: 'Orange', value: '#F97316', secondary: '#FB923C' },
  { label: 'Rose', value: '#F43F5E', secondary: '#FB7185' },
  { label: 'Red', value: '#EF4444', secondary: '#F87171' },
];

export const GREETINGS = [
  'Hello',
  'Namaste',
  'Bonjour',
  'Hola',
  'Guten tag',
  'Konnichiwa',
  'Olá',
];

export const HERO_BIO_SEGMENTS = [
  { text: 'B.Tech IT student (graduating 2027) & ' },
  { text: 'Oracle Certified Data Science Professional', kw: true },
  { text: ' building with ' },
  { text: 'Python, scikit-learn, FastAPI & PostgreSQL', kw: true },
  { text: ' — focused on leakage-aware ML and permission-safe AI.' },
];

export const HERO_FEATURED = [
  {
    id: 'ml-studio',
    eyebrow: 'CURRENTLY FEATURED · LIVE',
    headSolid: 'LEAKAGE-AWARE',
    headOutline: 'ML STUDIO.',
    sub: 'Verifies train/test splits with row hashes, runs in-fold feature selection, benchmarks 6 algorithms, and explains predictions with SHAP. Backed by 424 automated tests.',
    tech: ['Python', 'scikit-learn', 'FastAPI', 'React', 'PostgreSQL'],
    href: 'https://intelligent-ml-studio.antideploy.app/',
    cta: 'Visit App',
  },
  {
    id: 'lekhan',
    eyebrow: 'FREELANCE PRODUCTION · LIVE',
    headSolid: 'LEGAL',
    headOutline: 'DRAFTING.',
    sub: 'Drafting platform for a Nagpur legal document practice with versioned Marathi & English DOCX templates, async generation, PostgreSQL RLS, and two-step MFA.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL'],
    href: 'https://drafting-software.antideploy.app/',
    cta: 'Visit Lekhan',
  },
];

export const ABOUT_PARAGRAPHS = [
  [
    { text: "I'm Mangesh, a " },
    { text: 'Machine Learning & Python developer', kw: true, pill: 'ml' },
    { text: ' pursuing B.Tech in Information Technology at ' },
    { text: 'Priyadarshini College of Engineering, Nagpur', kw: true },
    { text: ' (graduating 2027).' },
  ],
  [
    { text: "Offline ML scores fail when evaluation leaks. I built " },
    { text: 'Intelligent ML Studio', kw: true, pill: 'mlStudio' },
    { text: ' around row-hash split checks and in-fold feature selection, and ' },
    { text: 'Intelligent SQL Assistant', kw: true, pill: 'sqlAuth' },
    { text: ', where deterministic code—not the LLM—enforces access control.' },
  ],
  [
    { text: 'I also build ' },
    { text: 'Lekhan', kw: true, pill: 'lekhan' },
    { text: ' for a legal document practice in Nagpur and completed a four-part Python & NLP series at ' },
    { text: 'CodTech IT Solutions', kw: true, pill: 'codtech' },
    { text: '.' },
  ],
];

export const ABOUT_PILLS = {
  ml: {
    title: 'ML + Backend Engineering',
    desc: 'Python with scikit-learn, pandas, and SHAP for modelling; FastAPI, PostgreSQL, Docker, and pytest to keep pipelines reproducible and tested.',
  },
  mlStudio: {
    title: 'Intelligent ML Studio',
    desc: 'Tabular ML platform benchmarking 6 algorithms with SHA-256/HMAC tamper-evident model records, two-person deployment approval, and 424 automated backend tests.',
  },
  sqlAuth: {
    title: 'Intelligent SQL Assistant',
    desc: 'Converts natural-language questions to SQL over a 6-table schema with 900+ seeded rows. Any query whose authorization cannot be deterministically verified is blocked.',
  },
  lekhan: {
    title: 'Lekhan Platform',
    desc: 'Replaces copied Word deeds with structured React/TypeScript forms, versioned Marathi & English DOCX templates, async jobs, PostgreSQL RLS, and two-step MFA.',
  },
  codtech: {
    title: 'CodTech IT Solutions',
    desc: 'Jan–May 2026: Live JSON API pipelines, Matplotlib/Seaborn visuals, ReportLab/FPDF multi-page PDF reports, NLTK/spaCy intent chatbot, and TF-IDF classifier.',
  },
};

export const EXPERIENCES = [
  {
    id: 'self-employed',
    company: 'Self-Employed',
    role: 'Freelance Software Developer',
    type: 'Freelance',
    period: 'Oct 2026 – Present',
    location: 'Nagpur, Maharashtra, India',
    gradient: 'amber-orange',
    summary:
      'Building Lekhan, a legal drafting platform replacing copied Word deeds and manual re-entry for a Nagpur document practice.',
    bullets: [
      'Built structured React/TypeScript forms and FastAPI services on PostgreSQL generating deeds from versioned Marathi and English DOCX templates.',
      'Added asynchronous job handling for document generation, plus document history and audit trails.',
      'Delivered Phase 1–2 modules including PostgreSQL row-level security (RLS) and two-step MFA.',
      'Designed generated documents as editable drafts reviewed by a qualified professional before use.',
    ],
    skills: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'REST APIs'],
  },
  {
    id: 'codtech',
    company: 'CodTech IT Solutions',
    role: 'Python Developer',
    type: 'Internship / Project Series',
    period: 'Jan 2026 – May 2026',
    location: 'Hyderabad, Telangana, India',
    gradient: 'blue-purple',
    summary:
      'Completed a four-part Python project series covering public APIs, automated PDF reporting, NLP, and machine learning.',
    bullets: [
      'Built a data pipeline pulling live JSON from public APIs with Requests and visualizing trends with Matplotlib and Seaborn.',
      'Wrote a reporting script that analyzes tabular files and generates multi-page PDF reports using ReportLab/FPDF.',
      'Built an NLTK/spaCy chatbot that tokenizes user input and handles structured queries by intent.',
      'Trained and evaluated a scikit-learn TF-IDF text classifier in Jupyter with confusion matrices and F1 scores.',
    ],
    skills: ['Python', 'scikit-learn', 'NLTK', 'spaCy', 'Matplotlib', 'Seaborn', 'ReportLab'],
  },
];

export const PROJECTS = [
  {
    id: 'intelligent-ml-studio',
    name: 'Intelligent ML Studio',
    eyebrow: 'Featured · Live',
    shortTag: 'Leakage-aware tabular ML',
    metrics: ['424 Backend Tests', '6 Algorithms Benchmarked', 'SHA-256 / HMAC Records'],
    description:
      'A tabular ML platform built to prevent data leakage: verifies train/test splits with row hashes, runs feature selection inside each cross-validation fold, benchmarks six algorithms, and explains predictions with SHAP. Models receive tamper-evident SHA-256/HMAC records and require a second-person approval step before deployment.',
    tech: ['Python', 'scikit-learn', 'FastAPI', 'React', 'PostgreSQL', 'SHAP', 'pytest'],
    image: mlStudioArt,
    visit: 'https://intelligent-ml-studio.antideploy.app/',
    github: 'https://github.com/Mangesh19-parate/Intelligent_ML_Studio',
    accent: '#FFD460',
  },
  {
    id: 'credit-risk-shap',
    name: 'Credit Risk Assessment using SHAP',
    eyebrow: 'Explainable ML · Live',
    shortTag: 'Calibrated XGBoost & TreeSHAP',
    metrics: ['5-Fold XGBoost', 'TreeSHAP Log-Odds', '0.6952 Decision Cutoff'],
    description:
      'End-to-end consumer credit default prediction system pairing a 5-fold sigmoid-calibrated XGBoost classifier with per-fold averaged TreeSHAP feature attributions across 11 borrower and loan inputs, served via FastAPI with an interactive underwriting workbench.',
    tech: ['Python', 'XGBoost', 'SHAP', 'FastAPI', 'scikit-learn', 'HTML / CSS'],
    image: creditRiskArt,
    visit: 'https://credit-risk-assesment-using-shap-0jrz.onrender.com/',
    github: 'https://github.com/Mangesh19-parate/Credit-Risk-Assesment-using-SHAP',
    accent: '#8B5CF6',
  },
  {
    id: 'intelligent-sql-assistant',
    name: 'Intelligent SQL Assistant',
    eyebrow: 'AI Security · NL-to-SQL',
    shortTag: 'Deterministic access control',
    metrics: ['6-Table Schema', '900+ Seeded Rows', 'pytest Auth Suite'],
    description:
      'Turns natural-language questions into SQL while ensuring the LLM never decides who can see what. Authorization is enforced in deterministic code, and any query that cannot be verified is blocked. Built over a six-table schema with 900+ seeded rows, with authorization and LLM provider integration verified via pytest.',
    tech: ['Python', 'SQL', 'LLM Integration', 'pytest'],
    image: sqlAssistantArt,
    visit: null,
    github: 'https://github.com/Mangesh19-parate/Natural-Language-to-SQL-Analytics-Platform',
    accent: '#06B6D4',
  },
  {
    id: 'lekhan',
    name: 'Lekhan: Legal Drafting Platform',
    eyebrow: 'Production · Live',
    shortTag: 'Marathi & English DOCX engine',
    metrics: ['PostgreSQL RLS', 'Two-Step MFA', 'Async Job Queue'],
    description:
      'Built for a legal document practice in Nagpur to replace copied Word deeds and repeated manual transaction entry. Combines structured React/TypeScript forms and FastAPI services on PostgreSQL to generate deeds from versioned Marathi and English DOCX templates, complete with async generation jobs, history, audit trails, row-level security, and two-step MFA.',
    tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'REST APIs'],
    image: lekhanArt,
    visit: 'https://drafting-software.antideploy.app/',
    github: 'https://github.com/Mangesh19-parate/Lekhan',
    accent: '#10B981',
  },
];

export const SKILL_CATEGORIES = [
  {
    label: 'ML / Data',
    skills: [
      'scikit-learn',
      'Cross-Validation',
      'Feature Selection',
      'Model Evaluation',
      'SHAP',
      'TF-IDF',
      'pandas',
      'Jupyter',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    label: 'NLP / LLM',
    skills: ['NLTK', 'spaCy', 'Text Classification', 'LLM Provider Integration'],
  },
  {
    label: 'Backend / UI',
    skills: [
      'Python',
      'FastAPI',
      'REST APIs',
      'SQL',
      'PostgreSQL',
      'Row-Level Security',
      'Async Job Handling',
      'React',
      'TypeScript',
    ],
  },
  {
    label: 'Tools',
    skills: ['Docker', 'pytest', 'ReportLab', 'FPDF', 'Requests'],
  },
];

export const SKILL_NOTES = {
  'scikit-learn': '6-algorithm tabular benchmarking & TF-IDF classification',
  'Cross-Validation': 'In-fold feature selection to eliminate leakage',
  'Feature Selection': 'Executed strictly inside each CV fold',
  'Model Evaluation': 'Confusion matrices, F1 scores & split verification',
  SHAP: 'Model explainability integrated into Intelligent ML Studio',
  'TF-IDF': 'Text feature engineering & evaluation in Jupyter',
  pandas: 'Tabular preprocessing, dataset inspection & reporting',
  Jupyter: 'Interactive experimentation & classifier evaluation',
  Matplotlib: 'API data pipeline visualizations (CodTech)',
  Seaborn: 'Statistical plotting in Python pipelines',
  NLTK: 'Tokenization & intent-driven chatbot workflows',
  spaCy: 'NLP tokenization & structured query parsing',
  'Text Classification': 'TF-IDF + scikit-learn text classifier',
  'LLM Provider Integration': 'Tested provider layer in Intelligent SQL Assistant',
  Python: 'Primary language across ML, NLP, APIs & automation',
  FastAPI: 'Production REST APIs for ML Studio & Lekhan',
  'REST APIs': 'Structured service endpoints & JSON pipelines',
  SQL: 'NL-to-SQL translation & multi-table querying',
  PostgreSQL: 'Row-level security (RLS), audit trails & 6-table schemas',
  'Row-Level Security': 'Tenant & user isolation in Lekhan Phase 1–2',
  'Async Job Handling': 'Background document generation & tracking',
  React: 'Frontend forms & ML studio UI',
  TypeScript: 'Typed React forms in Lekhan legal platform',
  Docker: 'Reproducible ML & backend containerization',
  pytest: '424 backend tests (ML Studio) + SQL auth & LLM tests',
  ReportLab: 'Multi-page automated PDF report generation',
  FPDF: 'Programmatic PDF reporting scripts',
  Requests: 'Live JSON ingestion from public APIs',
};

export const HIGHLIGHT_CARDS = [
  {
    id: 'oci-cert',
    eyebrow: 'Certification · 2025',
    title: 'Oracle Cloud Infrastructure Data Science Professional',
    meta: 'Verified Credential',
    href: null,
  },
  {
    id: 'ml-tests',
    eyebrow: 'Engineering Rigor',
    title: '424 Automated Backend Tests & SHA-256/HMAC Audit Records',
    meta: 'Intelligent ML Studio',
    href: 'https://intelligent-ml-studio.antideploy.app/',
  },
  {
    id: 'sql-guard',
    eyebrow: 'Deterministic AI Guardrail',
    title: 'Code-Enforced SQL Access Control Over 6 Tables & 900+ Rows',
    meta: 'Intelligent SQL Assistant',
    href: 'https://github.com/Mangesh19-parate',
  },
];

export const EDUCATION = [
  {
    id: 'pce-nagpur',
    eyebrow: '2023 – 2027 · Undergraduate',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Information Technology',
    institution: 'Priyadarshini College of Engineering, Nagpur',
    location: 'Nagpur, Maharashtra, India',
    period: 'Sep 2023 – Aug 2027',
    highlights: [
      'Graduating 2027',
      'ML & Data Science Focus',
      'FastAPI & PostgreSQL Projects',
      '424 Automated Tests',
      'Deterministic NL-to-SQL Auth',
    ],
  },
  {
    id: 'oci-2025',
    eyebrow: '2025 · Certification',
    degree: 'Oracle Cloud Infrastructure 2025',
    field: 'Certified Data Science Professional',
    institution: 'Oracle Cloud Infrastructure',
    location: 'Verified Credential',
    period: '2025',
    highlights: [
      'Data Science Professional',
      'Model Evaluation & Leakage Prevention',
      'Cross-Validation',
      'SHAP Explainability',
      'Reproducible Pipelines',
    ],
  },
];
