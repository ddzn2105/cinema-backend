import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { CinemaService } from "./cinema.service";
import { CreateCinemaDto } from "./dto/create-cinema.dto";
import { UpdateCinemaDto } from "./dto/update-cinema.dto";
import { ApiTags, ApiOperation, ApiResponse } from "@nestjs/swagger";

@ApiTags("cinema")
@Controller("cinema")
export class CinemaController {
  constructor(private readonly cinemaService: CinemaService) {}

  @Post()
  @ApiOperation({ summary: "Criar um novo cinema" })
  @ApiResponse({ status: 201, description: "Cinema criado com sucesso." })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  create(@Body() createCinemaDto: CreateCinemaDto) {
    return this.cinemaService.create(createCinemaDto);
  }

  @Get()
  @ApiOperation({ summary: "Listar todos os cinemas" })
  @ApiResponse({
    status: 200,
    description: "Lista de cinemas retornada com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Nenhum cinema encontrado." })
  findAll() {
    return this.cinemaService.findAll();
  }

  @Get(":id")
  @ApiOperation({ summary: "Obter um cinema pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Cinema retornado com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Cinema não encontrado." })
  findOne(@Param("id") id: number) {
    return this.cinemaService.findOne(+id);
  }

  @Patch(":id")
  @ApiOperation({ summary: "Atualizar um cinema pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Cinema atualizado com sucesso.",
  })
  @ApiResponse({ status: 400, description: "Dados inválidos." })
  @ApiResponse({ status: 404, description: "Cinema não encontrado." })
  update(@Param("id") id: number, @Body() updateCinemaDto: UpdateCinemaDto) {
    return this.cinemaService.update(+id, updateCinemaDto);
  }

  @Delete(":id")
  @ApiOperation({ summary: "Remover um cinema pelo ID" })
  @ApiResponse({
    status: 200,
    description: "Cinema removido com sucesso.",
  })
  @ApiResponse({ status: 404, description: "Cinema não encontrado." })
  remove(@Param("id") id: number) {
    return this.cinemaService.remove(+id);
  }
}
