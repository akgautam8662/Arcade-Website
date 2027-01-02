import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function AddonCoursesBcaPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Skill development · BCA"
      title="BCA add-on courses"
      intro="The college describes its BCA add-on courses as practical, certificate-oriented learning that complements the core computer applications programme."
      sections={[
        {
          title: "Skills highlighted by the college",
          items: [
            "Web design and programming",
            "Cloud computing and Android development",
            "Artificial intelligence",
          ],
        },
        {
          title: "Ask about the current offering",
          body: "Course availability and schedules may vary by session. Contact the college to confirm the current course list, duration, certification and any associated charges.",
        },
      ]}
      resources={[
        { label: "Official BCA add-on courses", detail: "College course information", href: "https://abcollege.in/add-on-courses-bca/" },
        { label: "BCA programme", detail: "Core degree programme information", href: "/courses/bca" },
        { label: "Contact the college", detail: "Confirm availability and schedules", href: "/contact" },
      ]}
    />
  );
}
