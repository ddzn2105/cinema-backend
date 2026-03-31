import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { CreateIngressoDto } from "./dto/create-ingresso.dto";
import { UpdateIngressoDto } from "./dto/update-ingresso.dto";
import { PrismaService } from "../prisma.service";
import { Prisma } from "src/generated/prisma/client";

@Injectable()
export class IngressoService {
  constructor(private prisma: PrismaService) {}

  async create(createIngressoDto: CreateIngressoDto) {
    const { valorInteira, valorMeia, sessaoId, pedidoId } = createIngressoDto;

    await this.verificarDisponibilidadeDeIngressos(sessaoId);

    return this.prisma.ingresso.create({
      data: createIngressoDto as Prisma.IngressoUncheckedCreateInput,
    });
  }

  findAll() {
    return this.prisma.ingresso.findMany();
  }

  findOne(id: number) {
    return this.prisma.ingresso.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: number, updateIngressoDto: UpdateIngressoDto) {
    if (updateIngressoDto.sessaoId) {
      await this.verificarDisponibilidadeDeIngressos(
        updateIngressoDto.sessaoId,
      );
    }

    return this.prisma.ingresso.update({
      where: { id },
      data: updateIngressoDto as Prisma.IngressoUncheckedUpdateInput,
    });
  }

  remove(id: number) {
    return this.prisma.ingresso.delete({
      where: {
        id,
      },
    });
  }

  private async verificarDisponibilidadeDeIngressos(sessaoId: number) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id: sessaoId },
      include: {
        sala: true, // Inclui a sala para acessar a capacidade
        _count: {
          select: {
            ingressos: true,
          },
        }, // Inclui os ingressos para contar quantos já foram vendidos
      },
    });

    if (!sessao) {
      throw new NotFoundException("Sessão não encontrada");
    }
    if (sessao._count.ingressos >= sessao.sala.capacidade) {
      throw new BadRequestException(
        "Não há mais ingressos disponíveis para esta sessão",
      );
    }
  }
}
