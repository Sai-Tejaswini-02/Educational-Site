import { Helmet } from "react-helmet";
import "./MBA.css";

function MBA({
  setActiveSection,
  setShowForm,
  setSubmitted
}) {

  const highlights = [
    "100% Case-Based Learning",
    "Industry-Oriented Curriculum",
    "14-Week Summer Internship",
    "Experienced Faculty",
    "Corporate Exposure",
    "Leadership Development",
  ];

  const handleApply = () => {
    setActiveSection("home");
    setShowForm(true);
    setSubmitted(false);
  };

  return (
    <div className="mba-container">

      <Helmet>
        <title>MBA Program | ICFAI Business School</title>
      </Helmet>

      {/* Banner */}
      <div className="mba-banner">

        <h1>
          Two-Year MBA Program
        </h1>

        <p>
          Transform your passion into leadership and build a successful
          career in the corporate world.
        </p>

        <button onClick={handleApply}>
          Apply for MBA
        </button>

      </div>


      {/* Program Overview */}
      <div className="mba-section">

        <h2>
          Program Overview
        </h2>

        <p>
          The MBA/PGPM Program develops future business leaders with
          strong analytical ability, management knowledge, and practical
          decision-making skills.
        </p>

        <p>
          Students gain expertise in Finance, Marketing, Human Resources,
          Operations, and Strategic Management through real business cases,
          projects, and practical applications.
        </p>

      </div>


      {/* Highlights */}
      <div className="mba-section">

        <h2>
          Why Choose Our MBA Program?
        </h2>

        <div className="highlight-grid">

          {highlights.map((item, index) => (
            <div key={index} className="highlight-card">
              ⭐ {item}
            </div>
          ))}

        </div>

      </div>


      {/* Summer Internship */}
      <div className="mba-section">

        <h2>
          Summer Internship Program (SIP)
        </h2>

        <p>
          Students complete a 14-week internship after the second semester,
          gaining real corporate exposure, industry knowledge, and practical
          experience.
        </p>

      </div>


      {/* Professional Development */}
      <div className="mba-section">

        <h2>
          Professional Development
        </h2>

        <div className="skills">

          <span>Communication</span>
          <span>Presentation</span>
          <span>Leadership</span>
          <span>Team Building</span>
          <span>Interview Skills</span>

        </div>

      </div>


      {/* Student Experience Video */}
      <div className="mba-section">

        <h2>
          Student Experience
        </h2>

        <iframe
          className="mba-video"
          src="https://www.youtube.com/embed/xFdMYGyAf2Q"
          title="MBA Student Experience"
          allowFullScreen
        >
        </iframe>

      </div>


      {/* Career Opportunities */}
      <div className="mba-section">

        <h2>
          Career Opportunities
        </h2>

        <p>
          Build your career in Marketing, Finance, Human Resources,
          Operations, Consulting, Analytics, and Entrepreneurship.
        </p>

      </div>


      {/* Campus Availability */}
      <div className="mba-section">

        <h2>
          Program Availability
        </h2>

        <p>
          The MBA Program is offered at Hyderabad, Bangalore, Dehradun,
          Jaipur, Ahmedabad, Gurgaon, Kolkata, Mumbai, and Pune campuses.
        </p>

      </div>


      {/* Final CTA */}
      <div className="mba-cta">

        <h2>
          Ready to Become a Future Leader?
        </h2>

        <p>
          Join IBS and start your journey towards becoming a successful
          management professional.
        </p>

        <button onClick={handleApply}>
          Start Your MBA Journey
        </button>

      </div>

    </div>
  );
}

export default MBA;