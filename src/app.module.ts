import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { CinemaModule } from "./cinema/cinema.module";
import { PrismaModule } from "./prisma.module";
import { ConfigModule } from "@nestjs/config";
import { FilmeModule } from './filme/filme.module';
import { SalaModule } from './sala/sala.module';
import { SessaoModule } from './sessao/sessao.module';
import { IngressoModule } from './ingresso/ingresso.module';
import { LancheComboModule } from './lanche-combo/lanche-combo.module';
import { PedidoModule } from './pedido/pedido.module';
@Module({
  imports: [
    CinemaModule,
    PrismaModule,
    ConfigModule.forRoot({ isGlobal: true }),
    FilmeModule,
    SalaModule,
    SessaoModule,
    IngressoModule,
    LancheComboModule,
    PedidoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [AppService],
})
export class AppModule {}
