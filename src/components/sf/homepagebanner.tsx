import HeroBanner from "./herobanner";

export function HomepageBanner() {
  return (
    <HeroBanner
      title="professional fire protection solutions"
      mainTitle="Exceptional Fire Protection"
      description="From initial risk assessments to the installation and maintenance of complex safety systems, we deliver end-to-end fire compliance. Protect your people, premises, and reputation with our fully accredited engineering team"
      callToAction={{ text: "Contact Us", href: "/contact" }}
      imageSrc="/01-london-skyline.jpg"
    />
  );
}
