import { motion } from "framer-motion";

import {
  Sparkles,
  BrainCircuit,
  LayoutTemplate,
  UsersRound,
  Target,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Analysis & Briefs",
    description:
      "Transform vague website ideas through AI-powered analysis, smart clarification questions and clear, structured final project briefs.",
  },
  {
    icon: LayoutTemplate,
    title: "Smart Website Templates",
    description:
      "Explore diverse website designs, discover creative layouts and find inspiration for your website's structure, style and features.",
  },
  {
    icon: Lightbulb,
    title: "Smart Recommendations",
    description:
      "Discover useful website features and suggestions tailored to your project, helping you explore possibilities beyond your initial ideas.",
  },
  {
    icon: UsersRound,
    title: "Designer Profiles & Discovery",
    description:
      "Designers can publish profiles to showcase their skills, while clients can discover talent, explore portfolios and connect directly.",
  },
];
const steps = [
  {
    number: "01",
    title: "Share Your Idea",
    description:
      "Describe your website idea in your own words. No technical knowledge is required.",
  },
  {
    number: "02",
    title: "AI Analyses Your Needs",
    description:
      "BriefReady examines your idea and identifies requirements and unclear details.",
  },
  {
    number: "03",
    title: "Build Your Brief",
    description:
      "Organise the information into a structured website project brief.",
  },
  {
    number: "04",
    title: "Move Forward",
    description:
      "Use your brief as a clearer starting point for your website project.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

function AnimatedSection({ children, className = "" }) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      className={className}
    >
      {children}
    </motion.section>
  );
}

export default function About() {
  return (
    <main className="overflow-hidden bg-[#050B18] text-[#F5F9FF]">

      {/* Hero */}
      <section className="relative px-6 pb-24 pt-24 sm:pt-32">

        <div className="absolute left-1/2 top-0 -z-0 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto max-w-5xl text-center"
        >
          <div className="mx-auto mb-7 flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold tracking-wide text-cyan-300">
            <Sparkles size={15} />
            GET TO KNOW BRIEFREADY
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Great websites begin
            <br />
            with a <span className="gradient-text">clear brief.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#A8B8CC] sm:text-lg">
            BriefReady is an AI-powered platform that transforms vague
            website ideas into clear, structured, and actionable project
            requirements.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/analyser" className="gradient-button">
              Get Started <ArrowRight size={18} />
            </Link>

            <a
              href="#how-it-works"
              className="rounded-xl border border-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              How It Works
            </a>
          </div>
        </motion.div>
      </section>

      {/* Mission */}
      <AnimatedSection className="border-y border-white/[0.06] bg-[#0B1629]/60 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>
            <p className="eyebrow">OUR PURPOSE</p>

            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              From unclear ideas to
              <span className="gradient-text"> confident decisions.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-[#A8B8CC]">
              Starting a website project can be confusing. People often
              have a vision but struggle to explain exactly what they need.
              This can lead to missing requirements, misunderstandings,
              and unnecessary revisions.
            </p>

            <p className="mt-5 text-base leading-8 text-[#A8B8CC]">
              BriefReady aims to simplify this first step by helping users
              understand, organise, and communicate their website
              requirements before development begins.
            </p>
          </div>

        </div>
      </AnimatedSection>

      {/* Features */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mx-auto mb-14 max-w-2xl text-center"
          >
            <p className="eyebrow">WHAT WE OFFER</p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              Everything starts with clarity.
            </h2>

            <p className="mt-4 leading-7 text-[#A8B8CC]">
              Tools designed to make the early stages of a website project
              easier to understand and manage.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.25 }}
                  className="glass-card p-7 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_10px_40px_rgba(34,211,238,0.10)]"
                >
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.12 }}
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
                  >
                    <Icon size={23} />
                  </motion.div>

                  <h3 className="text-lg font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#A8B8CC]">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="border-y border-white/[0.06] bg-[#0B1629]/60 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-14 text-center"
          >
            <p className="eyebrow">THE PROCESS</p>

            <h2 className="text-3xl font-bold sm:text-4xl">
              How BriefReady works
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={fadeUp}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.25 }}
                className="relative rounded-2xl border border-white/[0.08] bg-[#101F35] p-7 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_10px_35px_rgba(34,211,238,0.08)]"
              >
                <span className="text-3xl font-extrabold text-cyan-400">
                  {step.number}
                </span>

                <h3 className="mt-6 text-lg font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#A8B8CC]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      {/* Closing CTA */}
      <AnimatedSection className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#102A45] to-[#101F35] px-7 py-14 text-center transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_15px_50px_rgba(34,211,238,0.10)] sm:px-14">

          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300"
          >
            <Target size={28} />
          </motion.div>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Have a website idea?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#A8B8CC]">
            Start turning your idea into a clear project brief with
            BriefReady.
          </p>

          <Link
            to="/analyser"
            className="gradient-button mt-8"
          >
            Analyse Your Idea <ArrowRight size={18} />
          </Link>

        </div>
      </AnimatedSection>

    </main>
  );
}