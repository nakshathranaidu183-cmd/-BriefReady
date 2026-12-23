
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";

export default function Footer() {
    const location = useLocation();
    const [selectedMode, setSelectedMode] = useState(
        localStorage.getItem("briefready_mode") || "client"
    );

    useEffect(() => {
        const updateMode = () => {
            setSelectedMode(
                localStorage.getItem("briefready_mode") || "client"
            );
        };

        window.addEventListener("briefready-mode-change", updateMode);
        window.addEventListener("storage", updateMode);

        return () => {
            window.removeEventListener("briefready-mode-change", updateMode);
            window.removeEventListener("storage", updateMode);
        };
    }, []);
    return (
        <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#080F1E]">

            {/* Background glow */}
            <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-cyan-500/[0.07] blur-[100px]" />

            <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-10">

                <div className="grid grid-cols-1 gap-12 md:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="mb-5 flex items-center gap-3">
                            <img
    src="/logo.jpeg"
    alt="BriefReady Logo"
    className="h-12 w-12 object-contain"
/>

                            <span className="text-2xl font-bold tracking-tight text-white">
                                Brief<span className="text-cyan-400">Ready</span>
                            </span>
                        </Link>

                        <p className="max-w-sm text-sm leading-7 text-slate-400">
                            Turn your website ideas into clear project plans.
                            Analyse requirements, discover possibilities and
                            move forward with confidence.
                        </p>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                            Explore
                        </h3>

                        <div className="space-y-4 text-sm text-slate-400">
                            <Link to="/" className="block transition hover:text-cyan-400">Home</Link>
                            <Link to="/features" className="block transition hover:text-cyan-400">Features</Link>
                            <Link to="/dashboard" className="block transition hover:text-cyan-400">Dashboard</Link>
                            <Link to="/analyser" className="block transition hover:text-cyan-400">AI Analyser</Link>
                            <Link to="/templates" className="block transition hover:text-cyan-400">Templates</Link>
                            <Link
    to={selectedMode === "freelancer" ? "/post-profile" : "/designers"}
    className="block transition hover:text-cyan-400"
>
    {selectedMode === "freelancer" ? "Post Your Profile" : "Find Freelancers"}
</Link>
                        </div>
                    </div>

                    {/* CTA */}
                    <div>
                        <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
                            Start Building
                        </h3>

                        <p className="mb-6 text-sm leading-7 text-slate-400">
                            Have a website idea? Give it structure and take the first step towards making it real.
                        </p>

                        <Link
    to="/analyser"
    onClick={(event) => {
        if (location.pathname === "/analyser") {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    }}
    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
>
    Analyse Your Idea
    <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
</Link>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-center sm:flex-row sm:text-left">

                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} BriefReady. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-xs text-slate-500">
                        Built for clearer ideas and better projects.
                        <Sparkles size={13} className="text-cyan-400" />
                    </p>

                </div>

            </div>
        </footer>
    );
}
