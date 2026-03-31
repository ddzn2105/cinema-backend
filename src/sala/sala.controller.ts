import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { SalaService } from "./sala.service";
import { CreateSalaDto } from "./dto/create-sala.dto";
import { UpdateSalaDto } from "./dto/update-sala.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("sala")
@Controller("sala")
export class SalaController {
  constructor(private readonly salaService: SalaService) {}

  @Post()
  @ApiOperation({ summary: "Criar uma nova sala" })
  @ApiResponse({ status: 201, description: "Sala criada com sucesso." })
  @ApiResponse({ status: 400, description: "Requisição inválida." })
  create(@Body() createSalaDto: CreateSalaDto) {
    return this.salaService.create(createSalaDto);
  }

  @Get()
  @ApiOperation({ summary: "Listar todas as salas" })
  @ApiResponse({
    status: 200,
    description: "Lista de salas retornada com sucesso.",
  })
  findAll() {
    return this.salaService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Obter uma sala pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Sala retornada com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sala não encontrada." })
  findOne(@Param("id") id: number) {
    return this.salaService.findOne(+id);
  }

  @ApiOperation({ summary: "Atualizar uma sala pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Sala atualizada com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sala não encontrada." })
  @Patch(":id")
  update(@Param("id") id: number, @Body() updateSalaDto: UpdateSalaDto) {
    return this.salaService.update(+id, updateSalaDto);
  }

  @ApiOperation({ summary: "Remover uma sala pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Sala removida com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sala não encontrada." })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.salaService.remove(+id);
  }
}
