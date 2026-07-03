import HeroBanner from "./herobanner";

export function ExtinguisherBanner() {
  return (
    <HeroBanner
      title="professional fire protection solutions"
      mainTitle="Fire Extinguishers"
      description="The first line of defence. We supply, strategically install, and annually service the exact types and ratings of extinguishers your environment requires"
      callToAction={{ text: "Contact Us", href: "/contact" }}
      imageSrc="/02-red-fire-exinguisher-on-dark-background.jpg"
    />
  );
}
