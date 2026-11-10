"use server";

/**
 * Sends a contact message to the owner's inbox. The destination address lives only in
 * server-side environment variables, so it never appears in the page source.
 */

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
};

export const initialContactFormState: ContactFormState = {
  status: "idle",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TURNSTILE_VERIFY_ENDPOINT =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Verifies the Cloudflare Turnstile token. Local development may run without keys; any
 * deployed build fails closed, so a missing key can never switch spam protection off.
 */
async function passesTurnstile(formData: FormData) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!siteKey && !secret) return process.env.NODE_ENV !== "production";
  if (!secret) return false;

  const token = readField(formData, "cf-turnstile-response");
  if (!token) return false;

  try {
    const response = await fetch(TURNSTILE_VERIFY_ENDPOINT, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch (error) {
    console.error("Turnstile verification failed", error);
    return false;
  }
}

export async function sendContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Hidden honeypot field: real visitors never fill it, many bots do.
  if (readField(formData, "website")) {
    return { status: "success", message: "Thanks. Your message has been sent." };
  }

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");
  const errors: NonNullable<ContactFormState["errors"]> = {};

  if (name.length < 2 || name.length > 80) errors.name = "Please enter your name.";
  if (!EMAIL_PATTERN.test(email) || email.length > 254)
    errors.email = "Please enter a valid email address.";
  if (message.length < 10 || message.length > 3000)
    errors.message = "Please write a message between 10 and 3,000 characters.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", errors };
  }

  if (!(await passesTurnstile(formData))) {
    return {
      status: "error",
      message: "Verification didn’t complete. Please try sending again.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const turnstileReady =
    Boolean(process.env.TURNSTILE_SECRET_KEY) || process.env.NODE_ENV !== "production";
  if (!apiKey || !to || !turnstileReady) {
    return {
      status: "error",
      message: "The contact form isn’t available right now. Please try again later.",
    };
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? "RamsesCode.dev <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New message from ${name} via ramsescode.dev`,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    });

    if (!response.ok) {
      console.error("Contact form delivery failed with status", response.status);
      return {
        status: "error",
        message: "Your message couldn’t be sent. Please try again in a moment.",
      };
    }
  } catch (error) {
    console.error("Contact form delivery failed", error);
    return {
      status: "error",
      message: "Your message couldn’t be sent. Please try again in a moment.",
    };
  }

  return { status: "success", message: "Thanks. Your message has been sent." };
}
