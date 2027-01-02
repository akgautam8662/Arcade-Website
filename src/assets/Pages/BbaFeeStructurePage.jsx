import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function BbaFeeStructurePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Admissions · BBA"
      title="BBA fee structure"
      intro="The college has published a BBA fee schedule for the 2026 session. Review the official schedule below and contact the admissions office to confirm current charges before applying."
      facts={[
        { label: "Programme", value: "Bachelor of Business Administration" },
        { label: "Published schedule", value: "Session 2026" },
      ]}
      sections={[
        {
          title: "Check the official schedule",
          body: "The fee chart is published by Arcade Business College for its Saguna More campus. Please confirm the applicable academic session, payment stages and any updates directly with the college.",
        },
      ]}
      image={{
        src: "https://abcollege.in/wp-content/uploads/2026/05/bba-saguna-new.jpg",
        alt: "BBA fee schedule published for session 2026",
        caption: "Official BBA fee schedule for session 2026.",
      }}
      resources={[
        { label: "Ask admissions about BBA fees", detail: "Confirm the current session's charges", href: "/contact" },
        { label: "Official BBA course information", detail: "Eligibility and programme overview", href: "https://abcollege.in/bba/" },
      ]}
      note="The published chart is marked for session 2026. Fees may change; verify the current 2027 session details with the college."
    />
  );
}
