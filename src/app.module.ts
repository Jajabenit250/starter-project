import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppExceptionFilter } from './common/filters/app-exception.filter';
import { JWTAuthGuard } from './common/guards/jwt-auth.guard';
import { RolesGuard } from './common/guards/roles.guard';
import { TrimmerMiddleware } from './common/middleware/trimmer.middleware';
import { AuthModule } from './config/auth/auth.module';
import { EnvConfigModule } from './config/environment/env-config.module';
import { EnvConfigService } from './config/environment/env-config.service';
import { SampleModule } from './logic/sample/sample.module';
import { SessionModule } from './logic/session/session.module';

@Module({
  imports: [
    SessionModule,
    EnvConfigModule,
    ScheduleModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [EnvConfigService],
      useFactory: (envConfigService: EnvConfigService) =>
        envConfigService.postgresDatabaseConfiguration,
    }),
    AuthModule,
    SampleModule,
  ],
  providers: [
    { provide: APP_FILTER, useClass: AppExceptionFilter },
    { provide: APP_GUARD, useClass: JWTAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(TrimmerMiddleware).forRoutes('*');
  }
}
