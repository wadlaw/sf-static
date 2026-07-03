import Image from "next/image";
import Link from "next/link";
import { Card, CardTitle } from "~/components/ui/card";

interface CustomCardProps {
  srcImage: string;
  link: string;
  titleText: string;
  bodyText: string;
  priority?: boolean;
}

export default function CustomCard({
  srcImage,
  link,
  titleText,
  bodyText,
  priority = false,
}: CustomCardProps) {
  return (
    <Link href={link} className="group block w-full">
      <div className="rounded-lg shadow-lg transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl">
        <Card className="relative aspect-square w-full overflow-hidden rounded-lg border border-zinc-200 p-0 shadow-none ring-0 dark:border-zinc-800">
        <Image
          src={srcImage}
          alt={titleText}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={priority}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-10 space-y-1 p-4">
          <CardTitle className="line-clamp-2 text-xl font-bold tracking-tight text-white">
            {titleText}
          </CardTitle>
          <p className="line-clamp-3 text-sm leading-relaxed text-white/90">
            {bodyText}
          </p>
        </div>
      </Card>
      </div>
    </Link>
  );
}
