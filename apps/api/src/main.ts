import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Global filters
  app.useGlobalFilters(new AllExceptionsFilter());

  // Global interceptors
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  // Validation globale
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(',') || ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('KÉPHALÉ CINÉ API')
    .setDescription(
      'API REST complète de la plateforme OTT panafricaine KÉPHALÉ CINÉ\n\n' +
        '## Fonctionnalités\n' +
        '- Authentification JWT avec refresh tokens\n' +
        '- Gestion des utilisateurs et profils\n' +
        '- Catalogue de films et séries\n' +
        '- Système d\'abonnements\n' +
        '- Transactions et paiements\n' +
        '- Évaluations et commentaires\n' +
        '- RBAC (Roles & Permissions)',
    )
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Token JWT obtenu via /api/v1/auth/login',
      },
      'access-token',
    )
    .addTag('Authentification', 'Endpoints d\'authentification et de gestion de session')
    .addTag('Utilisateurs', 'Gestion des utilisateurs et profils spectateurs')
    .addTag('Vidéos', 'Catalogue de films et séries')
    .addTag('Abonnements', 'Plans d\'abonnement et souscriptions')
    .addTag('Transactions', 'Paiements et méthodes de paiement')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'KÉPHALÉ CINÉ API Documentation',
    customCss: `
      .topbar-wrapper img { content: url('https://via.placeholder.com/120x40?text=KEPHALE'); }
      .swagger-ui .topbar { background-color: #671E84; }
    `,
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
    },
  });

  const port = process.env.API_PORT || 3001;
  await app.listen(port);

  logger.log(`🚀 API démarrée sur http://localhost:${port}`);
  logger.log(`📚 Documentation Swagger: http://localhost:${port}/api/docs`);
  logger.log(`🌍 Environnement: ${process.env.NODE_ENV || 'development'}`);
  logger.log(`🔐 JWT Secret configuré: ${!!process.env.JWT_SECRET}`);
}

bootstrap();
