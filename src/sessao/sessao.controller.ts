import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { SessaoService } from "./sessao.service";
import { CreateSessaoDto } from "./dto/create-sessao.dto";
import { UpdateSessaoDto } from "./dto/update-sessao.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("sessao")
@Controller("sessao")
export class SessaoController {
  constructor(private readonly sessaoService: SessaoService) {}

  @Post()
  @ApiOperation({ summary: "Criar uma nova sessão" })
  @ApiResponse({ status: 201, description: "Sessão criada com sucesso." })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  create(@Body() createSessaoDto: CreateSessaoDto) {
    return this.sessaoService.create(createSessaoDto);
  }

  @Get()
  @ApiOperation({ summary: "Listar todas as sessões" })
  @ApiResponse({
    status: 200,
    description: "Lista de sessões retornada com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Nenhuma sessão encontrada." })
  findAll() {
    return this.sessaoService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Obter detalhes de uma sessão por ID" })
  @ApiResponse({
    status: 200,
    description: "Detalhes da sessão retornados com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sessão não encontrada." })
  findOne(@Param("id") id: number) {
    return this.sessaoService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Atualizar uma sessão por ID" })
  @ApiResponse({
    status: 200,
    description: "Sessão atualizada com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sessão não encontrada." })
  update(@Param("id") id: number, @Body() updateSessaoDto: UpdateSessaoDto) {
    return this.sessaoService.update(+id, updateSessaoDto);
  }

  @ApiOperation({ summary: "Remover uma sessão por ID" })
  @ApiResponse({
    status: 200,
    description: "Sessão removida com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Sessão não encontrada." })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.sessaoService.remove(+id);
  }
}
