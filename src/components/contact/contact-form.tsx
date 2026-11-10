"use client";

import { useActionState, useEffect } from "react";
import Script from "next/script";
import { Send } from "lucide-react";
import { initialContactFormState, sendContactMessage } from "@/app/actions/contact";

const TURNSTILE_SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js";
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: { reset: () => void };
  }
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialContactFormState,
  );

  // Turnstile tokens are single-use, so issue a fresh one after every attempt.
  useEffect(() => {
    if (state.status !== "idle") window.turnstile?.reset();
  }, [state]);

  return (
    <form className="contact-form" action={formAction}>
      <div className="contact-form-row">
        <label className="contact-field">
          <span>Name</span>
          <input
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            required
            aria-invalid={Boolean(state.errors?.name)}
            aria-describedby={state.errors?.name ? "contact-name-error" : undefined}
          />
          {state.errors?.name && (
            <small id="contact-name-error" className="contact-error">
              {state.errors.name}
            </small>
          )}
        </label>
        <label className="contact-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            aria-invalid={Boolean(state.errors?.email)}
            aria-describedby={state.errors?.email ? "contact-email-error" : undefined}
          />
          {state.errors?.email && (
            <small id="contact-email-error" className="contact-error">
              {state.errors.email}
            </small>
          )}
        </label>
      </div>
      <label className="contact-field">
        <span>Message</span>
        <textarea
          name="message"
          rows={5}
          maxLength={3000}
          required
          aria-invalid={Boolean(state.errors?.message)}
          aria-describedby={state.errors?.message ? "contact-message-error" : undefined}
        />
        {state.errors?.message && (
          <small id="contact-message-error" className="contact-error">
            {state.errors.message}
          </small>
        )}
      </label>
      {/* Honeypot: hidden from people and screen readers; bots tend to fill every field. */}
      <div className="contact-honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {TURNSTILE_SITE_KEY && (
        <>
          <Script src={TURNSTILE_SCRIPT} strategy="afterInteractive" />
          <div
            className="cf-turnstile"
            data-sitekey={TURNSTILE_SITE_KEY}
            data-theme="dark"
          />
        </>
      )}
      <div className="contact-form-footer">
        <button className="button button--primary" type="submit" disabled={pending}>
          <Send size={16} aria-hidden="true" />
          {pending ? "Sending…" : "Send message"}
        </button>
        <p
          className={`contact-status-message contact-status-message--${state.status}`}
          role="status"
          aria-live="polite"
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
