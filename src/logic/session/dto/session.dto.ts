import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumberString,
  IsString,
  Length,
} from 'class-validator';
import { Sample } from 'src/database/entities/sample/sample.entity';

/**
 * Data transfer object for login request.
 */
export class LoginRequestDto {
  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}

/**
 * Data transfer object for login response.
 */
export class LoginResponseDto {
  @IsString()
  accessToken: string;

  @ApiProperty({ type: Sample })
  user: Partial<Sample>;
}
