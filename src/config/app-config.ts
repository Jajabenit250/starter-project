import {
  INestApplication,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { KafkaOptions, MicroserviceOptions } from '@nestjs/microservices';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import { Logger } from 'nestjs-pino';

import { AppEnvironment } from '../common/constants/enum-constants';
import {
  APP_NAME,
  BASE_URL,
  SWAGGER_DOCUMENTATION_PATH,
} from '../common/constants/general-constants';
import { EnvConfigService } from './environment/env-config.service';

export const configureApp = async (app: INestApplication): Promise<void> => {
  const { nodeEnvironment, kafkaConfigOptions } = app.get(EnvConfigService);

  const isTestMode = nodeEnvironment == AppEnvironment.TEST;
  const isProdMode = nodeEnvironment == AppEnvironment.PRODUCTION;

  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  app.setGlobalPrefix(BASE_URL, {
    exclude: [],
  });

  applyValidationPipe(app);

  if (isProdMode) app.useLogger(app.get(Logger));

  setupOpenApiDocumentation(app);

  applySecurityFeatures(app);

  if (!isTestMode) await connectToKafkaMicroservice(app, kafkaConfigOptions);

  app.enableShutdownHooks();
};

const applyValidationPipe = (app: INestApplication): void => {
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidUnknownValues: true,
      forbidNonWhitelisted: true,
    }),
  );
};

const connectToKafkaMicroservice = async (
  app: INestApplication,
  configOptions: KafkaOptions,
): Promise<void> => {
  app.connectMicroservice<MicroserviceOptions>(configOptions);

  await app.startAllMicroservices();
};

const setupOpenApiDocumentation = (app: INestApplication): void => {
  const isProduction =
    app.get(EnvConfigService).nodeEnvironment === AppEnvironment.PRODUCTION;

  if (isProduction) return;

  const config = new DocumentBuilder()
    .setTitle(`Live API documentation for ${APP_NAME}`)
    .setDescription(`Live description for ${APP_NAME}`)
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup(SWAGGER_DOCUMENTATION_PATH, app, document);
};

const applySecurityFeatures = (app: INestApplication): void => {
  app.enableCors();
  app.use(
    helmet({
      hidePoweredBy: true,
      xssFilter: true,
    }),
  );
};
