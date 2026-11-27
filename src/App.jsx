import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WhyChooseClosestDoc from "./components/WhyChooseClosestDoc";
import MedicalSpecialties from "./components/MedicalSpecialties";
import TopCities from "./components/TopCities";
import HealthBlogs from "./components/HealthBlogs";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fffaf5] dark:bg-[#110e1a] text-[#1a1625] dark:text-[#f7f4f9]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <WhyChooseClosestDoc />
        <MedicalSpecialties />
        <TopCities />
        <HealthBlogs />
      </main>

      <Footer />
    </div>
  );
}

export default App;
