import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { FilmeService } from "./filme.service";
import { CreateFilmeDto } from "./dto/create-filme.dto";
import { UpdateFilmeDto } from "./dto/update-filme.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("filme")
@Controller("filme")
export class FilmeController {
  constructor(private readonly filmeService: FilmeService) {}

  @Post()
  @ApiOperation({ summary: "Criar um novo filme" })
  @ApiResponse({ status: 201, description: "Filme criado com sucesso." })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  create(@Body() createFilmeDto: CreateFilmeDto) {
    return this.filmeService.create(createFilmeDto);
  }

  @Get()
  @ApiOperation({ summary: "Listar todos os filmes" })
  @ApiResponse({
    status: 200,
    description: "Lista de filmes retornada com sucesso.",
  })
  @ApiResponse({ status: 500, description: "Erro interno do servidor." })
  findAll() {
    return this.filmeService.findAll();
  }

  @ApiOperation({ summary: "Obter detalhes de um filme por ID" })
  @ApiResponse({
    status: 200,
    description: "Detalhes do filme retornados com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Filme não encontrado." })
  @ApiResponse({ status: 500, description: "Erro interno do servidor." })
  @Get(":id")
  findOne(@Param("id") id: number) {
    return this.filmeService.findOne(+id);
  }

  @ApiOperation({ summary: "Atualizar um filme por ID" })
  @ApiResponse({
    status: 200,
    description: "Filme atualizado com sucesso.",
  })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  @ApiResponse({ status: 404, description: "Filme não encontrado." })
  @ApiResponse({ status: 500, description: "Erro interno do servidor." })
  @Patch(":id")
  update(@Param("id") id: number, @Body() updateFilmeDto: UpdateFilmeDto) {
    return this.filmeService.update(+id, updateFilmeDto);
  }

  @ApiOperation({ summary: "Remover um filme por ID" })
  @ApiResponse({
    status: 200,
    description: "Filme removido com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Filme não encontrado." })
  @ApiResponse({ status: 500, description: "Erro interno do servidor." })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.filmeService.remove(+id);
  }
}
