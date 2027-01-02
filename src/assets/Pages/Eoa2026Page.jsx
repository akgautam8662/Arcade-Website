import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function Eoa2026Page() {
  return (
    <NavigationPageTemplate
      eyebrow="AICTE approval"
      title="Extension of Approval · 2026-27"
      intro="The college publishes an AICTE Extension of Approval document for the 2026-27 academic year."
      facts={[
        { label: "Authority", value: "AICTE" },
        { label: "Academic year", value: "2026-27" },
      ]}
      sections={[
        {
          title: "Review the source document",
          body: "The linked PDF is the college's published approval record. Refer to the document itself for programme, intake and other formal approval details.",
        },
      ]}
      resources={[
        { label: "View AICTE EoA 2026-27", detail: "Official approval document", href: "https://abcollege.in/wp-content/uploads/2026/04/AICTE-EOA-SM-2026-27-BCA-BBA-pages.pdf" },
        { label: "Previous approval", detail: "AICTE EoA 2025-26", href: "/spmu-docs/affiliation-disclosure/aicte-approval/eoa-2025-26" },
      ]}
    />
  );
}
