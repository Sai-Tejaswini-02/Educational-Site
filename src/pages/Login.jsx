import MainLayout from "../layouts/MainLayout";
import { Helmet } from "react-helmet";
import React, { useState } from "react";

import MBA from "../sections/programs/MBA";
import Hyderabad from "../sections/campuses/Hyderabad";
import FinalPlacement from "../sections/placements/FinalPlacement";
import Contact from "../sections/contact/Contact";

import "./Login.css";

function Login() {
  const [role, setRole] = useState("student");

  const [activeSection, setActiveSection] = useState("login");

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleForgotPassword = () => {
    showMessage(
      "🔐 Password reset link has been sent to your registered email."
    );
  };

  const handleSupport = () => {
    showMessage(
      "📩 Support will respond within 24 hours. Email: support@icfai.edu"
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", {
      role,
      ...formData,
    });

    showMessage("Login submitted successfully.");
  };

  return (
    <MainLayout
      showSecondNavbar={true}
      setActiveSection={setActiveSection}
    >
      <Helmet>
        <title>Login - ICFAI Institute</title>
      </Helmet>

      {/* Default Login Page */}
      {activeSection === "login" && (
        <div className="login-page">
          <div className="login-overlay">

            {/* Left Side */}
            <div className="login-left">
  <h1>ICFAI Business School</h1>

  <p className="tagline">
    Empowering Future Business Leaders
  </p>

  <div className="login-info">
    <h3>Student & Faculty Portal</h3>

    <p>
      Access academic records, placements,
      course materials, notifications and
      institutional resources securely.
    </p>
  </div>
</div>


            {/* Right Side */}
            <div className="login-right">
              <div className="login-card">

                <h2>Login</h2>

                {/* Role Selection */}
                <div className="role-switch">

                  <button
                    className={role === "student" ? "active" : ""}
                    onClick={() => setRole("student")}
                  >
                    Student
                  </button>

                  <button
                    className={role === "faculty" ? "active" : ""}
                    onClick={() => setRole("faculty")}
                  >
                    Faculty
                  </button>

                  <button
                    className={role === "admin" ? "active" : ""}
                    onClick={() => setRole("admin")}
                  >
                    Admin
                  </button>

                </div>


                {/* Login Form */}
                <form onSubmit={handleSubmit}>

                  <input
                    type="text"
                    name="username"
                    placeholder="Enter Username / Email"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />

                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="submit"
                    className="login-btn"
                  >
                    Login
                  </button>

                </form>


                {/* Help Links */}
                <div className="login-links">

                  <p
                    onClick={handleForgotPassword}
                    className="link-text"
                  >
                    Forgot Password?
                  </p>


                  <p
                    onClick={handleSupport}
                    className="link-text"
                  >
                    Need Help? Contact Support
                  </p>

                </div>


                {/* Success/Error Message */}
                {message && (
                  <div className="login-message">
                    {message}
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      )}


      {/* Second Navbar Sections */}

      {activeSection === "mba" && (
        <MBA />
      )}


      {activeSection === "hyderabad" && (
        <Hyderabad />
      )}


      {activeSection === "placement" && (
        <FinalPlacement />
      )}


      {activeSection === "contact" && (
        <Contact />
      )}

    </MainLayout>
  );
}

export default Login;