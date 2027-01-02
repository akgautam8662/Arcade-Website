import TopBar from "../components/TopBar";
import CollegeInfoBar from "../components/CollegeInfoBar";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CollegeHighlights from "../components/CollegeHighlights";
import WhyChooseArcade from "../components/WhyChooseArcade";
import CampusExperience from "../components/CampusExperience";
import VideoGallery from "../components/VideoGallery";
import Footer from "../components/Footer";
import StarAlumni from "../components/StarAlumni";
import ImagePopup from "../components/ImagePopup";
import PopupImage from "../images/ImagePopup.jpg";
import AboutCollege from "../components/AboutCollege";
// import CollegeMap from "../components/CollegeMap";

export const Homepage = () => {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <TopBar />
        <CollegeInfoBar />
        <Navbar />
      </div>
      <div className="h-28 lg:h-[172px]" aria-hidden="true" />
      <div className="relative">
        <HeroSection />
        <CollegeHighlights />
        <AboutCollege />
        {/* <CollegeMap /> */}
        <VideoGallery />
        <CampusExperience />
        <StarAlumni />
        <WhyChooseArcade />
      </div>
      <Footer />
      <ImagePopup
        imageUrl={PopupImage}
        expirationDate="2027-01-03"
        altText="Arcade Business College announcement"
      />
    </>
  );
}
