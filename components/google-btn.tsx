"use client";
import { authClient } from "@/lib/auth-client";

export function GoogleButton() {
  return (
    <button onClick={() => authClient.signIn.social({ provider: "google" })}>
      Continue with Google
    </button>
  );
}


