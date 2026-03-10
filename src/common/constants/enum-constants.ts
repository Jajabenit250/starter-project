/**
 * Enumeration representing different application environments.
 */
export enum AppEnvironment {
  DEVELOPMENT = 'development',
  LOCAL = 'local',
  PRODUCTION = 'production',
  STAGING = 'staging',
  TEST = 'test',
}

/**
 * Enumeration representing user roles.
 * Add your application-specific roles here.
 */
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

/**
 * Enumeration representing common user statuses.
 */
export enum CommonUserStatus {
  ACTIVATED = 'ACTIVATED',
  DEACTIVATED = 'DEACTIVATED',
  PENDING = 'PENDING',
}
