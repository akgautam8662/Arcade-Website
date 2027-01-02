import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function BcaFeeStructurePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Admissions · BCA"
      title="BCA fee structure"
      intro="The college has published a BCA fee schedule for the 2026 session. Review the official schedule below and contact the admissions office to confirm current charges before applying."
      facts={[
        { label: "Programme", value: "Bachelor of Computer Applications" },
        { label: "Published schedule", value: "Session 2026" },
      ]}
      sections={[
        {
          title: "Check the official schedule",
          body: "The fee chart is published by Arcade Business College for its Saguna More campus. Please confirm the applicable academic session, payment stages and any updates directly with the college.",
        },
      ]}
      image={{
        src: "https://abcollege.in/wp-content/uploads/2026/05/bca-saguna-new.jpg",
        alt: "BCA fee schedule published for session 2026",
        caption: "Official BCA fee schedule for session 2026.",
      }}
      resources={[
        { label: "Ask admissions about BCA fees", detail: "Confirm the current session's charges", href: "/contact" },
        { label: "Official BCA course information", detail: "Eligibility and programme overview", href: "https://abcollege.in/bca/" },
      ]}
      note="The published chart is marked for session 2026. Fees may change; verify the current 2027 session details with the college."
    />
  );
}
