import { ValidationPipe } from '@nestjs/common';
import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { env } from './app/config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: false }),
  );
  app.enableCors({
    origin: env.CORS_ORIGIN ?? true,
    credentials: true,
  });
  app.setGlobalPrefix('api');
  await app.listen(env.PORT);
}

bootstrap();
