import { IsInt, IsNotEmpty, IsOptional, IsDateString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
export class CreateSessaoDto {
  @ApiProperty({
    description: "Horário de exibição da sessão",
    example: "2023-10-10T19:00:00.000Z",
  })
  @IsDateString(
    {},
    {
      message:
        "O horário de exibição deve ser uma data válida no formato ISO 8601.",
    },
  )
  @IsNotEmpty({ message: "O horário de exibição é obrigatório." })
  horarioExibicao: string | Date;

  @ApiProperty({
    description: "ID do filme a ser exibido na sessão",
    example: 1,
  })
  @IsInt({ message: "O ID do filme deve ser um número inteiro." })
  @IsNotEmpty({ message: "O ID do filme é obrigatório." })
  filmeId: number;

  @ApiProperty({
    description: "ID da sala onde a sessão será exibida",
    example: 1,
  })
  @IsInt({ message: "O ID da sala deve ser um número inteiro." })
  @IsNotEmpty({ message: "O ID da sala é obrigatória." })
  salaId: number;

  @ApiProperty({
    description: "ID do cinema onde a sessão será exibida",
    example: 1,
  })
  @IsInt({ message: "O ID do cinema deve ser um número inteiro." })
  @IsOptional()
  cinemaId?: number;
}
