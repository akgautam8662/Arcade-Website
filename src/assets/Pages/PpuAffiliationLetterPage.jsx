import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function PpuAffiliationLetterPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Institutional documents"
      title="Patliputra University affiliation"
      intro="Arcade Business College states that it is permanently affiliated with Patliputra University, Patna. The official affiliation letter is available for review."
      facts={[
        { label: "University", value: "Patliputra University" },
        { label: "Location", value: "Patna, Bihar" },
        { label: "Published document", value: "360-seat affiliation letter" },
      ]}
      sections={[
        {
          title: "Review the official record",
          body: "Use the college-published document for the formal affiliation details. For verification or a current copy, contact the college office or Patliputra University.",
        },
      ]}
      resources={[
        { label: "Open the affiliation letter", detail: "Official PDF published by the college", href: "https://abcollege.in/wp-content/uploads/2025/05/PPU-Affiliation-Letter-360-Seats-1.pdf" },
        { label: "Patliputra University", detail: "Visit the university website", href: "https://ppup.ac.in/" },
      ]}
    />
  );
}
