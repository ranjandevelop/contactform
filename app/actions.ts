'use server'

import { Resend } from "resend";

type FormState = {
  error: string | null;
  success: string | null;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContactForm(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");

  if (!name || !email || !message) {
    return {
      error: "Please fill in your name, email, and message.",
      success: null,
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      error: "Please enter a valid email address.",
      success: null,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;

  if (!apiKey || !from) {
    return {
      error:
        "Email delivery is not configured yet. Set RESEND_API_KEY and RESEND_FROM.",
      success: null,
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: ["ranjankwork@gmail.com"],
      replyTo: email,
      subject: `New contact form submission from ${name}`,
      text: [
        "A user submitted the contact form.",
        "",
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <p>A user submitted the contact form.</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("Contact form email failed", error);

      return {
        error: "We couldn't send your message right now. Please try again.",
        success: null,
      };
    }

    return {
      error: null,
      success: "Thanks. Your message has been sent.",
    };
  } catch (error) {
    console.error("Contact form email failed", error);

    return {
      error: "We couldn't send your message right now. Please try again.",
      success: null,
    };
  }
}
