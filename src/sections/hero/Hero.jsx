import { Helmet } from "react-helmet";
import { useState } from "react";
import "./hero.css";


function Hero({
  setActiveSection,
  showForm,
  setShowForm,
  submitted,
  setSubmitted,
}) {

  const handleApplyNow = () => {
    setShowForm(true);
  };

 
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setShowForm(false);
      setActiveSection("mba");
    }, 3000);
  };

  const campuses = [
    {
      name: "IBS Hyderabad",
      desc:
        "IBS Hyderabad is a constituent of the ICFAI Foundation for Higher Education (IFHE), a Deemed-to-be University under Section 3 of the UGC Act, 1956. The campus offers a Two-Year Full-Time MBA Program and a Ph.D. Program with a strong case-based learning approach.",
      image:
        "https://www.vidyavision.com/CollegeUploads/Photos/2023-24-2-13-35-05_icfai%20business%20school%20building%20front%20view.jpg",
    },
    {
      name: "IBS Bangalore",
      desc:
        "IBS Bangalore is an off-campus center of IFHE, Hyderabad. It offers a Two-Year Full-Time MBA Program designed to develop industry-ready management professionals.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLqrS6qZne_ErPy6DcJ0YxaX3ubLKA1iZktg&s",
    },
    {
      name: "IBS Dehradun",
      desc:
        "IBS Dehradun is a constituent of ICFAI University, Dehradun. The campus provides quality MBA education with modern facilities and experienced faculty.",
      image:
        "https://drupal.mbauniverse.com/sites/default/files/collegebanner/college_gallery_86361721448164.jpg",
    },
  ];

  return (
    <div className="hero-container">

      <Helmet>
        <title>ICFAI Business School (IBS)</title>
      </Helmet>

      <h1>About ICFAI Business School</h1>

      <p>
        Established in 1995, ICFAI Business School (IBS) is recognized as one of India's premier
        business schools, offering a blend of academic rigor and practical learning. Through its 
        innovative curriculum and 100% case-based pedagogy, IBS equips students with the knowledge 
        and skills required to excel in today's competitive business environment. With a strong
        emphasis on leadership development, industry exposure, and holistic growth, IBS empowers
        aspiring professionals to become future-ready business leaders.
      </p>


      {/* Campus Cards */}
      <div className="campus-container">
        {campuses.map((campus, index) => (
          <div className="campus-card" key={index}>

            <img
              src={campus.image}
              alt={campus.name}
              className="campus-image"
            />

            <h2>{campus.name}</h2>

            <p>{campus.desc}</p>

          </div>
        ))}
      </div>


      <p>
        Shape Your Future in Management With IBS
      </p>


      {/* Apply Button */}
      {!showForm && !submitted && (
        <button onClick={handleApplyNow}>
          Apply Now
        </button>
      )}


      {/* Application Form */}
      {showForm && !submitted && (
        <div className="apply-form">

          <h2>Application Form</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Full Name"
              required
            />

            <input
              type="email"
              placeholder="Email"
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
            />

            <select required>

              <option value="">
                Select Program
              </option>

              <option>MBA</option>
              <option>BBA</option>
              <option>BTech</option>

            </select>


            <button type="submit">
              Submit Application
            </button>

          </form>

        </div>
      )}


      {/* Success Message */}
      {submitted && (

        <div className="success-message">

          <h2>
            Application Submitted Successfully!
          </h2>

          <p>
            Thank you for applying to ICFAI Business School.
            Our admissions team will contact you shortly.
          </p>

        </div>

      )}

    </div>
  );
}

export default Hero;