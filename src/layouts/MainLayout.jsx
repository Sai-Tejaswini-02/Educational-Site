import TopNavbar from "../components/Navbar/TopNavbar";
import SecondNavbar from "../components/Navbar/SecondNavbar";
import Footer from "../components/Footer/Footer";
import "./MainLayout.css";

function MainLayout({
  children,
  activeSection,
  setActiveSection
}) {
  return (
    <div className="layout">

      <header className="header">
        <TopNavbar   setActiveSection={setActiveSection}/>

        <SecondNavbar
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      </header>

      <main className="content">
        {children}
      </main>

      <Footer />

    </div>
  );
}

export default MainLayout;