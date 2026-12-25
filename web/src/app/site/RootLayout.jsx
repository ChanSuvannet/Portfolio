import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "../../components/Footer";
import About from "./About";
import Activities from "./Activities";
import Contact from "./Contact";
import Education from "./Education";
import Experience from "./Experience";
import Home from "./Home";
import Project from "./Project";
import Research from "./Research";
import Skill from "./Skill";
import Videos from "./Videos";

class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex justify-center items-center py-16 text-muted text-sm">
          Something went wrong. Please try refreshing the page.
        </div>
      );
    }
    return this.props.children;
  }
}

const RootLayout = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const timer = setTimeout(() => {
      const el = document.getElementById(location.hash.substring(1));
      if (el) {
        el.scrollIntoView({ block: "start" });
        el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [location]);

  return (
    <ErrorBoundary>
      <main>
        <Home />
        <About />
        <Experience />
        <Research />
        <Project />
        <Videos />
        <Skill />
        <Education />
        <Activities />
        <Contact />
      </main>
      <Footer />
    </ErrorBoundary>
  );
};

export default React.memo(RootLayout);
