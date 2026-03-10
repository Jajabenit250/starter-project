import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class JWTPayloadDto {
  @Expose()
  sub: string;

  @Expose()
  type: string;
}
