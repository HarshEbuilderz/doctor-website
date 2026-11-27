import { Stethoscope, ArrowRight } from "lucide-react";

const specialties = [
  "Anesthesiologist",
  "Cardiologist",
  "Dermatologist",
  "ENT Specialist",
  "Endocrinologist",
  "Gastroenterologist",
  "General Physician",
  "Gynecologist",
  "Nephrologist",
  "Neurologist",
  "Oncologist",
  "Ophthalmologist",
  "Orthopedist",
  "Pathologist",
  "Pediatrician",
  "Psychiatrist",
  "Pulmonologist",
  "Radiologist",
  "Rheumatologist",
  "Urologist",
];

const MedicalSpecialties = ({ onSpecialtyClick }) => {
  return (
    <section id="specialties" className="py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Clean Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#fff1eb] dark:bg-[#251f33] text-[#e85d3f] text-xs font-semibold">
              Explore Healthcare Specialists
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1a1625] dark:text-white">
              Top Medical Specialties
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#5b536b] dark:text-slate-400">
              Find the right healthcare specialist for your needs. Explore our
              medical specialties and connect with qualified healthcare
              professionals.
            </p>
          </div>

          <p className="text-xs text-[#6b6378] dark:text-slate-400 shrink-0">
            Showing{" "}
            <strong className="text-[#e85d3f]">{specialties.length}</strong>{" "}
            of {specialties.length} specialties
          </p>
        </div>

        {/* Clean 3-Column Horizontal Pill Rows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {specialties.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => onSpecialtyClick?.(name)}
              className="group flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-[#1a1625] border border-orange-100 dark:border-[#2c253d] hover:border-[#e85d3f] hover:shadow-md transition-all text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-full bg-[#fff1eb] dark:bg-[#251f33] text-[#e85d3f] flex items-center justify-center shrink-0 group-hover:bg-[#e85d3f] group-hover:text-white transition-colors">
                  <Stethoscope size={19} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#1a1625] dark:text-white truncate">
                    {name}
                  </h3>
                  <p className="text-xs text-[#6b6378] dark:text-slate-400 truncate">
                    Find qualified {name.toLowerCase()} doctors.
                  </p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="w-8 h-8 rounded-full bg-[#fffaf5] dark:bg-[#251f33] text-[#e85d3f] flex items-center justify-center shrink-0 group-hover:bg-[#e85d3f] group-hover:text-white transition-colors"
              >
                <ArrowRight size={15} />
              </span>
            </button>
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6b6378] dark:text-slate-400 text-center">
          Can't find your specialty? Contact our healthcare support team.
        </p>
      </div>
    </section>
  );
};

export default MedicalSpecialties;
