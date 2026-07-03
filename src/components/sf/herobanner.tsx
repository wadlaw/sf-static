import Image from "next/image";
import Link from "next/link";

export type HeroBannerLink = {
  text: string;
  href: string;
};

type HeroBannerProps = {
  title: string;
  mainTitle: string;
  description: string;
  imageSrc: string;
  callToAction: HeroBannerLink;
  secondaryLink?: HeroBannerLink;
};

export default function HeroBanner({
  title,
  mainTitle,
  description,
  imageSrc,
  callToAction,
  secondaryLink,
}: HeroBannerProps) {
  return (
    <div className="relative h-[40vh] min-h-[400px] w-full overflow-hidden md:h-[50vh]">
      {/* 1. Background Image */}
      <Image
        src={imageSrc}
        alt="Hero banner background"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* 2. Dark Overlay (Improves text readability) */}
      <div className="absolute inset-0 bg-black/40" />

      {/* 3. Text & Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <span className="mb-3 text-sm font-semibold tracking-wider text-brand-light uppercase">
          {title}
        </span>

        <h1 className="font-heading max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
          {mainTitle}
        </h1>

        <p className="mt-4 max-w-xl text-xl text-gray-200">{description}</p>

        <div className="mt-8 flex gap-4">
          <Link
            href={callToAction.href}
            className="rounded-md bg-brand-light px-5 py-3 text-base font-medium text-white shadow transition-colors hover:bg-brand-light-hover"
          >
            {callToAction.text}
          </Link>
          {secondaryLink && (
            <Link
              href={secondaryLink.href}
              className="rounded-md bg-white/10 px-5 py-3 text-base font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              {secondaryLink.text}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
