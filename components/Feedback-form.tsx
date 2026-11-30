"use client";

import { useState, FormEvent } from "react";
import { CONTACT } from "@/utils/site";

type FormStatus = 'idle' | 'pending' | 'ok' | 'error';

export function FeedbackForm() {
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setStatus("pending");
      const myForm = event.currentTarget;
      const formData = new FormData(myForm);
      const body = new URLSearchParams(
        Array.from(formData.entries(), ([key, value]) => [key, String(value)])
      ).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (res.ok) {
        setStatus("ok");
        myForm.reset();
      } else {
        setStatus("error");
        console.error(`Form submission failed: ${res.status} ${res.statusText}`);
      }
    } catch (e) {
      setStatus("error");
      console.error(e);
    }
  };

  return (
    <form
      name="feedback"
      onSubmit={handleFormSubmit}
      className="space-y-6"
      aria-describedby={status === "error" ? "form-error" : undefined}
    >
      <input type="hidden" name="form-name" value="feedback" />
      <p hidden>
        <label>
          Don&apos;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div>
        <label htmlFor="name" className="block text-sm font-semibold text-on-surface mb-2">
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-on-surface mb-2">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="hello@example.com"
          required
          aria-required="true"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-on-surface mb-2">
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell me about your project..."
          rows={4}
          required
          aria-required="true"
        />
      </div>

      <div className="button-wrap pt-2 flex-col items-stretch md:flex-row md:items-center">
        <button
          type="submit"
          disabled={status === "pending"}
          aria-busy={status === "pending"}
          className="btn-primary w-full md:w-auto shrink-0 justify-center whitespace-nowrap cursor-pointer active:scale-95"
        >
          {status === "pending" ? "Sending..." : "Send Message"}
        </button>
        {status === "ok" && (
          <div className="notification text-primary" role="status" aria-live="polite">
            Message sent successfully!
          </div>
        )}
        {status === "error" && (
          <div id="form-error" className="notification text-error" role="alert" aria-live="assertive">
            Something went wrong sending your message. Please try again, or email
            me at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </div>
        )}
      </div>
    </form>
  );
}
