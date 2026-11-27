
import { useState, useEffect, useRef } from "react";


import {
  Users,
  Hospital,
  ChevronDown,
  Compass,
  DollarSign,
  BookOpen,
  MessageCircle,
  Globe,
  Stethoscope,
  Heart,
  Eye,
  Brain,
  Bone,
  Baby,
  Building2,
  UserRound,
  Activity,
  ShieldCheck,
  Microscope,
} from "lucide-react";


// Doctor Specialties
const doctorSpecialties = [
  { name: "General Physician", icon: Stethoscope },
  { name: "Cardiologist", icon: Heart },
  { name: "Dermatologist", icon: Eye },
  { name: "Neurologist", icon: Brain },
  { name: "Gynecologist", icon: Users },
  { name: "Pediatrician", icon: Baby },
  { name: "Orthopedist", icon: Bone },
  { name: "Ophthalmologist", icon: Eye },
  { name: "Dentist", icon: UserRound },
  { name: "Psychiatrist", icon: Brain },
  { name: "Oncologist", icon: Activity },
  { name: "Urologist", icon: Stethoscope },
  { name: "ENT Specialist", icon: Stethoscope },
  { name: "Endocrinologist", icon: Activity },
  { name: "Nephrologist", icon: Heart },
];

// Hospital Specialties
const hospitalSpecialties = [
  { name: "Anesthesiologist", icon: Stethoscope },
  { name: "Cardiologist", icon: Heart },
  { name: "Dermatologist", icon: Eye },
  { name: "ENT Specialist", icon: Stethoscope },
  { name: "Endocrinologist", icon: Activity },
  { name: "Gastroenterologist", icon: Stethoscope },
  { name: "General Physician", icon: Stethoscope },
  { name: "Gynecologist", icon: Users },
  { name: "Nephrologist", icon: Heart },
  { name: "Neurologist", icon: Brain },
  { name: "Oncologist", icon: Activity },
  { name: "Ophthalmologist", icon: Eye },
  { name: "Orthopedist", icon: Bone },
  { name: "Pathologist", icon: Microscope },
  { name: "Pediatrician", icon: Baby },
];

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState(null);

  const menuRef = useRef(null);
  const doctorButtonRef = useRef(null);
  const hospitalButtonRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target) &&
        !doctorButtonRef.current?.contains(event.target) &&
        !hospitalButtonRef.current?.contains(event.target)
      ) {
        setActiveMenu(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Toggle menus
  const toggleMenu = (menu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  // Specialty selection
  const handleSpecialtyClick = (specialty, type) => {
    console.log(`Selected ${type}:`, specialty);
    setActiveMenu(null);
  };

  

  // Dynamic menu content
  const isDoctor = activeMenu === "doctors";

  const currentSpecialties = isDoctor
    ? doctorSpecialties
    : hospitalSpecialties;

  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 relative z-50">

      {/* Navbar */}
      <div className="max-w-[1500px] h-full mx-auto px-6 flex items-center justify-between">

       {/* Logo */}
<div className="flex items-center gap-3 shrink-0">
  <div className="w-8 h-8 rounded-xl overflow-hidden flex items-center justify-center">
    <img
      src="/favicon.jfif"
      alt="ClosestDoc Logo"
      className="w-full h-full object-contain"
    />
  </div>

  <h1 className="text-xl font-bold text-gray-900">
    ClosestDoc
  </h1>
</div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-8">

          {/* Find Doctors */}
          <button
            ref={doctorButtonRef}
            type="button"
            onClick={() => toggleMenu("doctors")}
            aria-expanded={activeMenu === "doctors"}
            aria-haspopup="true"
            className={`h-16 px-3 flex items-center gap-2 text-sm font-medium transition ${
              activeMenu === "doctors"
                ? "bg-gray-100 text-blue-600"
                : "text-gray-700 hover:text-blue-600"
            }`}
          >
            <Users size={17} />

            Find Doctors

            <ChevronDown
              size={15}
              className={`transition-transform duration-200 ${
                activeMenu === "doctors" ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Find Hospitals */}
          <button
            ref={hospitalButtonRef}
            type="button"
            onClick={() => toggleMenu("hospitals")}
            aria-expanded={activeMenu === "hospitals"}
            aria-haspopup="true"
            className={`h-16 px-3 flex items-center gap-2 text-sm font-medium transition ${
              activeMenu === "hospitals"
                ? "bg-gray-100 text-blue-600"
                : "text-gray-700 hover:text-blue-600"
            }`}
          >
            <Hospital size={17} />

            Find Hospitals

            <ChevronDown
              size={15}
              className={`transition-transform duration-200 ${
                activeMenu === "hospitals" ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Symptom Checker */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            <Compass size={17} />
            Symptom Checker
          </a>

          {/* Cost */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            <DollarSign size={17} />
            Cost
          </a>

          {/* Health Blog */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            <BookOpen size={17} />
            Health Blog
          </a>

          {/* Q&A */}
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition"
          >
            <MessageCircle size={17} />
            Q&A
          </a>

        </div>

        {/* Right Side */}
        <div className="flex items-center gap-5 shrink-0">

          <button
            type="button"
            className="text-gray-800 hover:text-blue-600 transition"
          >
            <Globe size={18} />
          </button>

          <button
            type="button"
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition"
          >
            Sign In
          </button>

        </div>
      </div>

      {/* MEGA DROPDOWN */}
      {activeMenu && (
        <div
          ref={menuRef}
          className="absolute top-full left-1/2 -translate-x-1/2 w-[95%] max-w-[1320px] bg-white shadow-2xl border border-gray-200 rounded-b-xl overflow-hidden"
        >

          {/* Blue Gradient Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-5 flex justify-between items-center">

            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">

                {isDoctor ? (
                  <Users size={21} />
                ) : (
                  <Hospital size={21} />
                )}

                {isDoctor
                  ? "Find Specialized Doctors"
                  : "Find Specialized Hospitals"}

              </h2>

              <p className="text-blue-100 text-sm mt-1">
                {isDoctor
                  ? "Discover experienced doctors and medical specialists near you"
                  : "Discover specialized hospitals and medical centers near you"}
              </p>
            </div>

            <span className="text-white text-xs font-semibold border border-white/30 bg-white/10 rounded-lg px-4 py-2">
              20+ Specialties
            </span>

          </div>

          {/* Menu Content */}
          <div className="grid grid-cols-5 gap-4 p-6">

            {/* Specialties Grid */}
            <div className="col-span-4 grid grid-cols-4 gap-3">

              {currentSpecialties.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() =>
                      handleSpecialtyClick(
                        item.name,
                        activeMenu
                      )
                    }
                    className="min-h-[135px] border border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-blue-500 hover:shadow-md hover:bg-blue-50 transition group"
                  >

                    <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-sm font-semibold text-gray-800 text-center">
                      {item.name}
                    </h3>

                    <p className="text-xs text-gray-500">
                      {item.name}
                    </p>

                  </button>
                );
              })}

            </div>

            {/* Right Sidebar */}
            <div className="flex flex-col gap-3">

              {/* All Doctors / All Hospitals */}
              <button
                type="button"
                onClick={() => {
                  console.log(
                    isDoctor ? "All Doctors" : "All Hospitals"
                  );
                  setActiveMenu(null);
                }}
                className="flex-1 min-h-[300px] rounded-xl bg-gradient-to-b from-blue-600 to-indigo-700 text-white flex flex-col items-center justify-center gap-4 hover:shadow-lg transition"
              >

                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
                  {isDoctor ? (
                    <Users size={34} />
                  ) : (
                    <Building2 size={34} />
                  )}
                </div>

                <h2 className="text-lg font-bold">
                  {isDoctor ? "All Doctors" : "All Hospitals"}
                </h2>

                <p className="text-sm text-blue-100 text-center px-4">
                  Browse complete directory
                </p>

                <span className="text-sm font-semibold">
                  View All →
                </span>

              </button>

              {/* Verified Section */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-5 text-center">

                <h2 className="text-3xl font-extrabold text-green-600">
                  10,000+
                </h2>

                <p className="text-xs font-semibold text-green-700 mt-1">
                  {isDoctor
                    ? "VERIFIED DOCTORS"
                    : "VERIFIED HOSPITALS"}
                </p>

              </div>

            </div>

          </div>
        </div>
      )}

    </nav>
  );
};

export default Navbar;
