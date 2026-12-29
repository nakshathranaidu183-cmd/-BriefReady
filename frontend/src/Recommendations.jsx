
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
    Sparkles,
    ArrowLeft,
    Lightbulb,
    Utensils,
    ShoppingBag,
    Globe,
} from "lucide-react";

export default function Recommendations() {
    const location = useLocation();
    const navigate = useNavigate();

    

    const [submittedRecommendations, setSubmittedRecommendations] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("briefready_submitted_recommendations")
            ) || [];
        } catch {
            return [];
        }
    });

    const description =
        location.state?.description ||
        localStorage.getItem("briefready_original_project_description") ||
        "";

    const recommendations = location.state?.recommendations || (() => {
        try {
            return JSON.parse(
                localStorage.getItem("briefready_latest_recommendations")
            ) || [];
        } catch {
            return [];
        }
    })();

    const [selectedRecommendations, setSelectedRecommendations] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("briefready_selected_recommendations")
            ) || [];
        } catch {
            return [];
        }
    });

    const [skippedRecommendations, setSkippedRecommendations] = useState([]);

    const handleAdd = (item) => {
        const updated = [...selectedRecommendations];

        if (!updated.some((selected) => selected.title === item.title)) {
            updated.push(item);
        }

        setSelectedRecommendations(updated);

        localStorage.setItem(
            "briefready_selected_recommendations",
            JSON.stringify(updated)
        );
    };

    const handleSkip = (index) => {
        setSkippedRecommendations((prev) => [...prev, index]);
    };

    const handleSubmit = () => {
        localStorage.setItem(
            "briefready_submitted_recommendations",
            JSON.stringify(selectedRecommendations)
        );

        setSubmittedRecommendations(selectedRecommendations);
        navigate("/features");
    };

    const getIcon = (title = "") => {
        const value = title.toLowerCase();

        if (value.includes("food") || value.includes("restaurant") || value.includes("menu")) {
            return Utensils;
        }

        if (value.includes("shop") || value.includes("payment") || value.includes("product")) {
            return ShoppingBag;
        }

        return Globe;
    };


       


    return (
        <main className="min-h-screen bg-[#050B18] px-5 py-16 text-[#F5F9FF]">
            <div className="mx-auto max-w-5xl">

                <button
                    onClick={() => navigate("/analyser")}
                    className="mb-10 flex items-center gap-2 text-sm text-[#A8B8CC] transition hover:text-cyan-400"
                >
                    <ArrowLeft size={17} />
                    Back to Analyser
                </button>

                <div className="mb-10 text-center">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-xs font-semibold text-cyan-300">
                        <Sparkles size={15} />
                        AI-POWERED SUGGESTIONS
                    </div>

                    <h1 className="text-3xl font-extrabold sm:text-5xl">
                        Make Your Website
                        <span className="block bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
                            Even Better.
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#A8B8CC]">
                        Explore intelligent feature recommendations
                        based on your website idea.
                    </p>
                </div>

                {description && (
                    <div className="mb-8 rounded-2xl border border-white/10 bg-[#0B1629] p-6">
                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                            Your original project idea
                        </p>

                        <p className="text-sm leading-7 text-[#A8B8CC]">
                            {description}
                        </p>
                    </div>
                )}

                {recommendations.length > 0 && (
                    <div className="space-y-8">
                        <div className="grid gap-5 sm:grid-cols-2">
                        {recommendations.map((item, index) => {
                            if (skippedRecommendations.includes(index)) return null;

                            const Icon = getIcon(item.title);

                            return (
                                <div
                                    key={`${item.title}-${index}`}
                                    className="rounded-2xl border border-white/[0.08] bg-[#0B1629] p-6 transition hover:-translate-y-1 hover:border-cyan-400/30"
                                >
                                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
                                        <Icon size={23} />
                                    </div>

                                    <h2 className="text-lg font-bold text-white">
                                        {item.title}
                                    </h2>

                                    <p className="mt-3 text-sm leading-7 text-[#A8B8CC]">
                                        {item.description}
                                    </p>

                                    <div className="mt-5 border-t border-white/[0.08] pt-4">
                                        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-cyan-400">
                                            <Lightbulb size={15} />
                                            WHY IT HELPS
                                        </div>

                                        <p className="text-sm leading-6 text-[#71839C]">
                                            {item.reason}
                                        </p>
                                        </div>

                                        <div className="mt-6 flex gap-3">
                                            <button
                                                onClick={() => handleAdd(item)}
                                                disabled={selectedRecommendations.some(
                                                    (selected) => selected.title === item.title
                                                )}
                                                className="flex-1 rounded-xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-[#050B18] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-400 disabled:text-[#050B18]"
                                            >
                                                {selectedRecommendations.some(
                                                    (selected) => selected.title === item.title
                                                )
                                                    ? "✓ Selected"
                                                    : "Select"}
                                            </button>

                                            <button
                                                onClick={() => handleSkip(index)}
                                                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-[#A8B8CC] transition hover:border-red-400/40 hover:text-red-400"
                                            >
                                                Skip
                                            </button>
                                        </div>
                                    </div>
                            );
                        })}
                    </div>

                    {selectedRecommendations.length > 0 && (
                        <div className="text-center">
                            <button
                                onClick={handleSubmit}
                                className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-10 py-3 font-bold text-[#050B18] transition hover:scale-105"
                            >
                                Submit Selected Features →
                            </button>
                        </div>
                    )}
                </div>
                )}
                {submittedRecommendations.length > 0 && (
                    <div className="my-10 rounded-2xl border border-cyan-400/20 bg-[#0B1629] p-6">
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-cyan-400">
                                Your Selected Project Features
                            </h2>

                            <p className="mt-2 text-sm text-[#A8B8CC]">
                                These AI-suggested features have been added to your project.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {submittedRecommendations.map((item, index) => (
                                <div
                                    key={`${item.title}-${index}`}
                                    className="rounded-xl border border-white/10 bg-white/[0.03] p-5"
                                >
                                    <h3 className="font-bold text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-[#A8B8CC]">
                                        {item.description}
                                    </p>

                                    <span className="mt-4 inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                                        Selected Recommendation
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="rounded-3xl border border-white/10 bg-[#0B1629] px-6 py-14 text-center">
                        
                        <Sparkles className="mx-auto text-cyan-400" size={35} />
                        <h2 className="mt-5 text-xl font-bold text-white">
                            Looking for Website Feature Ideas?
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#A8B8CC]">
                            You don't have any recommendations yet. Start by analysing your website
                            requirements or explore our templates for inspiration.
                        </p>

                        <div className="mt-7 flex flex-wrap justify-center gap-8">
                            <div className="text-center">
                                <p className="mb-3 text-sm text-[#A8B8CC]">
                                    Want recommendations for your project?
                                </p>
                                <button
                                    onClick={() => navigate("/analyser")}
                                    className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-[#050B18] hover:bg-cyan-400"
                                >
                                    Go to AI Analyser
                                </button>
                            </div>

                            <div className="text-center">
                                <p className="mb-3 text-sm text-[#A8B8CC]">
                                    Need inspiration for your website?
                                </p>
                                <button
                                    onClick={() => navigate("/templates")}
                                    className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-400/40"
                                >
                                    Explore Templates
                                </button>
                            </div>
                        </div>

    
                    </div>
                

            </div>
        </main>
    );
}
