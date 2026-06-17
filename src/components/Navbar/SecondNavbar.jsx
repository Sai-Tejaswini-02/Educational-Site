import "./SecondNavbar.css";

function SecondNavbar({ activeSection, setActiveSection }) {
  return (
    <nav className="second-navbar">

      <div className="dropdown">
        <button>
          Programs <span className="dropdown-arrow">﹀</span>
        </button>

        <div className="dropdown-content">
          <button
            className={activeSection === "mba" ? "active" : ""}
            onClick={() => setActiveSection("mba")}
          >
            MBA
          </button>
        </div>
      </div>

      <div className="dropdown">
        <button>
          Campuses <span className="dropdown-arrow">﹀</span>
        </button>

        <div className="dropdown-content">
          <button
            className={activeSection === "hyderabad" ? "active" : ""}
            onClick={() => setActiveSection("hyderabad")}
          >
            Hyderabad
          </button>
        </div>
      </div>

      <div className="dropdown">
        <button>
          Placements <span className="dropdown-arrow">﹀</span>
        </button>

        <div className="dropdown-content">
          <button
            className={activeSection === "placement" ? "active" : ""}
            onClick={() => setActiveSection("placement")}
          >
            Final Placement
          </button>
        </div>
      </div>

      <div className="dropdown">
        <button>
          Contact <span className="dropdown-arrow">﹀</span>
        </button>

        <div className="dropdown-content">
          <button
            className={activeSection === "contact" ? "active" : ""}
            onClick={() => setActiveSection("contact")}
          >
            Contact Us
          </button>
        </div>
      </div>

    </nav>
  );
}

export default SecondNavbar;