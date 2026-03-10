import { Body, Controller, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { _400, _403, _404, mapApiErrorCodes } from 'src/common/constants/error-constants';
import { Public } from 'src/common/decorators/public.decorator';

import { LoginRequestDto, LoginResponseDto } from './dto/session.dto';
import { SessionService } from './session.service';

@ApiTags('Session')
@Controller('session')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Post()
  @Public()
  @ApiOperation({ summary: 'Login with username and password' })
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiBadRequestResponse(mapApiErrorCodes([_400.INVALID_CREDENTIALS]))
  @ApiForbiddenResponse(mapApiErrorCodes([_403.USER_IS_DEACTIVATED]))
  @ApiNotFoundResponse(mapApiErrorCodes([_404.USER_NOT_FOUND]))
  login(@Body() loginRequestDto: LoginRequestDto): Promise<LoginResponseDto> {
    return this.sessionService.login(loginRequestDto);
  }
}
