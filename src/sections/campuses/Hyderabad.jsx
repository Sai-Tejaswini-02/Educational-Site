import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./Hyderabad.css";

function Hyderabad() {
  const highlights = [
    "100+ Acre Green Residential Campus",
    "Case-Based Learning Methodology",
    "Advanced Library & Research Centers",
    "Corporate Interaction Programs",
    "Modern Hostel & Sports Facilities",
    "Smart Classrooms & Innovation Labs",
  ];

  const gallery = [
    "https://www.vidyavision.com/CollegeUploads/Photos/2023-24-2-13-35-05_icfai%20business%20school%20building%20front%20view.jpg",
    "https://www.ifheindia.org/IcfaiTechassets/img/labs/labs-img-1.jpg",
    "https://www.searchurcollege.com/exam/admin/search/gallery/college/col_14301.png",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLqrS6qZne_ErPy6DcJ0YxaX3ubLKA1iZktg&s",
    
  ];

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 60,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
      },
    },
  };

  const stagger = {
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <div className="hyd-container">
      <Helmet>
        <title>IBS Hyderabad Campus</title>
      </Helmet>

      {/* HERO */}

      <section className="hyd-hero">
        <div className="hyd-overlay">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="hyd-hero-content"
          >
            <motion.span
              variants={fadeUp}
              className="hyd-badge"
            >
              PREMIER BUSINESS EDUCATION
            </motion.span>

            <motion.h1 variants={fadeUp}>
              Transforming Ambition
              <br />
              Into Leadership
            </motion.h1>

            <motion.p variants={fadeUp}>
              Discover a world-class residential campus where
              innovation, entrepreneurship, leadership and
              industry engagement come together to shape the
              next generation of business leaders.
            </motion.p>

            
          </motion.div>
        </div>
      </section>

      {/* STATS */}

      <section className="hyd-stats">
        {[
          ["100+", "Acres Campus"],
          ["5000+", "Students"],
          ["300+", "Recruiters"],
          ["25+", "Years Legacy"],
        ].map((item, index) => (
          <motion.div
            key={index}
            className="hyd-stat-card"
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
          >
            <h2>{item[0]}</h2>
            <p>{item[1]}</p>
          </motion.div>
        ))}
      </section>

      {/* ABOUT */}

      <motion.section
        className="hyd-split"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="hyd-image">
          <img
            src={gallery[0]}
            alt="IBS Hyderabad"
          />
        </div>

        <div className="hyd-content">
          <span className="hyd-small-title">
            WHY IBS HYDERABAD
          </span>

          <h2>
            A Campus Built For
            Future Business Leaders
          </h2>

          <p>
            IBS Hyderabad is known for its innovative
            learning ecosystem, strong corporate
            connect, globally relevant curriculum and
            a vibrant residential campus experience.
          </p>

          <ul>
            <li>Industry-Focused Curriculum</li>
            <li>Global Learning Environment</li>
            <li>Leadership Development Programs</li>
            <li>Corporate Mentorship</li>
            <li>Research Driven Learning</li>
          </ul>
        </div>
      </motion.section>

      {/* HIGHLIGHTS */}

      <section className="hyd-section">
        <h2>Campus Highlights</h2>

        <div className="hyd-highlight-grid">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              className="hyd-highlight-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
              }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
            >
              <h3>{item}</h3>

              <p>
                Experience world-class facilities
                designed to enhance learning,
                innovation and collaboration.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LEARNING */}

      <motion.section
        className="hyd-split hyd-reverse"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        <div className="hyd-content">
          <span className="hyd-small-title">
            LEARNING EXPERIENCE
          </span>

          <h2>
            Beyond The Traditional Classroom
          </h2>

          <p>
            Students engage in live projects,
            business simulations, leadership
            workshops, corporate interactions
            and experiential learning that
            prepares them for real-world
            challenges.
          </p>
        </div>

        <div className="hyd-image">
          <img
            src={gallery[1]}
            alt="Learning"
          />
        </div>
      </motion.section>

      {/* GALLERY */}

      <section className="hyd-section">
        <h2>Campus Gallery</h2>

        <div className="hyd-gallery">
          {gallery.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt=""
              className="hyd-gallery-img"
              whileHover={{
                scale: 1.04,
              }}
            />
          ))}
        </div>
      </section>

      {/* VIDEO */}

      <section className="hyd-video-section">
        <h2>Experience Campus Life</h2>

        <iframe
  className="hyd-video"
  src="https://www.youtube.com/embed/7Lx3Ty3P9Js"
  title="IBS Hyderabad Campus Tour"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>
      </section>

      {/* CORPORATE */}

      <section className="hyd-corporate">
        <div className="hyd-corporate-content">
          <span className="hyd-small-title">
            CORPORATE CONNECT
          </span>

          <h2>
            Industry Exposure
            From Day One
          </h2>

          <p>
            Through internships, mentorship,
            leadership summits and corporate
            engagement programs, students gain
            valuable industry exposure and
            practical business understanding.
          </p>
        </div>

        <div className="hyd-corporate-cards">
          <div className="corp-card">
            <h3>300+</h3>
            <span>Recruiters</span>
          </div>

          <div className="corp-card">
            <h3>100%</h3>
            <span>Industry Focused</span>
          </div>

          <div className="corp-card">
            <h3>Global</h3>
            <span>Business Perspective</span>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="hyd-cta">
        <div className="hyd-cta-content">
          <h2>
            Shape Your Future
            With IBS Hyderabad
          </h2>

          <p>
            Join one of India's leading business
            schools and begin your leadership journey.
          </p>

            <div className="hyd-buttons">
  <button className="hyd-primary-btn">
    Explore Campus
  </button>

  <button className="hyd-secondary-btn">
    Watch Virtual Tour
  </button>
</div>
        </div>
      </section>
    </div>
  );
}

export default Hyderabad;