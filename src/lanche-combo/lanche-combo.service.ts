import { Injectable } from "@nestjs/common";
import { CreateLancheComboDto } from "./dto/create-lanche-combo.dto";
import { UpdateLancheComboDto } from "./dto/update-lanche-combo.dto";
import { PrismaService } from "../prisma.service";
@Injectable()
export class LancheComboService {
  constructor(private readonly prisma: PrismaService) {}

  create(createLancheComboDto: CreateLancheComboDto) {
    return this.prisma.lancheCombo.create({
      data: {
        nome: createLancheComboDto.nome,
        descricao: createLancheComboDto.descricao,
        valorUnitario: createLancheComboDto.valorUnitario,
        qtUnidade: createLancheComboDto.qtUnidade,
        subTotal: createLancheComboDto.subTotal,
        pedidoId: createLancheComboDto.pedidoId,
      },
    });
  }

  findAll() {
    return this.prisma.lancheCombo.findMany();
  }

  findOne(id: number) {
    return this.prisma.lancheCombo.findUnique({
      where: { id },
    });
  }

  update(id: number, updateLancheComboDto: UpdateLancheComboDto) {
    return this.prisma.lancheCombo.update({
      where: { id },
      data: {
        nome: updateLancheComboDto.nome,
        descricao: updateLancheComboDto.descricao,
        valorUnitario: updateLancheComboDto.valorUnitario,
        qtUnidade: updateLancheComboDto.qtUnidade,
        subTotal: updateLancheComboDto.subTotal,
        pedidoId: updateLancheComboDto.pedidoId,
      },
    });
  }

  remove(id: number) {
    return this.prisma.lancheCombo.delete({
      where: { id },
    });
  }
}
