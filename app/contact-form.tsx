'use client'

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

import { submitContactForm } from "./actions";

const initialFormState = {
  error: null,
  success: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Sending..." : "Send message"}
    </button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(
    submitContactForm,
    initialFormState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-[var(--foreground)]">
            Name
          </span>
          <input
            type="text"
            name="name"
            placeholder="Your name"
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-black/35 focus:border-[var(--accent)]"
            required
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium text-[var(--foreground)]">
            Email
          </span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-black/35 focus:border-[var(--accent)]"
            required
          />
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium text-[var(--foreground)]">
          Message
        </span>
        <textarea
          name="message"
          rows={6}
          placeholder="Tell me a bit about what you need."
          className="w-full rounded-3xl border border-black/10 bg-white px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-black/35 focus:border-[var(--accent)]"
          required
        />
      </label>

      {state.error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      {state.success ? (
        <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {state.success}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
