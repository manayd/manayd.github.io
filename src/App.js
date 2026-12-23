import { useEffect, useRef } from "react";
import resume from "./Manay_Divatia_Resume_copy.pdf";
import { mountBay } from "./bay";
import "./App.css";
const experiences = [
  ["Amazon", "Software Engineer", "Present"],
  ["Amazon", "SDE Intern", "Jun–Aug 2025"],
  ["MultiPlan", "Cloud IT Intern", "May–Aug 2024"],
  ["Deck to Memo", "Software Engineering Intern", "May–Aug 2023"],
  ["Melo", "Software Engineering Intern", "Jun–Dec 2022"],
];
const projects = [
  [
    "Financial Data Pipeline",
    "March 2026",
    "Streamed financial data through Kafka and used Claude on Amazon Bedrock to summarize live events.",
  ],
  [
    "AI Research Analyst",
    "January 2026",
    "Built a research assistant that writes cited memos and checks the numbers behind its claims.",
  ],
  [
    "Tourism Prediction",
    "April 2024",
    "Used regression and clustering in R to study what predicts tourism rates across countries.",
    "https://github.com/manayd/fin373-projects",
  ],
];
export default function App() {
  const container = useRef(null);
  useEffect(() => mountBay(container.current), []);
  return (
    <main>
      <section className="bay" ref={container} aria-label="Introduction">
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
            University of Texas Alum
          </p>
          <nav>
            <a href="mailto:manaydivatia@gmail.com">Email me</a>
            <a href="https://www.linkedin.com/in/manaydivatia">LinkedIn</a>
            <a href="https://github.com/manayd">GitHub</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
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
          Based in San Francisco · <time id="clock" />
        </div>
      </section>
      <div className="profile">
        <section id="experience">
          <h2>Experience</h2>
          <ul>
            {experiences.map(([company, role, date]) => (
              <li key={date}>
                <div className="row">
                  <h3>{company}</h3>
                  <span>{date}</span>
                </div>
                <p>{role}</p>
              </li>
            ))}
          </ul>
        </section>
        <section id="projects">
          <h2>Projects</h2>
          <ul>
            {projects.map(([title, date, description, url]) => (
              <li key={title}>
                <div className="row">
                  <h3>{url ? <a href={url}>{title}</a> : title}</h3>
                  <span>{date}</span>
                </div>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <nav aria-label="More links">
          <a href={resume}>Résumé</a>
          <a href="https://www.instagram.com/manaydivatia">Instagram</a>
          <a href="#scene">Back to top</a>
        </nav>
      </div>
    </main>
  );
}
