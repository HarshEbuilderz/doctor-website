
import { useState } from "react";
import {
  Search,
  MapPin,
  ChevronDown,
  Zap,
} from "lucide-react";

const HeroSection = () => {
  const [specialty, setSpecialty] = useState("");
  const [location, setLocation] = useState("Pathankot");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Specialty:", specialty);
    console.log("Location:", location);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="min-h-[485px] bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-100 px-4 pt-16 pb-12">

        <div className="max-w-6xl mx-auto text-center">

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight">
            Find Trusted Doctors Near You
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base md:text-xl text-gray-600">
            Ultra-fast medical platform for booking appointments with verified healthcare professionals.
          </p>

          {/* Powered Badge */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-white/80 border border-blue-200 rounded-lg text-xs text-blue-700">
            <Zap size={15} className="text-yellow-500 fill-yellow-400" />
            Powered by eBuilderz Infotech
          </div>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-2"
          >

            {/* Search Input */}
            <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-xl shadow-lg px-4 h-[58px]">

              <Search size={20} className="text-gray-400 shrink-0" />

              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="Search specialties... (in Pathankot)"
                className="w-full outline-none px-3 text-gray-700 placeholder:text-gray-500 bg-transparent"
              />

              {/* Location Dropdown */}
              <div className="flex items-center gap-1 border-l pl-3 shrink-0">
                <MapPin size={16} className="text-gray-600" />

                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="outline-none bg-transparent text-xs text-gray-700 cursor-pointer max-w-24"
                >
                  <option value="Pathankot">Pathankot</option>
                  <option value="Ludhiana">Ludhiana</option>
                  <option value="Amritsar">Amritsar</option>
                  <option value="Jalandhar">Jalandhar</option>
                  <option value="Chandigarh">Chandigarh</option>
                </select>

                <ChevronDown size={14} className="text-gray-500" />
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="h-[58px] px-8 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-md transition"
            >
              Search
            </button>

          </form>

          {/* Location Info */}
          <p className="mt-3 text-sm text-gray-600">
            📍 Showing doctors in{" "}
            <span className="text-blue-600 font-medium">
              {location}
            </span>
          </p>

        </div>
      </section>

      {/* Top Medical Specialties Section */}
      <section className="bg-gray-50 py-16 px-4">

        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            Top Medical Specialties
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-base text-gray-600 leading-relaxed">
            Find expert doctors across various medical specialties.
            Click on any speciality to discover qualified healthcare
            professionals near you.
          </p>

        </div>

      </section>
    </>
  );
};

export default HeroSection;
