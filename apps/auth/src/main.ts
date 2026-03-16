import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix(process.env.AUTH_PREFIX ?? '');
  await app.listen(process.env.AUTH_PORT ?? 3001);
}
bootstrap();
