import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function AdmissionProcessPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Admissions"
      title="Start your admission journey"
      intro="Arcade Business College offers undergraduate programmes in computer applications and business administration at its Saguna More campus in Patna."
      facts={[
        { label: "Programmes", value: "BCA and BBA" },
        { label: "Campus", value: "Saguna More, Patna" },
        { label: "Contact", value: "94316 29500" },
      ]}
      sections={[
        {
          title: "A simple way to get started",
          items: [
            "Choose BCA or BBA and review the published eligibility for that programme.",
            "Contact the admissions office to confirm current availability, fees and required documents.",
            "Use the application process and dates confirmed by the college for the current session.",
          ],
        },
        {
          title: "Programme eligibility",
          body: "The college's published course information lists 10+2 with Mathematics for BCA and at least 45% in Class 12 for BBA. Eligibility rules can change, so confirm your individual eligibility with the admissions office.",
        },
      ]}
      resources={[
        { label: "BCA programme", detail: "Course overview and eligibility", href: "/courses/bca" },
        { label: "BBA programme", detail: "Course overview and eligibility", href: "/courses/bba" },
        { label: "Contact admissions", detail: "Get current session details", href: "/contact" },
      ]}
    />
  );
}
