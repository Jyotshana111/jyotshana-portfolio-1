/**
 * Public copy. Primary source is https://jyotshana-portfolio.netlify.app/
 * including /issue-triage and /recruitment-ai-agent.
 * The resume fills gaps the site does not cover. Do not add claims beyond those sources.
 */

export const profile = {
  name: "Jyotshana",
  role: "Software Engineer",
  roleLine: "Software Engineer",
  eyebrow: "Software Engineer · Platform & applied AI",
  hook: "I build dependable software for complex systems.",
  flipLead: "Experience in",
  flipWords: [
    "enterprise directory services",
    "applied-AI products",
    "geospatial research",
  ],
  flipSentence:
    "Experience in enterprise directory services, applied-AI products, and geospatial research.",
  description:
    "Jyotshana is a software developer working across enterprise engineering, applied AI, and geospatial research.",
  email: "jyotshanasingh107@gmail.com",
  phone: "+91 9473639373",
  phoneHref: "tel:+919473639373",
  linkedin: "https://www.linkedin.com/in/jyotshanaj/",
  linkedinLabel: "linkedin.com/in/jyotshanaj",
  github: "https://github.com/Jyotshana111",
  githubLabel: "github.com/Jyotshana111",
  resumePath: "/jyotshana-resume.pdf",
  resumeFilename: "jyotshana-resume.pdf",
} as const

export const intro = [
  "I’m Jyotshana, a software engineer with experience in Oracle enterprise directory services, applied-AI products, and geospatial research. I focus on reliability, clear behavior, and tools that help people make better-informed decisions.",
  "My work spans platform engineering at Oracle, applied-AI products, and satellite-data research. Across each, I bring a practical focus: understand the system, verify the evidence, and build for reliable use.",
  "I’m especially interested in software that makes complex work clearer for the people using it.",
] as const

export const thanks = "For software, applied AI, or a good conversation."

export const contactHeading = "Let’s make it clearer."

export const experienceLead = "A quick timeline."

export const highlights = [
  {
    value: 0.94,
    decimals: 2,
    label: "Label accuracy",
    detail: "143 held-out issues",
  },
  {
    value: 0.98,
    decimals: 2,
    label: "R², algal bloom",
    detail: "IIRS, ISRO",
  },
  {
    value: 9.57,
    decimals: 2,
    label: "M.Tech CGPA",
    detail: "Artificial Intelligence",
  },
] as const

export type Dated = {
  start: string
  startIso: string
  end?: string
  endIso?: string
}

export type ExperienceRole = Dated & {
  id: string
  organization: string
  title: string
  location?: string
  summary: string
  bullets: readonly string[]
}

export const experience: readonly ExperienceRole[] = [
  {
    id: "oracle",
    organization: "Oracle",
    title: "Platform Software Engineer I",
    start: "Jul 2025",
    startIso: "2025-07",
    end: "Oct 2026",
    endIso: "2026-10",
    summary:
      "Oracle Unified Directory, customer issues, and reliability improvements.",
    bullets: [
      "Developed enhancements and reliability fixes for Oracle Unified Directory (OUD), an enterprise directory platform reportedly used by 400+ organizations, including customers across banking and government.",
      "Prevented recurring exports from overwriting earlier output by introducing timestamp-based filenames; added automated regression coverage to verify filename generation and path handling across scheduled export runs.",
      "Strengthened backup and restore reliability through input validation and resource-handling safeguards; investigated security defects and added regression coverage to verify expected behavior and guard against recurrence.",
      "Contributed to multi-branch monitoring in OUD Proxy, verifying that unaffected branches remained accessible when another branch was unavailable, supporting service continuity across independently configured backends.",
      "Diagnosed group-membership and proxy DN-renaming issues through debugging and log analysis; validated Ant builds on a VM, performed FARM regression testing, and collaborated on AI-assisted test automation.",
    ],
  },
  {
    id: "iirs-isro",
    organization: "IIRS, ISRO",
    title: "Research Intern",
    location: "Dehradun",
    start: "Jul 2024",
    startIso: "2024-07",
    end: "Apr 2025",
    endIso: "2025-04",
    summary: "Satellite imagery and algal bloom prediction.",
    bullets: [
      "Identification and Prediction of Algal Bloom on Eastern and Western Coasts of India using MODIS.",
      "Developed machine learning and deep learning models to predict algal-bloom intensity with a coefficient of determination (R²) of 0.98.",
      "Processed and analyzed MODIS satellite imagery in Google Earth Engine, applying image processing and geospatial visualization with QGIS and Python for algal-bloom mapping.",
    ],
  },
  {
    id: "inmas-drdo",
    organization: "INMAS, DRDO",
    title: "Research Intern",
    location: "Delhi",
    start: "Jul 2021",
    startIso: "2021-07",
    end: "Jan 2022",
    endIso: "2022-01",
    summary: "AI game design and human–machine trust research.",
    bullets: [
      "Measuring Trust in Human-Machine Teams.",
      "Developed an autonomous AI game using Unity to measure trust between humans and machines.",
      "Recorded brain electrical activity using EEG and processed the data with reinforcement learning as part of the HMT study.",
    ],
  },
]

export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  kicker: string
  when: string
  summary: string
  stack: string
  featured?: boolean
  note?: string
  bullets: readonly string[]
  links?: readonly ProjectLink[]
}

export const projects: readonly Project[] = [
  {
    title: "Issue Triage Assistant",
    kicker: "Machine learning",
    when: "2026",
    featured: true,
    summary:
      "Suggests a label and finds similar pandas issues, so maintainers have a useful first lead.",
    stack: "Python · React · Spring Boot · FastAPI · Streamlit",
    note: "Suggestions for human review, not automatic decisions.",
    bullets: [
      "Give it an issue title and optional description and it proposes Bug, Docs, or Enhancement, plus five linked reports from the collected pandas issues. A person still decides the label and whether two issues are duplicates.",
      "collect.py uses GitHub Search to save the title, body, labels, URL, and creation date for 1,000 recent issues in pandas-dev/pandas. Training keeps issues with exactly one target label: 713 examples (Bug 459, Docs 144, Enhancement 110).",
      "Title prefixes such as BUG: and DOC: are removed before training so the model cannot learn the label from the prefix.",
      "TF-IDF word and two-word phrases, all-MiniLM-L6-v2 sentence embeddings, and a balanced logistic regression classifier. The model is saved with Joblib.",
      "Related-issue search normalizes embeddings for all 1,000 stored issues and ranks them with cosine similarity. The score measures text closeness, not a confirmed duplicate.",
      "On a stratified 80/20 split of the saved dataset, the classifier reached 0.94 accuracy on 143 held-out issues. Held-out F1 was 0.96 for Bug, 0.88 for Docs, and 0.91 for Enhancement.",
      "Local route: React + Vite to Spring Boot /api/analyze to FastAPI /analyze, then the Python model. The public Streamlit demo runs the same saved model.",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://issue-triage-sreszx22aynsgym2mtkwes.streamlit.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/Jyotshana111/issue-triage",
      },
      {
        label: "DEV article",
        href: "https://dev.to/jyotshana_0905/building-an-ai-issue-triage-assistant-with-python-spring-boot-and-react-2n07",
      },
    ],
  },
  {
    title: "Recruitment AI Agent",
    kicker: "AI product",
    when: "2026",
    summary:
      "Compares a CV with a role, surfaces relevant skills and gaps, and drafts questions for human review.",
    stack: "Next.js · TypeScript · Ollama · Gemma 3",
    note: "The app does not rank candidates, assign a match percentage, or recommend hiring decisions.",
    bullets: [
      "A local, single-user workspace. It accepts a CV and job description, identifies job-related requirements, shows what the CV does or does not evidence, and drafts interview questions with source quotations.",
      "The default model is Gemma 3 gemma3:4b through Ollama. It was not trained or fine-tuned for recruitment. The model proposes up to 16 job requirements and five interview questions.",
      "Each document must contain 30–20,000 characters, with no more than 30,000 combined. PDFs are limited to 5 MB. Zod checks the JSON response. Quoted passages must occur in the source documents after whitespace and Unicode normalization.",
      "Results are grouped into Evidenced, Partly evidenced, and Not evidenced. The reviewer can filter the checklist, add notes, save up to 10 named reviews in browser localStorage, or download a plain-text report.",
      "Standard PDFs are parsed with pdf-parse. Scanned PDFs are rendered and transcribed by the local vision model, and the extracted text can be corrected before analysis.",
      "There is no public demo. Saved reviews stay in that browser’s localStorage, which is not encrypted.",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/Jyotshana111/recruitment-ai-agent",
      },
      {
        label: "Run locally",
        href: "https://github.com/Jyotshana111/recruitment-ai-agent#run-locally",
      },
    ],
  },
  {
    title: "Reading the ocean from space",
    kicker: "Geospatial research",
    when: "2024–25",
    summary:
      "Used satellite imagery and machine learning to study algal blooms along India’s coasts at IIRS, ISRO.",
    stack: "Python · Earth Engine · QGIS",
    note: "Research intern, IIRS, ISRO, Dehradun.",
    bullets: [
      "Identification and Prediction of Algal Bloom on Eastern and Western Coasts of India using MODIS.",
      "Developed machine learning and deep learning models to predict algal-bloom intensity with a coefficient of determination (R²) of 0.98.",
      "Processed and analyzed MODIS satellite imagery in Google Earth Engine, with image processing and geospatial visualization in QGIS and Python.",
    ],
  },
  {
    title: "Language Proficiency in Natural English",
    kicker: "NLP",
    when: "Jan–Mar 2024",
    summary:
      "An NLP-based Streamlit app that assesses descriptive English content and provides grades and language feedback.",
    stack: "Streamlit · NLP",
    bullets: [
      "Evaluated classifiers on a Twitter dataset: SVM, Decision Tree and Random Forest achieved 89.18% accuracy; KNN achieved 78.43%.",
    ],
  },
]

export const paper = {
  kicker: "Research · under review",
  title:
    "Machine Learning-Driven Approach for Modelling Milk Production in India",
  detail:
    "Under review at Artificial Intelligence in Agriculture · 23 years of data · XGBoost R² 0.89",
} as const

export type Publication = {
  kind: string
  title: string
  venue: string
  when?: string
  whenIso?: string
  detail?: string
}

export const publications: readonly Publication[] = [
  {
    kind: "Under review",
    title: paper.title,
    venue: "Artificial Intelligence in Agriculture",
    detail:
      "Developed multiple ML regression models using a 23-year dataset to forecast milk production, with XGBoost achieving the best performance at an R² of 0.89.",
  },
  {
    kind: "Poster",
    title: "Analysis of Language Proficiency in Natural Language using NLP",
    venue: "International Conference on ETSSAA",
    when: "Feb 2024",
    whenIso: "2024-02",
  },
]

export const toolkit = {
  label: "Usual toolkit",
  primary: "Python · Java · TypeScript",
  secondary: "React · FastAPI · Spring Boot · applied ML",
} as const

export const skillGroups = [
  {
    label: "Programming",
    items: ["Python", "Java", "C", "SQL", "Linux"],
  },
  {
    label: "AI and ML",
    items: [
      "Machine learning",
      "deep learning",
      "NLP",
      "large language models (LLMs)",
      "generative AI (GenAI)",
    ],
  },
  {
    label: "Web Development",
    items: [
      "Next.js",
      "React",
      "Vite",
      "Node.js",
      "FastAPI",
      "Spring Boot",
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
    ],
  },
  {
    label: "Tools and Platforms",
    items: [
      "Git",
      "GitHub API",
      "Maven",
      "Firebase",
      "Streamlit",
      "Flutter",
      "Unity",
    ],
  },
  {
    label: "Research and Data",
    items: ["Google Earth Engine", "QGIS", "MATLAB", "SeaDAS"],
  },
] as const

export const marqueeSkills = skillGroups.flatMap((group) => group.items)

export type EducationItem = Dated & {
  school: "Banasthali Vidyapith, Jaipur"
  degree: string
  cgpa: string
}

export const education: readonly EducationItem[] = [
  {
    school: "Banasthali Vidyapith, Jaipur",
    degree: "M.Tech in Artificial Intelligence",
    cgpa: "9.57",
    start: "Jul 2023",
    startIso: "2023-07",
    end: "Apr 2025",
    endIso: "2025-04",
  },
  {
    school: "Banasthali Vidyapith, Jaipur",
    degree: "B.Tech in Computer Science",
    cgpa: "8.53",
    start: "Jun 2018",
    startIso: "2018-06",
    end: "May 2022",
    endIso: "2022-05",
  },
]

export const awards = [
  "Research paper under review at Artificial Intelligence in Agriculture: “Machine Learning-Driven Approach for Modelling Milk Production in India” – developed multiple ML regression models using a 23-year dataset to forecast milk production, with XGBoost achieving the best performance at an R² of 0.89.",
  "International Conference on ETSSAA (Feb 2024): Poster presentation on “Analysis of Language Proficiency in Natural Language using NLP.”",
  "Earned AI Foundations and Generative AI certifications from Oracle (2025), covering responsible AI principles.",
] as const

export const nav = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#background", label: "Background" },
  { href: "#contact", label: "Contact" },
] as const

export const contacts = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    external: false,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    external: true,
  },
] as const
