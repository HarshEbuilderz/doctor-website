import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MedicalSpecialties from "./components/MedicalSpecialties";
import TopCities from "./components/TopCities";
import WhyChooseClosestDoc from "./components/WhyChooseClosestDoc";
import HealthBlogs from "./components/HealthBlogs";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <MedicalSpecialties />
        <TopCities />
        <WhyChooseClosestDoc />
        <HealthBlogs />
         <Footer />
      </main>
    </>
  );
}

export default App;  