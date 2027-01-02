import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function FeeStructurePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Admissions"
      title="Programme fee schedules"
      intro="Arcade Business College publishes separate fee schedules for BCA and BBA. The schedules currently available on the official site are labelled for session 2026."
      facts={[
        { label: "BCA schedule", value: "Session 2026" },
        { label: "BBA schedule", value: "Session 2026" },
      ]}
      sections={[
        {
          title: "Choose a course schedule",
          body: "Open the relevant chart to review the published amounts. Before making a payment, ask the college to confirm the latest fee, payment timing and any applicable updates for your admission session.",
        },
      ]}
      resources={[
        { label: "BCA fee schedule", detail: "Official chart for session 2026", href: "/academic-admission/course-fee/bca-fee-structure" },
        { label: "BBA fee schedule", detail: "Official chart for session 2026", href: "/academic-admission/course-fee/bba-fee-structure" },
        { label: "Contact the admissions office", detail: "Verify current session fees", href: "/contact" },
      ]}
      note="Do not rely on an older chart for a new admission session. Confirm the latest schedule with the college."
    />
  );
}
