import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePedidoDto } from "./dto/create-pedido.dto";
import { UpdatePedidoDto } from "./dto/update-pedido.dto";
import { PrismaService } from "../prisma.service";

@Injectable()
export class PedidoService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    // Calcular o valor total dinamicamente
    const valorTotalCalculado = this.calcularValorTotal(
      createPedidoDto.ingressos,
      createPedidoDto.lanches,
    );

    return this.prismaService.pedido.create({
      data: {
        qtInteira: createPedidoDto.qtInteira,
        qtMeia: createPedidoDto.qtMeia,
        valorTotal: valorTotalCalculado,

        ingressos: {
          // Ajustado para os atributos reais do model Ingresso
          create: createPedidoDto.ingressos?.map((ingresso) => ({
            valorInteira: ingresso.valorInteira,
            valorMeia: ingresso.valorMeia,
            sessaoId: ingresso.sessaoId,
          })),
        },

        lanches: {
          create: createPedidoDto.lanches?.map((lanche) => ({
            nome: lanche.nome,
            descricao: lanche.descricao,
            valorUnitario: lanche.valorUnitario,
            qtUnidade: lanche.qtUnidade,
            subTotal: lanche.valorUnitario * lanche.qtUnidade,
          })),
        },
      },
      // include para retornar o pedido completo já com os itens criados
      include: {
        ingressos: true,
        lanches: true,
      },
    });
  }

  findAll() {
    return this.prismaService.pedido.findMany({
      include: { ingressos: true, lanches: true }, // Retorna os itens junto com o pedido
    });
  }

  findOne(id: number) {
    return this.prismaService.pedido.findUnique({
      where: { id },
      include: { ingressos: true, lanches: true },
    });
  }

  async update(id: number, updatePedidoDto: UpdatePedidoDto) {
    // Para atualizar, busca o pedido atual primeiro
    const pedidoAtual = await this.prismaService.pedido.findUnique({
      where: { id },
      include: { ingressos: true, lanches: true },
    });

    if (!pedidoAtual) {
      throw new NotFoundException("Pedido não encontrado");
    }

    // Se vir novos itens no DTO, calcula o novo total. Se não, mantem o antigo.
    const novoValorTotal = this.calcularValorTotal(
      updatePedidoDto.ingressos || pedidoAtual.ingressos,
      updatePedidoDto.lanches || pedidoAtual.lanches,
    );

    return this.prismaService.pedido.update({
      where: { id },
      data: {
        qtInteira: updatePedidoDto.qtInteira,
        qtMeia: updatePedidoDto.qtMeia,
        valorTotal: novoValorTotal,
        ingressos: {
          update: updatePedidoDto.ingressos
            ?.filter((i: any) => i.id)
            .map((ingresso: any) => ({
              where: { id: ingresso.id },
              data: {
                valorInteira: ingresso.valorInteira,
                valorMeia: ingresso.valorMeia,
                sessaoId: ingresso.sessaoId,
              },
            })),
        },
        lanches: {
          update: updatePedidoDto.lanches
            ?.filter((l: any) => l.id)
            .map((lanche: any) => ({
              where: { id: lanche.id },
              data: {
                nome: lanche.nome,
                descricao: lanche.descricao,
                valorUnitario: lanche.valorUnitario,
                qtUnidade: lanche.qtUnidade,
                subTotal: (lanche.valorUnitario || 0) * (lanche.qtUnidade || 0),
              },
            })),
        },
      },
    });
  }

  remove(id: number) {
    return this.prismaService.pedido.delete({
      where: { id },
    });
  }

  // ==========================================================
  // LÓGICA DE NEGÓCIO: CÁLCULO DE VALORES
  // ==========================================================
  private calcularValorTotal(
    ingressos: any[] = [],
    lanches: any[] = [],
  ): number {
    let total = 0;

    // 1. Soma os Lanches (Valor Unitário * Quantidade)
    if (lanches && lanches.length > 0) {
      const somaLanches = lanches.reduce((acc, lanche) => {
        return acc + lanche.valorUnitario * lanche.qtUnidade;
      }, 0);
      total += somaLanches;
    }

    // 2. Soma os Ingressos (Valor Inteira + Valor Meia)
    if (ingressos && ingressos.length > 0) {
      const somaIngressos = ingressos.reduce((acc, ingresso) => {
        return acc + (ingresso.valorInteira || 0) + (ingresso.valorMeia || 0);
      }, 0);
      total += somaIngressos;
    }

    return total;
  }
}
