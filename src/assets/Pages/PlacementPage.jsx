import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function PlacementPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Career development"
      title="Training and placement"
      intro="Arcade Business College describes placement assistance, practical learning and industry exposure as part of its student support."
      facts={[
        { label: "Support", value: "Training and placement cell" },
        { label: "Learning", value: "Projects and industry exposure" },
      ]}
      sections={[
        {
          title: "Build career readiness",
          body: "The college highlights practical course work, projects, internships and industry interactions. These experiences can help students connect classroom concepts with workplace expectations.",
        },
        {
          title: "Placement guidance",
          body: "For current training schedules, employer visits, placement opportunities and eligibility, contact the college's Training and Placement Cell. Opportunities vary by programme and hiring cycle.",
        },
      ]}
      resources={[
        { label: "Training and Placement Cell", detail: "Official college document", href: "https://abcollege.in/wp-content/uploads/2025/06/Training-and-Placement-Cell20250605_14033460-1.pdf" },
        { label: "Placement bulletin", detail: "College placement updates", href: "https://abcollege.in/placement-bulletin/" },
        { label: "Contact the college", detail: "Ask about current opportunities", href: "/contact" },
      ]}
      note="No placement rate or job guarantee is stated here. Ask the college for current, programme-specific outcomes."
    />
  );
}
