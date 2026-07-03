import HeroBanner from "./herobanner";

export function RiserBanner() {
  return (
    <HeroBanner
      title="professional fire protection solutions"
      mainTitle="Wet and Dry Risers"
      description="Essential for high-rise and deep-basement buildings. We install and rigorously test these vital mains systems to ensure the Fire service has access to high-pressure water when every second counts."
      callToAction={{ text: "Contact Us", href: "/contact" }}
      imageSrc="/04-dry-riser-brick-wall.jpg"
    />
  );
}
