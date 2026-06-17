import MainLayout from "../layouts/MainLayout";
import { Helmet } from "react-helmet";
import React, { useState } from "react";
import "./PlacementStories.css";
import MBA from "../sections/programs/MBA";
import Hyderabad from "../sections/campuses/Hyderabad";
import FinalPlacement from "../sections/placements/FinalPlacement";
import Contact from "../sections/contact/Contact";

function PlacementStories() {
  const videos = [
    {
      id: 1,
      title: "From Classroom Learning to Career Success",
      location: "Hyderabad, Telangana",
      quote:
        "The MBA journey helped me build confidence, leadership skills, and industry exposure.",
      videoId: "xFdMYGyAf2Q",
    },
    {
      id: 2,
      title: "A Journey of Growth and Achievement",
      location: "Pune,  Maharashtra",
      quote:
        "Consistent learning and practical projects prepared me for professional challenges.",
      videoId: "HF2yBQeWNEM",
    },
    {
      id: 3,
      title: "Transforming Potential into Performance",
      location: "Gurgaon,  Haryana",
      quote:
        "The institute's mentorship and training played a key role in my success.",
      videoId: "PiwHzRNMLII",
    },
    {
      id: 4,
      title: "Building a Strong Professional Foundation",
      location: "Pune,  Maharashtra",
      quote:
        "The learning environment encouraged innovation, teamwork, and leadership.",
      videoId: "W_Oeh55JKqk",
    },
    {
      id: 5,
      title: "Turning Ambitions into Opportunities",
      location: "Jaipur, Rajasthan",
      quote:
        "Every workshop and internship experience added value to my career journey.",
      videoId: "vz8hvhsWmOM",
    },
    {
      id: 6,
      title: "Learning Today, Leading Tomorrow",
      location: "Hyderabad, Telangana",
      quote:
        "The MBA program helped me develop strategic thinking and decision-making skills.",
      videoId: "wNkXW8TN9GU",
    },
  ];
  const [activeSection, setActiveSection] = useState("placementstories");

  return (
    <MainLayout  showSecondNavbar={true}
      setActiveSection={setActiveSection}>
      <Helmet>
        <title>Placement Stories - ICFAI Institute</title>
      </Helmet>
      {activeSection === "placementstories" && (
      <div className="video-container">
        <h2 className="video-title">
          Placement Success Stories
        </h2>

        <p className="video-subtitle">
          Hear inspiring journeys from our students who transformed their
          academic experience into professional success.
        </p>

        <div className="video-grid">
          {videos.map((video) => (
            <div key={video.id} className="video-card">
              <div className="video-wrapper">
                <iframe
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              <div className="video-content">
                <h3>{video.title}</h3>

                <p className="video-location">
                  {video.location}
                </p>

                <p className="video-quote">
                  "{video.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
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

export default PlacementStories;