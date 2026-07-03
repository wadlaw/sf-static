'use server';

import { Resend } from 'resend';
import { ContactEmail } from '~/components/sf/contactemail';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
  const name = formData.get('name') as string;
  const phone = formData.get('phone') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { success: false, error: 'All fields are required.' };
  }

  try {
    await resend.emails.send({
      from: `Contact Form <${process.env.EMAIL_FROM}>`,
      to: `${process.env.EMAIL_TO}`, 
      subject: `New Message from ${name}`,
      // Pass the React component directly into the 'react' property
      react: ContactEmail({ name, phone, email, message }), 
    });

    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to send email.' };
  }
}