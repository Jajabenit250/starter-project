import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';
import { configureApp } from './config/app-config';
import { EnvConfigService } from './config/environment/env-config.service';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });

  const { port, applicationName } = app.get(EnvConfigService);

  await configureApp(app);

  await app.listen(port, () =>
    console.warn(`${applicationName} is running on PORT => ${port}`),
  );
}

bootstrap();
