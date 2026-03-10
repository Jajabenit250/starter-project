import { Global, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { KafkaOptions, Transport } from '@nestjs/microservices';
import { Partitioners } from 'kafkajs';
import {
  KAFKA_CLIENT_ID,
  KAFKA_CONSUMER_GROUP,
  KAFKA_MESSAGE_MAX_SIZE,
} from 'src/common/constants/general-constants';
import { PostgresConnectionOptions } from 'typeorm/driver/postgres/PostgresConnectionOptions';

import { AppEnvironment } from '../../common/constants/enum-constants';
import { EnvironmentVariables } from './dto/env-config.dto';

@Global()
@Injectable()
export class EnvConfigService {
  constructor(private configService: ConfigService<EnvironmentVariables>) {}

  get nodeEnvironment(): string {
    return this.configService.get<string>('NODE_ENV');
  }

  get port(): number {
    return this.configService.get<number>('PORT');
  }

  get applicationName(): string {
    return this.configService.get<string>('APP_NAME');
  }

  get applicationBaseUrl(): string {
    return this.configService.get<string>('APP_BASE_URL');
  }

  get redisStoreConfiguration(): Record<string, string | number> {
    return {
      host: this.configService.get<string>('REDIS_HOST'),
      port: this.configService.get<number>('REDIS_PORT'),
      password: this.configService.get<string>('REDIS_PASSWORD'),
    };
  }

  get postgresDatabaseConfiguration(): PostgresConnectionOptions {
    return {
      type: 'postgres',
      host: this.configService.get<string>('POSTGRES_HOST'),
      port: this.configService.get<number>('POSTGRES_PORT'),
      username: this.configService.get<string>('POSTGRES_USER'),
      password: this.configService.get<string>('POSTGRES_PASSWORD'),
      database: this.configService.get<string>('POSTGRES_DATABASE'),
      entities:
        this.nodeEnvironment === AppEnvironment.TEST
          ? ['src/database/**/*.entity.ts']
          : ['dist/src/database/**/*.entity.js'],
      migrations:
        this.nodeEnvironment === AppEnvironment.TEST
          ? ['src/database/migrations/*.ts']
          : ['dist/src/database/migrations/**/*.js'],
      synchronize: this.nodeEnvironment === AppEnvironment.TEST,
      migrationsRun: this.nodeEnvironment === AppEnvironment.TEST,
      logging: false,
    };
  }

  get tokenSecretKey(): string {
    return this.configService.get<string>('TOKEN_SECRET_KEY');
  }

  get tokenIssuer(): string {
    return this.configService.get<string>('TOKEN_ISSUER');
  }

  get tokenExpiration(): string {
    return this.configService.get<string>('TOKEN_EXPIRATION');
  }

  get brokerUrl(): string {
    return this.configService.get<string>('KAFKA_BROKER_URL');
  }

  get kafkaConfigOptions(): KafkaOptions {
    return {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: `${this.applicationName}-${process.pid}-${KAFKA_CLIENT_ID}`,
          brokers: [this.brokerUrl],
        },
        consumer: {
          groupId: KAFKA_CONSUMER_GROUP,
          maxBytesPerPartition: KAFKA_MESSAGE_MAX_SIZE,
          allowAutoTopicCreation: true,
          heartbeatInterval: 10 * 1000,
        },
        producer: {
          createPartitioner: Partitioners.LegacyPartitioner,
        },
      },
    };
  }
}
