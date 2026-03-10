import { CustomDecorator, SetMetadata } from '@nestjs/common';

import { ROLES } from '../constants/general-constants';

/**
 * Define allowed entities/roles to access the request where @Roles() decorator is used.
 * @returns { string[] } List of Roles.
 */
export const Roles = (...roles: string[]): CustomDecorator =>
  SetMetadata(ROLES, roles);
