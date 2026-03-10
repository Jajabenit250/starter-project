import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';

import { _403 } from '../constants/error-constants';
import { ROLES } from '../constants/general-constants';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<string[]>(ROLES, context.getHandler());

    const request: Request & { user } = context.switchToHttp().getRequest();

    const user = request?.user;

    if (!user) return true;

    if (!roles) return true;

    if (!roles.includes(user.role || user.type)) {
      throw new ForbiddenException(_403.ACTION_NOT_ALLOWED);
    }

    return true;
  }
}
