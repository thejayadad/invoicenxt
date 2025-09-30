// components/signout-btn.tsx
"use client";
import { signOutAction } from "@/lib/sign-out";
import { useTransition } from "react";

export function SignOutButton() {
  const [pending, start] = useTransition();
  return (
    <button
      onClick={() => start(() => signOutAction())}
      disabled={pending}
      className="px-3 py-1.5 rounded bg-neutral-900 text-white disabled:opacity-60"
    >
      {pending ? "Signing out..." : "Sign out"}
    </button>
  );
}
