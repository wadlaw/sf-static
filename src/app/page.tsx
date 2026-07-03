import Image from "next/image";
import { CardGrid } from "~/components/sf/cardgrid";
import ContactForm from "~/components/sf/contactform";
import { serviceCards } from "~/data/services";

import { HomepageBanner } from "~/components/sf/homepagebanner";
import { SplitLayout, SplitLayoutSection } from "~/components/sf/splitlayout";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center">
      <div className="flex w-full flex-col items-center justify-center gap-0">
        <HomepageBanner />
        <SplitLayout>
          <SplitLayoutSection>
            <div className="space-y-4">
              <h2 className="font-heading text-2xl font-bold">Our Services</h2>
              <p className="text-zinc-600">
                Navigating UK fire safety legislation can be complex, but
                ensuring the safety of your premises shouldn&apos;t be a burden.
                As your dedicated fire protection partner, we provide a
                complete, 360-degree service designed to keep your business
                fully compliant with the Regulatory Reform (Fire Safety) Order
                2005. Whether you are managing a single office block or a
                property portfolio, we eliminate the stress of compliance by
                managing everything under one roof.
              </p>
              <p className="text-zinc-600">
                From initial fire risk assessments and bespoke system design to
                the meticulous installation and ongoing maintenance of
                extinguishers, and riser systems, our team handles it all. Our
                highly trained, accredited engineers are committed to the
                highest British Standards, delivering transparent, reliable, and
                cost-effective solutions that protect your people, safeguard
                your assets, and provide total peace of mind for the
                &quot;Responsible Person&quot; within your organisation.
              </p>
            </div>
          </SplitLayoutSection>
          <SplitLayoutSection hideOnMobile>
            <Image
              src="/checks.jpg"
              alt="Dry riser"
              width={600}
              height={400}
              className="h-full w-full rounded-lg object-cover"
            />
          </SplitLayoutSection>
        </SplitLayout>

        <CardGrid className="mb-4 px-4" cards={serviceCards} />
        <ContactForm messagePlaceholder="How can we help you with your fire safety needs?" />
        {/* <h1 className="text-5xl font-extrabold tracking-tight sm:text-[5rem]">
          Create <span className="text-[hsl(280,100%,70%)]">T3</span> App
        </h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-8">
          <Link
            className="flex max-w-xs flex-col gap-4 rounded-xl bg-white/10 p-4 hover:bg-white/20"
            href="https://create.t3.gg/en/usage/first-steps"
            target="_blank"
          >
            <h3 className="text-2xl font-bold">First Steps →</h3>
            <div className="text-lg">
              Just the basics - Everything you need to know to set up your
              database and authentication.
            </div>
          </Link>
          <Link
            className="flex max-w-xs flex-col gap-4 rounded-xl bg-white/10 p-4 hover:bg-white/20"
            href="https://create.t3.gg/en/introduction"
            target="_blank"
          >
            <h3 className="text-2xl font-bold">Documentation →</h3>
            <div className="text-lg">
              Learn more about Create T3 App, the libraries it uses, and how to
              deploy it.
            </div>
          </Link>
        </div> */}
      </div>
    </main>
  );
}
