import { Link } from "react-router-dom";
import "./TopNavbar.css";

function TopNavbar({ setActiveSection }) {
  return (
    <nav className="nav-main">

      <div>
        <img
          src="https://www.icfaigroup.org/site/icfai_asset/ICFAI-Group-Logo.svg"
          alt="ICFAI Logo"
          className="logo"
        />
      </div>

      <Link
        to="/"
        onClick={() => setActiveSection("home")}
      >
        Home
      </Link>

      <a
        href="/blog"
        target="_blank"
        rel="noopener noreferrer"
      >
        Blog
      </a>

      <a
        href="/placement-stories"
        target="_blank"
        rel="noopener noreferrer"
      >
        Placement Stories
      </a>

      <a
        href="/login"
        target="_blank"
        rel="noopener noreferrer"
      >
        Login
      </a>

    </nav>
  );
}

export default TopNavbar;