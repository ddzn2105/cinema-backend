import {
  IsInt,
  IsNumber,
  IsNotEmpty,
  Min,
  IsOptional,
  IsArray,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";
import { CreateIngressoDto } from "../../ingresso/dto/create-ingresso.dto";
import { CreateLancheComboDto } from "../../lanche-combo/dto/create-lanche-combo.dto";
import { ApiProperty } from "@nestjs/swagger";

export class CreatePedidoDto {
  @ApiProperty({
    description: "Quantidade de ingressos inteiros no pedido.",
    example: 2,
  })
  @IsInt({ message: "A quantidade de inteiras deve ser um número inteiro." })
  @Min(0, { message: "A quantidade de inteiras não pode ser negativa." })
  @IsNotEmpty({ message: "A quantidade de inteiras é obrigatória." })
  qtInteira: number;

  @ApiProperty({
    description: "Quantidade de ingressos meia-entrada no pedido.",
    example: 1,
  })
  @IsInt({ message: "A quantidade de meias deve ser um número inteiro." })
  @Min(0, { message: "A quantidade de meias não pode ser negativa." })
  @IsNotEmpty({ message: "A quantidade de meias é obrigatória." })
  qtMeia: number;

  @ApiProperty({
    description: "Quantidade de ingressos vip no pedido.",
    example: 1,
  })
  @IsInt({ message: "A quantidade de vips deve ser um número inteiro." })
  @Min(0, { message: "A quantidade de vips não pode ser negativa." })
  @IsNotEmpty({ message: "A quantidade de vips é obrigatória." })
  qtVip: number;

  @ApiProperty({
    description:
      "Valor total do pedido, calculado dinamicamente com base nos itens.",
    example: 150.0,
  })
  @IsNumber({}, { message: "O valor total deve ser um número válido." })
  @Min(0, { message: "O valor total não pode ser negativo." })
  @IsNotEmpty({ message: "O valor total é obrigatório." })
  valorTotal: number;

  // ==========================================
  // RELACIONAMENTOS ANINHADOS (CARRINHO)
  // ==========================================

  @ApiProperty({
    description: "Lista de ingressos incluídos no pedido.",
    type: [CreateIngressoDto],
  })
  @IsArray({
    message: "Os ingressos devem ser enviados em formato de lista (array).",
  })
  @ValidateNested({ each: true }) // Valida cada item dentro do array
  @Type(() => CreateIngressoDto) // Diz ao TypeScript qual é o molde de cada item
  @IsOptional()
  ingressos?: CreateIngressoDto[];

  @ApiProperty({
    description: "Lista de lanches e combos incluídos no pedido.",
    type: [CreateLancheComboDto],
  })
  @IsArray({
    message: "Os lanches devem ser enviados em formato de lista (array).",
  })
  @ValidateNested({ each: true })
  @Type(() => CreateLancheComboDto)
  @IsOptional()
  lanches?: CreateLancheComboDto[];
}
