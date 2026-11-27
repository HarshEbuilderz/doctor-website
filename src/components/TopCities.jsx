import {
  Stethoscope,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  HeartPulse,
} from "lucide-react";

const cities = [
  { name: "Mumbai", doctors: 2, region: "Maharashtra" },
  { name: "Bangalore", doctors: 1, region: "Karnataka" },
  { name: "Delhi", doctors: 1, region: "New Delhi" },
  { name: "Hyderabad", doctors: 1, region: "Telangana" },
  { name: "Pune", doctors: 1, region: "Maharashtra" },
];

const TopCities = ({ onCityClick }) => {
  const totalDoctors = cities.reduce((total, city) => total + city.doctors, 0);

  return (
    <section
      id="top-cities"
      className="py-12 md:py-16 px-4 sm:px-6 bg-[#fff3ea] dark:bg-[#161221] border-y border-orange-100 dark:border-[#2c253d]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Network Intro + Coral Mumbai Spotlight */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#e85d3f]">
              Our Healthcare Network
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#1a1625] dark:text-white leading-tight">
              Healthcare Without Borders.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5b536b] dark:text-slate-300 leading-relaxed">
              Find verified doctors in India's leading cities. Explore our
              healthcare network and connect with trusted medical professionals
              wherever you need care.
            </p>
          </div>

          {/* Clean Coral Spotlight Card */}
          <div className="rounded-3xl bg-[#e85d3f] text-white p-7 shadow-md">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90">
              <MapPin size={14} />
              Featured Healthcare City
            </span>
            <h3 className="mt-3 text-3xl sm:text-4xl font-extrabold">Mumbai</h3>
            <p className="mt-1 text-sm text-white/85">
              Maharashtra, India · 2 listed doctors
            </p>

            <button
              type="button"
              onClick={() => onCityClick?.("Mumbai")}
              className="mt-6 inline-flex items-center gap-2 bg-white text-[#1a1625] hover:bg-orange-50 px-5 py-2.5 rounded-full text-sm font-bold transition-colors cursor-pointer"
            >
              Explore Mumbai
              <ArrowUpRight size={16} />
            </button>
          </div>

          {/* Simple Inline Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] p-4 text-center">
              <p className="text-xl font-extrabold text-[#1a1625] dark:text-white">
                {cities.length.toString().padStart(2, "0")}
              </p>
              <p className="text-[11px] text-[#6b6378] dark:text-slate-400">
                Cities
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] p-4 text-center">
              <p className="text-xl font-extrabold text-[#1a1625] dark:text-white">
                {totalDoctors.toString().padStart(2, "0")}
              </p>
              <p className="text-[11px] text-[#6b6378] dark:text-slate-400">
                Listed Doctors
              </p>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] p-4 text-center flex flex-col items-center justify-center">
              <ShieldCheck size={18} className="text-[#e85d3f]" />
              <p className="text-[11px] font-semibold text-[#1a1625] dark:text-white mt-1">
                Verified
              </p>
            </div>
          </div>
        </div>

        {/* Right: Clean Searchable City Stack */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1a1625] rounded-3xl border border-orange-100 dark:border-[#2c253d] p-6 sm:p-8">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#e85d3f]">
              Explore Locations
            </span>
            <h3 className="text-2xl font-extrabold text-[#1a1625] dark:text-white mt-0.5">
              Popular Cities
            </h3>
          </div>

          <div className="space-y-2.5">
            {cities.map((city) => (
              <button
                key={city.name}
                type="button"
                onClick={() => onCityClick?.(city.name)}
                className="group w-full text-left p-4 rounded-2xl bg-[#fffaf5] dark:bg-[#231d31] border border-orange-100/80 dark:border-[#312945] hover:border-[#e85d3f] transition-all flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-[#1a1625] dark:text-white group-hover:text-[#e85d3f] transition-colors">
                    {city.name}
                  </h4>
                  <p className="text-xs text-[#6b6378] dark:text-slate-400">
                    {city.region}, India
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a1625] dark:text-slate-200 bg-white dark:bg-[#1a1625] px-3 py-1.5 rounded-full border border-orange-100 dark:border-[#2c253d]">
                    <Stethoscope size={13} className="text-[#e85d3f]" />
                    {city.doctors} {city.doctors === 1 ? "Doctor" : "Doctors"}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] flex items-center justify-center text-[#1a1625] dark:text-white group-hover:bg-[#e85d3f] group-hover:text-white group-hover:border-[#e85d3f] transition-colors">
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-orange-100 dark:border-[#2c253d] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6b6378] dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <HeartPulse size={15} className="text-[#e85d3f]" />
              <strong className="text-[#1a1625] dark:text-white">
                Your Health Comes First
              </strong>{" "}
              · Find trusted medical professionals.
            </span>
            <span>Better Healthcare · Better Tomorrow</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TopCities;
