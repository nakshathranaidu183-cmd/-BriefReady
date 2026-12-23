
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  Palette,
  Code2,
  Globe,
  Clock3,
} from "lucide-react";

const designers = [
  {
    name: "Alex Morgan",
    role: "UI/UX Designer",
    location: "Chennai, India",
    experience: "4+ Years",
    skills: ["Figma", "UI Design", "Prototyping"],
    initials: "AM",
    color: "from-cyan-500 to-blue-600",
  },
  {
    name: "Sarah Williams",
    role: "Web Designer",
    location: "Bangalore, India",
    experience: "3+ Years",
    skills: ["Web Design", "Branding", "Framer"],
    initials: "SW",
    color: "from-purple-500 to-pink-600",
  },
  {
    name: "Daniel Lee",
    role: "Frontend Developer",
    location: "Remote",
    experience: "5+ Years",
    skills: ["React", "Tailwind", "JavaScript"],
    initials: "DL",
    color: "from-emerald-500 to-cyan-600",
  },
];

export default function FindFreelancer() {
  return (
    <main className="min-h-screen bg-[#050B18] px-5 py-16 text-[#F5F9FF] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <section className="mb-12 text-center">
          <div className="mx-auto mb-5 flex w-fit items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-bold tracking-wide text-cyan-300">
            <Sparkles size={15} />
            DESIGNER DISCOVERY
          </div>

          <h1 className="text-4xl font-extrabold sm:text-6xl">
            Find the right
            <span className="gradient-text"> creative mind.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#A8B8CC]">
            Explore the designer discovery experience and discover the
            creative talent that can bring your website vision to life.
          </p>

          <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/10 px-4 py-2 text-xs font-bold text-purple-300">
            <Clock3 size={14} />
            Coming in Round 3 — Preview Experience
          </div>
        </section>

        {/* Search preview */}
        <section className="mb-10 rounded-2xl border border-white/[0.08] bg-[#101F35] p-5 sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#0B1629] px-4 py-3 text-[#71839C]">
              <Search size={19} />
              <span className="text-sm">
                Search designers, skills or specialisations...
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1629] px-4 py-3 text-sm text-[#A8B8CC]">
              <MapPin size={17} />
              All Locations
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0B1629] px-4 py-3 text-sm text-[#A8B8CC]">
              <BriefcaseBusiness size={17} />
              All Experience
            </div>
          </div>

          <p className="mt-4 text-xs text-[#71839C]">
            Search and filtering will be available in Round 3.
          </p>
        </section>

        {/* Designers */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                DISCOVER TALENT
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Designer Profiles
              </h2>
            </div>

            <span className="text-sm text-[#71839C]">
              Illustrative sample profiles
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {designers.map((designer) => (
              <article
                key={designer.name}
                className="rounded-2xl border border-white/[0.08] bg-[#101F35] p-6 transition hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <div className="flex items-start justify-between">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${designer.color} text-xl font-extrabold text-white`}>
                    {designer.initials}
                  </div>

                  <span className="rounded-full border border-purple-400/20 bg-purple-400/10 px-3 py-1.5 text-[10px] font-bold text-purple-300">
                    SAMPLE
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {designer.name}
                </h3>

                <p className="mt-1 text-sm text-cyan-300">
                  {designer.role}
                </p>

                <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#A8B8CC]">
                  <span className="flex items-center gap-1.5">
                    <MapPin size={14} />
                    {designer.location}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <BriefcaseBusiness size={14} />
                    {designer.experience}
                  </span>
                </div>

                <div className="my-6 border-t border-white/[0.07]" />

                <p className="mb-3 text-xs font-bold text-[#71839C]">
                  SPECIALISATIONS
                </p>

                <div className="flex flex-wrap gap-2">
                  {designer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#0B1629] px-3 py-2 text-xs text-[#A8B8CC]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="text-xs text-[#71839C]">
                    Preview only
                  </span>

                  <span className="flex items-center gap-1 text-sm font-semibold text-cyan-300">
                    Profile preview
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-16 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#102A45] to-[#101F35] px-7 py-12 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
            <Palette size={24} />
          </div>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Your next creative collaboration starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#A8B8CC]">
            The complete designer discovery experience is planned for
            Round 3.
          </p>
        </section>

      </div>
    </main>
  );
}
