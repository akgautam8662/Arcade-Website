import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CollegeHighlights from "../components/CollegeHighlights";
import WhyChooseArcade from "../components/WhyChooseArcade";
import CampusExperience from "../components/CampusExperience";

export const Homepage = () => {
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
