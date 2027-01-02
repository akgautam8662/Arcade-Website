import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function PreviousYearQuestionPapersPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Student Resources"
      title="Previous year question papers"
      intro="Use past papers to become familiar with question formats and practise organizing your answers. Arcade's official archive groups papers by programme and year."
      sections={[
        {
          title: "How to use the archive",
          body: "Start with the archive for your programme, then select the year or examination you need. The official archive currently labels the management papers as BBM; check with your department if your course uses a newer title or pattern.",
          items: [
            "Try a paper under timed conditions after revising the relevant syllabus.",
            "Use the syllabus for your own academic year to guide revision.",
            "Confirm any examination-pattern updates with your faculty.",
          ],
        },
      ]}
      resources={[
        { label: "All previous question papers", detail: "Official college archive", href: "https://abcollege.in/download-previous-question/" },
        { label: "BCA question papers", detail: "Year-wise BCA papers", href: "https://abcollege.in/bca-previous-question/" },
        { label: "BBM question papers", detail: "Management programme archive", href: "https://abcollege.in/bbm-previous-question/" },
        { label: "View syllabus", detail: "Match papers to your course syllabus", href: "/academic-admission/syllabus" },
      ]}
    />
  );
}
