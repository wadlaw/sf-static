import { cn } from "~/lib/utils";
import CustomCard from "~/components/sf/customcard";

export interface CardGridItem {
  srcImage: string;
  link: string;
  titleText: string;
  bodyText: string;
}

interface CardGridProps {
  cards: CardGridItem[];
  className?: string;
}

export function CardGrid({ cards, className }: CardGridProps) {
  return (
    <div
      className={cn(
        "grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {cards.map((card, index) => (
        <CustomCard key={`${card.link}-${card.titleText}`} {...card} priority={index === 0} />
      ))}
    </div>
  );
}
