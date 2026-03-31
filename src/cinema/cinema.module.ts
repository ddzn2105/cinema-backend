import { Module } from "@nestjs/common";
import { CinemaService } from "./cinema.service";
import { CinemaController } from "./cinema.controller";

@Module({
  controllers: [CinemaController],
  providers: [CinemaService],
  imports: [],
})
export class CinemaModule {}
