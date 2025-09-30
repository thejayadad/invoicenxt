"use client";

import { authClient } from "@/lib/auth-client";
import { useState } from "react";

export default function SignInPage() {
  const [emailSent, setEmailSent] = useState(false);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const email = new FormData(form).get("email") as string;

    try {
      await authClient.signIn.magicLink({
        email,
        callbackURL: "/dashboard", // redirect after login
        newUserCallbackURL: "/welcome", // redirect for brand new signups
      });
      setEmailSent(true);
    } catch (err) {
      console.error("Magic link error", err);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50">
      <div className="max-w-md w-full bg-white shadow-md rounded-2xl p-8 space-y-6">
        <h1 className="text-2xl font-semibold text-center">Sign in</h1>

        {/* Google */}
        <button
          onClick={() =>
            authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })
          }
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg shadow"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M21.35 11.1H12v2.8h5.3c-.3 1.6-1.9 4.7-5.3 4.7-3.2 0-5.8-2.7-5.8-6s2.6-6 5.8-6c1.8 0 3 .7 3.7 1.3l2.6-2.5C16.3 3.5 14.3 2.6 12 2.6 6.9 2.6 2.7 6.8 2.7 12s4.2 9.4 9.3 9.4c5.4 0 9-3.8 9-9.2 0-.6-.1-1-.2-1.6z" />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center">
          <div className="flex-grow h-px bg-neutral-200"></div>
          <span className="px-3 text-sm text-neutral-500">or</span>
          <div className="flex-grow h-px bg-neutral-200"></div>
        </div>

        {/* Magic link */}
        {!emailSent ? (
          <form onSubmit={handleMagicLink} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              className="w-full border border-neutral-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-medium px-4 py-2 rounded-lg shadow"
            >
              Send Magic Link
            </button>
          </form>
        ) : (
          <p className="text-center text-sm text-green-600">
            ✅ Check your email for the sign-in link.
          </p>
        )}
      </div>
    </div>
  );
}
