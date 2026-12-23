
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    Sparkles,
    FileText,
    SearchCheck,
    ClipboardCheck,
    ArrowRight,
    CheckCircle2,
    CircleHelp,
    AlertCircle,
    LayoutDashboard,
    MessageSquareText,
    Zap,
    ArrowUpRight,
    ShieldCheck,
    WandSparkles,
} from "lucide-react";

const features = [
    {
        icon: SearchCheck,
        number: "01",
        title: "Smart Requirement Analysis",
        description:
            "Let AI analyse your website idea and identify clear, unclear and missing requirements.",
    },
    {
        icon: MessageSquareText,
        number: "02",
        title: "Intelligent Clarification",
        description:
            "Get relevant questions that help you communicate exactly what your website needs.",
    },
    {
        icon: ClipboardCheck,
        number: "03",
        title: "Structured Project Briefs",
        description:
            "Turn your answers into an organised project brief with a clear deliverables checklist.",
    },
];

const steps = [
    {
        number: "01",
        title: "Describe Your Idea",
        description:
            "Enter your website idea in simple words. No technical knowledge required.",
    },
    {
        number: "02",
        title: "Analyse with AI",
        description:
            "Our AI identifies requirements, missing details and areas that need clarification.",
    },
    {
        number: "03",
        title: "Get Your Project Brief",
        description:
            "Review your requirements and generate a structured brief ready for development.",
    },
];

export default function Home() {

    const [selectedMode, setSelectedMode] = useState(
        localStorage.getItem("briefready_mode") || "client"
    );

    const handleModeChange = (mode) => {
        setSelectedMode(mode);
        localStorage.setItem("briefready_mode", mode);

        window.dispatchEvent(new Event("briefready-mode-change"));
    };

    return (
        <main className="overflow-hidden bg-[#050B18] text-[#F5F9FF]">

            {/* HERO SECTION */}
            <section className="relative isolate">
                <div className="pointer-events-none absolute -top-40 right-0 -z-10 h-[550px] w-[550px] rounded-full bg-cyan-500/[0.12] blur-[140px] animate-glow" />
                <div className="pointer-events-none absolute left-0 top-40 -z-10 h-[400px] w-[400px] rounded-full bg-blue-600/[0.10] blur-[130px]" />

                <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 sm:px-8 lg:grid-cols-2 lg:px-10 lg:py-32">

                    {/* HERO TEXT */}
                    <div className="relative z-10 animate-fade-up">
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-sm font-medium text-cyan-300">
                            <Sparkles size={16} />
                            AI-powered website planning
                            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00C8F0]" />
                        </div>

                        <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-[68px]">
                            Turn Your Website Ideas Into{" "}
                            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                                Clear Project Plans.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-8 text-[#A8B8CC] sm:text-lg">
                            Transform vague requirements into structured briefs and make
                            better website planning decisions with BriefReady.
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/analyser"
                                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-[0_8px_35px_rgba(0,180,255,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,200,240,0.32)]"
                            >
                                Analyse Your Requirements
                                <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
                            </Link>

                            <Link
                                to="/templates"
                                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-[#DCEBFA] transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-cyan-300"
                            >
                                Explore Templates
                                <ArrowUpRight size={17} />
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-4 text-sm text-[#A8B8CC]">
                            {["Easy to use", "AI-powered", "Structured output"].map((item) => (
                                <span key={item} className="flex items-center gap-2">
                                    <CheckCircle2 size={16} className="text-cyan-400" />
                                    {item}
                                </span>
                            ))}
                        </div>

                        <div className="mt-12 flex items-center gap-4 border-t border-white/[0.08] pt-7">
                            <div className="flex -space-x-2">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050B18] bg-cyan-500/20 text-xs font-bold text-cyan-300">B</div>
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050B18] bg-blue-500/20 text-xs font-bold text-blue-300">R</div>
                                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#050B18] bg-indigo-500/20 text-xs font-bold text-indigo-300">AI</div>
                            </div>
                            <p className="text-xs leading-5 text-[#71839C]">
                                From scattered ideas to structured plans.
                                <span className="block font-medium text-[#A8B8CC]">Your planning starts here.</span>
                            </p>
                        </div>
                    </div>

                    {/* ANALYSER PREVIEW */}
                    <div className="relative mx-auto w-full max-w-xl animate-float lg:ml-auto">
                        <div className="pointer-events-none absolute -inset-8 rounded-full bg-blue-500/[0.10] blur-[90px]" />

                        <div className="relative rounded-3xl border border-cyan-400/15 bg-[#0B1629]/90 p-5 shadow-[0_25px_100px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-7">

                            <div className="mb-7 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-cyan-300">
                                        <LayoutDashboard size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">Requirement Analysis</h3>
                                        <p className="mt-1 text-xs text-[#71839C]">AI-generated overview</p>
                                    </div>
                                </div>
                                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-cyan-300">
                                    Live Preview
                                </span>
                            </div>

                            <div className="mb-7 rounded-xl border border-white/[0.07] bg-[#101F35] p-4">
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-cyan-400">
                                    Project Idea
                                </p>
                                <p className="text-sm leading-6 text-[#DCEBFA]">
                                    "I want to create an online restaurant website where
                                    customers can view menus and order food."
                                </p>
                            </div>

                            <div className="mb-5 flex items-center justify-between">
                                <p className="text-xs font-semibold text-[#A8B8CC]">ANALYSIS BREAKDOWN</p>
                                <span className="text-xs text-[#71839C]">AI insights</span>
                            </div>

                            <div className="space-y-6">

                                <div>
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm font-medium text-[#DCEBFA]">
                                            <CheckCircle2 size={17} className="text-emerald-400" />
                                            Confirmed Requirements
                                        </span>
                                        <span className="text-xs text-[#A8B8CC]">03 identified</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                                        <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                                    </div>
                                </div>

                                <div>
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm font-medium text-[#DCEBFA]">
                                            <CircleHelp size={17} className="text-amber-400" />
                                            Unclear Requirements
                                        </span>
                                        <span className="text-xs text-[#A8B8CC]">02 identified</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                                        <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-amber-500 to-orange-400" />
                                    </div>
                                </div>

                                <div>
                                    <div className="mb-3 flex items-center justify-between">
                                        <span className="flex items-center gap-2 text-sm font-medium text-[#DCEBFA]">
                                            <AlertCircle size={17} className="text-blue-400" />
                                            Missing Information
                                        </span>
                                        <span className="text-xs text-[#A8B8CC]">02 identified</span>
                                    </div>
                                    <div className="h-2 overflow-hidden rounded-full bg-white/[0.07]">
                                        <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                                    </div>
                                </div>

                            </div>

                            <div className="mt-8 flex gap-3 rounded-xl border border-cyan-400/15 bg-cyan-400/[0.06] p-4">
                                <div className="h-fit rounded-lg bg-cyan-400/10 p-2 text-cyan-300">
                                    <Sparkles size={19} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-cyan-300">AI Insight</p>
                                    <p className="mt-1 text-xs leading-5 text-[#A8B8CC]">
                                        A few details need clarification before development can begin.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* FLOATING PROJECT BRIEF CARD */}
                        <div className="absolute -bottom-7 -left-3 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#142640] p-4 shadow-2xl sm:flex lg:-left-8">
                            <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                                <FileText size={22} />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-white">Project Brief</p>
                                <p className="mt-1 text-xs text-[#71839C]">Ready to generate</p>
                            </div>
                            <CheckCircle2 size={18} className="ml-3 text-emerald-400" />
                        </div>
                    </div>
                </div>
            </section>

                        {/* CLIENT / FREELANCER MODE SELECTION */}

            <section className="border-y border-white/[0.06] bg-[#080F1E] px-6 py-20 sm:px-8">

                <div className="mx-auto max-w-5xl">

                    <div className="mb-12 text-center">
                        <span className="text-xs font-bold uppercase tracking-[3px] text-cyan-400">
                            Choose Your Experience
                        </span>

                        <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                            How Would You Like to Use BriefReady?
                        </h2>

                        <p className="mt-4 text-[#A8B8CC]">
                            Select the mode that best describes you.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">

                        {/* CLIENT MODE */}

                        <button
                            type="button"
                            onClick={() => handleModeChange("client")}
                            className={`rounded-2xl border p-8 text-left transition duration-300 hover:-translate-y-1 ${
                                selectedMode === "client"
                                    ? "border-cyan-400 bg-cyan-400/[0.08] shadow-lg shadow-cyan-500/10"
                                    : "border-white/10 bg-[#101F35] hover:border-cyan-400/40"
                            }`}
                        >
                            <div className="text-3xl">🏢</div>

                            <h3 className="mt-5 text-2xl font-bold text-white">
                                Client Mode
                            </h3>

                            <p className="mt-4 leading-7 text-[#A8B8CC]">
                                Analyse your website requirements, create
                                structured project briefs and discover
                                professional web designers.
                            </p>

                            <span className="mt-6 inline-block font-semibold text-cyan-400">
                                {selectedMode === "client" ? "✓ Selected" : "Select Client Mode"}
                            </span>
                        </button>

                        {/* FREELANCER MODE */}

                        <button
                            type="button"
                            onClick={() => handleModeChange("freelancer")}
                            className={`rounded-2xl border p-8 text-left transition duration-300 hover:-translate-y-1 ${
                                selectedMode === "freelancer"
                                    ? "border-cyan-400 bg-cyan-400/[0.08] shadow-lg shadow-cyan-500/10"
                                    : "border-white/10 bg-[#101F35] hover:border-cyan-400/40"
                            }`}
                        >
                            <div className="text-3xl">💻</div>

                            <h3 className="mt-5 text-2xl font-bold text-white">
                                Freelancer Mode
                            </h3>

                            <p className="mt-4 leading-7 text-[#A8B8CC]">
                                Showcase your professional skills, share
                                your portfolio and let potential clients
                                discover your work.
                            </p>

                            <span className="mt-6 inline-block font-semibold text-cyan-400">
                                {selectedMode === "freelancer" ? "✓ Selected" : "Select Freelancer Mode"}
                            </span>
                        </button>

                    </div>
                </div>

            </section>

            {/* FEATURES SECTION */}
            <section className="relative border-t border-white/[0.06] bg-[#080F1E] py-24 lg:py-28">
                <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-blue-500/[0.07] blur-[110px]" />

                <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-cyan-400">
                            <Sparkles size={14} />
                            What BriefReady Offers
                        </span>
                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Everything You Need to{" "}
                            <span className="text-cyan-400">Plan Better.</span>
                        </h2>
                        <p className="mt-5 leading-7 text-[#A8B8CC]">
                            From your first idea to a clear project plan, simplify every
                            step of website requirement planning.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101F35]/80 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:bg-[#142640]"
                                >
                                    <div className="absolute right-5 top-4 text-5xl font-bold text-white/[0.035]">
                                        {feature.number}
                                    </div>

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition duration-300 group-hover:bg-cyan-400/15 group-hover:shadow-[0_0_25px_rgba(0,200,240,0.12)]">
                                        <Icon size={26} />
                                    </div>

                                    <h3 className="mt-7 text-xl font-bold text-white">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-[#A8B8CC]">
                                        {feature.description}
                                    </p>

                                    <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-cyan-400 opacity-80 transition group-hover:gap-3 group-hover:opacity-100">
                                        Explore feature <ArrowRight size={16} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section id="how-it-works" className="relative bg-[#050B18] py-24 lg:py-28">
                <div className="mx-auto max-w-7xl px-6 lg:px-10">
                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <span className="text-xs font-bold uppercase tracking-[3px] text-cyan-400">
                            Simple Process
                        </span>
                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            From Idea to Clarity in{" "}
                            <span className="text-cyan-400">Three Steps.</span>
                        </h2>
                        <p className="mt-5 leading-7 text-[#A8B8CC]">
                            No complicated forms or technical knowledge. Just describe
                            your idea and let BriefReady guide you.
                        </p>
                    </div>

                    <div className="relative grid gap-8 md:grid-cols-3">
                        <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t border-dashed border-cyan-400/20 md:block" />

                        {steps.map((step) => (
                            <div key={step.number} className="relative text-center">
                                <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-cyan-400/25 bg-[#0B1629] text-2xl font-bold text-cyan-300 shadow-[0_0_30px_rgba(0,200,240,0.08)]">
                                    {step.number}
                                    <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#050B18] bg-cyan-400" />
                                </div>

                                <h3 className="mt-7 text-xl font-bold text-white">
                                    {step.title}
                                </h3>

                                <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#A8B8CC]">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="relative overflow-hidden border-y border-cyan-400/10 bg-[#0B1629] py-20 lg:py-24">
                <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-cyan-500/[0.12] blur-[100px]" />
                <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-blue-600/[0.14] blur-[100px]" />

                <div className="relative mx-auto max-w-4xl px-6 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 shadow-[0_0_35px_rgba(0,200,240,0.12)]">
                        <WandSparkles size={29} />
                    </div>

                    <p className="mt-7 text-xs font-bold uppercase tracking-[3px] text-cyan-400">
                        Your next project starts here
                    </p>

                    <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                        Have a Website Idea?
                        <span className="mt-2 block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                            Let's Make It Clear.
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#A8B8CC]">
                        Start analysing your requirements and take the first step
                        towards a well-planned website.
                    </p>

                    <Link
                        to="/analyser"
                        className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_8px_35px_rgba(0,180,255,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,200,240,0.3)]"
                    >
                        Get Started Now
                        <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
                    </Link>

                    <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#71839C]">
                        <ShieldCheck size={15} className="text-cyan-400" />
                        Simple planning. Clear requirements. Better results.
                    </div>
                </div>
            </section>
        </main>
    );
}



