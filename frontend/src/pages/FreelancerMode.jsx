import { useState, useEffect } from "react";
import {
  UserRound,
  MapPin,
  BriefcaseBusiness,
  Code2,
  Globe,
  Save,
  Sparkles,
  CheckCircle2,
  Trash2,
  Loader2,
} from "lucide-react";

import { supabase, ensureAnonymousUser } from "../lib/supabase";

const emptyProfile = {
  name: "",
  title: "",
  location: "",
  experience: "",
  skills: "",
  portfolio: "",
  bio: "",
  contact_email: "",
  contact_phone: "",
  contact_preference: "Email",
};

export default function FreelancerMode() {
  const [profile, setProfile] = useState(emptyProfile);
  const [userId, setUserId] = useState(null);
  const [profileId, setProfileId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Authenticate and load existing profile
  useEffect(() => {
    let active = true;

    async function loadProfile() {
      try {
        setLoading(true);
        setError("");

        const user = await ensureAnonymousUser();

        if (!active) return;

        setUserId(user.id);

        const { data, error } = await supabase
          .from("freelancer_profiles")
          .select("*")
          .eq("owner_id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (data && active) {
          setProfileId(data.id);
          setIsPublished(data.is_published);

          setProfile({
            name: data.name || "",
            title: data.title || "",
            location: data.location || "",
            experience: data.experience || "",
            skills: Array.isArray(data.skills)
              ? data.skills.join(", ")
              : "",
            portfolio: data.portfolio || "",
            bio: data.bio || "",
            contact_email: data.contact_email || "",
            contact_phone: data.contact_phone || "",
            contact_preference: data.contact_preference || "Email",
          });
        }
      } catch (err) {
        console.error("Profile loading error:", err);
        if (active) {
          setError(err.message || "Unable to load your profile.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const updateField = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
    setError("");
  };

  // Save and publish profile
  const handleSave = async (e) => {
    e.preventDefault();

    if (!userId) {
      setError("Your account is not ready. Please refresh the page.");
      return;
    }

    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const profileData = {
        owner_id: userId,
        name: profile.name.trim(),
        title: profile.title.trim(),
        location: profile.location.trim(),
        experience: profile.experience,
        skills: profile.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
        portfolio: profile.portfolio.trim(),
        bio: profile.bio.trim(),
        contact_email: profile.contact_email.trim(),
        contact_phone: profile.contact_phone.trim(),
        contact_preference: profile.contact_preference,
        is_published: true,
        updated_at: new Date().toISOString(),
      };

      const { data, error } = await supabase
        .from("freelancer_profiles")
        .upsert(profileData, {
          onConflict: "owner_id",
        })
        .select()
        .single();

      if (error) throw error;

      setProfileId(data.id);
      setIsPublished(true);
      setSaved(true);

    } catch (err) {
      console.error("Profile saving error:", err);
      setError(err.message || "Unable to publish your profile.");
    } finally {
      setSaving(false);
    }
  };

  // Delete profile
const handleDelete = async () => {
  try {
    setSaving(true);
    setError("");

    const { error } = await supabase
      .from("freelancer_profiles")
      .delete()
      .eq("owner_id", userId);

    if (error) throw error;

    setProfile(emptyProfile);
    setProfileId(null);
    setIsPublished(false);
    setSaved(false);
    setShowDeleteConfirm(false);

  } catch (err) {
    console.error("Profile deletion error:", err);
    setError(err.message || "Unable to delete your profile.");
  } finally {
    setSaving(false);
  }
};

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-cyan-400 placeholder:text-gray-500";

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-[#0B1120] text-cyan-400">
        <Loader2 className="mr-3 animate-spin" />
        Loading your freelancer profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
            <Sparkles size={16} />
            Freelancer Workspace
          </div>

          <h1 className="mb-3 text-4xl font-bold md:text-5xl">
            Build your{" "}
            <span className="text-cyan-400">freelancer profile.</span>
          </h1>

          <p className="max-w-2xl text-gray-400">
            Showcase your expertise, highlight your experience, and help
            potential clients discover your creative work.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">

          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-white/10 bg-[#111827] p-6 md:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">
                Professional details
              </h2>

              {isPublished && (
                <span className="rounded-full bg-green-400/10 px-3 py-1 text-xs text-green-400">
                  ● Published
                </span>
              )}
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>
                <input
                  required
                  maxLength={100}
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
                  maxLength={120}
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
                  maxLength={100}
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
                maxLength={500}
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
                maxLength={500}
                className={inputClass}
                placeholder="https://yourportfolio.com"
                value={profile.portfolio}
                onChange={(e) => updateField("portfolio", e.target.value)}
              />
            </div>
              
              <div className="mt-5">
                <label className="mb-2 block text-sm text-gray-300">
                  Contact Email
                </label>
                <input
                  type="email"
                  maxLength={254}
                  className={inputClass}
                  placeholder="you@example.com"
                  value={profile.contact_email}
                  onChange={(e) => updateField("contact_email", e.target.value)}
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm text-gray-300">
                  Phone / WhatsApp Number
                </label>
                <input
                  type="tel"
                  maxLength={30}
                  className={inputClass}
                  placeholder="+91 98765 43210"
                  value={profile.contact_phone}
                  onChange={(e) => updateField("contact_phone", e.target.value)}
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm text-gray-300">
                  Preferred Contact Method
                </label>
                <select
                  className={inputClass}
                  value={profile.contact_preference}
                  onChange={(e) => updateField("contact_preference", e.target.value)}
                >
                  <option>Email</option>
                  <option>Phone</option>
                  <option>WhatsApp</option>
                </select>
              </div>

              <p className="mt-3 text-xs text-amber-300">
                These contact details will be visible to anyone viewing your published profile.
              </p>

            <div className="mt-5">
              <label className="mb-2 block text-sm text-gray-300">
                About you
              </label>
              <textarea
                required
                maxLength={2000}
                rows={5}
                className={inputClass}
                placeholder="Tell clients about your expertise, work style and what you can offer..."
                value={profile.bio}
                onChange={(e) => updateField("bio", e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={saving || !userId}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-6 py-3.5 font-semibold text-[#0B1120] transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}

              {saving
                ? "Saving..."
                : isPublished
                  ? "Update Published Profile"
                  : "Save & Publish Profile"}
            </button>

            {saved && (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-green-400">
                <CheckCircle2 size={17} />
                Profile published successfully!
              </p>
            )}

            {profileId && (
              <button
                type="button"
                disabled={saving}
                onClick={() => setShowDeleteConfirm(true)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-red-500/30 px-6 py-3 text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
              >
                <Trash2 size={17} />
                Delete My Profile
              </button>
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
              
              <div className="mt-5 space-y-3 text-sm text-gray-400">
                {profile.contact_email && (
                  <p>
                    Email:{" "}
                    <a
                      href={`mailto:${profile.contact_email}`}
                      className="text-cyan-300 hover:underline"
                    >
                      {profile.contact_email}
                    </a>
                  </p>
                )}

                {profile.contact_phone && (
                  <p>
                    Phone:{" "}
                    <a
                      href={`tel:${profile.contact_phone}`}
                      className="text-cyan-300 hover:underline"
                    >
                      {profile.contact_phone}
                    </a>
                  </p>
                )}

                <p>Preferred contact: {profile.contact_preference}</p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h4 className="mb-3 text-sm font-semibold">Skills</h4>

                <div className="flex flex-wrap gap-2">
                  {profile.skills
                    ? profile.skills
                        .split(",")
                        .filter((skill) => skill.trim())
                        .map((skill, i) => (
                          <span
                            key={i}
                            className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-xs text-cyan-300"
                          >
                            {skill.trim()}
                          </span>
                        ))
                    : (
                      <span className="text-sm text-gray-500">
                        Your skills will appear here.
                      </span>
                    )}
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
                  <h3 className="text-sm font-semibold">
                    Your work matters.
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    Let your skills speak for themselves.
                  </p>
                </div>
              </div>
            </div>

                    </div>
        </div>
      </div>

      {/* Custom Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-red-500/20 bg-[#111827] p-7 shadow-2xl">

            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 text-red-400">
              <Trash2 size={28} />
            </div>

            <h2 className="text-xl font-semibold text-white">
              Delete Your Profile?
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              Are you sure you want to delete your freelancer profile?
              This action cannot be undone, and your published profile
              will be permanently removed.
            </p>

            <div className="mt-7 flex gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={saving}
                onClick={handleDelete}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Trash2 size={17} />
                )}
                {saving ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}