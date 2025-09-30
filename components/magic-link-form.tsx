// components/magic-link-form.tsx
"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function MagicLinkForm() {
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email") as string;
    try {
      await authClient.signIn.magicLink({
        email,
        callbackURL: "/dashboard",
        newUserCallbackURL: "/welcome",
      });
      setSent(true);
    } catch (e) {
      console.error("magic-link error", e);
    }
  }

  if (sent) return <p className="text-sm text-green-600">✅ Check your email for the sign-in link.</p>;

  return (
    <form onSubmit={onSubmit} className="space-x-2">
      <input
        type="email"
        name="email"
        placeholder="you@example.com"
        required
        className="border rounded px-3 py-2"
      />
      <button type="submit" className="px-4 py-2 rounded bg-neutral-900 text-white">
        Send Magic Link
      </button>
    </form>
  );
}
