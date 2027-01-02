import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function DocumentsRequiredPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Admissions"
      title="Documents for your application"
      intro="The required paperwork can depend on the programme and admission session. Contact the college before submitting documents so you have the current official checklist."
      sections={[
        {
          title: "Confirm the current checklist",
          body: "The public college information does not provide a complete, current document checklist. Ask the admissions office which originals, copies, photographs or certificates are needed for your application.",
        },
        {
          title: "Make your enquiry useful",
          items: [
            "Mention whether you are applying for BCA or BBA.",
            "Share the academic session you are applying for.",
            "Ask about document format, verification and submission deadlines.",
          ],
        },
      ]}
      resources={[
        { label: "Contact admissions", detail: "Get the current official document list", href: "/contact" },
        { label: "BCA eligibility", detail: "Review the programme entry criteria", href: "/courses/bca" },
        { label: "BBA eligibility", detail: "Review the programme entry criteria", href: "/courses/bba" },
      ]}
      note="Please confirm requirements with the college; this page does not replace the official admission checklist."
    />
  );
}
