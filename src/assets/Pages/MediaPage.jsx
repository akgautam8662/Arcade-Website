import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function MediaPage() {
  return (
    <NavigationPageTemplate
      eyebrow="College updates"
      title="Media and campus stories"
      intro="Follow college events, student activities and campus updates through Arcade Business College's official media channels."
      sections={[
        {
          title: "See campus life",
          body: "The college shares event coverage, seminars, student activities and campus moments online. Check the original channel for the full gallery and the latest posts.",
        },
        {
          title: "Follow official channels",
          body: "Use the links to visit Arcade Business College's published social channels. Social feeds may change and are maintained by the college.",
        },
      ]}
      resources={[
        { label: "Arcade on YouTube", detail: "Official college video channel", href: "https://www.youtube.com/@ARCADEBUSINESSCOLLEGE-SM" },
        { label: "Arcade on Instagram", detail: "Official college account", href: "https://www.instagram.com/arcade_business_college_sm/" },
        { label: "College events", detail: "Events and activity archive", href: "https://abcollege.in/event/" },
        { label: "College website", detail: "Official news and updates", href: "https://abcollege.in/" },
      ]}
    />
  );
}
