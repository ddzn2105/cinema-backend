import { Injectable } from "@nestjs/common";
import { CreateFilmeDto } from "./dto/create-filme.dto";
import { UpdateFilmeDto } from "./dto/update-filme.dto";
import { PrismaService } from "../prisma.service";

@Injectable()
export class FilmeService {
  constructor(private prisma: PrismaService) {}

  create(createFilmeDto: CreateFilmeDto) {
    const { cinemaId, ...dadosDoFilme } = createFilmeDto;

    return this.prisma.filme.create({
      data: {
        ...dadosDoFilme,
        ...(cinemaId && { cinema: { connect: { id: cinemaId } } }),
      },
    });
  }

  findAll() {
    return this.prisma.filme.findMany();
  }

  findOne(id: number) {
    return this.prisma.filme.findUnique({
      where: { id },
    });
  }

  update(id: number, updateFilmeDto: UpdateFilmeDto) {
    return this.prisma.filme.update({
      where: { id },
      data: updateFilmeDto,
    });
  }

  remove(id: number) {
    return this.prisma.filme.delete({
      where: { id },
    });
  }
}
