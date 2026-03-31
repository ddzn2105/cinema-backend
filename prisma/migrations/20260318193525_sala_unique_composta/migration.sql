/*
  Warnings:

  - A unique constraint covering the columns `[numero,cinemaId]` on the table `Sala` will be added. If there are existing duplicate values, this will fail.
  - Made the column `cinemaId` on table `Sala` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Sala" DROP CONSTRAINT "Sala_cinemaId_fkey";

-- DropIndex
DROP INDEX "Sala_numero_key";

-- AlterTable
ALTER TABLE "Sala" ALTER COLUMN "cinemaId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Sala_numero_cinemaId_key" ON "Sala"("numero", "cinemaId");

-- AddForeignKey
ALTER TABLE "Sala" ADD CONSTRAINT "Sala_cinemaId_fkey" FOREIGN KEY ("cinemaId") REFERENCES "Cinema"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
