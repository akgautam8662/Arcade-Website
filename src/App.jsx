import "./App.css";
import TopBar from "./assets/components/TopBar";
import Navbar from "./assets/components/Navbar";
import HeroSection from "./assets/components/HeroSection";
import CollegeHighlights from "./assets/components/CollegeHighlights";
import WhyChooseArcade from "./assets/components/WhyChooseArcade";
import CampusExperience from "./assets/components/CampusExperience";

function App() {
  return (
    <>
      <TopBar />
      <div className="relative">
        <Navbar />
        <HeroSection />
        <CollegeHighlights />
        <WhyChooseArcade />
        <CampusExperience />
      </div>
    </>
  );
}

export default App;
