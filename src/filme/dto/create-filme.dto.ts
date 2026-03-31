import {
  IsString,
  IsInt,
  IsOptional,
  IsNotEmpty,
  IsDateString,
  IsEnum,
} from "class-validator";
import { Genero } from "../../generated/prisma/client";
import { ApiProperty } from "@nestjs/swagger";

export class CreateFilmeDto {
  @ApiProperty({ example: "Inception", description: "Título do filme" })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({
    example: "Um ladrão que invade os sonhos das pessoas para roubar segredos.",
    description: "Sinopse do filme",
  })
  @IsString()
  @IsOptional()
  sinopse?: string;

  @ApiProperty({ example: "PG-13", description: "Classificação indicativa" })
  @IsString()
  @IsNotEmpty()
  classificacao: string;

  @ApiProperty({ example: 148, description: "Duração do filme em minutos" })
  @IsInt()
  @IsNotEmpty()
  duracao: number;

  @ApiProperty({
    example: "Leonardo DiCaprio, Joseph Gordon-Levitt",
    description: "Elenco principal do filme",
  })
  @IsString()
  @IsOptional()
  elenco?: string;

  @ApiProperty({
    example: "Ação",
    description: "Gênero do filme",
    enum: Genero,
  })
  @IsEnum(Genero)
  @IsNotEmpty()
  genero: Genero;

  @ApiProperty({
    example: "2024-07-01T00:00:00Z",
    description: "Data de início da exibição do filme",
  })
  @IsDateString()
  @IsOptional()
  dataInicialExibicao?: string | Date;

  @ApiProperty({
    example: "2024-07-31T23:59:59Z",
    description: "Data de finalização da exibição do filme",
  })
  @IsDateString()
  @IsOptional()
  dataFinalExibicao?: string | Date;

  @ApiProperty({
    example: 1,
    description: "ID do cinema onde o filme será exibido",
  })
  @IsInt()
  @IsOptional()
  cinemaId?: number;
}
