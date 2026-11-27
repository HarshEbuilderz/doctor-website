import { UserRoundCheck, Activity, Star, ShieldCheck } from "lucide-react";

const stats = [
  { icon: UserRoundCheck, value: "20", label: "Verified Doctors" },
  { icon: Activity, value: "15", label: "Specializations" },
  { icon: Star, value: "4.9+", label: "Google Rating" },
];

export default function WhyChooseClosestDoc() {
  return (
    <section id="why-closestdoc" className="px-4 sm:px-6 pb-16">
      <div className="max-w-6xl mx-auto rounded-3xl bg-[#1a1625] dark:bg-[#1a1625] border border-[#2c253d] text-white p-8 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Why Choose ClosestDoc?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              India's most trusted healthcare platform with verified
              professionals and top-tier security.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-5 text-center"
                >
                  <div className="w-10 h-10 mx-auto rounded-full bg-[#e85d3f]/20 text-[#ff8a70] flex items-center justify-center mb-3">
                    <Icon size={19} />
                  </div>
                  <h3 className="text-2xl font-extrabold text-white">
                    {item.value}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-300">
                    {item.label}
                  </p>
                </div>
              );
            })}

            <div className="rounded-2xl bg-[#e85d3f] p-5 text-center flex flex-col items-center justify-center">
              <div className="w-10 h-10 mx-auto rounded-full bg-white/20 text-white flex items-center justify-center mb-3">
                <ShieldCheck size={20} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wide text-white/90">
                Data Security
              </span>
              <p className="mt-1 text-xs font-bold text-white">
                ISO 27001 Certified
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
