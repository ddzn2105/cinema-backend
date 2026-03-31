import { Injectable } from "@nestjs/common";
import { CreateSessaoDto } from "./dto/create-sessao.dto";
import { UpdateSessaoDto } from "./dto/update-sessao.dto";
import { PrismaService } from "../prisma.service";
import { NotFoundException, ConflictException } from "@nestjs/common";

@Injectable()
export class SessaoService {
  constructor(private prisma: PrismaService) {}
  async create(createSessaoDto: CreateSessaoDto) {
    const { horarioExibicao, filmeId, salaId, cinemaId } = createSessaoDto;

    // Converte a string que vem do DTO para um objeto Date
    const inicioNovaSessao = new Date(horarioExibicao);

    await this.verificarConflitoDeHorario(salaId, filmeId, inicioNovaSessao);

    // Se passou pela verificação, pode criar tranquilamente!
    return this.prisma.sessao.create({
      data: {
        horarioExibicao: inicioNovaSessao,
        filmeId,
        salaId,
        cinemaId,
      },
    });
  }

  findAll() {
    return this.prisma.sessao.findMany();
  }

  findOne(id: number) {
    return this.prisma.sessao.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateSessaoDto: UpdateSessaoDto) {
    // Busca a sessão atual para garantir que os dados existem caso o DTO venha parcial
    const sessaoAtual = await this.prisma.sessao.findUnique({ where: { id } });
    if (!sessaoAtual) throw new NotFoundException("Sessão não encontrada");

    const salaId = updateSessaoDto.salaId || sessaoAtual.salaId;
    const filmeId = updateSessaoDto.filmeId || sessaoAtual.filmeId;
    const inicioNovaSessao = updateSessaoDto.horarioExibicao
      ? new Date(updateSessaoDto.horarioExibicao)
      : sessaoAtual.horarioExibicao;

    await this.verificarConflitoDeHorario(
      salaId,
      filmeId,
      inicioNovaSessao,
      id,
    );

    return this.prisma.sessao.update({
      where: { id },
      data: {
        ...updateSessaoDto,
        horarioExibicao: inicioNovaSessao,
      },
    });
  }

  remove(id: number) {
    return this.prisma.sessao.delete({
      where: { id },
    });
  }

  private async verificarConflitoDeHorario(
    salaId: number,
    filmeId: number,
    inicioNovaSessao: Date,
    sessaoIdIgnorada?: number, // Usado no update para não conflitar com ela mesma
  ) {
    // 1. Busca a duração do filme que queremos exibir
    const filme = await this.prisma.filme.findUnique({
      where: { id: filmeId },
    });
    if (!filme) throw new NotFoundException("Filme não encontrado.");

    // Calcula o horário que o novo filme vai acabar (duração em minutos * 60000 milissegundos)
    const tempoDeLimpeza = 20; // 20 minutos de margem para limpar a sala
    const duracaoTotalEmMs = (filme.duracao + tempoDeLimpeza) * 60000;
    const fimNovaSessao = new Date(
      inicioNovaSessao.getTime() + duracaoTotalEmMs,
    );

    // 2. Busca todas as sessões daquela sala (incluindo o filme para sabermos a duração delas)
    const sessoesDaSala = await this.prisma.sessao.findMany({
      where: {
        salaId,
        ...(sessaoIdIgnorada && { id: { not: sessaoIdIgnorada } }), // Ignora o ID atual no update
      },
      include: { filme: true },
    });

    // 3. Verifica se existe alguma interseção de horários
    const existeConflito = sessoesDaSala.some((sessaoExistente) => {
      const inicioExistente = sessaoExistente.horarioExibicao;

      const duracaoExistenteEmMs =
        (sessaoExistente.filme.duracao + tempoDeLimpeza) * 60000;
      const fimExistente = new Date(
        inicioExistente.getTime() + duracaoExistenteEmMs,
      );

      // A mágica matemática da colisão acontece aqui:
      return inicioExistente < fimNovaSessao && fimExistente > inicioNovaSessao;
    });

    if (existeConflito) {
      throw new ConflictException(
        "Conflito de horário! Já existe uma sessão agendada para esta sala neste período.",
      );
    }
  }
}
