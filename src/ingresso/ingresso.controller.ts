import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { IngressoService } from "./ingresso.service";
import { CreateIngressoDto } from "./dto/create-ingresso.dto";
import { UpdateIngressoDto } from "./dto/update-ingresso.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("ingresso")
@Controller("ingresso")
export class IngressoController {
  constructor(private readonly ingressoService: IngressoService) {}

  @Post()
  @ApiOperation({ summary: "Criar um novo ingresso" })
  @ApiResponse({ status: 201, description: "Ingresso criado com sucesso." })
  @ApiResponse({ status: 400, description: "Requisição inválida." })
  create(@Body() createIngressoDto: CreateIngressoDto) {
    return this.ingressoService.create(createIngressoDto);
  }

  @Get()
  @ApiOperation({ summary: "Listar todos os ingressos" })
  @ApiResponse({ status: 200, description: "Ingressos listados com sucesso." })
  findAll() {
    return this.ingressoService.findAll();
  }

  @ApiOperation({ summary: "Obter um ingresso por ID" })
  @ApiResponse({ status: 200, description: "Ingresso encontrado." })
  @ApiResponse({ status: 404, description: "Ingresso não encontrado." })
  @Get(":id")
  findOne(@Param("id") id: number) {
    return this.ingressoService.findOne(+id);
  }

  @ApiOperation({ summary: "Atualizar um ingresso por ID" })
  @ApiResponse({ status: 200, description: "Ingresso atualizado com sucesso." })
  @ApiResponse({ status: 400, description: "Requisição inválida." })
  @ApiResponse({ status: 404, description: "Ingresso não encontrado." })
  @Patch(":id")
  update(
    @Param("id") id: number,
    @Body() updateIngressoDto: UpdateIngressoDto,
  ) {
    return this.ingressoService.update(+id, updateIngressoDto);
  }

  @ApiOperation({ summary: "Remover um ingresso por ID" })
  @ApiResponse({ status: 200, description: "Ingresso removido com sucesso." })
  @ApiResponse({ status: 404, description: "Ingresso não encontrado." })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.ingressoService.remove(+id);
  }
}
