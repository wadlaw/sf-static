import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";
import * as React from "react";

interface ContactEmailProps {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export const ContactEmail = ({
  name,
  phone,
  email,
  message,
}: ContactEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>New message from {name} via the website contact form</Preview>
      <Tailwind>
        <Body className="mx-auto my-auto bg-slate-50 font-sans">
          <Container className="mx-auto my-[40px] max-w-[560px] rounded-lg bg-white p-6 shadow-sm">
            <Heading className="m-0 mb-4 text-[24px] font-semibold text-slate-900">
              New Contact Form Submission
            </Heading>

            {/* Amended text using &apos; to prevent JSX apostrophe parsing errors */}
            <Text className="m-0 mb-6 text-[16px] leading-[24px] text-slate-600">
              You have received a new message from your website&apos;s contact
              form.
            </Text>

            <Section className="rounded-md border border-solid border-slate-200 bg-slate-50 p-6">
              <Text className="m-0 mb-1 text-[11px] font-bold tracking-wider text-slate-400">
                FROM
              </Text>
              <Text className="m-0 mb-4 text-[15px] break-all text-slate-800">
                <strong>{name}</strong> &lt;{email}&gt;
              </Text>
              <Text>{phone}</Text>

              <Hr className="my-4 border-slate-200" />

              <Text className="m-0 mb-1 text-[11px] font-bold tracking-wider text-slate-400">
                MESSAGE
              </Text>
              <Text className="m-0 text-[15px] leading-[22px] wrap-break-word whitespace-pre-wrap text-slate-800">
                {message}
              </Text>
            </Section>

            <Text className="m-0 mt-6 text-center text-[12px] leading-[16px] text-slate-400">
              Sent via the Standard Fire website contact form.
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default ContactEmail;
