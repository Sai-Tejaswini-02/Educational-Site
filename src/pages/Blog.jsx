import MainLayout from "../layouts/MainLayout";
import { Helmet } from "react-helmet";
import React, { useState } from "react";
import "./Blog.css";

import MBA from "../sections/programs/MBA";
import Hyderabad from "../sections/campuses/Hyderabad";
import FinalPlacement from "../sections/placements/FinalPlacement";
import Contact from "../sections/contact/Contact";

function Blog() {
  const [activeSection, setActiveSection] = useState("blog");
  const [openId, setOpenId] = useState(null);

  const blogsData = [
    {
      id: 1,
      title: "Why Pursuing an MBA is a Game-Changer",
      short:
        "An MBA helps students build leadership, business thinking, and career growth opportunities.",
      full: {
        description:
          "An MBA is one of the most valuable postgraduate degrees for career advancement.",
        points: [
          "Develops leadership and decision-making skills",
          "Opens opportunities in top companies",
          "Increases salary potential",
          "Builds strong professional network",
          "Helps in entrepreneurship journey",
        ],
      },
    },
    {
      id: 2,
      title: "Top MBA Specializations You Can Choose",
      short:
        "Choosing the right specialization is important for your career direction.",
      full: {
        description:
          "MBA offers multiple specializations based on career goals and industry demand.",
        points: [
          "Marketing Management",
          "Finance",
          "Human Resources",
          "Business Analytics",
          "Operations Management",
        ],
      },
    },
    {
      id: 3,
      title: "Life of an MBA Student",
      short:
        "MBA life includes academics, presentations, teamwork, and internships.",
      full: {
        description:
          "MBA is not just classroom learning; it is practical business exposure.",
        points: [
          "Case study discussions",
          "Group projects",
          "Seminars & workshops",
          "Internships",
          "Networking events",
        ],
      },
    },
    {
      id: 4,
      title: "How to Crack MBA Entrance Exams",
      short:
        "Entrance exams require smart preparation and consistent practice.",
      full: {
        description:
          "Cracking MBA entrance exams needs strategy and discipline.",
        points: [
          "Understand exam pattern",
          "Practice aptitude daily",
          "Improve reading comprehension",
          "Take mock tests",
          "Work on time management",
        ],
      },
    },
    {
      id: 5,
      title: "MBA Placement Process Explained",
      short:
        "Placements involve tests, group discussions, and interviews.",
      full: {
        description:
          "Campus placements are a key part of MBA journey.",
        points: [
          "Resume screening",
          "Aptitude test",
          "Group discussion",
          "Personal interview",
        ],
      },
    },
  ];

  const selectedBlog = blogsData.find(
    (blog) => blog.id === openId
  );

  return (
    <MainLayout
      showSecondNavbar={true}
      setActiveSection={setActiveSection}
    >
      <Helmet>
        <title>Blogs - ICFAI Institute</title>
      </Helmet>

      {activeSection === "blog" && (
        <div className="blog-container">

          <h2 className="blog-title">
            MBA Insights Blog
          </h2>

          <p className="blog-subtitle">
            Explore insights, career guidance, MBA trends and student success stories.
          </p>

          <div className="blog-grid">

            {blogsData.map((blog) => (

              <div
                key={blog.id}
                className="blog-card"
              >
                <h3>{blog.title}</h3>

                <p>{blog.short}</p>

                <button
                  className="read-more-btn"
                  onClick={() => setOpenId(blog.id)}
                >
                  Read Insights
                </button>
              </div>

            ))}

          </div>

          {/* Side Drawer */}

          {openId && (
            <>
              <div
                className="drawer-overlay"
                onClick={() => setOpenId(null)}
              ></div>

              <div className="blog-drawer">

                <button
                  className="drawer-close"
                  onClick={() => setOpenId(null)}
                >
                  ✕
                </button>

                <h2>
                  {selectedBlog?.title}
                </h2>

                <p>
                  {selectedBlog?.full.description}
                </p>

                <ul>
                  {selectedBlog?.full.points.map(
                    (point, index) => (
                      <li key={index}>
                        {point}
                      </li>
                    )
                  )}
                </ul>

              </div>
            </>
          )}

        </div>
      )}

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

export default Blog;