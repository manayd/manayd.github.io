import { useEffect, useRef } from "react";
import resume from "./Manay_Divatia_Resume_copy.pdf";
import { mountBay } from "./bay";
import "./App.css";
const experiences = [
  { company: "Amazon", role: "Software Engineer · Present" },
  {
    company: "Amazon",
    role: "SDE Intern · Jun–Aug 2025",
    description:
      "Created a new feature requiring full stack development in TypeScript and Kotlin within the Devices organization. ",
  },
  {
    company: "MultiPlan",
    role: "IT Intern – Cloud · May–Aug 2024",
    description:
      "Optimized Azure infrastructure, helping to create 11 modules using Terraform for automated provisioning. Improved 20+ Azure and AWS cloud infrastructure resources to better manage and run applications.",
  },
  {
    company: "Deck to Memo",
    role: "SWE Intern · May–Aug 2023",
    description:
      "Built a full-stack application that converts a company's pitch deck into a standard deal memo. Developed using Python with Django and Docker containerization. Coordinated with 2 entrepreneurs using Agile.",
  },
  {
    company: "Melo",
    role: "SWE Intern · Jun–Dec 2022",
    description:
      "Spearheaded development of in-app notifications to increase engaged sessions per user from 1.2 to 4.5 per day. Resolved UI and backend issues through Dart/Flutter and Google Firebase for 1.3K users.",
  },
];

const projects = [
  [
    "https://github.com/manayd",
    "AI-Powered Financial Data Pipeline",
    "March 2026",
    "Built a real-time financial pipeline via Apache Kafka with dead-letter queues and content-hash deduplication. Processed streams through Faust for enrichment and windowed aggregations, served via a FastAPI REST API. Integrated LLM analysis (Claude via AWS Bedrock) to generate summaries on live financial data. Designed dual-storage architecture with PostgreSQL and S3/Parquet data lake.",
  ],
  [
    "https://github.com/manayd",
    "AI Research Analyst (Multi-Agent RAG System)",
    "January 2026",
    "Built a multi-agent research analyst using LangGraph + RAG, producing consulting-style memos with citations. Implemented vector search with Chroma and benchmarked retrieval quality using RAGAS. Added a tool using a Data Agent for quantitative validation and reducing numeric hallucinations.",
  ],
  [
    "https://github.com/manayd/fin373-projects",
    "Policy Research Lab - Tourism Prediction",
    "April 2024",
    "Conducted analysis on factors predicting country tourism rates. Employed regression analyses, k-means clustering, and network visualization in R.",
  ],
];
export default function App() {
  const container = useRef(null),
    history = useRef(null);
  useEffect(() => mountBay(container.current), []);
  return (
    <main ref={container}>
      <canvas
        id="scene"
        role="slider"
        aria-label="Sky brightness over San Francisco Bay"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="50"
        tabIndex={0}
      />
      <canvas aria-hidden="true" id="motion" />
      <div className="intro">
        <h1>Manay Divatia</h1>
        <p>
          Software Engineer at Amazon
          <br />
          Computer Science · UT Austin
        </p>
        <nav>
          <a href="mailto:manaydivatia@gmail.com">Email me</a>
          <a href="https://www.linkedin.com/in/manaydivatia">LinkedIn</a>
          <a href="https://github.com/manayd">GitHub</a>
          <button onClick={() => history.current.showModal()}>
            Experience
          </button>
        </nav>
      </div>
      <footer>
        <span id="hint">Drag the sky or tap the water</span>
        <div>
          <button id="fog" aria-pressed="false">
            Roll in fog
          </button>
          <button id="time">Sunset</button>
          <button id="pause">Pause motion</button>
        </div>
      </footer>
      <div className="local">
        San Francisco · <time id="clock" />
      </div>
      <dialog
        ref={history}
        aria-label="Experience"
        onClick={(e) => {
          if (e.target === history.current) history.current.close();
        }}
      >
        <section>
          <form method="dialog">
            <button>Close</button>
          </form>
          <h2>Experience</h2>
          {experiences.map((job) => (
            <article key={job.role}>
              <strong>{job.company}</strong>
              {job.role}
              {job.description && <p>{job.description}</p>}
            </article>
          ))}
          <details>
            <summary>Selected projects</summary>
            {projects.map(([url, title, date, description]) => (
              <article key={title}>
                <a href={url}>{title}</a> · {date}
                <p>{description}</p>
              </article>
            ))}
          </details>
          <nav>
            <a href={resume}>Résumé</a>
            <a href="https://www.instagram.com/manaydivatia">Instagram</a>
          </nav>
        </section>
      </dialog>
    </main>
  );
}
