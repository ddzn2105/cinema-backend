import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNumber, IsNotEmpty, IsOptional, Min } from "class-validator";

export class CreateIngressoDto {
  // IsNumber() em vez de IsInt() para permitir casas decimais (Float)
  @ApiProperty({
    description: "Valor do ingresso para inteira",
    example: 20.0,
  })
  @IsNumber({}, { message: "O valor da inteira deve ser um número válido." })
  @Min(0, { message: "O valor da inteira não pode ser negativo." })
  @IsNotEmpty({ message: "O valor da inteira é obrigatório." })
  valorInteira: number;

  @ApiProperty({
    description: "Valor do ingresso para meia",
    example: 10.0,
  })
  @IsNumber({}, { message: "O valor da meia deve ser um número válido." })
  @Min(0, { message: "O valor da meia não pode ser negativo." })
  @IsNotEmpty({ message: "O valor da meia é obrigatório." })
  valorMeia: number;

  @ApiProperty({
    description: "ID da sessão associada ao ingresso",
    example: 1,
  })
  @IsInt({ message: "O ID da sessão deve ser um número inteiro." })
  @IsNotEmpty({ message: "O ID da sessão é obrigatório." })
  sessaoId: number;

  @ApiProperty({
    description: "ID do pedido associado ao ingresso",
    example: 1,
  })
  @IsInt({ message: "O ID do pedido deve ser um número inteiro." })
  @IsOptional()
  pedidoId?: number;
}
