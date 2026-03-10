import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import md5 from 'md5';
import { CommonUserStatus } from 'src/common/constants/enum-constants';
import { _400, _403, _404 } from 'src/common/constants/error-constants';
import { Sample } from 'src/database/entities/sample/sample.entity';
import { Repository } from 'typeorm';

import { LoginRequestDto, LoginResponseDto } from './dto/session.dto';

/**
 * Service responsible for managing authentication/session operations.
 */
@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Sample)
    private readonly userRepository: Repository<Sample>,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Authenticate user with username and password.
   */
  async login(data: LoginRequestDto): Promise<LoginResponseDto> {
    const { username, password } = data;

    const user = await this.userRepository.findOne({
      where: [
        { email: username },
        { phoneNumber: username },
      ],
      select: [
        'id',
        'firstName',
        'lastName',
        'email',
        'phoneNumber',
        'role',
        'status',
        'password',
      ],
    });

    if (!user) throw new NotFoundException(_404.USER_NOT_FOUND);

    if (user.status !== CommonUserStatus.ACTIVATED) {
      throw new ForbiddenException(_403.USER_IS_DEACTIVATED);
    }

    if (user.password !== md5(password)) {
      throw new BadRequestException(_400.INVALID_CREDENTIALS);
    }

    const { accessToken, authenticatedUser } =
      await this.generateUserAccessToken(user);

    return { accessToken, user: authenticatedUser };
  }

  /**
   * Generate JWT access token for authenticated user.
   */
  private async generateUserAccessToken(
    user: Sample,
  ): Promise<{ accessToken: string; authenticatedUser: Partial<Sample> }> {
    const payload = {
      sub: user.id,
      type: user.role,
    };

    const accessToken = this.jwtService.sign(payload);

    const { password, ...authenticatedUser } = user;

    return { accessToken, authenticatedUser };
  }
}
