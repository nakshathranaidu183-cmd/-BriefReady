
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Templates from "./pages/Templates";
import TemplateDetails from "./pages/TemplateDetails";

import FindFreelancer from "./pages/FindFreelancer";

import Analyser from "./pages/Analyser";
import Recommendations from "./Recommendations";
import Results from "./pages/Results";
import FinalBrief from "./pages/FinalBrief";
import FreelancerMode from "./pages/FreelancerMode";
import CursorLight from "./components/CursorLight";


function Placeholder({ title, description }) {
  return (
    <main className="page-shell">
      <div className="page-content">
        <p className="eyebrow">BRIEFREADY PLATFORM</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
    </main>
  );
}

export default function App() {

  const location = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [location.pathname]);

  return (
    <div className="app-layout">
      <Navbar />
      <CursorLight />
      
      {location.pathname === "/dashboard" && <Footer />}

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />

    <Route path="/templates" element={<Templates />} />
    <Route path="/templates/:slug" element={<TemplateDetails />} />

          <Route
  path="/features"
  element={<Recommendations />}
/>

          <Route
            path="/analyser"
            element={<Analyser />}
          />
          <Route
            path="/recommendations"
            element={<Recommendations />}
          />

          <Route 
            path="/dashboard" 
            element={<Dashboard />}
          />

          <Route 
            path="/about" 
            element={<About />} 
          />


          <Route
            path="/results"
            element={<Results />}
          />

          <Route
            path="/final-brief"
            element={<FinalBrief />}
          />

          <Route
  path="/designers"
  element={<FindFreelancer />}
/>
    
<Route
  path="/post-profile"
  element={<FreelancerMode />}
/>


          <Route
            path="/profile"
            element={
              <Placeholder
                title="Your Profile"
                description="Manage your BriefReady workspace and preferences."
              />
            }
          />

          <Route
            path="*"
            element={
              <Placeholder
                title="Page not found"
                description="The page you're looking for doesn't exist."
              />
            }
          />
        </Routes>
      </main>

            {location.pathname !== "/dashboard" && <Footer />}
    </div>
  );
}
