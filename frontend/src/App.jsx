
import { Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, Clock3, ArrowLeft } from "lucide-react";
import About from "./pages/About";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";

import FindFreelancer from "./pages/FindFreelancer";

import Analyser from "./pages/Analyser";
import Results from "./pages/Results";
import FinalBrief from "./pages/FinalBrief";
import CursorLight from "./components/CursorLight";

function ComingSoon({ title, description }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#050B18] px-6 py-20 text-[#F5F9FF]"
    >

      {/* Animated Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]"
      />

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        whileHover={{
          y: -6,
          borderColor: "rgba(34, 211, 238, 0.5)",
          boxShadow: "0 20px 60px rgba(34, 211, 238, 0.12)",
        }}
        className="relative w-full max-w-2xl rounded-3xl border border-cyan-400/20 bg-[#101F35]/90 p-8 text-center shadow-2xl backdrop-blur-xl sm:p-12"
      >

        {/* Animated Icon */}
        <motion.div
          animate={{
            y: [0, -7, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
        >
          <Sparkles size={30} />
        </motion.div>

        {/* Coming Soon Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300"
        >
          <Clock3 size={14} />
          Coming in Round 3
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
        >
          {title}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mx-auto mt-5 max-w-lg text-base leading-7 text-[#A8B8CC]"
        >
          {description}
        </motion.p>

        {/* Round 3 Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-6 text-sm font-medium text-cyan-300"
        >
          This feature will be available in Round 3. Stay tuned!
        </motion.p>

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.5 }}
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.96 }}
        >
          <Link
            to="/"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-[#050B18] transition hover:bg-cyan-300"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </motion.div>

      </motion.div>
    </motion.main>
  );
}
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

          <Route
  path="/templates"
  element={
    <ComingSoon
      title="Smart Website Template Gallery"
      description="Explore professionally designed website templates for different industries and project needs. Find the perfect starting point for your next website."
    />
  }
/>

          <Route
  path="/features"
  element={
    <ComingSoon
      title="Intelligent Website Feature Recommendations"
      description="Get smart suggestions for website features based on your business goals, project requirements, and target audience."
    />
  }
/>

          <Route
            path="/analyser"
            element={<Analyser />}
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
    element={
        <ComingSoon
            title="Web Designer Profile Directory"
            description="Discover talented web designers and freelancers, explore their skills, experience and portfolios, and find the right creative professional for your website project."
        />
    }
/>
<Route
            path="/post-profile"
            element={
              <ComingSoon
                title="Post Your Professional Profile"
                description="In Round 3, freelancers and web designers will be able to showcase their professional details, sector, skills, experience, portfolio, certificates, GitHub, LinkedIn and contact information so potential clients can discover their work."
              />
            }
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
