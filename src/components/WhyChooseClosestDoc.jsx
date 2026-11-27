
import {
  UserRoundCheck,
  Activity,
  Star,
  ShieldCheck,
} from "lucide-react";

const stats = [
  {
    icon: UserRoundCheck,
    value: "20",
    label: "Verified Doctors",
    bg: "bg-blue-50",
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
  },
  {
    icon: Activity,
    value: "15",
    label: "Specializations",
    bg: "bg-purple-50",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    icon: Star,
    value: "4.9+",
    label: "Google Rating",
    bg: "bg-yellow-50",
    iconBg: "bg-gradient-to-br from-amber-400 to-orange-500",
  },
];

export default function WhyChooseClosestDoc() {
  return (
    <section className="w-full bg-gradient-to-b from-slate-50 to-blue-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-slate-950 md:text-3xl">
            Why Choose ClosestDoc?
          </h2>

          <p className="mt-4 text-base text-slate-600 md:text-lg">
            India's most trusted healthcare platform with verified
            professionals and top-tier security.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className={`${item.bg} flex min-h-[232px] flex-col
                items-center justify-center rounded-2xl p-8
                shadow-md transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl`}
              >
                <div
                  className={`${item.iconBg} mb-5 flex h-14 w-14
                  items-center justify-center rounded-2xl`}
                >
                  <Icon className="h-7 w-7 text-white" strokeWidth={2} />
                </div>

                <h3 className="text-3xl font-bold text-slate-950">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm font-medium text-slate-800">
                  {item.label}
                </p>
              </div>
            );
          })}

          {/* Security Card */}
          <div className="flex min-h-[242px] flex-col items-center
            justify-center rounded-2xl bg-white/80 p-8 shadow-lg
            transition-all duration-300 hover:-translate-y-1
            hover:shadow-xl">

            <div className="mb-4 flex h-16 w-16 items-center
              justify-center rounded-2xl bg-gradient-to-br
              from-indigo-500 to-blue-700 shadow-sm">

              <ShieldCheck className="h-8 w-8 text-white" />
            </div>

            <span className="rounded-full border border-indigo-300
              px-3 py-1 text-xs font-medium text-indigo-600">
              Data Security
            </span>

            <p className="mt-3 text-sm font-semibold text-slate-600">
              ISO 27001 Certified
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
