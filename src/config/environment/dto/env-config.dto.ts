import { Exclude, Expose } from 'class-transformer';
import { IsEnum, IsNumber, IsString } from 'class-validator';

import { AppEnvironment } from '../../../common/constants/enum-constants';

/*
 * Define each env variable prevent accessing a config property
 * that does not exist.
 */
@Exclude()
export class EnvironmentVariables {
  @Expose()
  @IsEnum(AppEnvironment)
  NODE_ENV: AppEnvironment;

  @Expose()
  @IsNumber()
  PORT: number;

  @Expose()
  @IsString()
  APP_NAME: string;

  @Expose()
  @IsString()
  APP_BASE_URL: string;

  @Expose()
  @IsString()
  REDIS_HOST: string;

  @Expose()
  @IsNumber()
  REDIS_PORT: number;

  @Expose()
  @IsString()
  REDIS_PASSWORD: string;

  @Expose()
  @IsString()
  POSTGRES_USER: string;

  @Expose()
  @IsNumber()
  POSTGRES_PORT: number;

  @Expose()
  @IsString()
  POSTGRES_HOST: string;

  @Expose()
  @IsString()
  POSTGRES_PASSWORD: string;

  @Expose()
  @IsString()
  POSTGRES_DATABASE: string;

  @Expose()
  @IsString()
  TOKEN_ISSUER: string;

  @Expose()
  @IsString()
  TOKEN_EXPIRATION: string;

  @Expose()
  @IsString()
  TOKEN_SECRET_KEY: string;

  @Expose()
  @IsString()
  KAFKA_BROKER_URL: string;
}
