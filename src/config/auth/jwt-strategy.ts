import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { plainToClass } from 'class-transformer';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Sample } from 'src/database/entities/sample/sample.entity';

import { EnvConfigService } from '../environment/env-config.service';
import { JWTPayloadDto } from './dto/jwt-payload.dto';

@Injectable()
export class JWTStrategy extends PassportStrategy(Strategy) {
  constructor(appConfigService: EnvConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: appConfigService.tokenSecretKey,
      ignoreExpiration: false,
    });
  }

  async validate(payload: JWTPayloadDto): Promise<Sample> {
    const { sub, ...rest } = payload;
    return plainToClass(Sample, { id: sub, ...rest });
  }
}
