-- CreateEnum
CREATE TYPE "public"."VerificationType" AS ENUM ('EMAIL_VERIFY', 'MAGIC_LINK', 'PASSWORD_RESET', 'CUSTOM');

-- CreateTable
CREATE TABLE "public"."Verification" (
    "id" TEXT NOT NULL,
    "type" "public"."VerificationType" NOT NULL,
    "target" TEXT NOT NULL,
    "userId" TEXT,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "usedAt" TIMESTAMP(3),
    "ip" TEXT,
    "userAgent" TEXT,
    "meta" JSONB NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Verification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Verification_type_target_expiresAt_idx" ON "public"."Verification"("type", "target", "expiresAt");

-- CreateIndex
CREATE INDEX "Verification_userId_idx" ON "public"."Verification"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Verification_type_target_tokenHash_key" ON "public"."Verification"("type", "target", "tokenHash");

-- AddForeignKey
ALTER TABLE "public"."Verification" ADD CONSTRAINT "Verification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
