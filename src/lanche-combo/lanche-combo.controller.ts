import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { LancheComboService } from "./lanche-combo.service";
import { CreateLancheComboDto } from "./dto/create-lanche-combo.dto";
import { UpdateLancheComboDto } from "./dto/update-lanche-combo.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("lanche-combo")
@Controller("lanche-combo")
export class LancheComboController {
  constructor(private readonly lancheComboService: LancheComboService) {}

  @Post()
  @ApiOperation({ summary: "Criar um novo lanche ou combo" })
  @ApiResponse({
    status: 201,
    description: "Lanche ou combo criado com sucesso.",
  })
  @ApiResponse({
    status: 400,
    description: "Requisição inválida. Verifique os dados enviados.",
  })
  create(@Body() createLancheComboDto: CreateLancheComboDto) {
    return this.lancheComboService.create(createLancheComboDto);
  }

  @ApiOperation({ summary: "Listar todos os lanches e combos" })
  @ApiResponse({
    status: 200,
    description: "Lista de lanches e combos retornada com sucesso.",
  })
  @Get()
  findAll() {
    return this.lancheComboService.findAll();
  }

  @ApiOperation({ summary: "Obter detalhes de um lanche ou combo específico" })
  @ApiResponse({
    status: 200,
    description: "Detalhes do lanche ou combo retornados com sucesso.",
  })
  @ApiResponse({
    status: 404,
    description: "Lanche ou combo não encontrado com o ID fornecido.",
  })
  @Get(":id")
  findOne(@Param("id") id: number) {
    return this.lancheComboService.findOne(+id);
  }

  @ApiOperation({ summary: "Atualizar um lanche ou combo existente" })
  @ApiResponse({
    status: 200,
    description: "Lanche ou combo atualizado com sucesso.",
  })
  @ApiResponse({
    status: 404,
    description: "Lanche ou combo não encontrado com o ID fornecido.",
  })
  @ApiResponse({
    status: 400,
    description: "Requisição inválida. Verifique os dados enviados.",
  })
  @Patch(":id")
  update(
    @Param("id") id: number,
    @Body() updateLancheComboDto: UpdateLancheComboDto,
  ) {
    return this.lancheComboService.update(+id, updateLancheComboDto);
  }

  @ApiOperation({ summary: "Remover um lanche ou combo" })
  @ApiResponse({
    status: 200,
    description: "Lanche ou combo removido com sucesso.",
  })
  @ApiResponse({
    status: 404,
    description: "Lanche ou combo não encontrado com o ID fornecido.",
  })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.lancheComboService.remove(+id);
  }
}
