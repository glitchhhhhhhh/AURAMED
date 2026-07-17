import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Setup Swagger API Documentation (Module 9)
  const config = new DocumentBuilder()
    .setTitle('AuraMed API')
    .setDescription('The AuraMed Production API documentation for Web, Mobile, and AI integration.')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Enable CORS for frontend
  app.enableCors();

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap();
