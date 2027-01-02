import NavigationPageTemplate from "../components/NavigationPageTemplate";

export default function NirfPage() {
  return (
    <NavigationPageTemplate
      eyebrow="Institutional information"
      title="NIRF and public disclosures"
      intro="The National Institutional Ranking Framework (NIRF) publishes assessment information for participating higher education institutions. Consult official sources for current rankings and submissions."
      sections={[
        {
          title: "Use verified information",
          body: "This page does not claim an NIRF rank or score for Arcade Business College. For any current participation, submitted data or institutional disclosures, refer to official published records or contact the college.",
        },
        {
          title: "What to check in a disclosure",
          items: [
            "The reporting year and institution name",
            "Whether the information is an official submission or a general disclosure",
            "The source document and publication date",
          ],
        },
      ]}
      resources={[
        { label: "Official NIRF portal", detail: "Rankings and framework information", href: "https://www.nirfindia.org/" },
        { label: "Institutional disclosures", detail: "Documents published by the college", href: "https://abcollege.in/mandatory-disclosure/" },
        { label: "Contact the college", detail: "Ask for current institutional data", href: "/contact" },
      ]}
      note="A listing on this page is not a ranking, accreditation result or endorsement."
    />
  );
}
