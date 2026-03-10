import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';
import { Sample } from 'src/database/entities/sample/sample.entity';

/**
 * Custom param decorator to return User's object.
 * Use: The decorator can be used as controller's function argument,
 * in the same way as @Body , @Param etc
 */
export const AuthenticatedUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): Sample => {
    const request: Request & { user } = context
      .switchToHttp()
      .getRequest();
    return { ...request.user, role: request.user.type } as Sample;
  },
);
