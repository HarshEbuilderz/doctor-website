import { useState, useEffect, useRef } from "react";
import {
  Users,
  Hospital,
  ChevronDown,
  Compass,
  DollarSign,
  BookOpen,
  MessageCircle,

  Stethoscope,
  Heart,
  Eye,
  Brain,
  Bone,
  Baby,
  Building2,
  UserRound,
  Activity,
  Microscope,
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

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

const navLinks = [
  { label: "Symptom Checker", href: "#specialties", icon: Compass },
  { label: "Cost", href: "#why-closestdoc", icon: DollarSign },
  { label: "Health Blog", href: "#health-blogs", icon: BookOpen },
  { label: "Q&A", href: "#top-cities", icon: MessageCircle },
];

const Navbar = ({ onSelectSpecialty }) => {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  const menuRef = useRef(null);
  const doctorButtonRef = useRef(null);
  const hospitalButtonRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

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
        setMobileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleMenu = (menu) => {
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const handleSpecialtyClick = (specialty, type) => {
    onSelectSpecialty?.(specialty, type);
    setActiveMenu(null);
    setMobileOpen(false);
  };

  const isDoctor = activeMenu === "doctors";
  const currentSpecialties = isDoctor ? doctorSpecialties : hospitalSpecialties;

  return (
    <div className="sticky top-3 z-50 px-4 sm:px-6 pt-3">
      <header className="relative max-w-6xl mx-auto rounded-full bg-white/40 dark:bg-[#1a1625]/45 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/15 shadow-lg shadow-black/[0.04] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#"
          onClick={() => setActiveMenu(null)}
          className="flex items-center gap-2.5 shrink-0"
        >
          <img
            src="/favicon.jfif"
            alt="ClosestDoc Logo"
            className="w-8 h-8 rounded-full object-contain border border-orange-100 dark:border-[#2c253d]"
          />
          <span className="text-lg font-extrabold tracking-tight text-[#1a1625] dark:text-white">
            Closest<span className="text-[#e85d3f]">Doc</span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          <button
            ref={doctorButtonRef}
            type="button"
            onClick={() => toggleMenu("doctors")}
            aria-expanded={activeMenu === "doctors"}
            aria-haspopup="true"
            className={`px-3.5 py-2 rounded-full flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
              activeMenu === "doctors"
                ? "bg-[#fff1eb] dark:bg-[#2a2038] text-[#e85d3f]"
                : "text-[#4a4458] dark:text-slate-300 hover:bg-orange-50/70 dark:hover:bg-[#251f33]"
            }`}
          >
            <Users size={15} />
            Find Doctors
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                activeMenu === "doctors" ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            ref={hospitalButtonRef}
            type="button"
            onClick={() => toggleMenu("hospitals")}
            aria-expanded={activeMenu === "hospitals"}
            aria-haspopup="true"
            className={`px-3.5 py-2 rounded-full flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
              activeMenu === "hospitals"
                ? "bg-[#fff1eb] dark:bg-[#2a2038] text-[#e85d3f]"
                : "text-[#4a4458] dark:text-slate-300 hover:bg-orange-50/70 dark:hover:bg-[#251f33]"
            }`}
          >
            <Hospital size={15} />
            Find Hospitals
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                activeMenu === "hospitals" ? "rotate-180" : ""
              }`}
            />
          </button>

          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveMenu(null)}
                className="px-3 py-2 rounded-full flex items-center gap-1.5 text-sm font-medium text-[#4a4458] dark:text-slate-300 hover:text-[#e85d3f] hover:bg-orange-50/70 dark:hover:bg-[#251f33] transition-colors"
              >
                <Icon size={15} />
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Utility Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-orange-50 dark:bg-[#251f33] text-[#1a1625] dark:text-amber-300 hover:bg-orange-100 dark:hover:bg-[#312945] transition-colors cursor-pointer"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-[#e85d3f] hover:bg-[#d14c30] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 rounded-full border border-orange-100 dark:border-[#2c253d] flex items-center justify-center text-[#1a1625] dark:text-white"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Clean Floating Mega Card */}
        {activeMenu && (
          <div
            ref={menuRef}
            className="hidden lg:block absolute top-[calc(100%+10px)] left-0 right-0 rounded-3xl bg-white/80 dark:bg-[#1a1625]/80 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/15 shadow-2xl p-6"
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-orange-100/80 dark:border-[#2c253d]">
              <div>
                <h2 className="text-lg font-bold text-[#1a1625] dark:text-white flex items-center gap-2">
                  {isDoctor ? (
                    <Users size={18} className="text-[#e85d3f]" />
                  ) : (
                    <Hospital size={18} className="text-[#e85d3f]" />
                  )}
                  {isDoctor
                    ? "Find Specialized Doctors"
                    : "Find Specialized Hospitals"}
                </h2>
                <p className="text-sm text-[#6b6378] dark:text-slate-400 mt-0.5">
                  {isDoctor
                    ? "Discover experienced doctors and medical specialists near you"
                    : "Discover specialized hospitals and medical centers near you"}
                </p>
              </div>
              <span className="px-3.5 py-1 rounded-full bg-[#fff1eb] dark:bg-[#2a2038] text-[#e85d3f] text-xs font-semibold">
                20+ Specialties
              </span>
            </div>

            <div className="grid grid-cols-5 gap-4">
              <div className="col-span-4 grid grid-cols-3 gap-2.5">
                {currentSpecialties.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => handleSpecialtyClick(item.name, activeMenu)}
                      className="flex items-center gap-3 p-3 rounded-2xl border border-orange-100/80 dark:border-[#2c253d] hover:border-[#e85d3f] hover:bg-[#fffaf5] dark:hover:bg-[#251f33] text-left transition-all cursor-pointer group"
                    >
                      <div className="w-9 h-9 rounded-full bg-[#fff1eb] dark:bg-[#2a2038] text-[#e85d3f] flex items-center justify-center shrink-0 group-hover:bg-[#e85d3f] group-hover:text-white transition-colors">
                        <Icon size={16} />
                      </div>
                      <span className="text-sm font-medium text-[#1a1625] dark:text-slate-200">
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setActiveMenu(null)}
                  className="flex-1 rounded-2xl bg-[#1a1625] dark:bg-[#e85d3f] hover:opacity-95 text-white p-5 flex flex-col justify-between text-left transition-opacity cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                    {isDoctor ? <Users size={18} /> : <Building2 size={18} />}
                  </div>
                  <div className="mt-4">
                    <h3 className="text-base font-bold">
                      {isDoctor ? "All Doctors" : "All Hospitals"}
                    </h3>
                    <p className="text-xs text-white/75 mt-1">
                      Browse complete directory
                    </p>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold mt-3 text-[#ff9b82] dark:text-white">
                      View All <ArrowRight size={13} />
                    </span>
                  </div>
                </button>

                <div className="rounded-2xl bg-[#fff1eb] dark:bg-[#251f33] p-4 text-center">
                  <p className="text-xl font-extrabold text-[#e85d3f]">
                    10,000+
                  </p>
                  <p className="text-[11px] font-semibold text-[#4a4458] dark:text-slate-300 mt-0.5">
                    {isDoctor ? "VERIFIED DOCTORS" : "VERIFIED HOSPITALS"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden absolute top-[calc(100%+10px)] left-0 right-0 rounded-3xl bg-white/85 dark:bg-[#1a1625]/85 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/15 shadow-xl p-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => toggleMenu("doctors")}
                className="p-2.5 rounded-xl border border-orange-100 dark:border-[#2c253d] text-xs font-semibold flex items-center gap-2 text-[#1a1625] dark:text-white"
              >
                <Users size={15} className="text-[#e85d3f]" />
                Find Doctors
              </button>
              <button
                type="button"
                onClick={() => toggleMenu("hospitals")}
                className="p-2.5 rounded-xl border border-orange-100 dark:border-[#2c253d] text-xs font-semibold flex items-center gap-2 text-[#1a1625] dark:text-white"
              >
                <Hospital size={15} className="text-[#e85d3f]" />
                Find Hospitals
              </button>
            </div>

            {activeMenu && (
              <div className="p-2 rounded-xl bg-[#fffaf5] dark:bg-[#110e1a] grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
                {currentSpecialties.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => handleSpecialtyClick(item.name, activeMenu)}
                    className="text-left text-xs p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-[#251f33] text-[#1a1625] dark:text-slate-200"
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 p-2.5 rounded-xl text-xs font-medium text-[#1a1625] dark:text-slate-200 hover:bg-orange-50 dark:hover:bg-[#251f33]"
                  >
                    <Icon size={14} className="text-[#e85d3f]" />
                    {item.label}
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-full py-2.5 rounded-full bg-[#e85d3f] text-white text-sm font-semibold"
            >
              Sign In
            </button>
          </div>
        )}
      </header>
    </div>
  );
};

export default Navbar;
