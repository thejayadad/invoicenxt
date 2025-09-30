// Use the React client so you can use hooks like useSession.
import { createAuthClient } from "better-auth/react";
import { magicLinkClient } from "better-auth/client/plugins";

// If your app runs behind a non-root origin (Gitpod/Vercel preview),
// expose the base URL via env. Otherwise you can omit baseURL.
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL, // e.g. https://3000-...gitpod.io
  plugins: [magicLinkClient()],
});

// Convenient re-exports
export const { signIn, signOut, useSession } = authClient;
