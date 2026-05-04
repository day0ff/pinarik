import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { Transport } from '@nestjs/microservices';
import { Logger } from 'nestjs-pino';
import { initTelemetry } from '@pinarik/telemetry';
import { AppModule } from './app.module';

async function bootstrap() {
  await initTelemetry('PROFILE');

  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));

  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      port: process.env.PROFILE_PORT ?? 3002,
    },
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.startAllMicroservices();
  await app.init();
}
bootstrap();
