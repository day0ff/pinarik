import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from 'nestjs-pino';
import { AppModule } from './app.module';
import { AllRpcExceptionsFilter } from './filters';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  app.useLogger(app.get(Logger));

  app.setGlobalPrefix(process.env.API_PREFIX ?? '');

  app.useGlobalFilters(new AllRpcExceptionsFilter());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle(process.env.API_VERSION ?? '')
    .setDescription(process.env.API_DESCRIPTION ?? '')
    .setVersion(process.env.API_VERSION ?? '0.1.0')
    .build();
  const documentFactory = () =>
    SwaggerModule.createDocument(app, config);

  SwaggerModule.setup(process.env.API_PREFIX ?? 'api', app, documentFactory, {
    customCss: `
      .response-col_description p:first-letter { 
        text-transform: capitalize;
      }
      .response-col_links {
        display: none;
      }
    `,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
