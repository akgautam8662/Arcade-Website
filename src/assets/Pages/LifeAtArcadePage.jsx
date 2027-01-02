import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function LifeAtArcadePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Campus"
      title="Life at Arcade"
      intro="College life brings classroom learning together with practical exposure, campus activities and opportunities to build confidence beyond the syllabus."
      facts={[
        { label: "Campus", value: "Saguna More, Patna" },
        { label: "Established", value: "2012" },
      ]}
      sections={[
        {
          title: "Learn by participating",
          body: "The college highlights industrial visits, seminars, cultural activities and sports alongside its academic programmes. These experiences help students collaborate, communicate and explore interests outside the classroom.",
        },
        {
          title: "A campus for learning",
          body: "Arcade's published information describes ICT-enabled classrooms, a seminar hall, computer laboratories and a library to support teaching, study and student activities.",
        },
      ]}
      resources={[
        { label: "College events", detail: "See event and activity updates", href: "https://abcollege.in/event/" },
        { label: "Upcoming events", detail: "Check the official event listing", href: "https://abcollege.in/upcoming-events/" },
        { label: "Student media", detail: "College videos and updates", href: "https://www.youtube.com/@ARCADEBUSINESSCOLLEGE-SM" },
      ]}
    />
  );
}
