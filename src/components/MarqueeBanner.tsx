import { Link } from "react-router-dom";
import "./MarqueeBanner.css";

export default function MarqueeBanner() {
  return (
    <Link to="/coaching/summercamp" className="marquee-banner-link">
      <div className="marquee-banner">
        <div className="marquee-content">
          ☀️ SUMMER CAMP 2026 ☀️ SMASH HARDER 💪 SUMMER CAMP 2026 ☀️ SMASH HARDER 💪
          SUMMER CAMP 2026 ☀️ SMASH HARDER 💪 SUMMER CAMP 2026 ☀️ SMASH HARDER 💪
        </div>
      </div>
    </Link>
  );
}
