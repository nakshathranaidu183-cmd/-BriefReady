import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
    Sparkles,
    FileText,
    ArrowRight,
    Lightbulb,
    Utensils,
    ShoppingBag,
    BriefcaseBusiness,
    GraduationCap,
    Clock,
    ShieldCheck,
    RotateCcw,
} from "lucide-react";


const examples = [
    {
        icon: Utensils,
        title: "Restaurant Website",
        description:
            "I want a restaurant website where customers can view our menu, make table reservations and order food online.",
    },
    {
        icon: ShoppingBag,
        title: "E-commerce Website",
        description:
            "I need an online shopping website where customers can browse products, add items to their cart and make secure payments.",
    },
    {
        icon: BriefcaseBusiness,
        title: "Business Website",
        description:
            "I want a professional business website to showcase our services, introduce our company and allow customers to contact us.",
    },
    {
        icon: GraduationCap,
        title: "Education Website",
        description:
            "I need an educational website where students can explore courses, register for classes and access learning materials.",
    },
];


export default function Analyser() {

    const navigate = useNavigate();

    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [recommendationLoading, setRecommendationLoading] = useState(false);


    const handleChange = (event) => {
        setDescription(event.target.value);
        setError("");
    };


    const handleExample = (example) => {
        setDescription(example);
        setError("");
    };


    // Connect to backend and generate analysis
    const handleSubmit = async (event) => {

        event.preventDefault();

        if (description.trim().length < 30) {
            setError(
                "Please describe your website idea in at least 30 characters."
            );
            return;
        }

        if (description.trim().length > 10000) {
            setError("Your description cannot exceed 10,000 characters.");
            return;
        }

        setError("");
        setLoading(true);

        try {
            
            const API_URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");

            const response = await fetch(`${API_URL}/api/analyse`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                },

                body: JSON.stringify({
                    project_description: description.trim(),
                }),
            });


            let data;

            try {
                data = await response.json();
            } catch {
                throw new Error(
                    "Unable to connect to the server. Please try again later."
                );
            }


            if (!response.ok) {

                const errorMessage =
                    typeof data.detail === "string"
                        ? data.detail
                        : "Analysis failed. Please try again.";

                throw new Error(errorMessage);
            }

            // Clear the previous project's saved brief
            localStorage.removeItem("briefready_final_brief");
            localStorage.removeItem("briefready_final_brief_checked");

            // Save the client's original request
localStorage.setItem(
    "briefready_original_project_request",
    description.trim()
);

// Navigate directly to Results page with generated AI results
navigate("/results", {
    state: {
        analysis: data,
        original_project_request: description.trim(),
    },
});

        } catch (err) {

            console.error("Analysis error:", err);

            setError(
                err.message || "Something went wrong. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };


const handleRecommendations = async () => {
    if (description.trim().length < 30) {
        setError("Please describe your website idea in at least 30 characters.");
        return;
    }

    if (description.trim().length > 10000) {
        setError("Your description cannot exceed 10,000 characters.");
        return;
    }

    setError("");
    setRecommendationLoading(true);
    const API_URL = import.meta.env.VITE_API_URL.replace(/\/+$/, "");
    try {
        const response = await fetch(
            `${API_URL}/api/recommendations`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    project_description: description.trim(),
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Unable to generate recommendations."
            );
        }
        // Clear features belonging to the previous project
        localStorage.removeItem("briefready_submitted_recommendations");
        localStorage.removeItem("briefready_selected_recommendations");

        localStorage.setItem(
            "briefready_original_project_description",
            description.trim()
        );

    localStorage.setItem(
        "briefready_latest_recommendations",
        JSON.stringify(data.recommendations)
    );

    navigate("/features", {
        state: {
            description: description.trim(),
            recommendations: data.recommendations,
        },
    });

        } catch (err) {
            console.error("Recommendation error:", err);
            setError(err.message || "Something went wrong.");
        } finally {
            setRecommendationLoading(false);
        }
    };

    const resetForm = () => {
        setDescription("");
        setError("");
        setLoading(false);
    };


    return (

        <>

            <main className="min-h-screen overflow-hidden bg-[#050B18] text-[#F5F9FF]">

                {/* Background effects */}

                <div className="pointer-events-none absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[120px]" />


                <div className="relative mx-auto max-w-5xl px-5 py-16 sm:px-8 lg:py-24">


                    {/* Page heading */}

                    <div className="mx-auto max-w-3xl text-center animate-fade-up">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-xs font-semibold text-cyan-300">

                            <Sparkles size={15} />

                            AI-POWERED REQUIREMENT ANALYSIS

                        </div>


                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">

                            Let's Understand Your{" "}

                            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">

                                Website Idea.

                            </span>

                        </h1>


                        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#A8B8CC] sm:text-lg">

                            Describe the website you want to build. BriefReady
                            helps transform your ideas into clear, structured
                            project requirements.

                        </p>

                    </div>



                    {/* Main form */}

                    <div className="mx-auto mt-14 max-w-4xl rounded-3xl border border-white/[0.08] bg-[#0B1629]/90 p-5 shadow-[0_25px_100px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-9">


                        <div className="mb-7 flex items-center gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">

                                <FileText size={23} />

                            </div>


                            <div>

                                <h2 className="text-lg font-bold text-white">

                                    Describe Your Project

                                </h2>

                                <p className="mt-1 text-sm text-[#71839C]">

                                    Start with a simple description.

                                </p>

                            </div>

                        </div>



                        <form onSubmit={handleSubmit}>


                            <label
                                htmlFor="project-description"
                                className="mb-3 block text-sm font-semibold text-[#DCEBFA]"
                            >

                                What kind of website do you want to create?

                            </label>



                            <textarea

                                id="project-description"

                                value={description}

                                onChange={handleChange}

                                placeholder="Example: I want to create a modern restaurant website where customers can explore our menu, book tables, order food online and make payments..."

                                rows={8}

                                maxLength={10000}

                                className="w-full resize-y rounded-2xl border border-white/10 bg-[#050B18] px-5 py-5 text-sm leading-7 text-white outline-none transition placeholder:text-[#64748B] focus:border-cyan-400/50 focus:ring-4 focus:ring-cyan-400/[0.07]"

                            />



                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">

                                <p className="text-xs text-[#71839C]">

                                    Minimum 30 characters · Maximum 10,000 characters

                                </p>


                                <p
                                    className={`text-xs font-medium ${description.length > 9500
                                            ? "text-amber-400"
                                            : "text-[#71839C]"
                                        }`}
                                >

                                    {description.length}/10000

                                </p>

                            </div>



                            {/* Error message */}

                            {error && (

                                <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.08] px-4 py-3 text-sm text-red-300">

                                    <span>!</span>

                                    {error}

                                </div>

                            )}



                            {/* Buttons */}

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">


                                <button

                                    type="submit"

                                    disabled={loading}

                                    className="group flex flex-1 items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-[0_8px_30px_rgba(0,180,255,0.18)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(0,200,240,0.3)] disabled:cursor-not-allowed disabled:opacity-60"

                                >

                                    {loading ? (

                                        <>

                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />

                                            Analysing Your Requirements...

                                        </>

                                    ) : (

                                        <>

                                            <Sparkles size={19} />

                                            Analyse My Requirements

                                            <ArrowRight
                                                size={18}
                                                className="transition-transform group-hover:translate-x-1"
                                            />

                                        </>

                                    )}

                                </button>



                                <button

                                    type="button"

                                    onClick={resetForm}

                                    disabled={loading}

                                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-4 text-sm font-semibold text-[#A8B8CC] transition hover:border-cyan-400/30 hover:text-white disabled:opacity-50"

                                >

                                    <RotateCcw size={16} />

                                    Clear

                                </button>

<button
    type="button"
    onClick={handleRecommendations}
    disabled={loading || recommendationLoading}
    className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.08] px-6 py-4 font-semibold text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-400/[0.15] disabled:cursor-not-allowed disabled:opacity-50"
>
    {recommendationLoading ? (
        <>
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
            Generating Ideas...
        </>
    ) : (
        <>
            <Sparkles size={18} />
            Check Recommendations
        </>
    )}
</button>


                                 


                            </div>

                        </form>

                    </div>



                    {/* Examples */}

                    <section className="mt-14">


                        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

                            <div>

                                <div className="flex items-center gap-2 text-sm font-semibold text-cyan-400">

                                    <Lightbulb size={17} />

                                    NEED SOME INSPIRATION?

                                </div>


                                <h2 className="mt-3 text-2xl font-bold text-white">

                                    Try an example

                                </h2>


                                <p className="mt-2 text-sm text-[#71839C]">

                                    Select an example to automatically fill the description.

                                </p>

                            </div>

                        </div>



                        <div className="grid gap-4 sm:grid-cols-2">


                            {examples.map((example) => {

                                const Icon = example.icon;

                                return (

                                    <button

                                        key={example.title}

                                        type="button"

                                        onClick={() => handleExample(example.description)}

                                        disabled={loading}

                                        className="group rounded-2xl border border-white/[0.08] bg-[#0B1629] p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-[#101F35]"

                                    >

                                        <div className="flex items-center gap-3">


                                            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition group-hover:bg-cyan-400/15">

                                                <Icon size={21} />

                                            </div>


                                            <h3 className="font-semibold text-white">

                                                {example.title}

                                            </h3>


                                            <ArrowRight

                                                size={16}

                                                className="ml-auto text-[#71839C] transition group-hover:translate-x-1 group-hover:text-cyan-400"

                                            />

                                        </div>


                                        <p className="mt-4 text-sm leading-6 text-[#A8B8CC]">

                                            {example.description}

                                        </p>

                                    </button>

                                );

                            })}


                        </div>

                    </section>



                    {/* Information */}

                    <div className="mt-12 grid gap-4 sm:grid-cols-2">


                        <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-[#0B1629]/60 p-5">

                            <ShieldCheck
                                className="mt-1 shrink-0 text-cyan-400"
                                size={21}
                            />


                            <div>

                                <h3 className="text-sm font-semibold text-white">

                                    Your ideas, your requirements

                                </h3>


                                <p className="mt-2 text-xs leading-6 text-[#71839C]">

                                    Describe your project naturally. You don't need
                                    technical knowledge to get started.

                                </p>

                            </div>

                        </div>



                        <div className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-[#0B1629]/60 p-5">

                            <Clock
                                className="mt-1 shrink-0 text-cyan-400"
                                size={21}
                            />


                            <div>

                                <h3 className="text-sm font-semibold text-white">

                                    Simple and guided process

                                </h3>


                                <p className="mt-2 text-xs leading-6 text-[#71839C]">

                                    Start with your idea and gradually turn it
                                    into a structured website project brief.

                                </p>

                            </div>

                        </div>


                    </div>


                </div>

            </main>

        </>

    );

}