// src/lib/auth.ts
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { magicLink } from "better-auth/plugins";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "@prisma/client";

import { Resend } from "resend";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

// --- Env
const FROM = "Acme <onboarding@resend.dev>"; // resend quick-start sender
const RESEND_KEY = process.env.RESEND_API_KEY || "";
const resend = RESEND_KEY ? new Resend(RESEND_KEY) : null;

// Mailtrap fallback (optional, great for dev)
const mailtrap =
  process.env.MAILTRAP_USER && process.env.MAILTRAP_PASS
    ? nodemailer.createTransport({
        host: process.env.MAILTRAP_HOST || "smtp.mailtrap.io",
        port: Number(process.env.MAILTRAP_PORT || 587),
        auth: { user: process.env.MAILTRAP_USER!, pass: process.env.MAILTRAP_PASS! },
      })
    : null;

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),

  // Map to your Prisma column names where they differ from BA defaults
  account: {
    fields: {
      accountId: "providerAccountId",
      providerId: "provider",
      accessToken: "accessToken",
      refreshToken: "refreshToken",
      idToken: "idToken",
      accessTokenExpiresAt: "accessTokenExpiresAt",
      scope: "scope",
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    },
  },
  session: {
    fields: {
      expiresAt: "expires",
      token: "token",
      ipAddress: "ipAddress",
      userAgent: "userAgent",
      createdAt: "createdAt",
      updatedAt: "updatedAt",
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    },
  },

  plugins: [
    magicLink({
      async sendMagicLink({ email, url }) {
        try {
          if (resend) {
            const r = await resend.emails.send({
              from: FROM, // 'Acme <onboarding@resend.dev>' works without domain verification
              to: email,
              subject: "Your sign-in link",
              html: `<p>Click to sign in: <a href="${url}">${url}</a></p>`,
              text: url,
            });
            console.log("[magicLink] Resend:", r);
            return;
          }
          if (mailtrap) {
            const info = await mailtrap.sendMail({
              from: FROM,
              to: email,
              subject: "Your sign-in link",
              html: `<a href="${url}">${url}</a>`,
              text: url,
            });
            console.log("[magicLink] Mailtrap messageId:", info.messageId);
            return;
          }
          console.warn("[magicLink] No mailer configured. Link:", url);
        } catch (err) {
          console.error("[magicLink] send failed:", err);
          // do not rethrow to avoid 500s during auth flow
        }
      },
    }),
    nextCookies(),
  ],
});
