import { IsInt, IsNotEmpty, IsOptional, IsObject } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateSalaDto {
  @ApiProperty({
    description: "Número da sala",
    example: 1,
  })
  @IsInt({ message: "O número da sala deve ser um número inteiro." })
  @IsNotEmpty({ message: "O número da sala é obrigatório." })
  numero: number;

  @ApiProperty({
    description: "Capacidade da sala",
    example: 100,
  })
  @IsInt({ message: "A capacidade deve ser um número inteiro." })
  @IsNotEmpty({ message: "A capacidade da sala é obrigatória." })
  capacidade: number;

  // Como o Prisma espera um Json, no TypeScript tipamos como um Objeto Genérico (Record<string, any>) ou apenas 'any'
  @ApiProperty({
    description: "Layout das poltronas",
    example: {
      "1": { id: 1, disponivel: true },
      "2": { id: 2, disponivel: false },
    },
  })
  @IsObject({
    message: "O layout das poltronas deve ser um objeto JSON válido.",
  })
  @IsOptional()
  poltronas?: Record<string, any>;

  @ApiProperty({
    description: "ID do cinema",
    example: 1,
  })
  @IsInt()
  @IsNotEmpty({ message: "O ID do cinema é obrigatório." })
  cinemaId: number;
}
