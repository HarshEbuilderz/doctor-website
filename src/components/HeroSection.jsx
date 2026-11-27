import { useState } from "react";
import {
  Search,
  MapPin,
  Zap,
  ArrowRight,
  Stethoscope,
  Heart,
  Brain,
  Baby,
  Eye,
  Bone,
  Activity,
  ShieldCheck,
} from "lucide-react";

const locations = [
  "Pathankot",
  "Ludhiana",
  "Amritsar",
  "Jalandhar",
  "Chandigarh",
];

const specialties = [
  { name: "Cardiologist", icon: Heart, color: "text-rose-500", bg: "bg-rose-50 dark:bg-rose-950/50" },
  { name: "Neurologist", icon: Brain, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-950/50" },
  { name: "Pediatrician", icon: Baby, color: "text-pink-500", bg: "bg-pink-50 dark:bg-pink-950/50" },
  { name: "Ophthalmologist", icon: Eye, color: "text-sky-500", bg: "bg-sky-50 dark:bg-sky-950/50" },
  { name: "Orthopedic", icon: Bone, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-950/50" },
  { name: "General Physician", icon: Activity, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-950/50" },
];

const HeroSection = ({ onSearch, onSpecialtyClick }) => {
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("Pathankot");
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const suggestions = specialties.filter((item) =>
    item.name.toLowerCase().includes(specialty.toLowerCase())
  );

  const handleSearch = async (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await onSearch?.({ specialty, location });
    } finally {
      setLoading(false);
    }
  };

  const selectSpecialty = (name) => {
    setSpecialty(name);
    setFocused(false);
    onSpecialtyClick?.(name);
  };

  return (
    <section className="pt-8 pb-12 md:pt-10 md:pb-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Framed Sanctuary Stage */}
        <div className="relative rounded-[2.25rem] bg-[#fff3ea] dark:bg-[#1a1625] border border-orange-200/70 dark:border-[#2c253d] px-5 py-10 sm:px-10 sm:py-14 md:py-16 text-center">
          {/* Top Minimal Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#251f33] border border-orange-100 dark:border-[#342c47] text-xs font-semibold text-[#c8492e] dark:text-[#ff8a70]">
              <span className="w-2 h-2 rounded-full bg-[#e85d3f]" />
              Your Healthcare, Just One Search Away
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 dark:bg-[#251f33]/70 text-xs font-medium text-[#5b536b] dark:text-slate-300">
              <Zap size={13} className="text-amber-500 fill-amber-400" />
              Powered by eBuilderz Infotech
            </span>
          </div>

          {/* Clean Unique Headline */}
          <h1 className="mt-7 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1a1625] dark:text-white leading-[1.12]">
            Find Trusted Doctors{" "}
            <span className="inline-block bg-[#e85d3f] text-white px-4 py-0.5 rounded-2xl mt-2 sm:mt-0">
              Near You
            </span>
          </h1>

          <p className="mt-5 max-w-xl mx-auto text-base sm:text-lg text-[#5b536b] dark:text-slate-300 leading-relaxed">
            Discover verified healthcare professionals and book appointments
            with confidence. Quality healthcare is just one search away.
          </p>

          {/* Elevated Search Capsule */}
          <form
            onSubmit={handleSearch}
            className={`relative z-20 mt-8 max-w-3xl mx-auto bg-white dark:bg-[#110e1a] p-2 rounded-3xl sm:rounded-full border shadow-lg transition-all ${
              focused
                ? "border-[#e85d3f] ring-4 ring-[#e85d3f]/15"
                : "border-orange-200/80 dark:border-[#2c253d]"
            }`}
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <div className="relative flex-1 flex items-center px-4">
                <Search size={19} className="text-[#e85d3f] shrink-0" />
                <input
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setTimeout(() => setFocused(false), 150)}
                  placeholder="Search doctors or specialties..."
                  className="w-full min-w-0 px-3 py-3 bg-transparent outline-none text-sm sm:text-base text-[#1a1625] dark:text-white placeholder:text-slate-400"
                />

                {focused && specialty && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-3 p-2 bg-white dark:bg-[#1a1625] rounded-2xl shadow-xl border border-orange-100 dark:border-[#2c253d] text-left">
                    {suggestions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          type="button"
                          key={item.name}
                          onMouseDown={() => selectSpecialty(item.name)}
                          className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#fffaf5] dark:hover:bg-[#251f33] text-sm font-medium text-[#1a1625] dark:text-slate-200 cursor-pointer"
                        >
                          <Icon size={17} className={item.color} />
                          {item.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 px-4 py-1 sm:py-0 border-t sm:border-t-0 sm:border-l border-orange-100 dark:border-[#2c253d]">
                <MapPin size={17} className="text-[#e85d3f] shrink-0" />
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  aria-label="Select location"
                  className="py-2.5 bg-transparent outline-none text-sm font-semibold text-[#1a1625] dark:text-slate-200 cursor-pointer"
                >
                  {locations.map((city) => (
                    <option
                      key={city}
                      value={city}
                      className="text-slate-900 bg-white"
                    >
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl sm:rounded-full bg-[#1a1625] hover:bg-[#e85d3f] dark:bg-[#e85d3f] dark:hover:bg-[#d14c30] text-white text-sm font-semibold transition-colors cursor-pointer disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Searching
                  </>
                ) : (
                  <>
                    Search
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Compact Trust & Location Line */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs sm:text-sm text-[#5b536b] dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} className="text-[#e85d3f]" />
              Showing doctors in{" "}
              <strong className="text-[#1a1625] dark:text-white">
                {location}
              </strong>
            </span>

            <span className="hidden sm:inline text-orange-300 dark:text-[#342c47]">
              •
            </span>

            {[
              [Stethoscope, "Expert Doctors"],
              [ShieldCheck, "Verified Professionals"],
              [Zap, "Quick Search"],
            ].map(([Icon, label]) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 font-medium"
              >
                <Icon size={15} className="text-[#e85d3f]" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Unique Quick-Specialty Capsule Ribbon */}
        <div className="mt-8 text-center">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#1a1625] dark:text-white">
            Top Medical Specialties
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#5b536b] dark:text-slate-400">
            Find experienced doctors across different medical specialties.
            Select a specialty to explore healthcare professionals near you.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {specialties.map(({ name, icon: Icon, color, bg }) => (
              <button
                key={name}
                type="button"
                onClick={() => selectSpecialty(name)}
                className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] hover:border-[#e85d3f] hover:shadow-sm transition-all cursor-pointer"
              >
                <span
                  className={`w-8 h-8 rounded-full ${bg} flex items-center justify-center group-hover:scale-105 transition-transform`}
                >
                  <Icon size={16} className={color} />
                </span>
                <span className="text-sm font-semibold text-[#1a1625] dark:text-slate-100">
                  {name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
