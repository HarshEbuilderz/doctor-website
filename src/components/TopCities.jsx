
import React from "react";
import { Building2, Stethoscope, ArrowRight } from "lucide-react";

const cities = [
  {
    name: "Mumbai",
    doctors: 2,
    bg: "bg-red-50",
    icon: "from-red-500 to-orange-600",
  },
  {
    name: "Bangalore",
    doctors: 1,
    bg: "bg-blue-50",
    icon: "from-blue-500 to-indigo-600",
  },
  {
    name: "Delhi",
    doctors: 1,
    bg: "bg-green-50",
    icon: "from-green-500 to-emerald-600",
  },
  {
    name: "Hyderabad",
    doctors: 1,
    bg: "bg-purple-50",
    icon: "from-purple-500 to-violet-600",
  },
  {
    name: "Pune",
    doctors: 1,
    bg: "bg-pink-50",
    icon: "from-pink-500 to-rose-600",
  },
];

const TopCities = ({ onCityClick }) => {
  return (
    <section className="w-full bg-white py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            Find Verified Doctors in Top Cities
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-7">
            Access quality healthcare across India's major metropolitan cities.
            Browse verified doctors and book appointments in your preferred location.
          </p>
        </div>

        {/* City Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {cities.map((city) => (
            <div
              key={city.name}
              onClick={() => onCityClick?.(city.name)}
              className={`${city.bg} rounded-2xl p-6 min-h-[248px]
                shadow-md hover:shadow-lg transition-all duration-300
                hover:-translate-y-1 cursor-pointer group`}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${city.icon}
                  flex items-center justify-center mb-5`}
              >
                <Building2 className="w-6 h-6 text-white" />
              </div>

              {/* City Name */}
              <h3 className="text-lg font-bold text-slate-900 mb-3">
                {city.name}
              </h3>

              {/* Doctor Count */}
              <div className="flex items-center gap-2 text-sm text-slate-800">
                <Stethoscope className="w-4 h-4 text-blue-600" />
                <span>
                  {city.doctors} verified Doctors
                </span>
              </div>

              {/* Arrow */}
              <div className="flex justify-end mt-3">
                <ArrowRight
                  className="w-5 h-5 text-slate-400 group-hover:text-blue-600
                    group-hover:translate-x-1 transition-all duration-300"
                />
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default TopCities;
