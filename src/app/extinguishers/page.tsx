import Image from "next/image";
import { CardGrid } from "~/components/sf/cardgrid";
import ContactForm from "~/components/sf/contactform";
import { ExtinguisherBanner } from "~/components/sf/extinguisherbanner";
import { SplitLayout, SplitLayoutSection } from "~/components/sf/splitlayout";
import { serviceCards } from "~/data/services";

export default function Extinguishers() {
  return (
    <main className="flex flex-col items-center justify-center">
      <ExtinguisherBanner />
      <SplitLayout>
        <SplitLayoutSection>
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold">Our Services</h2>
            <p className="text-zinc-600">
              Having the right fire extinguishers on-site is a strict legal
              requirement, but simply having them mounted on a wall isn&apos;t
              enough. Our engineers take the guesswork out of your fire strategy
              by matching the exact extinguisher types—whether water, foam, CO2,
              dry powder, or wet chemical—to your specific commercial risks.
            </p>
            <p className="text-zinc-600">
              From the initial site survey and strategic installation to your
              mandatory annual servicing and 5-year discharge tests, we ensure
              your equipment is always fully operational, legally compliant, and
              clearly signed. Don&apos;t risk failed equipment or regulatory
              fines; let our expert team manage your complete fire extinguisher
              inventory so you can focus on running your business
            </p>
          </div>
        </SplitLayoutSection>
        <SplitLayoutSection>
          <Image
            src="/03-red-fire-extinguisher-closeup.jpg"
            alt="Dry riser"
            width={600}
            height={400}
            className="h-full w-full rounded-lg object-cover"
          />
        </SplitLayoutSection>
      </SplitLayout>
      <ContactForm messagePlaceholder="Tell us about your fire extinguisher requirements" />
      <CardGrid className="mb-4 px-4" cards={serviceCards} />
    </main>
  );
}
