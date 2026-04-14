import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Global validation (IMPORTANT for DTOs)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // removes extra fields
      transform: true, // auto converts types (string → number etc.)
    }),
  );

  await app.listen(process.env.PORT || 3000);
}

bootstrap();