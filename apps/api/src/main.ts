import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilita o CORS para que o seu Frontend (5173) consiga falar com a API (3000)
  app.enableCors();
  
  // O SEGREDO: Porta 3000 e Host 0.0.0.0
  await app.listen(3000, '0.0.0.0'); 
  
  console.log('API running on http://0.0.0.0:3000');
}

bootstrap();
