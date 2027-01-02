import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function Loa2024Page() {
  return (
    <NavigationPageTemplate
      eyebrow="AICTE approval"
      title="Letter of Approval · 2024-25"
      intro="The college publishes an AICTE Letter of Approval for the 2024-25 academic year covering its BCA and BBA programmes."
      facts={[
        { label: "Authority", value: "AICTE" },
        { label: "Academic year", value: "2024-25" },
        { label: "Programmes", value: "BCA and BBA" },
      ]}
      sections={[
        {
          title: "About this document",
          body: "The Letter of Approval is the official approval record for the specified academic year. Open the source PDF to review its terms and approved details.",
        },
      ]}
      resources={[
        { label: "View AICTE LoA 2024-25", detail: "Official approval document", href: "https://abcollege.in/wp-content/uploads/2025/06/1.-AICTE-LOA-SM-2024-25-BCA-BBA.pdf" },
        { label: "View EoA 2025-26", detail: "Extension of Approval document", href: "/spmu-docs/affiliation-disclosure/aicte-approval/eoa-2025-26" },
        { label: "View EoA 2026-27", detail: "Extension of Approval document", href: "/spmu-docs/affiliation-disclosure/aicte-approval/eoa-2026-27" },
      ]}
    />
  );
}
