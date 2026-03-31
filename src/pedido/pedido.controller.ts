import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { PedidoService } from "./pedido.service";
import { CreatePedidoDto } from "./dto/create-pedido.dto";
import { UpdatePedidoDto } from "./dto/update-pedido.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("pedido")
@Controller("pedido")
export class PedidoController {
  constructor(private readonly pedidoService: PedidoService) {}

  @Post()
  @ApiOperation({ summary: "Cria um novo pedido com ingressos e lanches." })
  @ApiResponse({ status: 201, description: "Pedido criado com sucesso." })
  @ApiResponse({
    status: 400,
    description: "Dados inválidos para criação do pedido.",
  })
  create(@Body() createPedidoDto: CreatePedidoDto) {
    return this.pedidoService.create(createPedidoDto);
  }

  @ApiOperation({ summary: "Recupera todos os pedidos com seus itens." })
  @ApiResponse({ status: 200, description: "Lista de pedidos recuperada." })
  @Get()
  findAll() {
    return this.pedidoService.findAll();
  }

  @ApiOperation({ summary: "Recupera um pedido específico por ID." })
  @ApiResponse({ status: 200, description: "Pedido recuperado com sucesso." })
  @ApiResponse({ status: 404, description: "Pedido não encontrado." })
  @Get(":id")
  findOne(@Param("id") id: number) {
    return this.pedidoService.findOne(+id);
  }

  @ApiOperation({ summary: "Atualiza um pedido existente por ID." })
  @ApiResponse({ status: 200, description: "Pedido atualizado com sucesso." })
  @ApiResponse({
    status: 400,
    description: "Dados inválidos para atualização do pedido.",
  })
  @ApiResponse({ status: 404, description: "Pedido não encontrado." })
  @Patch(":id")
  update(@Param("id") id: number, @Body() updatePedidoDto: UpdatePedidoDto) {
    return this.pedidoService.update(+id, updatePedidoDto);
  }

  @ApiOperation({ summary: "Remove um pedido por ID." })
  @ApiResponse({ status: 200, description: "Pedido removido com sucesso." })
  @ApiResponse({ status: 404, description: "Pedido não encontrado." })
  @Delete(":id")
  remove(@Param("id") id: number) {
    return this.pedidoService.remove(+id);
  }
}
