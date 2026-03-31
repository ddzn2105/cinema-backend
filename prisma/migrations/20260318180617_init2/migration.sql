-- DropForeignKey
ALTER TABLE "Filme" DROP CONSTRAINT "Filme_cinemaId_fkey";

-- DropForeignKey
ALTER TABLE "Ingresso" DROP CONSTRAINT "Ingresso_pedidoId_fkey";

-- DropForeignKey
ALTER TABLE "LancheCombo" DROP CONSTRAINT "LancheCombo_pedidoId_fkey";

-- DropForeignKey
ALTER TABLE "Sala" DROP CONSTRAINT "Sala_cinemaId_fkey";

-- DropForeignKey
ALTER TABLE "Sessao" DROP CONSTRAINT "Sessao_cinemaId_fkey";

-- AlterTable
ALTER TABLE "Filme" ALTER COLUMN "sinopse" DROP NOT NULL,
ALTER COLUMN "elenco" DROP NOT NULL,
ALTER COLUMN "dataInicialExibicao" DROP NOT NULL,
ALTER COLUMN "dataFinalExibicao" DROP NOT NULL,
ALTER COLUMN "cinemaId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Ingresso" ALTER COLUMN "pedidoId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "LancheCombo" ALTER COLUMN "pedidoId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Sala" ALTER COLUMN "poltronas" DROP NOT NULL,
ALTER COLUMN "cinemaId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Sessao" ALTER COLUMN "cinemaId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Filme" ADD CONSTRAINT "Filme_cinemaId_fkey" FOREIGN KEY ("cinemaId") REFERENCES "Cinema"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sala" ADD CONSTRAINT "Sala_cinemaId_fkey" FOREIGN KEY ("cinemaId") REFERENCES "Cinema"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Sessao" ADD CONSTRAINT "Sessao_cinemaId_fkey" FOREIGN KEY ("cinemaId") REFERENCES "Cinema"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LancheCombo" ADD CONSTRAINT "LancheCombo_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "Pedido"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Ingresso" ADD CONSTRAINT "Ingresso_pedidoId_fkey" FOREIGN KEY ("pedidoId") REFERENCES "Pedido"("id") ON DELETE SET NULL ON UPDATE CASCADE;
