import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function AddonCoursesBbaPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Skill development · BBA"
      title="BBA add-on courses"
      intro="Arcade's published BBA add-on course information lists short skill-focused subjects alongside the main business administration programme."
      sections={[
        {
          title: "Skills highlighted by the college",
          items: [
            "PowerPoint and e-commerce",
            "Digital marketing and search engine optimization",
            "Financial inclusion and security analysis",
          ],
        },
        {
          title: "Ask about the current offering",
          body: "Course availability and schedules may vary by session. Contact the college to confirm the current course list, duration, certification and any associated charges.",
        },
      ]}
      resources={[
        { label: "Official BBA add-on courses", detail: "College course information", href: "https://abcollege.in/add-on-courses-bba/" },
        { label: "BBA programme", detail: "Core degree programme information", href: "/courses/bba" },
        { label: "Contact the college", detail: "Confirm availability and schedules", href: "/contact" },
      ]}
    />
  );
}
