import { Link } from "react-router-dom";
import { PROFILE } from "../data/portfolioData";
export default function Footer() {
  return (
    <footer>
      <div className="wrap row">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}
        </span>
        <Link to="/contact">Get in touch ↗</Link>
      </div>
    </footer>
  );
}
