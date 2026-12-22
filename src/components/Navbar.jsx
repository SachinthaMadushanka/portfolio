import { Link, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { PROFILE } from "../data/portfolioData";
import { MenuIcon, CloseIcon, ArrowRightIcon } from "./Icons";

function ThemeSwitch() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === "light",
  );
  const label = light ? "Switch to dark theme" : "Switch to light theme";
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      /* Storage may be disabled. */
    }
  }
  return (
    <button className="theme" aria-label={label} title={label} onClick={toggle}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {light ? (
          <path d="M21 13a9 9 0 1 1-10-10 7.5 7.5 0 0 0 10 10Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M19 19l-1.5-1.5M5 19l1.5-1.5M19 5l-1.5 1.5" />
          </>
        )}
      </svg>
    </button>
  );
}
function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Link to="/" className="brand" aria-label={PROFILE.name + " home"}>
          {PROFILE.monogram}
          <span>.</span>
        </Link>
        <nav id="navigation" className={open ? "open" : ""}>
          {["Home", "About", "Projects", "Contact"].map((name) => (
            <NavLink
              key={name}
              to={name === "Home" ? "/" : "/" + name.toLowerCase()}
              onClick={() => setOpen(false)}
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <ThemeSwitch />
        <Link className="btn talk" to="/contact" onClick={() => setOpen(false)}>
          Let's talk <ArrowRightIcon className="diagonal" />
        </Link>
        <button
          className="toggle"
          aria-label="Toggle navigation"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
export default function Navbar() {
  return <Menu key={useLocation().pathname} />;
}
