import { ApiProperty } from "@nestjs/swagger";
import {
  IsString,
  IsInt,
  IsNumber,
  IsNotEmpty,
  IsOptional,
  Min,
} from "class-validator";

export class CreateLancheComboDto {
  @ApiProperty({
    description: "O nome do lanche ou combo",
    example: "Combo X-Burger",
  })
  @IsString({ message: "O nome do lanche ou combo deve ser um texto." })
  @IsNotEmpty({ message: "O nome é obrigatório." })
  nome: string;

  @ApiProperty({
    description: "A descrição do lanche ou combo",
    example: "Hambúrguer, batata frita e refrigerante",
  })
  @IsString({ message: "A descrição deve ser um texto." })
  @IsNotEmpty({ message: "A descrição é obrigatória." })
  descricao: string;

  @ApiProperty({
    description: "O valor unitário do lanche ou combo",
    example: 15.99,
  })
  @IsNumber({}, { message: "O valor unitário deve ser um número válido." })
  @Min(0, { message: "O valor unitário não pode ser negativo." })
  @IsNotEmpty({ message: "O valor unitário é obrigatório." })
  valorUnitario: number;

  @ApiProperty({
    description: "A quantidade de unidades do lanche ou combo",
    example: 2,
  })
  @IsInt({ message: "A quantidade deve ser um número inteiro." })
  @Min(1, { message: "A quantidade mínima é 1." })
  @IsNotEmpty({ message: "A quantidade é obrigatória." })
  qtUnidade: number;

  @ApiProperty({
    description: "O subtotal do lanche ou combo",
    example: 31.98,
  })
  @IsNumber({}, { message: "O subtotal deve ser um número válido." })
  @Min(0, { message: "O subtotal não pode ser negativo." })
  @IsNotEmpty({ message: "O subtotal é obrigatório." })
  subTotal: number;

  @ApiProperty({
    description: "O ID do pedido associado ao lanche ou combo",
    example: 1,
  })
  @IsInt({ message: "O ID do pedido deve ser um número inteiro." })
  @IsOptional()
  pedidoId?: number;
}
