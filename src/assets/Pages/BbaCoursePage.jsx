import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function BbaCoursePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Undergraduate programme"
      title="Bachelor of Business Administration"
      intro="The BBA programme introduces students to business and management, developing a foundation across areas such as marketing, finance, human resources and operations."
      facts={[
        { label: "Duration", value: "3 years" },
        { label: "Published intake", value: "360 seats" },
        { label: "Published eligibility", value: "45% in Class 12" },
        { label: "Campus", value: "Saguna More, Patna" },
      ]}
      sections={[
        {
          title: "What you study",
          body: "Arcade's published BBA overview describes subjects such as business communication, accounting and strategic planning, with practical learning through projects, internships and industry interaction.",
        },
        {
          title: "Where it can lead",
          body: "The programme provides a base for entry-level work in areas such as business development, marketing and human resources, or for further study such as an MBA.",
        },
      ]}
      resources={[
        { label: "BBA syllabus", detail: "Download the published course syllabus", href: "/academic-admission/syllabus" },
        { label: "BBA fee schedule", detail: "Review the published fee chart", href: "/academic-admission/course-fee/bba-fee-structure" },
        { label: "Ask about admission", detail: "Confirm current eligibility and availability", href: "/contact" },
      ]}
      note="Course duration, intake and eligibility are based on the college's published information. Confirm current-session details with the admissions office."
    />
  );
}
