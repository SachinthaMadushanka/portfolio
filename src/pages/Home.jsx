import { Link } from "react-router-dom";
import {
  siLaravel,
  siPhp,
  siReact,
  siJavascript,
  siTailwindcss,
  siMysql,
  siGit,
} from "simple-icons";
import {
  PROFILE,
  EDUCATION,
  SOCIAL_LINKS,
  TECH_STACK,
} from "../data/portfolioData";
import {
  ArrowRightIcon,
  MapPinIcon,
  SocialIcon,
  MailIcon,
} from "../components/Icons";
import { Featured } from "./Projects";
import portrait from "../assets/my.jpg";

const logos = [
  siLaravel,
  siPhp,
  siReact,
  siJavascript,
  siTailwindcss,
  siMysql,
  siGit,
];
function Stack() {
  return (
    <section className="stack">
      <div className="wrap">
        <h2 className="label">Tech stack</h2>
        {TECH_STACK.map((name) => {
          const logo = logos.find((item) => item.title === name);
          return (
            <span key={name}>
              {logo && (
                <svg
                  viewBox="0 0 24 24"
                  fill={"#" + logo.hex}
                  aria-hidden="true"
                >
                  <path d={logo.path} />
                </svg>
              )}
              {name}
            </span>
          );
        })}
      </div>
    </section>
  );
}
function Photo() {
  return (
    <div className="portrait">
      <div className="halo" aria-hidden="true" />
      <div className="frame">
        <img src={portrait} alt={PROFILE.name} />
      </div>
      <div className="orbit" aria-hidden="true">
        <i />
      </div>
      <div className="caption">
        <MapPinIcon />
        {PROFILE.location}
      </div>
      {[siReact, siLaravel, siJavascript].map((logo) => (
        <div
          key={logo.slug}
          aria-hidden="true"
          className={"satellite " + logo.slug}
        >
          <svg viewBox="0 0 24 24" fill={"#" + logo.hex}>
            <path d={logo.path} />
          </svg>
        </div>
      ))}
      <div className="stars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
export default function Home() {
  const [first, last] = PROFILE.name.split(" ");
  return (
    <>
      <section className="wrap hero">
        <div>
          <div className="status">{PROFILE.availability}</div>
          <h1>
            <span>{first}</span> <em>{last}</em>
          </h1>
          <h2>
            {PROFILE.role} <span> &amp; {PROFILE.study}</span>
          </h2>
          <p>{PROFILE.tagline}</p>
          <div className="actions">
            <Link className="btn" to="/projects">
              View projects <ArrowRightIcon />
            </Link>
            <Link className="btn outline" to="/contact">
              <MailIcon /> Get in touch
            </Link>
          </div>
          <div className="socials">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.id} aria-label={link.name} href={link.url}>
                <SocialIcon id={link.id} />
              </a>
            ))}
          </div>
        </div>
        <Photo />
      </section>
      <Stack />
      <Featured />
    </>
  );
}
export function About() {
  return (
    <>
      <section className="wrap page about">
        <div>
          <h1>
            About <em>me</em>
          </h1>
          <p>
            I'm {PROFILE.name}, a {PROFILE.headlineRole} based in{" "}
            {PROFILE.location}. {PROFILE.tagline}
          </p>
          <p>{PROFILE.bio}</p>
          <Link className="btn" to="/projects">
            Explore projects <ArrowRightIcon />
          </Link>
        </div>
        <div>
          <h2>Education</h2>
          {EDUCATION.map((item) => (
            <article key={item.degree}>
              <small>
                {item.period} · {item.institution}
              </small>
              <h3>{item.degree}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <Stack />
    </>
  );
}
