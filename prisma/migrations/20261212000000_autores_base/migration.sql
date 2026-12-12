-- Autores: base nueva.
-- Reemplaza la tabla Business (datos de Google Business / mock) por Site,
-- con slug público, estado de publicación, tema y contenido editable.
-- Los usuarios existentes se conservan.

-- DropForeignKey
ALTER TABLE "public"."Business" DROP CONSTRAINT "Business_userId_fkey";

-- DropTable
DROP TABLE "public"."Business";

-- AlterTable
ALTER TABLE "public"."User" ADD COLUMN "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- CreateEnum
CREATE TYPE "public"."SiteStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateTable
CREATE TABLE "public"."Site" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "status" "public"."SiteStatus" NOT NULL DEFAULT 'DRAFT',
    "theme" TEXT NOT NULL DEFAULT 'base',
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ownerId" TEXT NOT NULL,

    CONSTRAINT "Site_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Site_slug_key" ON "public"."Site"("slug");

-- CreateIndex
CREATE INDEX "Site_ownerId_idx" ON "public"."Site"("ownerId");

-- AddForeignKey
ALTER TABLE "public"."Site" ADD CONSTRAINT "Site_ownerId_fkey" FOREIGN KEY ("ownerId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
