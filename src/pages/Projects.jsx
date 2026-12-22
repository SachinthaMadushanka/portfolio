import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/portfolioData";
import { ArrowRightIcon, CloseIcon, GitHubIcon } from "../components/Icons";

const categories = {
  all: "All",
  web: "Web",
  desktop: "Desktop",
  mobile: "Mobile",
  ai: "AI",
};
const technologies = [
  ...new Set(PROJECTS.flatMap((project) => project.technologies)),
].sort();

// A different family of curves for each project cover.
function Cover({ id }) {
  const colors = [
    "#ab92ff",
    "#66deed",
    "#ff907c",
    "#97eda8",
    "#fec66c",
    "#fca6da",
    "#5dc5ff",
    "#b7a4ff",
    "#ffae82",
  ];
  return (
    <svg
      className="cover"
      viewBox="0 0 360 156"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ "--tint": colors[id] || colors[0] }}
    >
      <g fill="none" stroke="currentColor" strokeWidth=".9">
        {Array.from({ length: 36 }, (_, i) => {
          const t = i / 35;
          if (id % 3 === 1 && id !== 7)
            return (
              <ellipse
                key={i}
                cx={180 + 55 * Math.sin(t * Math.PI * 2)}
                cy={78 + 24 * Math.cos(t * Math.PI * 2)}
                rx={52 + id * 3}
                ry="47"
                transform={`rotate(${t * 180} 180 78)`}
              />
            );
          if (id % 3 === 2 || id === 7)
            return (
              <rect
                key={i}
                x={110 + i}
                y={8 + i}
                width={140 - i * 2}
                height={140 - i * 2}
                rx="18"
                transform={`rotate(${t * (90 + id * 8)} 180 78)`}
              />
            );
          return (
            <path
              key={i}
              d={`M-10 ${24 + i * 2} C90 ${300 - i * 7} 220 ${-210 + i * 10} 380 ${100 - i}`}
            />
          );
        })}
      </g>
    </svg>
  );
}
function Cards({ projects }) {
  const [project, select] = useState(null);
  const dialog = useRef(null);
  return (
    <>
      <div className="cards">
        {projects.map((item) => (
          <button
            key={item.id}
            className="card"
            onClick={() => {
              select(item);
              dialog.current.showModal();
            }}
          >
            <Cover id={item.id} />
            <small className="row">
              {categories[item.category]} / {item.date}
              <ArrowRightIcon className="diagonal" />
            </small>
            <strong>{item.title}</strong>
            <span>{item.description}</span>
            <b>{item.technologies.slice(0, 3).join(" · ")}</b>
          </button>
        ))}
      </div>
      <dialog
        aria-labelledby="project"
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {project && (
          <div>
            <button
              aria-label="Close details"
              className="close"
              onClick={() => dialog.current.close()}
            >
              <CloseIcon />
            </button>
            <small>
              {categories[project.category]} / {project.date}
            </small>
            <h2 id="project">{project.title}</h2>
            <p>{project.longDescription}</p>
            <h3>Features</h3>
            <ul>
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <h3>Technologies</h3>
            <p>{project.technologies.join(" · ")}</p>
            {project.github && (
              <a className="btn" href={project.github}>
                <GitHubIcon /> View source
              </a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
export function Featured() {
  return (
    <section className="wrap page">
      <div className="row heading">
        <h2>
          Selected <em>projects</em>
        </h2>
        <Link to="/projects">
          View all <ArrowRightIcon />
        </Link>
      </div>
      <Cards projects={PROJECTS.filter((p) => p.featured)} />
    </section>
  );
}
export default function Projects() {
  const [query, search] = useState("");
  const [category, filter] = useState("all");
  const [tech, setTech] = useState("");
  const matches = PROJECTS.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      (!tech || p.technologies.includes(tech)) &&
      [p.title, p.description, ...p.technologies]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="wrap page">
      <h1>
        My <em>projects</em>
      </h1>
      <div className="filters">
        {Object.entries(categories).map(([key, label]) => (
          <button
            key={key}
            aria-pressed={category === key}
            onClick={() => filter(key)}
          >
            {label}
          </button>
        ))}
        <select
          aria-label="Technology"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
        >
          <option value="">All technologies</option>
          {technologies.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <input
          type="search"
          aria-label="Search projects"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Search projects…"
        />
      </div>
      <div className="row results">
        <span role="status">
          {matches.length
            ? matches.length + " of " + PROJECTS.length + " projects"
            : "No matching projects"}
        </span>
        {(query || tech || category !== "all") && (
          <button
            onClick={() => {
              filter("all");
              search("");
              setTech("");
            }}
          >
            Reset filters
          </button>
        )}
      </div>
      <Cards projects={matches} />
    </section>
  );
}
