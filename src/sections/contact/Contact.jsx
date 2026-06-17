import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./Contact.css";

function Contact() {

  const campuses = [
    {
      name: "IBS Hyderabad",
      address: "Dontanapalli, Shankarpally Road Hyderabad - 501203 Telangana",
      phone: "08417-236661/62",
    },
    {
      name: "IBS Bangalore",
      address: "# 231, Baba Sabarapalya,Mysore Road Near Check Post, Kengeri,Bengaluru – 560060.Karnataka",
      phone: "080-66222222",
    },
    {
      name: "IBS Mumbai",
      address: "Hiranandani Knowledge Park Opp. Hiranandani Hospital, Off.Technology Street Hiranandani Gardens,Powai, Mumbai-400076 Maharashtra",
      phone: " 022-40434343",
    },
  ];

   const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your inquiry has been submitted successfully!");
  };


  return (
    <div className="contact-page">

      <Helmet>
        <title>Contact Us | ICFAI Business School</title>
      </Helmet>


      {/* Header */}
      <motion.section
        className="contact-header"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Let's Connect With IBS</h1>

        <p>
          Our admissions and support teams are ready to guide you
          through your academic journey.
        </p>

      </motion.section>



      {/* Support Section */}
      <section className="support-section">

        <motion.div
          className="support-card"
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >

          <h2>Student Support</h2>

          <p>
            Get assistance regarding academics, student services,
            examinations, and campus facilities.
          </p>

          <span>
            📧 ssdibshyd@ibsindia.org
          </span>

          <span>
            📞 +91 040-23479725
          </span>

        </motion.div>



        <motion.div
          className="support-card"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >

          <h2>Admissions Office</h2>

          <p>
            Contact our admissions counselors to learn more about
            programs, eligibility, and the application process.
          </p>

          <span>
            📧 ibsat@ibsindia.org
          </span>

          <span>
            📞 91-40-23440963
          </span>

        </motion.div>

      </section>


      {/* Quick Info Bar */}
      <motion.div
        className="info-strip"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >

        <div>
          📞 Call Us <br />
          <strong>1800 425 55 66 77</strong>
        </div>


        <div>
          📧 Email <br />
          <strong>ibsat@ibsindia.org</strong>
        </div>


        <div>
          🕒 Office Hours <br />
          <strong>Mon - Sat | 9 AM - 6 PM</strong>
        </div>

      </motion.div>



      {/* Contact Form + Campus Directory */}
      <section className="contact-main">


        {/* Form */}
        <motion.div
          className="contact-form-box"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y:0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >

          <h2>Send Your Query</h2>


          <form onSubmit={handleSubmit}>

            <input 
              type="text"
              placeholder="Full Name"
            />

            <input 
              type="email"
              placeholder="Email Address"
            />


            <input 
              type="tel"
              placeholder="Phone Number"
            />


            <select>

              <option>
                Select Campus
              </option>

              <option>
                Hyderabad
              </option>

              <option>
                Bangalore
              </option>

              <option>
                Mumbai
              </option>

            </select>


            <textarea
              placeholder="Write your message..."
              rows="5"
            ></textarea>


            <button>
              Submit Inquiry
            </button>

          </form>


        </motion.div>



        {/* Campus Directory */}

        <motion.div
          className="campus-directory"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y:0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <h2>
            Our Campuses
          </h2>


          {
            campuses.map((campus, index) => (

              <div 
                key={index}
                className="campus-item"
              >

                <h3>
                  {campus.name}
                </h3>


                <p>
                  📍 {campus.address}
                </p>


                <p>
                  📞 {campus.phone}
                </p>


              </div>

            ))
          }


        </motion.div>


      </section>


      {/* Footer CTA */}

      <motion.div
        className="contact-cta"
        initial={{ opacity:0 }}
        whileInView={{ opacity:1 }}
        transition={{ duration:1 }}
      >
        <h2>
      Take the First Step Towards Your Dream Career
        </h2>
      </motion.div>


    </div>
  );
}


export default Contact;