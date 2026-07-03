"use client";

import { sendEmail } from "~/components/sf/actions";
import { useActionState } from "react";

import { cn } from "~/lib/utils";

interface ContactFormProps {
  messagePlaceholder?: string;
  className?: string;
}

export default function ContactForm({
  messagePlaceholder,
  className,
}: ContactFormProps) {
  // useActionState handles submission pending state and server response
  const [state, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      return await sendEmail(formData);
    },
    null,
  );

  return (
    <div
      id="contact"
      className={cn(
        "mx-auto mb-6 max-w-xl min-w-sm rounded-lg border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800",
        className,
      )}
    >
      <h2 className="mb-4 text-2xl font-bold">Contact Us</h2>

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input
            type="phone"
            name="phone"
            className="w-full rounded border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded border p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Message</label>
          <textarea
            name="message"
            required
            rows={4}
            placeholder={messagePlaceholder}
            className="w-full rounded border p-2"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-brand-light p-2 text-white transition-colors hover:bg-brand-light-hover disabled:bg-brand-light/40"
        >
          {isPending ? "Sending..." : "Send Message"}
        </button>
      </form>

      {state?.success && (
        <p className="mt-4 text-sm text-green-600">
          Message sent successfully!
        </p>
      )}
      {state?.success === false && (
        <p className="mt-4 text-sm text-red-600">{state.error}</p>
      )}
    </div>
  );
}
