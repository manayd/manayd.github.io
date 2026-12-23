import { useEffect, useRef } from "react";
import { mountBay } from "./bay";
import "./App.css";
const resume = "/Manay-Divatia-Resume.pdf";
const experiences = [
  [
    "Amazon",
    "Software Engineer",
    "Aug 2026–Present",
    "I build AI pipelines that automate end-to-end testing and analytics for leadership.",
  ],
  [
    "Amazon",
    "SDE Intern",
    "Jun–Aug 2025",
    "Built a full-stack feature for Amazon Devices using TypeScript and Kotlin.",
  ],
  [
    "MultiPlan",
    "Cloud IT Intern",
    "May–Aug 2024",
    "Helped build 11 Terraform modules to automate Azure provisioning and improved over 20 cloud resources.",
  ],
  [
    "Deck to Memo",
    "Software Engineering Intern",
    "May–Aug 2023",
    "Built a Django app that turns a pitch deck into a six-paragraph investment memo.",
  ],
  [
    "Melo",
    "Software Engineering Intern",
    "Jun–Dec 2022",
    "Led development of in-app notifications and fixed mobile and backend issues for 1,300 users.",
  ],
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
  useEffect(() => {
    const bay = container.current;
    const next = bay.nextElementSibling;
    let settling = false;
    let timer;
    function step(event) {
      if (
        event.ctrlKey ||
        event.metaKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)
      )
        return;
      const boundary = next.offsetTop;
      const position = window.scrollY;
      const down = event.deltaY > 0;
      if (settling) {
        event.preventDefault();
        clearTimeout(timer);
        timer = setTimeout(() => {
          settling = false;
        }, 150);
        return;
      }
      if (bay.offsetHeight > window.innerHeight + 1) return;
      if (down ? position > 1 : Math.abs(position - boundary) > 2) return;
      event.preventDefault();
      settling = true;
      window.scrollTo({
        top: down ? boundary : 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      timer = setTimeout(() => {
        settling = false;
      }, 550);
    }
    window.addEventListener("wheel", step, { passive: false });
    return () => {
      window.removeEventListener("wheel", step);
      clearTimeout(timer);
    };
  }, []);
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
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="mailto:manaydivatia@gmail.com"
            >
              Email me
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/manaydivatia"
            >
              LinkedIn
            </a>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/manayd"
            >
              GitHub
            </a>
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
            {experiences.map(([company, role, date, blurb]) => (
              <li key={date}>
                <div className="row">
                  <h3>{company}</h3>
                  <span>{date}</span>
                </div>
                <p className="role">{role}</p>
                <p>{blurb}</p>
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
                  <h3>
                    {url ? (
                      <a target="_blank" rel="noopener noreferrer" href={url}>
                        {title}
                      </a>
                    ) : (
                      title
                    )}
                  </h3>
                  <span>{date}</span>
                </div>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <nav aria-label="More links">
          <a target="_blank" rel="noopener noreferrer" href={resume}>
            Résumé
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.instagram.com/manaydivatia"
          >
            Instagram
          </a>
          <a href="#scene">Back to top</a>
        </nav>
      </div>
    </main>
  );
}
