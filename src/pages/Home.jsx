import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import Hero from "../sections/hero/Hero";
import MBA from "../sections/programs/MBA";
import Hyderabad from "../sections/campuses/Hyderabad";
import FinalPlacement from "../sections/placements/FinalPlacement";
import Contact from "../sections/contact/Contact";

function Home() {

  const [activeSection, setActiveSection] =
    useState("home");

  const [showForm, setShowForm] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  return (
    <MainLayout
      activeSection={activeSection}
      setActiveSection={setActiveSection}
    >

      {activeSection === "home" && (
        <Hero
          setActiveSection={setActiveSection}
          showForm={showForm}
          setShowForm={setShowForm}
          submitted={submitted}
          setSubmitted={setSubmitted}
        />
      )}

      {activeSection === "mba" && (
        <MBA
          setActiveSection={setActiveSection}
          setShowForm={setShowForm}
          setSubmitted={setSubmitted}
        />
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

export default Home;