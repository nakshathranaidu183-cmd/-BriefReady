import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
    ArrowRight,
    Sparkles,
    ClipboardList,
    LayoutDashboard,
    ExternalLink,
} from "lucide-react";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: "easeOut",
        },
    },
};

const staggerContainer = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
        },
    },
};

export default function Dashboard() {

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

    const quickActions = [
        {
            title: "Analyse a Website Idea",
            description: "Turn your idea into clear requirements.",
            icon: Sparkles,
            link: "/analyser",
        },
        {
            title: "View Final Brief",
            description: "Review your generated project brief.",
            icon: ClipboardList,
            link: "/final-brief",
        },
        {
            title: selectedMode === "freelancer"
                ? "Post Your Profile"
                : "Find Freelancers",

            description: selectedMode === "freelancer"
                ? "Showcase your professional profile and portfolio."
                : "Discover talented designers and freelancers.",

            icon: LayoutDashboard,

            link: selectedMode === "freelancer"
                ? "/post-profile"
                : "/designers",
        },
    ];

    return (
        <main className="bg-[#050B18] px-5 py-8 text-[#F5F9FF] sm:px-8 lg:px-12">

            <div className="mx-auto max-w-7xl">

                <motion.section
                    initial="hidden"
                    animate="visible"
                    variants={fadeUp}
                    className="pb-12"
                >

                    <motion.p
                        variants={fadeUp}
                        className="text-xs font-bold tracking-widest text-cyan-300"
                    >
                        QUICK ACCESS
                    </motion.p>

                    <motion.h2
                        variants={fadeUp}
                        className="mb-6 mt-2 text-2xl font-bold"
                    >
                        What would you like to do?
                    </motion.h2>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="grid gap-5 md:grid-cols-3"
                    >

                        {quickActions.map((action) => {
                            const Icon = action.icon;

                            return (
                                <motion.div
                                    key={action.title}
                                    variants={fadeUp}
                                    whileHover={{
                                        y: -8,
                                        scale: 1.02,
                                    }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <Link
                                        to={action.link}
                                        className="group block h-full rounded-2xl border border-white/[0.07] bg-[#101F35] p-6 transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_12px_40px_rgba(34,211,238,0.10)]"
                                    >

                                        <div className="mb-5 flex items-center justify-between">

                                            <motion.div
                                                whileHover={{
                                                    rotate: 10,
                                                    scale: 1.12,
                                                }}
                                                className="rounded-xl border border-cyan-400/10 bg-cyan-400/10 p-3 text-cyan-300"
                                            >
                                                <Icon size={22} />
                                            </motion.div>

                                            <ExternalLink
                                                size={17}
                                                className="text-[#71839C] transition group-hover:text-cyan-300"
                                            />

                                        </div>

                                        <h3 className="text-base font-bold">
                                            {action.title}
                                        </h3>

                                        <p className="mt-2 text-sm leading-6 text-[#A8B8CC]">
                                            {action.description}
                                        </p>

                                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">

                                            Explore

                                            <motion.span
                                                className="inline-flex"
                                                whileHover={{ x: 5 }}
                                            >
                                                <ArrowRight size={15} />
                                            </motion.span>

                                        </span>

                                    </Link>
                                </motion.div>
                            );
                        })}

                    </motion.div>

                </motion.section>

            </div>

        </main>
    );
}