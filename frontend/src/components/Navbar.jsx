
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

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

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Features", path: "/features" },
        { name: "Dashboard", path: "/dashboard" },
        { name: "Templates", path: "/templates" },
        
        {
    name: selectedMode === "freelancer"
        ? "Post Your Profile"
        : "Find Freelancers",
    path: selectedMode === "freelancer"
        ? "/post-profile"
        : "/designers",
},
    ];

    const linkStyle = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-200 ${isActive
            ? "text-cyan-400"
            : "text-slate-300 hover:text-cyan-400"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050B18]/85 backdrop-blur-xl">
            <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

                
          {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

        {/* Your new logo image */}
         <img
         src="/logo.jpeg"
         alt="BriefReady Logo"
         className="h-12 w-12 object-contain"
    />

         { /* Brand name */}
         <span className="text-xl font-bold tracking-tight text-white sm:text-2xl">
         Brief<span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Ready</span>
         </span>

</Link>


                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 lg:flex">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            end={link.path === "/"}
                            className={linkStyle}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden items-center md:flex">
                    <Link
                        to="/analyser"
                        className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                    >
                        Get Started
                        <ArrowUpRight
                            size={16}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="rounded-lg border border-white/10 p-2 text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-400 lg:hidden"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-white/[0.08] bg-[#0B1629] px-6 py-6 lg:hidden">
                    <div className="mx-auto flex max-w-7xl flex-col gap-5">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/"}
                                onClick={() => setMenuOpen(false)}
                                className={linkStyle}
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <Link
                            to="/analyser"
                            onClick={() => setMenuOpen(false)}
                            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white"
                        >
                            Get Started
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
