"use client";

import Image from "next/image";
import * as React from "react";
import Link from "next/link";
import { Menu, Phone, Mail } from "lucide-react";

import { Button } from "~/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "~/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "~/components/ui/sheet";

// Define your navigation items in one place
const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Fire Extinguishers",
    href: "/extinguishers",
    description:
      "We supply, strategically install, and service the extinguishers you require.",
  },
  {
    title: "Dry Risers",
    href: "/risers",
    description: "We Install and rigorously test these vital systems.",
  },
  {
    title: "Wet Risers",
    href: "/risers",
    description:
      "Ensure the Fire service has access to high-pressure water when it is most needed.",
  },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 w-full border-b backdrop-blur">
      <div className="flex w-full flex-col bg-[#1A3254]">
        <div className="flex h-10 items-center justify-between px-4 text-white">
          <Link href={`tel:${process.env.NEXT_PUBLIC_CONTACT_PHONE}`}>
            <div className="flex">
              <Phone className="mr-2" />
              <span className="text-sm font-bold md:text-lg">
                {process.env.NEXT_PUBLIC_CONTACT_PHONE}
              </span>
            </div>
          </Link>
          <Link href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>
            <div className="flex">
              <Mail className="mr-2" />
              <span className="text-sm font-bold md:text-lg">
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
              </span>
            </div>
          </Link>
        </div>
      </div>
      <div className="flex h-14 w-full items-center justify-between px-4">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="flex items-center space-x-2 text-xl font-bold"
        >
          <Image
            src={"/logo-transparent.png"}
            alt="Standard Fire Logo"

            priority
            className="object-cover"
            sizes="100vw"
            height={60}
            width={60}
          />
          <h1 className="font-heading ml-2 text-4xl text-[#1A3254]">
            STANDARD FIRE
          </h1>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <NavigationMenu viewport={false} className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem key={"home"}>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href={"/"}>Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem className="hidden md:flex">
              <NavigationMenuTrigger>Services</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[200px] grid-cols-1 gap-2 md:w-[250px] lg:w-[300px]">
                  {components.map((component) => (
                    <ListItem
                      key={component.title}
                      title={component.title}
                      href={component.href}
                    >
                      {component.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem key={"contact"}>
              <NavigationMenuLink
                asChild
                className={navigationMenuTriggerStyle()}
              >
                <Link href={"/contact"}>Contact</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Action Button (Optional) */}
        {/* <div className="hidden items-center space-x-2 md:flex">
          <Button variant="outline" size="sm">
            Sign In
          </Button>
          <Button size="sm">Get Started</Button>
        </div> */}

        {/* MOBILE NAVIGATION */}
        {/* Visible on mobile, hidden on medium screens and up */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 px-0">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[240px] sm:w-[300px]">
              {/* Screen reader accessibility requirement */}
              <SheetTitle className="mb-4 text-center text-xl font-bold">
                Standard Fire
              </SheetTitle>
              <nav className="m-4 flex flex-col space-y-4">
                <Link
                  key={"Home"}
                  href={"/"}
                  onClick={() => setIsOpen(false)} // Closes the drawer on link click
                  className="hover:text-foreground/80 text-foreground/60 text-base font-medium transition-colors"
                >
                  Home
                </Link>

                {components.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)} // Closes the drawer on link click
                    className="hover:text-foreground/80 text-foreground/60 text-base font-medium transition-colors"
                  >
                    {item.title}
                  </Link>
                ))}
                <Link
                  key={"Contact"}
                  href={"/contact"}
                  onClick={() => setIsOpen(false)} // Closes the drawer on link click
                  className="hover:text-foreground/80 text-foreground/60 text-base font-medium transition-colors"
                >
                  Contact
                </Link>
                <hr className="border-muted my-6" />
                {/* <div className="flex flex-col space-y-2">
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                  <Button className="w-full">Get Started</Button>
                </div> */}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="flex flex-col gap-1 text-sm">
            <div className="leading-none font-medium">{title}</div>
            <div className="text-muted-foreground line-clamp-2">{children}</div>
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
