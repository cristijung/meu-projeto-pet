import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // habilita o CORS para que o frontend consiga acessar a API
  app.enableCors();

  await app.listen(3001); // mudamos para 3001 para não conflitar com o Next.js (3000)
}

bootstrap().catch((err) => {
  console.error('Erro ao iniciar o servidor:', err);
});