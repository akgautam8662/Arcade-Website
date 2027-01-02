import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function IqacPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Quality assurance"
      title="Internal Quality Assurance Cell"
      intro="The IQAC is the institutional space for supporting a culture of quality, review and continuous improvement in higher education."
      sections={[
        {
          title: "What the IQAC supports",
          body: "Quality assurance brings academic planning, feedback and institutional review together. The college's public IQAC page currently does not list committee members or reports, so request the latest official records from the college office.",
          items: [
            "Academic quality and improvement planning",
            "Student and stakeholder feedback",
            "Policies, reports and institutional documentation",
          ],
        },
      ]}
      resources={[
        { label: "Contact the college", detail: "Request current IQAC details and records", href: "/contact" },
        { label: "Institutional disclosures", detail: "View published institutional documents", href: "https://abcollege.in/mandatory-disclosure/" },
        { label: "Patliputra University", detail: "Affiliating university", href: "https://ppup.ac.in/" },
      ]}
      note="No accreditation result, grade or ranking is implied by this page."
    />
  );
}
