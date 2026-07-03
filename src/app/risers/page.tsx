import Image from "next/image";
import { CardGrid } from "~/components/sf/cardgrid";
import ContactForm from "~/components/sf/contactform";
import { RiserBanner } from "~/components/sf/riserbanner";
import { SplitLayout, SplitLayoutSection } from "~/components/sf/splitlayout";
import { serviceCards } from "~/data/services";

export default function Risers() {
  return (
    <main className="flex flex-col items-center justify-center">
      <RiserBanner />
      <SplitLayout>
        <SplitLayoutSection>
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold">Dry Risers</h2>
            <p className="text-zinc-600">
              In multi-storey buildings over 18 metres, a functioning dry riser
              is the Fire Brigade’s primary lifeline, allowing them to deliver
              vast volumes of water directly to upper floors without dragging
              hoses up stairwells. Because these systems sit empty, they are
              highly vulnerable to unseen pressure leaks, perished washers, and
              vandalism.
            </p>
            <p className="text-zinc-600">
              We offer full-service dry riser solutions, from compliant
              installations to rigorous ongoing maintenance. Our specialist
              engineers conduct the legally required 6-monthly visual checks and
              comprehensive annual 12-bar wet pressure tests using our own
              dedicated fire appliances. We repair failing valves, replace
              missing signage, and issue the immediate compliance certification
              you need to prove your duty of care as a responsible person.
            </p>
          </div>
        </SplitLayoutSection>
        <SplitLayoutSection>
          <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg">
            <Image
              src="/04-dry-risers-concrete.png"
              alt="Dry riser"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </SplitLayoutSection>
      </SplitLayout>
      <SplitLayout>
        <SplitLayoutSection>
          <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg">
            <Image
              src="/wet-riser.png"
              alt="Wet riser"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </SplitLayoutSection>
        <SplitLayoutSection>
          <h2 className="font-heading text-2xl font-bold">Wet Risers</h2>
          <p className="text-zinc-600">
            For high-rise developments and towers exceeding 50 metres, regular
            fire service appliances cannot pump water high enough to fight a
            blaze, making a dedicated wet riser system a strict legal necessity.
            Unlike dry risers, these systems are permanently charged with water
            and rely on complex, heavy-duty pumps and storage tanks to maintain
            constant firefighting pressure across all levels of the building.
            Our highly experienced technicians manage the complete lifecycle of
            wet riser systems.
          </p>
          <p className="text-zinc-600">
            We provide precision installation, routine hydraulic pressure
            testing, and vital maintenance of the integrated pumps, tanks, and
            landing valves.
          </p>
        </SplitLayoutSection>
      </SplitLayout>
      <ContactForm messagePlaceholder="How can we help you with your wet and dry risers?" />
      <CardGrid className="mb-4 px-4" cards={serviceCards} />
    </main>
  );
}
