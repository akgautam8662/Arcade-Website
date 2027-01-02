import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function Eoa2025Page() {
  return (
    <NavigationPageTemplate
      eyebrow="AICTE approval"
      title="Extension of Approval · 2025-26"
      intro="The college publishes its AICTE Extension of Approval document for the 2025-26 academic year."
      facts={[
        { label: "Authority", value: "AICTE" },
        { label: "Academic year", value: "2025-26" },
      ]}
      sections={[
        {
          title: "Review the source document",
          body: "The linked PDF is the college's published approval record. Refer to the document itself for programme, intake and other formal approval details.",
        },
      ]}
      resources={[
        { label: "View AICTE EoA 2025-26", detail: "Official approval document", href: "https://abcollege.in/wp-content/uploads/2025/04/EOA-Report-2025-26-SAGUNA-1.pdf" },
        { label: "Previous approval", detail: "AICTE LoA 2024-25", href: "/spmu-docs/affiliation-disclosure/aicte-approval/loa-2024-25" },
        { label: "Latest listed approval", detail: "AICTE EoA 2026-27", href: "/spmu-docs/affiliation-disclosure/aicte-approval/eoa-2026-27" },
      ]}
    />
  );
}
