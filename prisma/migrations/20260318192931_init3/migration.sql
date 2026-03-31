/*
  Warnings:

  - A unique constraint covering the columns `[numero]` on the table `Sala` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Sala_numero_key" ON "Sala"("numero");
