import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"

const studies = {
  "issue-triage": { title: "Issue Triage Assistant", render: IssueTriage },
  "recruitment-ai-agent": { title: "Recruitment AI Agent", render: Recruitment },
} as const

type RouteProps = { params: Promise<{ slug: string }> }

function getStudy(slug: string) {
  if (slug === "issue-triage" || slug === "recruitment-ai-agent") return studies[slug]
  notFound()
}

export function generateStaticParams() {
  return Object.keys(studies).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  return { title: getStudy((await params).slug).title }
}

export default async function CaseStudyPage({ params }: RouteProps) {
  const { slug } = await params
  const Study = getStudy(slug).render
  const otherSlug = slug === "issue-triage" ? "recruitment-ai-agent" : "issue-triage"
  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl space-y-8 px-5 py-10 sm:px-8">
        <Link href="/#work" className="text-sm text-primary underline underline-offset-4">← Back to selected work</Link>
        <Study />
        <footer className="flex flex-wrap gap-5 border-t border-border pt-6 text-sm text-primary">
          <Link href="/#work" className="underline underline-offset-4">All work</Link>
          <Link href={`/case-studies/${otherSlug}`} className="underline underline-offset-4">{studies[otherSlug].title} case study →</Link>
        </footer>
      </main>
    </>
  )
}

function IssueTriage() {
  return (
    <>
      <div className="[&_section>div]:space-y-5 [&_a+a]:ml-4 [&_strong+span]:ml-2">
<section className={"border-t border-border pt-6"}>
<div className={"space-y-3"}>
<div className={"space-y-3"}>
<p className={"text-pretty"}>{"CASE STUDY / 01 · MACHINE LEARNING + FULL STACK"}</p>
<h1 className={"text-4xl font-semibold tracking-tight sm:text-5xl"}>{"Making issue triage "}<em>{"less of a guessing game."}</em></h1>
<p className={"text-pretty"}>{"An assistant that suggests a label and finds related GitHub issues, leaving the final call with a maintainer."}</p>
<div className={"space-y-3"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://issue-triage-sreszx22aynsgym2mtkwes.streamlit.app/"}>{"Try the live demo "}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage"}>{"Explore the code ↗"}</a></div></div>
<div className={"space-y-3"} aria-label={"Project facts"}><span>{"PROJECT SNAPSHOT / 2026"}</span>
<div className={"space-y-3"}><strong>{"1,000"}</strong><span>{"pandas issues collected"}</span></div>
<div className={"space-y-3"}><strong>{"03"}</strong><span>{"suggested label classes"}</span></div>
<div className={"space-y-3"}><strong>{"05"}</strong><span>{"related reports returned"}</span></div><span>{"SUGGESTIONS FOR HUMAN REVIEW · NOT AUTOMATIC DECISIONS"}</span></div></div></section></div>
      
<aside className={"border border-border bg-card p-5"} aria-label={"On this page"}>
<p className={"text-pretty"}>{"IN THIS STORY"}</p>
<nav className={"flex flex-wrap gap-x-4 gap-y-2"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#overview"}>{"The idea"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#workflow"}>{"Workflow"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#data"}>{"Data and model"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#evaluation"}>{"Evaluation"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#architecture"}>{"Architecture"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#lessons"}>{"Lessons and limits"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#links"}>{"Project links"}</a></nav><span>{"01 / 02"}</span></aside>
      <article className="space-y-9 leading-relaxed [&_section]:scroll-mt-24 [&_section]:space-y-4 [&_a>strong]:block [&_a>small]:block [&_div>a:has(>small)]:block [&_li>small]:block [&_li>span:first-child]:mr-2 [&_strong+span]:ml-2 [&_li>a+span]:ml-2">

<section className={"border-t border-border pt-6"} id={"overview"}>
<p className={"text-pretty"}>{"01 / THE IDEA"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"A useful first pass for busy maintainers."}</h2>
<p className={"text-pretty"}>{"A new GitHub issue asks two immediate questions: what kind of report is this, and has someone described something similar already?"}</p>
<p className={"text-pretty"}>{"I built the Issue Triage Assistant to explore how machine learning can help with that first pass. Give it an issue title and optional description, and it proposes "}<strong>{"Bug, Docs, or Enhancement"}</strong>{" plus five linked reports from the collected pandas issues. The links are leads for investigation; a person still decides the label and whether two issues are actually duplicates."}</p>
<p className={"text-pretty"}>{"I also "}<a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://dev.to/jyotshana_0905/building-an-ai-issue-triage-assistant-with-python-spring-boot-and-react-2n07"}>{"published a full build article on DEV ↗"}</a>{", covering the data preparation, model, and React–Spring Boot–FastAPI workflow in my own project write-up."}</p>
<div className={"space-y-3"}><span>{"DESIGN PRINCIPLE"}</span>
<p className={"text-pretty"}>{"Show a suggestion with inspectable source links, instead of presenting a model output as a verdict."}</p></div></section>

<section className={"border-t border-border pt-6"} id={"workflow"}>
<p className={"text-pretty"}>{"02 / WORKFLOW"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"From public issues to a usable answer."}</h2>
<p className={"text-pretty"}>{"The project has a preparation path for collecting and training, then two ways to run inference: a three-service local app and a one-link public demo. Both interfaces use the saved Python classifier and search index."}</p>
<figure className={"space-y-3 border border-border bg-card p-4"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} aria-label={"Open the full-size Issue Triage workflow diagram"} href={"https://jyotshana-portfolio.netlify.app/assets/issue-triage-workflow.png"}><Image className={"h-auto w-full"} src={"https://jyotshana-portfolio.netlify.app/assets/issue-triage-workflow.png"} alt={"Workflow: collect 1,000 pandas GitHub issues; clean labels and train the model; save classifier and embeddings; send a new issue through either React, Spring Boot and FastAPI or the public Streamlit app; return a suggested label and five related issues."} width={817} height={525} unoptimized /></a>
<figcaption className={"text-sm text-muted-foreground"}>{"Figure 01. The training path, local application, and public demo. "}<a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://jyotshana-portfolio.netlify.app/assets/issue-triage-workflow.png"}>{"Open full-size ↗"}</a></figcaption></figure></section>

<section className={"border-t border-border pt-6"} id={"data"}>
<p className={"text-pretty"}>{"03 / DATA + MODEL"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Make the data honest before fitting a model."}</h2>
<p className={"text-pretty"}><code className={"break-words bg-muted px-1 font-mono text-sm"}>{"collect.py"}</code>{" uses GitHub Search to save the title, body, labels, URL, and creation date for 1,000 recent issues in "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"pandas-dev/pandas"}</code>{". For classifier training, I keep only issues with exactly one of the three target labels. That leaves "}<strong>{"713 labeled examples"}</strong>{" in the saved dataset."}</p>
<figure className={"space-y-3 border border-border bg-card p-4"}>
<figcaption className={"text-sm text-muted-foreground"}>{"Training examples by target label "}<small>{"713 eligible issues in the saved dataset"}</small></figcaption>
<div className={"space-y-3"}><span>{"Bug"}</span>
<div className={"space-y-3"}></div><strong>{"459"}</strong></div>
<div className={"space-y-3"}><span>{"Docs"}</span>
<div className={"space-y-3"}></div><strong>{"144"}</strong></div>
<div className={"space-y-3"}><span>{"Enhancement"}</span>
<div className={"space-y-3"}></div><strong>{"110"}</strong></div>
<p className={"text-pretty"}>{"Bar lengths are relative to Bug, the largest class. The remaining 287 issues had no single usable target label."}</p></figure>
<p className={"text-pretty"}>{"I remove title prefixes such as "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"BUG:"}</code>{" and "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"DOC:"}</code>{" before training. Otherwise, the model could learn the answer from the prefix instead of the report itself—a simple form of label leakage."}</p>
<div className={"space-y-3"}>
<div className={"space-y-3"}><span>{"01 / WORDS"}</span>
<h3 className={"text-lg font-semibold"}>{"TF-IDF"}</h3>
<p className={"text-pretty"}>{"Word and two-word phrase features capture terms like an API name, error, or documentation topic."}</p></div>
<div className={"space-y-3"}><span>{"02 / MEANING"}</span>
<h3 className={"text-lg font-semibold"}>{"Sentence embeddings"}</h3>
<p className={"text-pretty"}><code className={"break-words bg-muted px-1 font-mono text-sm"}>{"all-MiniLM-L6-v2"}</code>{" represents semantic similarity even when reports use different wording."}</p></div>
<div className={"space-y-3"}><span>{"03 / CLASSIFICATION"}</span>
<h3 className={"text-lg font-semibold"}>{"Logistic regression"}</h3>
<p className={"text-pretty"}>{"The combined features train a balanced, three-class classifier. The final model is saved with Joblib."}</p></div></div>
<p className={"text-pretty"}>{"For related-issue search, the app normalizes embeddings for all 1,000 stored issues and ranks them against the new issue with cosine similarity. It returns the top five original GitHub links. A similarity score measures text closeness, not the probability of a confirmed duplicate."}</p></section>

<section className={"border-t border-border pt-6"} id={"evaluation"}>
<p className={"text-pretty"}>{"04 / EVALUATION"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Measure the label suggestion separately from search."}</h2>
<p className={"text-pretty"}>{"In a reproducible, stratified 80/20 split of the saved dataset, the classifier reached "}<strong>{"0.94 accuracy on 143 held-out issues"}</strong>{". TF-IDF was fitted on the training split before evaluation. After that check, the saved production classifier was refitted on all eligible labeled issues."}</p>
<div className={"space-y-3"}><div className="overflow-x-auto"><table className={"w-full text-left text-sm"}>
<caption className={"mb-2 text-left font-medium"}>{"Held-out label classification · saved 1,000-issue dataset"}</caption>
<thead>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Class"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Precision"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Recall"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"F1"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Examples"}</th></tr></thead>
<tbody>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Bug"}</th>
<td className={"border-b border-border px-2 py-2"}>{"0.94"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.98"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.96"}</td>
<td className={"border-b border-border px-2 py-2"}>{"92"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Docs"}</th>
<td className={"border-b border-border px-2 py-2"}>{"1.00"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.79"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.88"}</td>
<td className={"border-b border-border px-2 py-2"}>{"29"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Enhancement"}</th>
<td className={"border-b border-border px-2 py-2"}>{"0.88"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.95"}</td>
<td className={"border-b border-border px-2 py-2"}>{"0.91"}</td>
<td className={"border-b border-border px-2 py-2"}>{"22"}</td></tr></tbody></table></div></div>
<p className={"text-pretty"}>{"These are label-classification results for this dataset, not a measure of duplicate detection. Counts and scores can change when the collection is refreshed."}</p></section>

<section className={"border-t border-border pt-6"} id={"architecture"}>
<p className={"text-pretty"}>{"05 / ENGINEERING"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"One Python analysis core, two ways to try it."}</h2>
<div className={"space-y-3"}><span>{"LOCAL FULL-STACK ROUTE"}</span>
<ol className={"list-decimal space-y-2 pl-5"}>
<li>{"React + Vite"}</li>
<li>{"Spring Boot "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"/api/analyze"}</code></li>
<li>{"FastAPI "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"/analyze"}</code></li>
<li>{"Python model + search"}</li></ol>
<p className={"text-pretty"}>{"The browser sends title and description to Java, which forwards JSON to Python. Python predicts a label and returns five similar reports. The interfaces agree on the request and response fields."}</p></div>
<div className={"space-y-3"}><span>{"PUBLIC DEMO ROUTE"}</span>
<ol className={"list-decimal space-y-2 pl-5"}>
<li>{"Streamlit"}</li>
<li>{"Saved classifier + embeddings"}</li>
<li>{"Label + linked issues"}</li></ol>
<p className={"text-pretty"}>{"The Streamlit app runs the same saved Python model directly, so visitors can try it without starting the local React, Java, and FastAPI services."}</p></div>
<p className={"text-pretty"}>{"A practical test input is "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"read_csv crashes when the file has an empty header"}</code>{". The demo suggests Bug and links related pandas reports. Those reports still need human inspection."}</p></section>

<section className={"border-t border-border pt-6"} id={"lessons"}>
<p className={"text-pretty"}>{"06 / LESSONS + LIMITS"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"The model is only one part of the product."}</h2>
<p className={"text-pretty"}>{"This project connected data collection, leakage checks, a held-out evaluation, saved artifacts, cross-language APIs, and an interface that explains what the output means. Making inference use the same text preparation as training was as important as choosing a classifier."}</p>
<ul className={"list-disc space-y-2 pl-5"}>
<li><strong>{"Coverage is bounded."}</strong>{" Search only knows the 1,000 collected issues, so a relevant older report may be missing."}</li>
<li><strong>{"Similarity is not duplication."}</strong>{" The project has no benchmark of confirmed duplicate and non-duplicate pairs yet."}</li>
<li><strong>{"Next step."}</strong>{" Build that benchmark, measure ranking quality, expand and refresh the index, and monitor each label’s performance over time."}</li></ul></section>

<section className={"border-t border-border pt-6"} id={"links"}>
<p className={"text-pretty"}>{"07 / EXPLORE THE PROJECT"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"See it in action, then see how it works."}</h2>
<div className={"space-y-3"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://issue-triage-sreszx22aynsgym2mtkwes.streamlit.app/"}><span>{"PUBLIC DEMO"}</span><strong>{"Try the assistant"}</strong><small>{"Streamlit · live application"}</small></a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage"}><span>{"SOURCE + SETUP"}</span><strong>{"Explore the repository"}</strong><small>{"GitHub · code, README, and local run steps"}</small></a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://dev.to/jyotshana_0905/building-an-ai-issue-triage-assistant-with-python-spring-boot-and-react-2n07"}><span>{"PUBLISHED ARTICLE / DEV COMMUNITY"}</span><strong>{"Read my full build story"}</strong><small>{"Building an AI Issue Triage Assistant with Python, Spring Boot, and React"}</small></a></div>
<div className={"space-y-3"}>
<h3 className={"text-lg font-semibold"}>{"Where to look in the code"}</h3>
<ul className={"list-disc space-y-2 pl-5"}>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage/blob/main/collect.py"}>{"collect.py ↗"}</a><span>{"GitHub issue collection"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage/blob/main/train.py"}>{"train.py ↗"}</a><span>{"Feature building and classifier training"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage/blob/main/semantic_search.py"}>{"semantic_search.py ↗"}</a><span>{"Embeddings and related-issue ranking"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/issue-triage/blob/main/streamlit_app.py"}>{"streamlit_app.py ↗"}</a><span>{"Public demo interface"}</span></li></ul></div>
<p className={"text-pretty"}>{"This case study uses the saved project dataset and source code. The label metrics above were reproduced locally from those saved artifacts."}</p></section>
      </article>
    </>
  )
}

function Recruitment() {
  return (
    <>
      <div className="[&_section>div]:space-y-5 [&_a+a]:ml-4 [&_strong+span]:ml-2">
<section className={"border-t border-border pt-6"}>
<div className={"space-y-3"}>
<div className={"space-y-3"}>
<p className={"text-pretty"}>{"CASE STUDY / 02 · AI + PRODUCT ENGINEERING"}</p>
<h1 className={"text-4xl font-semibold tracking-tight sm:text-5xl"}>{"Better questions for a "}<em>{"human review."}</em></h1>
<p className={"text-pretty"}>{"A local workspace for comparing a CV with a job description, checking quoted evidence, and preparing an interview."}</p>
<div className={"space-y-3"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent"}>{"Explore the code "}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#workflow"}>{"See the workflow ↓"}</a></div></div>
<div className={"space-y-3"} aria-label={"Project facts"}><span>{"PROJECT SNAPSHOT / 2026"}</span>
<div className={"space-y-3"}><strong>{"02"}</strong><span>{"documents compared"}</span></div>
<div className={"space-y-3"}><strong>{"16"}</strong><span>{"maximum requirements per review"}</span></div>
<div className={"space-y-3"}><strong>{"01"}</strong><span>{"human decision maker"}</span></div><span>{"LOCAL OLLAMA INFERENCE · NO AUTOMATED HIRING VERDICT"}</span></div></div></section></div>
      
<aside className={"border border-border bg-card p-5"} aria-label={"On this page"}>
<p className={"text-pretty"}>{"IN THIS STORY"}</p>
<nav className={"flex flex-wrap gap-x-4 gap-y-2"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#overview"}>{"The idea"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#workflow"}>{"Workflow"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#model"}>{"Model and checks"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#experience"}>{"The review experience"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#engineering"}>{"Engineering choices"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#limits"}>{"Limits"}</a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"#links"}>{"Project links"}</a></nav><span>{"02 / 02"}</span></aside>
      <article className="space-y-9 leading-relaxed [&_section]:scroll-mt-24 [&_section]:space-y-4 [&_a>strong]:block [&_a>small]:block [&_div>a:has(>small)]:block [&_li>small]:block [&_li>span:first-child]:mr-2 [&_strong+span]:ml-2 [&_li>a+span]:ml-2">

<section className={"border-t border-border pt-6"} id={"overview"}>
<p className={"text-pretty"}>{"01 / THE IDEA"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Make the evidence easier to inspect."}</h2>
<p className={"text-pretty"}>{"Recruitment reviews mean moving constantly between a role’s requirements and a candidate’s experience. A fluent summary alone is hard to audit."}</p>
<p className={"text-pretty"}>{"I built this project as a local, single-user document review workspace. It accepts a CV and job description, identifies job-related requirements, shows what the CV does or does not evidence, and drafts interview questions. Each finding carries source quotations so the reviewer can return to the original documents."}</p>
<div className={"space-y-3"}><span>{"DESIGN PRINCIPLE"}</span>
<p className={"text-pretty"}>{"Help a person prepare a review. The app does not rank candidates, assign a match percentage, or recommend hiring decisions."}</p></div></section>

<section className={"border-t border-border pt-6"} id={"workflow"}>
<p className={"text-pretty"}>{"02 / WORKFLOW"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"From two documents to a reviewable report."}</h2>
<p className={"text-pretty"}>{"The browser accepts pasted text or PDF files. Text extraction stays editable, so the reviewer can correct it before asking the model to analyze anything."}</p>
<figure className={"space-y-3 border border-border bg-card p-4"}>
<figcaption className={"text-sm text-muted-foreground"}>{"Figure 02. Recruitment review flow"}</figcaption>
<ol className={"list-decimal space-y-2 pl-5"}>
<li><span>{"01 / INPUT"}</span><strong>{"CV + job description"}</strong><small>{"Paste text or upload PDFs"}</small></li>
<li><span>{"02 / EXTRACT"}</span><strong>{"Review the text"}</strong><small>{"Selectable text, or page-by-page vision transcription for scans"}</small></li>
<li><span>{"03 / INFER"}</span><strong>{"Gemma 3 via Ollama"}</strong><small>{"Identify requirements, evidence, and interview questions"}</small></li>
<li><span>{"04 / VERIFY"}</span><strong>{"Check the response"}</strong><small>{"Zod schema + exact source-quote checks"}</small></li>
<li><span>{"05 / DECIDE"}</span><strong>{"Human review"}</strong><small>{"Inspect quotes, add notes, save or export"}</small></li></ol>
<p className={"text-pretty"}>{"The default Ollama endpoint runs on the machine hosting the app. The project does not include a hosted model service."}</p></figure>
<p className={"text-pretty"}>{"Standard PDFs are parsed for selectable text in server memory. For scanned PDFs, the app renders pages and asks the local vision model to transcribe them. The extracted text is shown for correction before analysis. In scanned mode, transcription can misread text, so the original PDF remains the source of truth."}</p></section>

<section className={"border-t border-border pt-6"} id={"model"}>
<p className={"text-pretty"}>{"03 / MODEL + VALIDATION"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"An existing model, surrounded by checks."}</h2>
<p className={"text-pretty"}>{"The app uses "}<strong>{"Gemma 3 "}<code className={"break-words bg-muted px-1 font-mono text-sm"}>{"gemma3:4b"}</code>{" through Ollama"}</strong>{" by default. I did not train or fine-tune a recruitment model. The Next.js API sends the two documents, task instructions, and a JSON schema to the local model. The model proposes up to 16 job requirements and five interview questions."}</p>
<div className={"space-y-3"}>
<div className={"space-y-3"}><span>{"01 / INPUT"}</span>
<h3 className={"text-lg font-semibold"}>{"Bounded requests"}</h3>
<p className={"text-pretty"}>{"Each document must contain 30–20,000 characters, with no more than 30,000 combined. PDFs are limited to 5 MB."}</p></div>
<div className={"space-y-3"}><span>{"02 / STRUCTURE"}</span>
<h3 className={"text-lg font-semibold"}>{"Schema validation"}</h3>
<p className={"text-pretty"}>{"Zod checks the model’s JSON fields and limits. An incomplete or malformed response becomes an error, not a report."}</p></div>
<div className={"space-y-3"}><span>{"03 / PROVENANCE"}</span>
<h3 className={"text-lg font-semibold"}>{"Quote verification"}</h3>
<p className={"text-pretty"}>{"The server checks that quoted passages occur in their source documents after whitespace and Unicode normalization."}</p></div></div>
<p className={"text-pretty"}>{"If a job-description quote cannot be found, that proposed requirement is removed. If a CV quote cannot be found, the quote is removed and the finding becomes "}<em>{"Not evidenced"}</em>{". Duplicate requirement labels are also removed."}</p>
<div className={"space-y-3"}><span>{"WHAT THE CHECK CAN AND CANNOT SAY"}</span>
<p className={"text-pretty"}>{"A matching quotation confirms that the words are present. It does not prove the model interpreted them correctly or that the candidate has the skill."}</p></div></section>

<section className={"border-t border-border pt-6"} id={"experience"}>
<p className={"text-pretty"}>{"04 / PRODUCT EXPERIENCE"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"A checklist built for conversation."}</h2>
<p className={"text-pretty"}>{"Results are grouped into "}<strong>{"Evidenced"}</strong>{", "}<strong>{"Partly evidenced"}</strong>{", and "}<strong>{"Not evidenced"}</strong>{". Each item shows the job-description quote, any supporting CV quote, and an explanation. The report also includes a summary, warnings, interview questions with their purpose, and space for the reviewer’s notes."}</p>
<div className={"space-y-3"} aria-label={"Types of evidence status shown in the interface"}>
<div className={"space-y-3"}><span></span><strong>{"Evidenced"}</strong><small>{"Source quote supports the stated requirement"}</small></div>
<div className={"space-y-3"}><span></span><strong>{"Partly evidenced"}</strong><small>{"Some relevant evidence, with a gap to discuss"}</small></div>
<div className={"space-y-3"}><span></span><strong>{"Not evidenced"}</strong><small>{"No supporting quote in the supplied CV"}</small></div></div>
<p className={"text-pretty"}>{"The reviewer can filter the checklist, switch to interview preparation or source documents, save up to 10 named reviews with notes in browser storage, download a plain-text report, or print to PDF. Saving is explicit so an unfinished review is not stored silently."}</p></section>

<section className={"border-t border-border pt-6"} id={"engineering"}>
<p className={"text-pretty"}>{"05 / ENGINEERING"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Turn a model call into a usable application."}</h2>
<div className={"space-y-3"}><div className="overflow-x-auto"><table className={"w-full text-left text-sm"}>
<caption className={"mb-2 text-left font-medium"}>{"Core technologies and their role"}</caption>
<thead>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Layer"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Technology"}</th>
<th className={"border-b border-border px-2 py-2"} scope={"col"}>{"Role"}</th></tr></thead>
<tbody>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Interface + API"}</th>
<td className={"border-b border-border px-2 py-2"}>{"Next.js, React, TypeScript"}</td>
<td className={"border-b border-border px-2 py-2"}>{"Document workspace, analysis and extraction routes"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Inference"}</th>
<td className={"border-b border-border px-2 py-2"}>{"Ollama, Gemma 3 4B"}</td>
<td className={"border-b border-border px-2 py-2"}>{"Local document comparison and optional scan transcription"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"PDF processing"}</th>
<td className={"border-b border-border px-2 py-2"}>{"pdf-parse"}</td>
<td className={"border-b border-border px-2 py-2"}>{"Extract selectable text or render scanned pages"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Validation"}</th>
<td className={"border-b border-border px-2 py-2"}>{"Zod + quote checks"}</td>
<td className={"border-b border-border px-2 py-2"}>{"Check response shape and source provenance"}</td></tr>
<tr>
<th className={"border-b border-border px-2 py-2"} scope={"row"}>{"Storage"}</th>
<td className={"border-b border-border px-2 py-2"}>{"Browser localStorage"}</td>
<td className={"border-b border-border px-2 py-2"}>{"Explicitly saved reviews and notes"}</td></tr></tbody></table></div></div>
<p className={"text-pretty"}>{"The app checks model connectivity, limits request sizes, allows one model operation at a time per server process, and supports cancellation and clear error states. Automated tests cover input limits, source-quote handling, duplicate requirements, report format, and request safety."}</p></section>

<section className={"border-t border-border pt-6"} id={"limits"}>
<p className={"text-pretty"}>{"06 / LIMITS + NEXT STEPS"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Evidence support still needs judgment."}</h2>
<ul className={"list-disc space-y-2 pl-5"}>
<li><strong>{"No hiring metric."}</strong>{" Checklist counts are not a validated measure of candidate suitability. The app intentionally avoids scores and recommendations."}</li>
<li><strong>{"Model output can be wrong."}</strong>{" Exact quote checks catch unsupported quotations, but a real quote can still be interpreted badly. Summaries and questions need review too."}</li>
<li><strong>{"Local prototype."}</strong>{" The default setup uses Ollama on localhost. Saved reviews live in that browser’s localStorage, which is not encrypted. There is no public demo or production database in the repository."}</li>
<li><strong>{"Next step."}</strong>{" Evaluate with appropriately authorized example documents, test how often findings are useful and accurate, and design stronger access and retention controls before any broader deployment."}</li></ul></section>

<section className={"border-t border-border pt-6"} id={"links"}>
<p className={"text-pretty"}>{"07 / EXPLORE THE PROJECT"}</p>
<h2 className={"text-2xl font-semibold tracking-tight"}>{"Read the code and run it locally."}</h2>
<div className={"space-y-3"}><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent"}><span>{"SOURCE + DOCUMENTATION"}</span><strong>{"Explore the repository"}</strong><small>{"GitHub · code, architecture, and limitations"}</small></a><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent#run-locally"}><span>{"LOCAL SETUP"}</span><strong>{"Run the workspace"}</strong><small>{"Next.js + Ollama · installation steps"}</small></a></div>
<div className={"space-y-3"}>
<h3 className={"text-lg font-semibold"}>{"Where to look in the code"}</h3>
<ul className={"list-disc space-y-2 pl-5"}>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent/blob/main/app/api/analyse/route.ts"}>{"analyse/route.ts ↗"}</a><span>{"Model request and review generation"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent/blob/main/app/api/extract-pdf/route.ts"}>{"extract-pdf/route.ts ↗"}</a><span>{"PDF text and scanned-page extraction"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent/blob/main/lib/analysis.ts"}>{"lib/analysis.ts ↗"}</a><span>{"Schemas, quote checks, and report format"}</span></li>
<li><a className={"text-primary underline underline-offset-4 hover:text-foreground"} href={"https://github.com/Jyotshana111/recruitment-ai-agent/blob/main/app/page.tsx"}>{"app/page.tsx ↗"}</a><span>{"Review workspace and saved notes"}</span></li></ul></div>
<p className={"text-pretty"}>{"This is a local application. The repository does not currently document a public deployment, so there is no live-demo link here."}</p></section>
      </article>
    </>
  )
}
