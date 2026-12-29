import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import TemplatePreview from "../components/TemplatePreview";
import {
    Search,
    ArrowUpRight,
    Sparkles,
    SearchX,
} from "lucide-react";

const templates = [
    {
        title: "Restaurant Website",
        category: "Restaurant",
        description: "An elegant website featuring restaurant menus, food galleries and reservations.",
    },
    {
        title: "E-commerce Website",
        category: "E-commerce",
        description: "A modern online store with product showcases, shopping categories and offers.",
    },
    {
        title: "Personal Portfolio",
        category: "Portfolio",
        description: "A creative portfolio to showcase your skills, projects and achievements.",
    },
    {
        title: "Business Website",
        category: "Business",
        description: "A professional corporate website featuring services and company information.",
    },
    {
        title: "Education Website",
        category: "Education",
        description: "An engaging online learning platform featuring courses, instructors and student resources.",
    },
    {
        title: "Healthcare Website",
        category: "Healthcare",
        description: "A modern healthcare website showcasing medical services, doctors and patient information.",
    },
    {
        title: "Real Estate Website",
        category: "Real Estate",
        description: "A property discovery platform featuring property listings, details and locations.",
    },
    {
        title: "Travel Website",
        category: "Travel",
        description: "An inspiring travel platform featuring destinations, holiday packages and travel experiences.",
    },
    {
        title: "Fitness Website",
        category: "Fitness",
        description: "A fitness platform featuring workout programmes, trainers and membership information.",
    },
    {
        title: "Events Website",
        category: "Events",
        description: "An event planning website featuring celebrations, event packages and galleries.",
    },
    {
        title: "Photography Website",
        category: "Photography",
        description: "A visual portfolio showcasing photography collections, projects and creative services.",
    },
    {
        title: "Non-profit Website",
        category: "Non-profit",
        description: "A meaningful charity website featuring causes, campaigns and community initiatives.",
    },
];

const categories = [
    "All",
    "Restaurant",
    "E-commerce",
    "Portfolio",
    "Business",
    "Education",
    "Healthcare",
    "Real Estate",
    "Travel",
    "Fitness",
    "Events",
    "Photography",
    "Non-profit",
];

export default function Templates() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredTemplates = useMemo(() => {
        return templates.filter((template) => {
            const matchesCategory =
                activeCategory === "All" ||
                template.category === activeCategory;

            const matchesSearch =
                template.title.toLowerCase().includes(search.toLowerCase()) ||
                template.description.toLowerCase().includes(search.toLowerCase());

            return matchesCategory && matchesSearch;
        });
    }, [search, activeCategory]);

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#050B18] px-6 py-20 text-[#F5F9FF] sm:px-8">

            {/* Background glow effects */}
            <div className="pointer-events-none absolute -top-40 left-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/[0.10] blur-[140px] animate-glow" />
            <div className="pointer-events-none absolute right-0 top-[500px] h-[400px] w-[400px] rounded-full bg-blue-600/[0.10] blur-[130px]" />

            <div className="relative mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-14 text-center animate-fade-up">

                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-4 py-2 text-sm font-medium text-cyan-300">
                        <Sparkles size={16} />
                        Website Inspiration
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#00C8F0]" />
                    </div>

                    <h1 className="mb-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Explore Website{" "}
                        <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Templates.
                        </span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-base leading-8 text-[#A8B8CC] sm:text-lg">
                        Discover website structures and ideas to help you
                        plan your next project with confidence.
                    </p>
                </div>

                {/* Search */}
                <div className="mx-auto mb-9 max-w-xl animate-fade-up delay-100">
                    <div className="flex items-center gap-3 rounded-xl border border-cyan-400/15 bg-[#0B1629]/90 px-5 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl transition duration-300 focus-within:border-cyan-400/50 focus-within:shadow-[0_0_25px_rgba(0,200,240,0.08)]">
                        <Search size={20} className="shrink-0 text-cyan-400" />

                        <input
                            type="text"
                            placeholder="Search website templates..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search website templates"
                            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#71839C]"
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className="mb-12 flex flex-wrap justify-center gap-3 animate-fade-up delay-200">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            aria-pressed={activeCategory === category}
                            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 ${activeCategory === category
                                    ? "border-cyan-400/40 bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_5px_25px_rgba(0,180,255,0.2)]"
                                    : "border-white/10 bg-[#101F35]/70 text-[#A8B8CC] hover:border-cyan-400/40 hover:bg-cyan-400/[0.06] hover:text-cyan-300"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Results count */}
                <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm font-medium text-[#A8B8CC]">
                        Explore our collection
                    </p>
                    <span className="text-xs text-[#71839C]">
                        {filteredTemplates.length} {filteredTemplates.length === 1 ? "template" : "templates"} found
                    </span>
                </div>

                {/* Template Cards */}
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
    {filteredTemplates.map((template) => {
        const slug = template.category.toLowerCase().replace(/\s+/g, "-");

        return (
            <div
                key={template.title}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101F35]/85 p-5 shadow-[0_15px_45px_rgba(0,0,0,0.15)] transition duration-300 hover:-translate-y-2 hover:border-cyan-400/30 hover:shadow-[0_20px_45px_rgba(0,160,255,0.12)]"
            >
                {/* Actual Website Preview */}
                <div className="mb-5 overflow-hidden rounded-xl">
                    <TemplatePreview category={template.category} />
                </div>

                {/* Template Information */}
                <div className="px-1">
                    <span className="mb-3 inline-block rounded-full border border-cyan-400/15 bg-cyan-400/[0.07] px-3 py-1 text-xs font-semibold text-cyan-300">
                        {template.category}
                    </span>

                    <h2 className="mb-2 text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                        {template.title}
                    </h2>

                    <p className="mb-6 text-sm leading-7 text-[#A8B8CC]">
                        {template.description}
                    </p>

                    {/* View Template Button */}
                    <Link
                        to={`/templates/${slug}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        View Template
                        <ArrowUpRight size={17} />
                    </Link>
                </div>
            </div>
        );
    })}
</div>

                {/* Empty State */}
                {filteredTemplates.length === 0 && (
                    <div className="rounded-2xl border border-white/[0.08] bg-[#101F35]/70 py-16 text-center">
                        <SearchX
                            size={38}
                            className="mx-auto mb-5 text-cyan-400"
                        />

                        <h3 className="text-xl font-bold text-white">
                            No templates found
                        </h3>

                        <p className="mt-3 text-sm text-[#A8B8CC]">
                            Try another search or category.
                        </p>

                        <button
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("All");
                            }}
                            className="mt-6 font-semibold text-cyan-400 transition hover:text-cyan-300"
                        >
                            Clear filters
                        </button>
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="mt-20 rounded-3xl border border-cyan-400/15 bg-[#0B1629]/90 px-6 py-12 text-center shadow-[0_20px_70px_rgba(0,0,0,0.2)] sm:px-12">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
                        <Sparkles size={25} />
                    </div>

                    <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
                        Have a Website Idea?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A8B8CC]">
                        Use BriefReady to turn your inspiration into a
                        structured website project brief.
                    </p>

                    <Link
                        to="/analyser"
                        className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-[0_8px_35px_rgba(0,180,255,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,200,240,0.3)]"
                    >
                        Analyse Your Requirements
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

            </div>
        </main>
    );
}
