import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function NoticePage() {
  return (
    <NavigationPageTemplate
      eyebrow="Student updates"
      title="Notices and announcements"
      intro="Use the official notice archive for complete announcements, schedules and instructions. The links below are examples of notices published on the college website."
      sections={[
        {
          title: "Recent published notices",
          body: "These archive entries include academic and campus announcements. Open the original notice to see its full details and any attached instructions.",
        },
      ]}
      resources={[
        { label: "Original marksheet collection · 2023-2026", detail: "Official notice", href: "https://abcollege.in/notice-regarding-original-marksheet-collection-batch-2023-2026/" },
        { label: "Independence Day celebration · 2026", detail: "Official notice", href: "https://abcollege.in/notice-regarding-celebration-of-independence-day-2026/" },
        { label: "International Yoga Day · 2026", detail: "Official notice", href: "https://abcollege.in/notice-regarding-celebration-of-12th-international-yoga-day-2026/" },
        { label: "All notices", detail: "Check the official archive for current updates", href: "https://abcollege.in/notice/" },
      ]}
      note="Notice dates and instructions may change. Always use the official notice itself for deadlines and requirements."
    />
  );
}
