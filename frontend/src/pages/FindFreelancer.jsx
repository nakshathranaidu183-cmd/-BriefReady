import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  Loader2,
  X,
  SlidersHorizontal,
  CheckCircle2,
} from "lucide-react";

import { publicSupabase } from "../lib/supabase";



export default function FindFreelancer() {
  const [designers, setDesigners] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("All Locations");
  const [experienceFilter, setExperienceFilter] = useState("All Experience");
  const [sortOrder, setSortOrder] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const fetchDesigners = async () => {
    try {

      const { data, error } = await publicSupabase
        .from("freelancer_profiles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (error) throw error;

      setError("");
      setDesigners(data || []);

    } catch (err) {
      console.error("Error fetching freelancer profiles:", err);
      setError("Unable to load freelancer profiles. Please try again.");
    } finally {
      setLoading(false);
    }
  };

    useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  fetchDesigners();
}, []);

    const filteredDesigners = useMemo(() => {
    return designers.filter((designer) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        designer.name?.toLowerCase().includes(searchText) ||
        designer.title?.toLowerCase().includes(searchText) ||
        designer.skills?.some((skill) =>
          skill.toLowerCase().includes(searchText)
        );

      const matchesLocation =
        locationFilter === "All Locations" ||
        designer.location === locationFilter;

      const matchesExperience =
        experienceFilter === "All Experience" ||
        designer.experience === experienceFilter;

      return matchesSearch && matchesLocation && matchesExperience;
    });
  }, [designers, search, locationFilter, experienceFilter]);

  const sortedDesigners = useMemo(() => {
  const sorted = [...filteredDesigners];

  if (sortOrder === "name") {
    sorted.sort((a, b) =>
      (a.name || "").localeCompare(b.name || "")
    );
  }

  if (sortOrder === "experience") {
  sorted.sort((a, b) => {
    const experienceA = parseFloat(a.experience) || 0;
    const experienceB = parseFloat(b.experience) || 0;

    return experienceB - experienceA;
  });
}

  return sorted;
}, [filteredDesigners, sortOrder]);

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

          
        </section>

        {/* Search and Filters */}
<section className="mb-10 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#101F35] to-[#0B1629] p-5 shadow-xl shadow-black/10 sm:p-7">

  <div className="mb-6 flex items-center gap-3">
    <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
      <SlidersHorizontal size={20} />
    </div>

    <div>
      <h3 className="font-bold text-white">
        Find your ideal designer
      </h3>
      <p className="mt-1 text-xs text-[#71839C]">
        Search by expertise, location or experience.
      </p>
    </div>
  </div>

  <div className="flex flex-col gap-4 lg:flex-row">

    <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#050B18] px-4 py-3 transition focus-within:border-cyan-400/50">
      <Search size={19} className="shrink-0 text-cyan-300" />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search designers, skills or specialisations..."
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#71839C]"
      />

      {search && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="text-[#71839C] transition hover:text-white"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>

    <select
      value={locationFilter}
      onChange={(e) => setLocationFilter(e.target.value)}
      className="rounded-xl border border-white/10 bg-[#050B18] px-4 py-3 text-sm text-[#A8B8CC] outline-none transition focus:border-cyan-400/50"
    >
      <option value="All Locations">All Locations</option>

      {[...new Set(designers.map((d) => d.location).filter(Boolean))].map(
        (location) => (
          <option key={location} value={location}>
            {location}
          </option>
        )
      )}
    </select>

    <select
      value={experienceFilter}
      onChange={(e) => setExperienceFilter(e.target.value)}
      className="rounded-xl border border-white/10 bg-[#050B18] px-4 py-3 text-sm text-[#A8B8CC] outline-none transition focus:border-cyan-400/50"
    >
      <option value="All Experience">All Experience</option>

      {[...new Set(designers.map((d) => d.experience).filter(Boolean))].map(
        (experience) => (
          <option key={experience} value={experience}>
            {experience}
          </option>
        )
      )}
    </select>

    <select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  className="rounded-xl border border-white/10 bg-[#050B18] px-4 py-3 text-sm text-[#A8B8CC] outline-none transition focus:border-cyan-400/50"
>
  <option value="newest">Newest First</option>
  <option value="name">Name: A–Z</option>
  <option value="experience">Most Experienced</option>
</select>

  </div>

  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">

    <div className="flex items-center gap-2 text-xs text-[#71839C]">
      <CheckCircle2 size={15} className="text-emerald-400" />
      Showing {filteredDesigners.length} matching profiles
    </div>

    {(search || locationFilter !== "All Locations" || experienceFilter !== "All Experience") && (
      <button
        type="button"
        onClick={() => {
          setSearch("");
          setLocationFilter("All Locations");
          setExperienceFilter("All Experience");
        }}
        className="flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
      >
        <X size={14} />
        Clear all filters
      </button>
    )}

  </div>

</section>

        {/* Designers */}
        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold tracking-widest text-cyan-300">
                DISCOVER TALENT
              </p>
              <h2 className="mt-2 text-2xl font-bold">
                Freelancer Profiles
              </h2>
            </div>

            <span className="text-sm text-[#71839C]">
              {filteredDesigners.length} profiles found
            </span>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-cyan-300">
              <Loader2 size={35} className="animate-spin" />
              <p className="mt-4 text-sm text-[#A8B8CC]">
                Loading freelancer profiles...
              </p>
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-8 text-center">
              <p className="text-sm text-red-300">{error}</p>
              <button
                onClick={fetchDesigners}
                className="mt-4 rounded-lg bg-cyan-500 px-5 py-2 text-sm font-semibold text-white hover:bg-cyan-600"
              >
                Try Again
              </button>
            </div>
          ) : filteredDesigners.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#101F35] px-6 py-16 text-center">
              <Search size={35} className="mx-auto text-[#71839C]" />
              <h3 className="mt-4 text-lg font-bold text-white">
                No freelancers found
              </h3>
              <p className="mt-2 text-sm text-[#A8B8CC]">
                Try changing your search or filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sortedDesigners.map((designer) => (
                <article
                  key={designer.id}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#14243B] via-[#101F35] to-[#0B1629] p-6 shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-xl hover:shadow-cyan-950/20"
                >
                  <div className="flex items-start justify-between">
                    <div className="relative">
  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-xl font-extrabold text-white">
  {designer.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()}
</div>
</div>

                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold text-emerald-300">
                      PUBLISHED
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {designer.name}
                  </h3>

                  <p className="mt-1 text-sm text-cyan-300">
                    {designer.title}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#A8B8CC]">
                    {designer.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {designer.location}
                      </span>
                    )}

                    {designer.experience && (
                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={14} />
                        {designer.experience}
                      </span>
                    )}
                  </div>

                  <div className="my-6 border-t border-white/[0.07]" />

                  <p className="mb-3 text-xs font-bold text-[#71839C]">
                    SPECIALISATIONS
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {(designer.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-[#0B1629] px-3 py-2 text-xs text-[#A8B8CC]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {designer.bio && (
                    <p className="mt-5 line-clamp-3 text-sm leading-6 text-[#A8B8CC]">
                      {designer.bio}
                    </p>
                  )}
                  
                  <div className="mt-5 flex flex-wrap gap-3">
                    {designer.contact_email && (
                      <a
                        href={`mailto:${designer.contact_email}`}
                        className="rounded-lg bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400/20"
                      >
                        Email
                      </a>
                    )}

                    {designer.contact_phone && (
                      <>
                        <a
                          href={`tel:${designer.contact_phone}`}
                          className="rounded-lg bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400/20"
                        >
                          Call
                        </a>

                        <a
                          href={`https://wa.me/${designer.contact_phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg bg-green-400/10 px-4 py-2 text-sm text-green-300 hover:bg-green-400/20"
                        >
                          WhatsApp
                        </a>
                      </>
                    )}
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                    <span className="text-xs text-[#71839C]">
                      Freelancer Profile
                    </span>

                    {designer.portfolio && (
                      <a
                        href={
                          designer.portfolio.startsWith("http")
                            ? designer.portfolio
                            : `https://${designer.portfolio}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                      >
                        Portfolio
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        

      </div>
    </main>
  );
}
