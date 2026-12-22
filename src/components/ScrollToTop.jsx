import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";
import { ArrowUpIcon } from "./Icons";
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    document.title =
      PROFILE.name +
      " | " +
      (pathname === "/"
        ? PROFILE.role
        : pathname[1]?.toUpperCase() + pathname.slice(2));
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 450);
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <button
      className="top"
      aria-label="Back to top"
      onClick={() => window.scrollTo(0, 0)}
    >
      <ArrowUpIcon />
    </button>
  ) : null;
}
