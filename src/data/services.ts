import type { CardGridItem } from "~/components/sf/cardgrid";

export interface Service {
  title: string;
  shortDescription: string;
  bodyText: string;
  href: string;
  image: string;
}

export const services: Service[] = [
  {
    title: "Fire Extinguishers",
    shortDescription:
      "We supply, strategically install, and service the extinguishers you require.",
    bodyText:
      "We provide expert risk matching, professional installation, and annual maintenance for all classes of commercial fire extinguishers",
    href: "/extinguishers",
    image: "/03-red-fire-extinguisher-closeup.jpg",
  },
  {
    title: "Dry Risers",
    shortDescription: "We Install and rigorously test these vital systems.",
    bodyText: "We install and rigorously test these vital systems.",
    href: "/risers",
    image: "/04-dry-riser-brick-wall.jpg",
  },
  {
    title: "Wet Risers",
    shortDescription:
      "Ensure the Fire service has access to high-pressure water when it is most needed.",
    bodyText:
      "Ensure the fire service has access to high-pressure water when it is most needed.",
    href: "/risers",
    image: "/wet-riser.png",
  },
];

export const serviceCards: CardGridItem[] = services.map((service) => ({
  titleText: service.title,
  bodyText: service.bodyText,
  srcImage: service.image,
  link: service.href,
}));
