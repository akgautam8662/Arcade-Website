import NavigationPageTemplate from "../components/NavigationPageTemplate";
import AboutCollege from "../components/AboutCollege";
import Award from "../components/Award";
import CollegeMap from "../components/CollegeMap";
import WhyChooseArcade from "../components/WhyChooseArcade";
import CourseShowcase from "../components/CourseShowcase";
import GetInTouch from "../components/GetInTouch";

function AboutPage() {
  return (
    <>
      <NavigationPageTemplate
        eyebrow="About the college"
        title="Arcade Business College"
        intro="Established in 2012, Arcade Business College offers undergraduate programmes in business administration and computer applications from its Saguna More campus in Patna."
        facts={[
          { label: "Established", value: "2012" },
          { label: "Programmes", value: "BBA and BCA" },
          { label: "Affiliation", value: "Patliputra University" },
          { label: "Recognition", value: "AICTE" },
        ]}
        sectionColumns={2}
        sections={[
          {
            title: "Our Mission",
            image: {
              src: "https://abcollege.in/wp-content/uploads/slider/cache/e82d4d1c9eb4345b1fe7e00c735f1dc9/WhatsApp-Image-2024-07-17-at-1.27.16-PM-1.jpg",
              alt: "Arcade Business College students and faculty at a college event",
              label: "A welcoming learning community",
            },
            items: [
              "Create a welcoming, supportive environment for learning.",
              "Build strong ethical and moral values.",
              "Encourage entrepreneurship, innovation, and personal growth.",
              "Provide quality teaching aligned with industry needs.",
            ],
          },
          {
            title: "OUR GOAL",
            image: {
              src: "https://abcollege.in/wp-content/uploads/2025/02/3-2-870x570.jpg",
              alt: "Award recipients gathered on stage",
              label: "Celebrating student achievement",
            },
            paragraphs: [
              {
                id: "goal",
                content: (
                  <>
                    Prepare skilled professionals through <strong>quality education</strong> and an
                    up-to-date curriculum. Innovative teaching and technology help students build
                    creativity, critical thinking, and adaptability for a changing workplace.
                  </>
                ),
              },
            ],
          },
        ]}
        resources={[
          { label: "Explore BCA", detail: "Computer applications and IT", href: "/courses/bca" },
          { label: "Explore BBA", detail: "Business and management", href: "/courses/bba" },
          { label: "Contact the college", detail: "Ask a question or plan a visit", href: "/contact" },
        ]}
      >
        <AboutCollege />
        <Award />
        <CourseShowcase />
      </NavigationPageTemplate>
      <GetInTouch />
      <CollegeMap />
      <WhyChooseArcade/>
    </>
  );
}

export default AboutPage