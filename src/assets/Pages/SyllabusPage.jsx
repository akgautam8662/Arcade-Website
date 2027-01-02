import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function SyllabusPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Academics"
      title="Course syllabi"
      intro="Review the published programme syllabus before planning your semester. The college provides separate syllabus documents for its BCA and BBA programmes."
      facts={[
        { label: "Programmes", value: "BCA and BBA" },
        { label: "Format", value: "PDF documents" },
      ]}
      sections={[
        {
          title: "Choose your programme",
          body: "The syllabus outlines the academic subjects and course structure. Use the official documents below for the full subject-by-subject details, and check with the college if you need the latest university revision.",
        },
      ]}
      resources={[
        { label: "BCA syllabus", detail: "Official programme PDF", href: "https://abcollege.in/wp-content/uploads/2025/03/bca-syllabus-SM.pdf" },
        { label: "BBA syllabus", detail: "Official programme PDF", href: "https://abcollege.in/wp-content/uploads/2025/03/bba-syllabus-SM.pdf" },
      ]}
      note="Syllabus documents can be revised by the university. Confirm that you are using the version for your current academic session."
    />
  );
}
