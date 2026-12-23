
import { useState } from "react";
import {
  UserRound,
  MapPin,
  BriefcaseBusiness,
  Code2,
  Globe,
  Save,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function FreelancerMode() {
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("briefready_freelancer_profile")) || {
        name: "",
        title: "",
        location: "",
        experience: "",
        skills: "",
        portfolio: "",
        bio: "",
      };
    } catch {
      return {
        name: "",
        title: "",
        location: "",
        experience: "",
        skills: "",
        portfolio: "",
        bio: "",
      };
    }
  });

  const [saved, setSaved] = useState(false);

  const updateField = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    localStorage.setItem(
      "briefready_freelancer_profile",
      JSON.stringify(profile)
    );
    setSaved(true);
  };

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-cyan-400 placeholder:text-gray-500";

  return (
    <div className="min-h-screen bg-[#0B1120] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />
            Freelancer Workspace
          </div>

          <h1 className="mb-3 text-4xl font-bold md:text-5xl">
            Build your <span className="text-cyan-400">freelancer profile.</span>
          </h1>

          <p className="max-w-2xl text-gray-400">
            Showcase your expertise, highlight your experience, and help
            potential clients discover your creative work.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">

          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-white/10 bg-[#111827] p-6 md:p-8"
          >
            <h2 className="mb-6 text-xl font-semibold">Professional details</h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>
                <input
                  required
                  className={inputClass}
                  placeholder="Your name"
                  value={profile.name}
                  onChange={(e) => updateField("name", e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Professional title
                </label>
                <input
                  required
                  className={inputClass}
                  placeholder="e.g. UI/UX Designer"
                  value={profile.title}
                  onChange={(e) => updateField("title", e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Location
                </label>
                <input
                  className={inputClass}
                  placeholder="City, Country"
                  value={profile.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Experience
                </label>
                <select
                  className={inputClass}
                  value={profile.experience}
                  onChange={(e) => updateField("experience", e.target.value)}
                >
                  <option value="">Select experience</option>
                  <option>Less than 1 year</option>
                  <option>1–2 years</option>
                  <option>3–5 years</option>
                  <option>5+ years</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                Skills
              </label>
              <input
                className={inputClass}
                placeholder="React, Figma, UI Design, WordPress..."
                value={profile.skills}
                onChange={(e) => updateField("skills", e.target.value)}
              />
              <p className="mt-2 text-xs text-gray-500">
                Separate each skill with a comma.
              </p>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                Portfolio URL
              </label>
              <input
                type="url"
                className={inputClass}
                placeholder="https://yourportfolio.com"
                value={profile.portfolio}
                onChange={(e) => updateField("portfolio", e.target.value)}
              />
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                About you
              </label>
              <textarea
                required
                rows={5}
                className={inputClass}
                placeholder="Tell clients about your expertise, work style and what you can offer..."
                value={profile.bio}
                onChange={(e) => updateField("bio", e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-[#0B1120] transition hover:bg-cyan-300"
            >
              <Save size={18} />
              Save Freelancer Profile
            </button>

            {saved && (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-green-400">
                <CheckCircle2 size={17} />
                Profile saved successfully!
              </p>
            )}
          </form>

          <div className="space-y-5">
            <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 p-6">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                <UserRound size={28} />
              </div>

              <h2 className="mb-2 text-xl font-semibold">
                Your professional identity
              </h2>
              <p className="text-sm leading-6 text-gray-400">
                A complete profile helps clients understand your strengths
                and decide whether you're the right person for their project.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111827] p-6">
              <h3 className="mb-5 font-semibold">Profile preview</h3>

              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
                <UserRound size={30} />
              </div>

              <h3 className="text-xl font-semibold">
                {profile.name || "Your Name"}
              </h3>
              <p className="mt-1 text-sm text-cyan-300">
                {profile.title || "Your Professional Title"}
              </p>

              <div className="mt-5 space-y-3 text-sm text-gray-400">
                <p className="flex items-center gap-2">
                  <MapPin size={16} />
                  {profile.location || "Your location"}
                </p>
                <p className="flex items-center gap-2">
                  <BriefcaseBusiness size={16} />
                  {profile.experience || "Experience not added"}
                </p>
                <p className="flex items-center gap-2">
                  <Globe size={16} />
                  {profile.portfolio ? "Portfolio added" : "No portfolio yet"}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-3 text-sm font-semibold">Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {profile.skills
                    ? profile.skills.split(",").filter(Boolean).map((skill, i) => (
                        <span
                          key={i}
                          className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs text-cyan-300"
                        >
                          {skill.trim()}
                        </span>
                      ))
                    : <span className="text-sm text-gray-500">Your skills will appear here.</span>}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-2 text-sm font-semibold">About</h4>
                <p className="text-sm leading-6 text-gray-400">
                  {profile.bio || "Your introduction will appear here."}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111827] p-5">
              <div className="flex items-center gap-3">
                <Code2 className="text-cyan-300" size={22} />
                <div>
                  <h3 className="text-sm font-semibold">Your work matters.</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Let your skills speak for themselves.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
