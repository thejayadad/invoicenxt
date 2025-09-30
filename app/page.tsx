// app/page.tsx
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { GoogleButton } from "@/components/google-btn";
import { MagicLinkForm } from "@/components/magic-link-form";
import { SignOutButton } from "@/components/signout-btn";

export const dynamic = "force-dynamic"; // avoid caching the session

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="p-6 space-y-4">
      {session ? (
        <div className="space-y-2">
          <p className="text-sm">Signed in as <b>{session.user.email}</b></p>
          <SignOutButton />
        </div>
      ) : (
        <div className="space-y-4">
          <GoogleButton />
          <MagicLinkForm />
          <p className="text-sm text-neutral-500">homePage</p>
        </div>
      )}
    </div>
  );
}

