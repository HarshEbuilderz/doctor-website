
import {
  Stethoscope,
  ArrowRight,
} from "lucide-react";

const specialties = [
  // Existing Specialties
  {
    name: "Anesthesiologist",
    color: "bg-gradient-to-r from-pink-500 to-pink-600",
    bg: "bg-rose-50",
  },
  {
    name: "Cardiologist",
    color: "bg-gradient-to-r from-orange-500 to-amber-600",
    bg: "bg-orange-50",
  },
  {
    name: "Dermatologist",
    color: "bg-gradient-to-r from-purple-500 to-violet-600",
    bg: "bg-purple-50",
  },
  {
    name: "ENT Specialist",
    color: "bg-gradient-to-r from-green-500 to-emerald-600",
    bg: "bg-green-50",
  },
  {
    name: "Endocrinologist",
    color: "bg-gradient-to-r from-pink-500 to-rose-600",
    bg: "bg-pink-50",
  },
  {
    name: "Gastroenterologist",
    color: "bg-gradient-to-r from-blue-500 to-sky-600",
    bg: "bg-blue-50",
  },
  {
    name: "General Physician",
    color: "bg-gradient-to-r from-emerald-500 to-green-600",
    bg: "bg-teal-50",
  },
  {
    name: "Gynecologist",
    color: "bg-gradient-to-r from-slate-500 to-slate-600",
    bg: "bg-gray-50",
  },

  // Newly Added Specialties
  {
    name: "Nephrologist",
    color: "bg-gradient-to-r from-pink-500 to-rose-600",
    bg: "bg-rose-50",
  },
  {
    name: "Neurologist",
    color: "bg-gradient-to-r from-orange-500 to-amber-600",
    bg: "bg-orange-50",
  },
  {
    name: "Oncologist",
    color: "bg-gradient-to-r from-purple-500 to-violet-600",
    bg: "bg-purple-50",
  },
  {
    name: "Ophthalmologist",
    color: "bg-gradient-to-r from-green-500 to-emerald-600",
    bg: "bg-green-50",
  },
  {
    name: "Orthopedist",
    color: "bg-gradient-to-r from-pink-500 to-rose-600",
    bg: "bg-pink-50",
  },
  {
    name: "Pathologist",
    color: "bg-gradient-to-r from-blue-500 to-sky-600",
    bg: "bg-blue-50",
  },
  {
    name: "Pediatrician",
    color: "bg-gradient-to-r from-emerald-500 to-green-600",
    bg: "bg-teal-50",
  },
  {
    name: "Psychiatrist",
    color: "bg-gradient-to-r from-slate-500 to-slate-600",
    bg: "bg-gray-50",
  },
  {
    name: "Pulmonologist",
    color: "bg-gradient-to-r from-pink-500 to-rose-600",
    bg: "bg-rose-50",
  },
  {
    name: "Radiologist",
    color: "bg-gradient-to-r from-orange-500 to-amber-600",
    bg: "bg-orange-50",
  },
  {
    name: "Rheumatologist",
    color: "bg-gradient-to-r from-purple-500 to-violet-600",
    bg: "bg-purple-50",
  },
  {
    name: "Urologist",
    color: "bg-gradient-to-r from-green-500 to-emerald-600",
    bg: "bg-green-50",
  },
];

const MedicalSpecialties = () => {
  const handleFindDoctors = (specialty) => {
    console.log("Selected specialty:", specialty);

    // Navigate to doctors page if needed:
    // window.location.href = `/doctors?specialty=${encodeURIComponent(specialty)}`;
  };

  return (
    <section className="bg-gray-50 py-16 px-5">

      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-12">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Top Medical Specialties
          </h2>

          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Find expert doctors across various medical specialties.
            Click on any specialty to discover qualified healthcare
            professionals near you.
          </p>

        </div>

        {/* Specialty Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {specialties.map((specialty, index) => (

            <div
              key={specialty.name}
              className={`
                ${specialty.bg}
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                hover:-translate-y-1
                min-h-[268px]
                flex
                flex-col
                items-center
                justify-center
                text-center
                p-6
              `}
            >

              {/* Icon */}
              <div
                className={`
                  ${specialty.color}
                  w-16
                  h-16
                  rounded-full
                  flex
                  items-center
                  justify-center
                  mb-5
                `}
              >
                <Stethoscope
                  size={30}
                  className="text-white"
                  strokeWidth={2}
                />
              </div>

              {/* Specialty Name */}
              <h3 className="text-lg font-semibold text-gray-900">
                {specialty.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mt-3">
                {specialty.name}
              </p>

              {/* Find Doctors Button */}
              <button
                onClick={() => handleFindDoctors(specialty.name)}
                className="
                  flex
                  items-center
                  gap-2
                  mt-5
                  text-blue-600
                  font-medium
                  text-sm
                  hover:text-blue-800
                  transition
                  cursor-pointer
                "
              >
                Find Doctors
                <ArrowRight size={16} />
              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default MedicalSpecialties;
