import { randomUUID } from 'crypto';

export const APP_NAME = 'starter-boilerplate';

export const SWAGGER_DOCUMENTATION_PATH = '/api/documentation';

export const IS_PUBLIC = 'isPublic';

export const ROLES = 'Roles';

export const BASE_URL = 'api';

/** KAFKA Configs */
export const KAFKA_SERVICE_NAME = 'STARTER_KAFKA_SERVICE';
export const KAFKA_CLIENT_ID = randomUUID();
export const KAFKA_CONSUMER_GROUP = 'starter-consumer-group';
export const KAFKA_MESSAGE_MAX_SIZE = 15728640; // 15MB

export const SIGNING_ALGORITHM = 'HS512';

export const PAGINATION_DEFAULT_PAGINATION = {
  limit: 30,
  min_limit: 10,
  page: 1,
};

export const DEFAULT_NUMBER = 0;

export const DATE_FORMAT = 'YYYY-MM-DD';
