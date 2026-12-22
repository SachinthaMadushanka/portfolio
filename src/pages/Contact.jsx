import { useState } from "react";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";
import { SocialIcon, CopyIcon, ArrowRightIcon } from "../components/Icons";
export default function Contact() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the email address above to copy it manually.");
    }
  }
  function draft(event) {
    event.preventDefault();
    const { name, email, topic, message } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    const subject = encodeURIComponent(topic + " from " + name);
    const body = encodeURIComponent(message + "\n\n" + name + "\n" + email);
    window.location.href =
      "mailto:" + PROFILE.email + "?subject=" + subject + "&body=" + body;
  }
  return (
    <section className="wrap page contact">
      <div>
        <div className="status">{PROFILE.availability}</div>
        <h1>
          Let's <em>talk</em>
        </h1>
        <p>
          Have a project in mind or an opportunity to share? Reach me by email
          or WhatsApp.
        </p>
        <div className="channels">
          {[...SOCIAL_LINKS].reverse().map((link) => (
            <div key={link.id}>
              <a href={link.url}>
                <SocialIcon id={link.id} />
                {link.id === "email" ? PROFILE.email : link.name}
              </a>
              {link.id === "email" && (
                <button onClick={copy} aria-label="Copy email">
                  <CopyIcon />
                </button>
              )}
            </div>
          ))}
        </div>
        <small role="status">{status}</small>
        <p>
          {PROFILE.location} · {PROFILE.timezone}
          <br />
          {PROFILE.languages}
        </p>
      </div>
      <form onSubmit={draft}>
        <label>
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            pattern=".*\S.*"
            maxLength="80"
          />
        </label>
        <label>
          Email address
          <input required name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Topic
          <select name="topic">
            {[
              "Freelance project",
              "Internship or job",
              "Collaboration",
              "General inquiry",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea required name="message" rows="5" maxLength="1200" />
        </label>
        <button className="btn">
          Open email draft <ArrowRightIcon />
        </button>
        <small>Review and send the message in your email app.</small>
      </form>
    </section>
  );
}
