import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#1A3254] text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 md:flex md:items-center md:justify-between lg:px-8">
        {/* Company Name & Branding */}
        <div className="flex flex-col items-center justify-center md:order-1 md:items-start">
          <Link
            href="/"
            className="font-heading text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-80"
          >
            Standard Fire
          </Link>
          <p className="mt-2 text-center text-xs leading-5 text-white/70 md:text-left">
            &copy; {currentYear} Standard Fire Ltd. All rights reserved.
          </p>
        </div>

        {/* Navigation Links */}
        <div className="mt-8 md:order-2 md:mt-0">
          <nav
            className="flex flex-wrap justify-center gap-x-6 gap-y-4 text-sm font-medium"
            aria-label="Footer"
          >
            <Link
              href="/extinguishers"
              className="transition-opacity hover:opacity-80"
            >
              Extinguishers
            </Link>
            <Link
              href="/risers"
              className="transition-opacity hover:opacity-80"
            >
              Dry Risers
            </Link>
            <Link
              href="/risers"
              className="transition-opacity hover:opacity-80"
            >
              Wet Risers
            </Link>
            <Link
              href="/contact"
              className="transition-opacity hover:opacity-80"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
