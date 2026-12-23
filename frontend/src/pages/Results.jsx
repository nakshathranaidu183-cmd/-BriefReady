import { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";

import {
    Sparkles,
    CheckCircle2,
    CircleHelp,
    AlertCircle,
    ClipboardList,
    ChevronDown,
    ChevronUp,
    MessageSquareText,
    ArrowRight,
    FileText,
    Lightbulb,
} from "lucide-react";


const resultSections = [
    {
        id: "confirmed",
        key: "confirmed_requirements",
        title: "Confirmed Requirements",
        subtitle: "Requirements clearly mentioned in your description.",
        icon: CheckCircle2,
        color: "emerald",
    },
    {
        id: "unclear",
        key: "unclear_requirements",
        title: "Unclear Requirements",
        subtitle: "These details need further clarification.",
        icon: CircleHelp,
        color: "amber",
    },
    {
        id: "missing",
        key: "missing_information",
        title: "Missing Information",
        subtitle: "Important project details not provided yet.",
        icon: AlertCircle,
        color: "rose",
    },
    {
        id: "vague",
        key: "vague_expressions",
        title: "Vague Expressions",
        subtitle: "Words or phrases that need more precise meaning.",
        icon: Lightbulb,
        color: "blue",
    },
];


const colorStyles = {
    emerald: {
        icon: "bg-emerald-400/10 text-emerald-400",
        badge: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
        dot: "bg-emerald-400",
    },

    amber: {
        icon: "bg-amber-400/10 text-amber-400",
        badge: "border-amber-400/20 bg-amber-400/10 text-amber-300",
        dot: "bg-amber-400",
    },

    rose: {
        icon: "bg-rose-400/10 text-rose-400",
        badge: "border-rose-400/20 bg-rose-400/10 text-rose-300",
        dot: "bg-rose-400",
    },

    blue: {
        icon: "bg-blue-400/10 text-blue-400",
        badge: "border-blue-400/20 bg-blue-400/10 text-blue-300",
        dot: "bg-blue-400",
    },
};


export default function Results() {
    const navigate = useNavigate();
    const location = useLocation();

    // Get actual AI response passed from Analyser.jsx
    const analysis = location.state?.analysis;

    const originalProjectRequest =
    location.state?.original_project_request ||
    localStorage.getItem("briefready_original_project_request") ||
    "";

    const [expanded, setExpanded] = useState({
        confirmed: true,
        unclear: true,
        missing: true,
        vague: true,
    });

    const [checked, setChecked] = useState([]);


    // Handle direct access without analysis data
    if (!analysis) {

        return (
            <main className="flex min-h-screen items-center justify-center bg-[#050B18] px-5 text-[#F5F9FF]">

                <div className="max-w-lg rounded-3xl border border-white/10 bg-[#0B1629] p-8 text-center">

                    <AlertCircle
                        size={40}
                        className="mx-auto text-amber-400"
                    />

                    <h1 className="mt-5 text-2xl font-bold">
                        No Analysis Found
                    </h1>

                    <p className="mt-3 text-sm leading-7 text-[#A8B8CC]">
                        Please submit your website requirements first to
                        generate your analysis results.
                    </p>

                    <Link
                        to="/analyser"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white"
                    >
                        Go to Analyser
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </main>
        );
    }


    // Safely retrieve arrays from backend response
    const sections = resultSections.map((section) => ({
        ...section,
        items: Array.isArray(analysis[section.key])
            ? analysis[section.key]
            : [],
    }));


    const questions = Array.isArray(analysis.clarification_questions)
        ? analysis.clarification_questions
        : [];


    const deliverables = Array.isArray(analysis.deliverables_checklist)
        ? analysis.deliverables_checklist
        : [];


    const toggleSection = (id) => {

        setExpanded((previous) => ({
            ...previous,
            [id]: !previous[id],
        }));

    };


    const toggleDeliverable = (item) => {

        setChecked((previous) =>
            previous.includes(item)
                ? previous.filter((value) => value !== item)
                : [...previous, item]
        );

    };


    return (

        <main className="min-h-screen overflow-hidden bg-[#050B18] text-[#F5F9FF]">

            <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">


                {/* Heading */}

                <div className="mx-auto max-w-3xl text-center animate-fade-up">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-xs font-semibold text-cyan-300">

                        <Sparkles size={15} />

                        REQUIREMENT ANALYSIS

                    </div>


                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">

                        Your Analysis{" "}

                        <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">

                            Results.

                        </span>

                    </h1>


                    <p className="mt-5 text-base leading-8 text-[#A8B8CC]">

                        Your website requirements have been analysed.
                        Review the results below and identify what needs
                        further clarification.

                    </p>

                </div>



                {/* Project Overview */}

                <section className="mt-10 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/[0.08] to-blue-500/[0.08] p-6 sm:p-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                            <FileText size={22} />

                        </div>


                        <h2 className="text-lg font-bold text-white">

                            Project Overview

                        </h2>

                    </div>


                    <p className="mt-5 text-sm leading-8 text-[#C5D3E3]">

                        {analysis.project_overview || "No project overview available."}

                    </p>

                </section>



                {/* Summary Cards */}

                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    {sections.map((section) => {

                        const Icon = section.icon;

                        const style = colorStyles[section.color];

                        return (

                            <div
                                key={section.id}
                                className="rounded-2xl border border-white/[0.08] bg-[#0B1629] p-5"
                            >

                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.icon}`}>

                                    <Icon size={21} />

                                </div>


                                <p className="mt-5 text-3xl font-bold text-white">

                                    {section.items.length}

                                </p>


                                <p className="mt-2 text-sm font-semibold text-[#A8B8CC]">

                                    {section.title}

                                </p>

                            </div>

                        );

                    })}

                </div>



                {/* Requirement Sections */}

                <div className="mt-12 space-y-5">

                    {sections.map((section) => {

                        const Icon = section.icon;

                        const style = colorStyles[section.color];

                        return (

                            <section
                                key={section.id}
                                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1629]"
                            >

                                <button
                                    type="button"
                                    onClick={() => toggleSection(section.id)}
                                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                                >

                                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.icon}`}>

                                        <Icon size={21} />

                                    </div>


                                    <div className="min-w-0 flex-1">

                                        <h2 className="font-bold text-white">

                                            {section.title}

                                        </h2>


                                        <p className="mt-1 text-xs leading-5 text-[#71839C] sm:text-sm">

                                            {section.subtitle}

                                        </p>

                                    </div>


                                    <span className={`hidden rounded-full border px-3 py-1 text-xs font-semibold sm:block ${style.badge}`}>

                                        {section.items.length} items

                                    </span>


                                    {expanded[section.id] ? (

                                        <ChevronUp
                                            size={19}
                                            className="shrink-0 text-[#71839C]"
                                        />

                                    ) : (

                                        <ChevronDown
                                            size={19}
                                            className="shrink-0 text-[#71839C]"
                                        />

                                    )}

                                </button>



                                {expanded[section.id] && (

                                    <div className="space-y-3 border-t border-white/[0.06] px-5 py-5 sm:px-6">

                                        {section.items.length > 0 ? (

                                            section.items.map((item, index) => (

                                                <div
                                                    key={index}
                                                    className="flex items-start gap-3 rounded-xl bg-white/[0.025] p-4"
                                                >

                                                    <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${style.dot}`} />

                                                    <div className="flex flex-col gap-2">
                                                <p className="text-sm leading-6 text-[#C5D3E3]">
                                                    {typeof item === "string" ? item : item.requirement}
                                                </p>

                                                {item.source_phrase && (
                                                    <p className="text-xs text-slate-400">
                                                        Original phrase: "{item.source_phrase}"
                                                    </p>
                                                    )}
                                                </div>

                                                </div>

                                            ))

                                        ) : (

                                            <p className="text-sm text-[#71839C]">

                                                No items identified in this category.

                                            </p>

                                        )}

                                    </div>

                                )}

                            </section>

                        );

                    })}

                </div>



                {/* Clarification Questions */}

                <section className="mt-12 rounded-2xl border border-white/[0.08] bg-[#0B1629] p-6 sm:p-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-400">

                            <MessageSquareText size={21} />

                        </div>


                        <div>

                            <h2 className="font-bold text-white">

                                Clarification Questions

                            </h2>


                            <p className="mt-1 text-sm text-[#71839C]">

                                Questions to help complete your project requirements.

                            </p>

                        </div>

                    </div>



                    <div className="mt-6 space-y-3">

                        {questions.length > 0 ? (

                            questions.map((question, index) => (

                                <div
                                    key={index}
                                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4"
                                >

                                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-400/10 text-xs font-bold text-blue-300">

                                        {index + 1}

                                    </span>


                                    <p className="text-sm leading-6 text-[#C5D3E3]">

                                        {question}

                                    </p>

                                </div>

                            ))

                        ) : (

                            <p className="text-sm text-[#71839C]">

                                No clarification questions generated.

                            </p>

                        )}

                    </div>

                </section>



                {/* Deliverables Checklist */}

                <section className="mt-8 rounded-2xl border border-white/[0.08] bg-[#0B1629] p-6 sm:p-8">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                            <ClipboardList size={21} />

                        </div>


                        <div>

                            <h2 className="font-bold text-white">

                                Deliverables Checklist

                            </h2>


                            <p className="mt-1 text-sm text-[#71839C]">

                                Track the main components of your website project.

                            </p>

                        </div>

                    </div>



                    <div className="mt-6 grid gap-3 sm:grid-cols-2">

                        {deliverables.length > 0 ? (

                            deliverables.map((item) => {

                                const isChecked = checked.includes(item);

                                return (

                                    <label
                                        key={item}
                                        className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-4 transition hover:border-cyan-400/30"
                                    >

                                        <input
                                            type="checkbox"
                                            checked={isChecked}
                                            onChange={() => toggleDeliverable(item)}
                                            className="h-4 w-4 accent-cyan-400"
                                        />


                                        <span className={`text-sm ${isChecked
                                            ? "text-emerald-300 line-through"
                                            : "text-[#C5D3E3]"
                                            }`}>

                                            {item}

                                        </span>

                                    </label>

                                );

                            })

                        ) : (

                            <p className="text-sm text-[#71839C]">

                                No deliverables generated.

                            </p>

                        )}

                    </div>



                    <p className="mt-5 text-xs text-[#71839C]">

                        {checked.length} of {deliverables.length} deliverables completed.

                    </p>

                </section>



                {/* Next Step */}

                <div className="mt-10 rounded-2xl border border-cyan-400/15 bg-gradient-to-r from-cyan-500/[0.08] to-blue-500/[0.08] p-6 text-center sm:p-9">

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">

                        <FileText size={23} />

                    </div>


                    <h2 className="mt-5 text-2xl font-bold text-white">

                        Ready for your project brief?

                    </h2>


                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#A8B8CC]">

                        Your requirements are organised. The next step is to
                        turn them into an editable project brief.

                    </p>


                    <button
                        type="button"
                        onClick={() =>
    navigate("/final-brief", {
        state: {
            analysis,
            original_project_request: originalProjectRequest,
        },
    })
}
                        className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white transition hover:scale-105"
                    >

                        Continue to Final Brief

                        <ArrowRight size={18} />

                    </button>


                    <p className="mt-3 text-xs text-[#71839C]">

                        Final Brief page is coming next.

                    </p>

                </div>


            </div>

        </main>

    );

}