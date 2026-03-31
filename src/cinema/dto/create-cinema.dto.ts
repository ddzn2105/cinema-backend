import { IsNotEmpty, IsString } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCinemaDto {
  @ApiProperty({ example: "CineMax", description: "Nome do cinema" })
  @IsNotEmpty()
  @IsString()
  nome: string;

  @ApiProperty({
    example: "Av. Paulista, 1000",
    description: "Endereço do cinema",
  })
  @IsNotEmpty()
  @IsString()
  endereco: string;
}
