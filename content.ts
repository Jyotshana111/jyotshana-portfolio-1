/**
 * All public copy for the site. Edit this file to update the page.
 * Every fact is taken from Jyotshana's resume. Do not add claims here
 * that the resume does not support.
 */

export const profile = {
  name: "Jyotshana",
  role: "Platform Software Engineer I",
  organization: "Oracle",
  roleLine: "Platform Software Engineer I at Oracle",
  hook: "Platform software for Oracle Unified Directory, and machine-learning research from ISRO and DRDO.",
  description:
    "Jyotshana is a Platform Software Engineer I at Oracle, working on Oracle Unified Directory. Research intern at IIRS, ISRO and INMAS, DRDO. M.Tech in Artificial Intelligence from Banasthali Vidyapith.",
  email: "jyotshanasingh107@gmail.com",
  phone: "+91 9473639373",
  phoneHref: "tel:+919473639373",
  linkedin: "https://www.linkedin.com/in/jyotshanaj/",
  linkedinLabel: "linkedin.com/in/jyotshanaj",
  portfolio: "https://jyotshana-portfolio.netlify.app/",
  portfolioLabel: "jyotshana-portfolio.netlify.app",
  resumePath: "/jyotshana-resume.pdf",
  resumeFilename: "jyotshana-resume.pdf",
} as const

export const intro =
  "Jyotshana is a Platform Software Engineer I at Oracle. She works on Oracle Unified Directory (OUD), an enterprise directory platform reportedly used by 400+ organizations, including customers across banking and government. Her research includes algal-bloom prediction on the eastern and western coasts of India at IIRS, ISRO, and measuring trust in human-machine teams at INMAS, DRDO. She earned an M.Tech in Artificial Intelligence from Banasthali Vidyapith with a CGPA of 9.57, and a B.Tech in Computer Science with a CGPA of 8.53."

export const thanks =
  "Thank you for your time. Email Jyotshana, or download the resume."

export const highlights = [
  {
    value: "9.57",
    label: "M.Tech CGPA",
    detail: "Artificial Intelligence",
  },
  {
    value: "0.98",
    label: "R², algal bloom",
    detail: "IIRS, ISRO",
  },
  {
    value: "94%",
    label: "Issue-triage accuracy",
    detail: "1,000 pandas issues",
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
  focus?: string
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
    focus:
      "Identification and Prediction of Algal Bloom on Eastern and Western Coasts of India using MODIS",
    start: "Jul 2024",
    startIso: "2024-07",
    end: "Apr 2025",
    endIso: "2025-04",
    bullets: [
      "Developed machine learning and deep learning models to predict algal-bloom intensity with a coefficient of determination (R²) of 0.98.",
      "Processed and analyzed MODIS satellite imagery in Google Earth Engine, applying image processing and geospatial visualization with QGIS and Python for algal-bloom mapping.",
    ],
  },
  {
    id: "inmas-drdo",
    organization: "INMAS, DRDO",
    title: "Research Intern",
    location: "Delhi",
    focus: "Measuring Trust in Human-Machine Teams",
    start: "Jul 2021",
    startIso: "2021-07",
    end: "Jan 2022",
    endIso: "2022-01",
    bullets: [
      "Developed an autonomous AI game using Unity to measure trust between humans and machines.",
      "Recorded brain electrical activity using EEG and processed the data with reinforcement learning as part of the HMT study.",
    ],
  },
]

export type ResearchItem = Dated & {
  id: string
  title: string
  organization: string
  location: string
  experienceId: string
  result: string
}

export const research: readonly ResearchItem[] = [
  {
    id: "algal-bloom",
    title:
      "Identification and Prediction of Algal Bloom on Eastern and Western Coasts of India using MODIS",
    organization: "IIRS, ISRO",
    location: "Dehradun",
    experienceId: "iirs-isro",
    start: "Jul 2024",
    startIso: "2024-07",
    end: "Apr 2025",
    endIso: "2025-04",
    result:
      "Developed machine learning and deep learning models to predict algal-bloom intensity with a coefficient of determination (R²) of 0.98. Processed and analyzed MODIS satellite imagery in Google Earth Engine, applying image processing and geospatial visualization with QGIS and Python for algal-bloom mapping.",
  },
  {
    id: "hmt",
    title: "Measuring Trust in Human-Machine Teams",
    organization: "INMAS, DRDO",
    location: "Delhi",
    experienceId: "inmas-drdo",
    start: "Jul 2021",
    startIso: "2021-07",
    end: "Jan 2022",
    endIso: "2022-01",
    result:
      "Developed an autonomous AI game using Unity to measure trust between humans and machines. Recorded brain electrical activity using EEG and processed the data with reinforcement learning as part of the HMT study.",
  },
]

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
    title:
      "Machine Learning-Driven Approach for Modelling Milk Production in India",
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

export type Project = Dated & {
  title: string
  bullets: readonly string[]
}

export const projects: readonly Project[] = [
  {
    title: "Issue Triage Assistant",
    start: "Sep 2026",
    startIso: "2026-09",
    bullets: [
      "Built an AI-assisted triage system using 1,000 pandas GitHub issues, TF-IDF, MiniLM embeddings and logistic regression to classify Bug, Docs and Enhancement labels with 94% accuracy.",
      "Implemented cosine-similarity search for five related issues and delivered a human-in-the-loop workflow using FastAPI, Spring Boot, React, Vite and Streamlit.",
    ],
  },
  {
    title: "Recruitment AI Agent",
    start: "Mar 2026",
    startIso: "2026-03",
    bullets: [
      "Developed an AI-assisted recruitment application that compares CVs with job descriptions to identify matching skills, skill gaps and role requirements for human review.",
      "Integrated LLM inference with a Next.js and React interface to generate candidate insights and interview questions, with structured-response validation, input checks and API error handling.",
    ],
  },
  {
    title: "Language Proficiency in Natural English",
    start: "Jan 2024",
    startIso: "2024-01",
    end: "Mar 2024",
    endIso: "2024-03",
    bullets: [
      "Built an NLP-based Streamlit app to assess descriptive English content and provide grades and language feedback.",
      "Evaluated classifiers on a Twitter dataset: SVM, Decision Tree and Random Forest achieved 89.18% accuracy; KNN achieved 78.43%.",
    ],
  },
]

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
    label: "Portfolio",
    value: profile.portfolioLabel,
    href: profile.portfolio,
    external: true,
  },
] as const
