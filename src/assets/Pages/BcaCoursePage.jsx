import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function BcaCoursePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Undergraduate programme"
      title="Bachelor of Computer Applications"
      intro="BCA is an undergraduate programme focused on computer applications and information technology, with learning in programming, software development and practical computing."
      facts={[
        { label: "Duration", value: "3 years" },
        { label: "Published intake", value: "360 seats" },
        { label: "Published eligibility", value: "10+2 with Mathematics" },
        { label: "Campus", value: "Saguna More, Patna" },
      ]}
      sections={[
        {
          title: "Build a foundation in computing",
          body: "The college's published course overview includes programming, data structures, databases, web development, software engineering and computer networks, supported by practical work and projects.",
        },
        {
          title: "Possible next steps",
          body: "The programme can prepare students for further study or entry-level roles in software and IT, such as junior development, web development or systems support.",
        },
      ]}
      resources={[
        { label: "BCA syllabus", detail: "Download the published course syllabus", href: "/academic-admission/syllabus" },
        { label: "BCA fee schedule", detail: "Review the published fee chart", href: "/academic-admission/course-fee/bca-fee-structure" },
        { label: "Ask about admission", detail: "Confirm current eligibility and availability", href: "/contact" },
      ]}
      note="Course duration, intake and eligibility are based on the college's published information. Confirm current-session details with the admissions office."
    />
  );
}
