import img1 from '../assets/1.png';
import img2 from '../assets/2.png';
import img3 from '../assets/3.png';
import img4 from '../assets/4.png';
import img5 from '../assets/5.png';
import img6 from '../assets/6.png';
import img7 from '../assets/7.png';
import img8 from '../assets/8.png';
import img9 from '../assets/9.png';

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Hatim Darkaoui',
  firstName: 'Hatim',
  lastName: 'Darkaoui',
  role: 'Data Scientist — Agentic AI & Automation Engineer',
  location: 'Fès, Morocco',
  currently: 'Alten × Stellantis',
  email: 'darkaouihatim99@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hatim-darkaoui-a731b8243/',
  github: 'https://github.com/hatimdeve',
  agency: 'IntelliSoft Agency',
  summary:
    'AI & Big Data engineer specialised in agentic AI and intelligent automation. I design multi-agent systems with LangGraph, scalable RAG and MCP solutions, Text-to-SQL agents and serverless workflows (AWS Lambda, n8n), backed by solid data engineering with PySpark on Databricks. I bridge advanced ML research and production-ready business solutions.',
};

export const stats = [
  { value: '2+', label: 'years at Alten × Stellantis' },
  { value: '5', label: 'production AI & data workstreams' },
  { value: '19', label: 'documented Text-to-SQL use cases' },
  { value: '~20', label: 'PLM tables joined in one pipeline' },
];

/* ------------------------------------------------------------------ */
/* Case studies — current enterprise work                              */
/* ------------------------------------------------------------------ */

export interface CaseStudy {
  id: string;
  title: string;
  kicker: string;
  period: string;
  icon: 'GitBranch' | 'MessageSquareCode' | 'Library' | 'BarChart3' | 'ScanEye';
  problem: string;
  highlights: string[];
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'athena',
    title: 'ATHENA RAG — MCP server & evaluation framework',
    kicker: 'RAG · MCP · Team lead',
    period: 'Mar 2025 – Present',
    icon: 'Library',
    problem:
      'Give engineers sourced, domain-specific answers from SharePoint and internal standards — and prove the answers are right.',
    highlights: [
      'Built and deployed the MCP server powering ATHENA RAG, with an Azure retriever on SharePoint (access control, source traceability).',
      'Hierarchical MarkdownSplitter (H1/H2, configurable size/overlap), figure descriptions injected inline, indexed in Azure AI Search.',
      'Production evaluation framework: automated WAI/RI with PASS / WATCH / FAIL gating, Precision/Recall@K, HTML/CSV reports for drift & regression.',
      'Azure Functions on Event Hub triggers with Key Vault secrets, OpenTelemetry and daily JSONL failure recording on Blob Storage.',
      'Team referent: delivery coordination, rituals, Jira triage and roadmap / release alignment with stakeholders.',
    ],
    tags: ['MCP', 'Azure AI Search', 'Azure OpenAI', 'Azure Functions', 'LLM-as-a-Judge', 'OpenTelemetry'],
  },
  {
    id: 'jarvis',
    title: 'JARVIS Genie — Text-to-SQL agent',
    kicker: 'Text-to-SQL · Databricks Genie',
    period: '2026 – Present',
    icon: 'MessageSquareCode',
    problem:
      'Let engineers query vehicle telemetry (DUNALOG, PSALOG, AUTERA, INCA) in plain language instead of writing SQL.',
    highlights: [
      'Three Genie Spaces: Fleet & Session Discovery, ADAS Anomaly Analysis and Pipeline Supervision.',
      'SQL generation tuned with CTE joins against timeouts, file-name run mapping and cross-space redirection.',
      'Golden Dataset validation (naive vs expert prompts) with a test-tracking dashboard.',
      'Business rollout: 19 documented use cases, specs, training material, bilingual steering-committee decks and monitoring scope.',
    ],
    tags: ['Databricks Genie', 'Text-to-SQL', 'SQL', 'Golden Dataset', 'Evaluation'],
  },
  {
    id: 'cf',
    title: 'Functional Chains — analysis & prediction',
    kicker: 'Interpretable ML · Data engineering',
    period: 'Aug 2026 – Present',
    icon: 'GitBranch',
    problem:
      'Detect the ECU configurations whose PLM data blocks after-sales Functional Chain creation — and explain which rule fails.',
    highlights: [
      'Reverse-engineered business rules with interpretable decision trees (Scikit-Learn, GridSearchCV) on binary PLM features.',
      'Features validated with Chi² / Cramér’s V and versioned; per-rule failure diagnosis.',
      'Medallion PySpark pipeline on Databricks joining ~20 Snowflake PLM tables with the CF JSON feed.',
      'Daily Lakeflow Jobs, SCD2 history, CF switch detection and a diagnostic dashboard for PLM teams.',
    ],
    tags: ['PySpark', 'Databricks', 'Lakeflow', 'Snowflake', 'Scikit-Learn', 'SCD2'],
  },
  {
    id: 'bi',
    title: 'Quality & Warranty dashboards (MEA)',
    kicker: 'BI · Automation',
    period: '2026 – Present',
    icon: 'BarChart3',
    problem: 'Give quality and warranty teams a single, automatically refreshed view of spend and field actions.',
    highlights: [
      'Delivered TWS MEA 2026 (warranty spend vs targets) and MEA TEQ (KPI Summary) dashboards.',
      'Automated the Field Action Dashboard: Databricks pipeline consolidating DAPIS extracts (Plant Alerts, Investigations).',
      'Quantic (TTF) refresh being automated with Power Automate.',
    ],
    tags: ['Power BI', 'Power Automate', 'Databricks'],
  },
  {
    id: 'adas',
    title: 'ADAS analytics & computer vision',
    kicker: 'Computer vision · Big data',
    period: 'Aug 2024 – Present',
    icon: 'ScanEye',
    problem: 'Validate driver-assistance systems on large volumes of vehicle telemetry.',
    highlights: [
      'YOLO / CNN architectures for object detection in autonomous-driving features.',
      'Large-scale pipelines with PySpark, Airflow and Databricks for ADAS validation.',
      'Power BI dashboards tracking ADAS performance metrics.',
    ],
    tags: ['YOLO', 'CNN', 'PySpark', 'Airflow', 'Databricks', 'Power BI'],
  },
];

/* ------------------------------------------------------------------ */
/* Projects — with screenshots                                         */
/* ------------------------------------------------------------------ */

export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  images: string[];
  tags: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Tervela — Dual-agent AI data platform',
    category: 'Agentic AI',
    year: '2025',
    description:
      'A dual-agent platform with a React frontend and a FastAPI backend orchestrated by LangGraph. A Data Profiling agent summarises and cleans CSV files automatically, and an Insight agent generates dashboards on the fly. Redis persists sessions and history, SQL handles transactional logging; secured with Clerk and deployed on DigitalOcean.',
    images: [img1, img2, img3],
    tags: ['LangGraph', 'Groq', 'FastAPI', 'Redis', 'PostgreSQL', 'React', 'Clerk', 'DigitalOcean'],
  },
  {
    id: 2,
    title: 'Twilio Auto-Reply',
    category: 'Automation',
    year: '2025',
    description:
      'An n8n orchestration system for Twilio SMS with auto-reply logic and real-time lead synchronisation to Google Sheets for centralised tracking.',
    images: [img4],
    tags: ['n8n', 'Twilio', 'Google Sheets'],
  },
  {
    id: 3,
    title: 'Enterprise Workflow Automation',
    category: 'Automation',
    year: '2025',
    description:
      'A serverless n8n pipeline with AWS Lambda and Discord approval gateways, with robust execution-retry handling and automated Google Sheets synchronisation.',
    images: [img5],
    tags: ['n8n', 'AWS Lambda', 'Discord', 'Google Sheets'],
  },
  {
    id: 4,
    title: 'Text-to-SQL Chatbot',
    category: 'Generative AI',
    year: '2024',
    description:
      'An AI Text-to-SQL chatbot built with LlamaIndex and OpenAI for Berexia × SCOR, backed by a full-stack Angular platform and automated CI/CD with Docker Swarm, Jenkins and Azure DevOps.',
    images: [img6, img7],
    tags: ['LlamaIndex', 'OpenAI', 'Angular', 'Docker Swarm', 'Jenkins', 'Azure DevOps'],
  },
  {
    id: 5,
    title: 'Text Summarizer',
    category: 'MLOps',
    year: '2023',
    description:
      'An NLP summarisation pipeline with Hugging Face and FastAPI, using MLflow, DVC and GitHub Actions for automated Docker deployment on AWS.',
    images: [img8],
    tags: ['Hugging Face', 'FastAPI', 'MLflow', 'DVC', 'GitHub Actions', 'Docker', 'AWS'],
  },
  {
    id: 6,
    title: 'Speed-limit detection — YOLO & CNN',
    category: 'Computer Vision',
    year: '2024',
    description:
      'A two-stage speed-limit recognition system for real-time driving scenes: YOLO detects the signs in video frames, then a custom CNN reads the numeric value. Full pipeline from dataset preparation and training to evaluation and real-time inference.',
    images: [img9],
    tags: ['YOLO', 'CNN', 'TensorFlow', 'OpenCV'],
  },
];

export interface SideProject {
  title: string;
  year: string;
  description: string;
  tags: string[];
}

export const sideProjects: SideProject[] = [
  {
    title: 'AI Recruitment Agent',
    year: '2024',
    description:
      'Multi-document RAG system for intelligent candidate matching, with real-time interaction through a Streamlit interface.',
    tags: ['LlamaIndex', 'LangChain', 'RAG', 'Streamlit'],
  },
  {
    title: 'Shopify production on Make.com',
    year: '2025',
    description:
      'Complex Make.com logic that rewrites SKUs dynamically and handles “EXPRESS” shipping conditions in automated SFTP fulfilment workflows.',
    tags: ['Make.com', 'Shopify', 'SFTP'],
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export interface Experience {
  id: number;
  role: string;
  company: string;
  type: string;
  location: string;
  date: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tags: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: 'Data Scientist',
    company: 'Alten × Stellantis',
    type: 'Full-time (CDI)',
    location: 'Fès, Morocco',
    date: 'Aug 2024 – Present',
    current: true,
    summary:
      'Five parallel workstreams across GenAI, data engineering, BI and computer vision for Stellantis engineering and after-sales teams.',
    achievements: [
      'ATHENA RAG: built the MCP server and the production evaluation framework; team referent for delivery and roadmap.',
      'JARVIS Genie: Text-to-SQL agent on Databricks Genie over vehicle telemetry, validated with a Golden Dataset.',
      'Functional Chains: interpretable decision trees and a medallion PySpark pipeline diagnosing PLM blockers.',
      'Quality & Warranty: Power BI dashboards for MEA and an automated Field Action pipeline.',
      'ADAS: YOLO/CNN detection and PySpark / Airflow pipelines for ADAS validation.',
    ],
    tags: ['LangGraph', 'MCP', 'Azure', 'Databricks', 'PySpark', 'Power BI'],
  },
  {
    id: 2,
    role: 'Freelance AI & Automation Engineer',
    company: 'IntelliSoft Agency / Independent',
    type: 'Freelance',
    location: 'Remote',
    date: 'Jan 2025 – Present',
    current: true,
    summary: 'Agentic platforms and production automations for startups and SMBs.',
    achievements: [
      'Tervela: dual-agent data platform (LangGraph, FastAPI, React, Redis) deployed on DigitalOcean.',
      'n8n systems for Twilio SMS auto-reply and serverless AWS Lambda workflows with Discord approvals.',
      'Make.com fulfilment logic for a Shopify store (dynamic SKUs, EXPRESS shipping, SFTP).',
    ],
    tags: ['LangGraph', 'n8n', 'Make', 'AWS Lambda', 'FastAPI'],
  },
  {
    id: 3,
    role: 'Data Scientist Intern — Text-to-SQL Chatbot',
    company: 'Berexia × SCOR',
    type: 'Internship',
    location: 'Casablanca, Morocco',
    date: 'Feb 2024 – Jul 2024',
    summary: 'Generative AI for intelligent data querying in insurance.',
    achievements: [
      'Built an AI Text-to-SQL chatbot with LlamaIndex and OpenAI.',
      'Integrated it into a full-stack Angular platform.',
      'Automated CI/CD with Docker Swarm, Jenkins and Azure DevOps.',
    ],
    tags: ['LlamaIndex', 'OpenAI', 'Angular', 'Jenkins'],
  },
  {
    id: 4,
    role: 'Data Scientist Intern — NLP for 3D Synthesis',
    company: '3D Smart Factory',
    type: 'Internship',
    location: 'Mohammédia, Morocco',
    date: 'Jul 2023 – Aug 2023',
    summary: 'Natural-language interface for generative CAD.',
    achievements: [
      'Conversational NLP interface with Rasa and Python to automate 3D CAD object synthesis.',
      'Backend integration with Blender for generative 3D modelling.',
    ],
    tags: ['Rasa', 'Python', 'Blender'],
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export interface TechCategory {
  title: string;
  icon: 'Workflow' | 'Brain' | 'Code' | 'Cpu' | 'Cloud' | 'Database' | 'LineChart';
  skills: string[];
}

export const techStack: TechCategory[] = [
  {
    title: 'AI & Automation',
    icon: 'Workflow',
    skills: ['Agentic AI systems', 'Multi-agent workflows', 'LangGraph', 'LangChain', 'MCP', 'n8n', 'Make', 'Zapier'],
  },
  {
    title: 'AI Expertise',
    icon: 'Brain',
    skills: ['LLMs', 'RAG / GraphRAG', 'LLM-as-a-Judge', 'Precision / Recall@K', 'Text-to-SQL', 'YOLO', 'OCR', 'NLP'],
  },
  {
    title: 'Programming',
    icon: 'Code',
    skills: ['Python', 'PySpark', 'PyTorch', 'TensorFlow', 'Transformers', 'Scikit-Learn', 'Pandas', 'OpenCV', 'SQL', 'React', 'TypeScript'],
  },
  {
    title: 'LLM Frameworks',
    icon: 'Cpu',
    skills: ['LangChain', 'LangGraph', 'LlamaIndex', 'Hugging Face', 'Groq API', 'Ollama'],
  },
  {
    title: 'Cloud, Deployment & MLOps',
    icon: 'Cloud',
    skills: ['Azure ML', 'Azure OpenAI', 'Azure AI Search', 'Databricks', 'Databricks Genie', 'MLflow', 'FastAPI', 'Docker', 'Kubernetes', 'DVC', 'AWS', 'GitHub Actions', 'CI/CD'],
  },
  {
    title: 'Vector DBs & Data',
    icon: 'Database',
    skills: ['Pinecone', 'Faiss', 'Elasticsearch', 'PostgreSQL', 'MongoDB', 'Neo4j', 'Snowflake', 'SharePoint', 'Selenium'],
  },
  {
    title: 'Visualisation & BI',
    icon: 'LineChart',
    skills: ['Power BI', 'Power Automate', 'Streamlit', 'Plotly'],
  },
];

/* ------------------------------------------------------------------ */
/* Education & languages                                               */
/* ------------------------------------------------------------------ */

export interface Education {
  degree: string;
  school: string;
  location: string;
  year: string;
}

export const education: Education[] = [
  {
    degree: 'Engineering degree — Big Data Analytics',
    school: 'Euro-Mediterranean University (EIDIA)',
    location: 'Fès',
    year: '2021 – 2024',
  },
  {
    degree: 'Bachelor in Computer Engineering',
    school: 'Faculty of Sciences and Techniques (FST)',
    location: 'Fès',
    year: '2020 – 2021',
  },
  {
    degree: 'DEUST — Mathematics, Computer Science & Physics',
    school: 'Faculty of Sciences and Techniques (FST)',
    location: 'Fès',
    year: '2018 – 2020',
  },
];

export interface Language {
  name: string;
  level: string;
  percentage: number;
}

export const languages: Language[] = [
  { name: 'Arabic', level: 'Native', percentage: 100 },
  { name: 'English', level: 'Fluent', percentage: 90 },
  { name: 'French', level: 'Fluent', percentage: 90 },
  { name: 'Spanish', level: 'Basic', percentage: 30 },
];

export const interests = ['AI & automation', 'Competitive programming', 'Football', 'Strength training'];
