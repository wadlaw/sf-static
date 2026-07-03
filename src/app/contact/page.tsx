import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { type Metadata } from "next";

import { CardGrid } from "~/components/sf/cardgrid";
import ContactForm from "~/components/sf/contactform";
import { SplitLayout, SplitLayoutSection } from "~/components/sf/splitlayout";
import { serviceCards } from "~/data/services";
import { env } from "~/env";

export const metadata: Metadata = {
  title: "Contact Us | Standard Fire Limited",
  description: "Get in touch with Standard Fire for fire protection services.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col items-center justify-center">
      <SplitLayout>
        <SplitLayoutSection>
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold">Get in Touch</h2>
            <p className="text-zinc-600">
              Whether you need a site survey, annual servicing, or advice on
              fire protection compliance, our team is ready to help.
            </p>
            <Link
              href={`tel:${env.CONTACT_PHONE}`}
              className="flex items-center gap-2 text-lg font-medium text-[#1A3254] hover:underline"
            >
              <Phone className="h-5 w-5" />
              {env.CONTACT_PHONE}
            </Link>
            <Link
              href={`mailto:${env.CONTACT_EMAIL}`}
              className="flex items-center gap-2 text-lg font-medium text-[#1A3254] hover:underline"
            >
              <Mail className="h-5 w-5" />
              {env.CONTACT_EMAIL}
            </Link>
          </div>
        </SplitLayoutSection>
        <SplitLayoutSection>
          <ContactForm
            className="w-full min-w-0"
            messagePlaceholder="How can we help you?"
          />
        </SplitLayoutSection>
      </SplitLayout>
      <CardGrid className="mb-4 px-4" cards={serviceCards} />
    </main>
  );
}
