import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle("Cinema API")
    .setDescription(
      "Documentação de API para gerenciamento de cinemas, filmes e sessões",
    )
    .setVersion("1.0")
    .addTag("cinema")
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api", app, document);

  app.enableCors();
  await app.listen(3000);
  console.log("API rodando em http://localhost:3000");
  console.log("Documentação disponível em http://localhost:3000/api");
}
bootstrap();
