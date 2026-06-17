import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./FinalPlacement.css";

function FinalPlacement() {
  const recruiters = [
    "Deloitte",
    "KPMG",
    "EY",
    "PwC",
    "Accenture",
    "Amazon",
    "Infosys",
    "TCS",
    "Cognizant",
    "ICICI Bank",
    "HDFC Bank",
    "Nestlé",
  ];

  const domains = [
    "Consulting",
    "Banking & Finance",
    "IT & Analytics",
    "FMCG",
    "Retail",
    "E-Commerce",
    "Healthcare",
    "Manufacturing",
  ];

  const outcomes = [
    "Industry Ready Professionals",
    "Leadership Development",
    "Corporate Exposure",
    "Cross Functional Perspective",
  ];
  

  return (
    <div className="fp-container">
      <Helmet>
        <title>Final Placements | IBS</title>
      </Helmet>

      {/* HERO */}

      <section className="fp-hero">
        <motion.div
          className="fp-hero-left"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="fp-tag">PLACEMENTS AT IBS</span>

          <h1>
            Building Careers.
            <br />
            Creating Leaders.
          </h1>

          <p>
            IBS has built a strong reputation for placements by
            combining academic excellence, industry engagement
            and practical learning experiences.
          </p>
        </motion.div>

        <motion.div
          className="fp-hero-right"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200"
            alt="Placements"
          />
        </motion.div>
      </section>


      {/* SUCCESS STRIP */}

<section className="fp-success-strip">
  <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <h3>300+</h3>
    <p>Leading Recruiters</p>
  </motion.div>

  <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <h3>100%</h3>
    <p>Summer Internship Participation</p>
  </motion.div>

  <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <h3>25+</h3>
    <p>Years of Placement Excellence</p>
  </motion.div>

  <motion.div
    whileHover={{ y: -8 }}
    transition={{ duration: 0.3 }}
  >
    <h3>5000+</h3>
    <p>Strong Alumni Network</p>
  </motion.div>
</section>

      {/* ROADMAP */}

      <section className="fp-roadmap">
        <h2>Placement Journey</h2>

        <div className="roadmap-container">
          <div className="roadmap-step">
            <span>01</span>
            <p>Summer Internship</p>
          </div>

          <div className="roadmap-line"></div>

          <div className="roadmap-step">
            <span>02</span>
            <p>Industry Projects</p>
          </div>

          <div className="roadmap-line"></div>

          <div className="roadmap-step">
            <span>03</span>
            <p>Corporate Interaction</p>
          </div>

          <div className="roadmap-line"></div>

          <div className="roadmap-step">
            <span>04</span>
            <p>Final Placements</p>
          </div>
        </div>
      </section>

      {/* INDUSTRY DOMAINS */}

      <section className="fp-domains">
        <h2>Industry Domains</h2>

        <div className="domain-pills">
          {domains.map((item, index) => (
            <motion.div
              key={index}
              className="domain-pill"
              whileHover={{ scale: 1.05 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* RECRUITER WALL */}

      <section className="fp-recruiters">
        <h2>Leading Recruiters</h2>

        <div className="recruiter-wall">
          {recruiters.map((item, index) => (
            <motion.div
              key={index}
              className="recruiter-item"
              whileHover={{ y: -5 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CMC */}

      <section className="fp-cmc">
        <div className="fp-cmc-content">
          <span>CAREER MANAGEMENT CENTER</span>

          <h2>Dedicated To Career Success</h2>

          <p>
            The Career Management Center (CMC) at IBS works
            throughout the year to facilitate interactions
            between students and recruiters while providing
            career guidance and placement support.
          </p>

          <p>
            The placement process is a collaborative effort
            involving students, recruiters and IBS, ensuring
            meaningful opportunities for every aspiring manager.
          </p>
        </div>
      </section>

      {/* TIMELINE */}

      <section className="fp-process">
        <h2>Placement Process</h2>

        <div className="timeline">
          <div className="timeline-item">
            <span></span>
            <h3>Registration</h3>
          </div>

          <div className="timeline-item">
            <span></span>
            <h3>Pre Placement Talk</h3>
          </div>

          <div className="timeline-item">
            <span></span>
            <h3>Assessment</h3>
          </div>

          <div className="timeline-item">
            <span></span>
            <h3>Interview</h3>
          </div>

          <div className="timeline-item">
            <span></span>
            <h3>Offer Rollout</h3>
          </div>
        </div>
      </section>

      {/* SIP */}

      <section className="fp-sip">
        <div className="sip-card">
          <h2>Summer Internship Program (SIP)</h2>

          <p>
            Every IBS student undertakes a Summer Internship
            Program that bridges classroom learning with
            real-world business challenges.
          </p>

          <p>
            SIP enables students to gain practical exposure,
            contribute meaningful projects and build valuable
            industry connections that often translate into
            final placement opportunities.
          </p>
        </div>
      </section>

      {/* OUTCOMES */}

      <section className="fp-outcomes">
        <h2>Graduate Outcomes</h2>

        <div className="outcome-grid">
          {outcomes.map((item, index) => (
            <motion.div
              key={index}
              className="outcome-card"
              whileHover={{ y: -8 }}
            >
              {item}
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}

      <section className="fp-cta">
        <h2>Empowering Careers For Tomorrow</h2>

        <p>
          Through industry partnerships, experiential learning
          and career development initiatives, IBS continues to
          prepare future business leaders.
        </p>

        <button>Explore Career Opportunities</button>
      </section>
    </div>
  );
}

export default FinalPlacement;