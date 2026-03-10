import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { SIGNING_ALGORITHM } from '../../common/constants/general-constants';
import { EnvConfigModule } from '../environment/env-config.module';
import { EnvConfigService } from '../environment/env-config.service';
import { JWTStrategy } from './jwt-strategy';

@Global()
@Module({
  imports: [
    PassportModule.register({
      defaultStrategy: 'jwt',
      session: false,
    }),
    JwtModule.registerAsync({
      imports: [EnvConfigModule],
      inject: [EnvConfigService],
      useFactory: async (envConfigService: EnvConfigService) => ({
        secret: envConfigService.tokenSecretKey,
        signOptions: {
          issuer: envConfigService.tokenIssuer,
          expiresIn: envConfigService.tokenExpiration,
          header: {
            alg: SIGNING_ALGORITHM,
          },
        },
      }),
    }),
  ],
  providers: [JWTStrategy],
  exports: [PassportModule, JwtModule],
})
export class AuthModule {}
