export const _500 = {
  INTERNAL_SERVER_ERROR: {
    code: 'INTERNAL_SERVER_ERROR',
    message: 'Something went wrong',
  },
};

export const _400 = {
  INVALID_CREDENTIALS: {
    code: 'INVALID_CREDENTIALS',
    message: 'Invalid credentials',
  },

  INVALID_REQUEST: {
    code: 'INVALID_REQUEST',
    message: 'Invalid request, some required information has not been provided',
  },
};

export const _401 = {
  UNAUTHORIZED_ACCESS: {
    code: 'UNAUTHORIZED_ACCESS',
    message: 'You are not authorized to access this resource',
  },
};

export const _403 = {
  USER_IS_DEACTIVATED: {
    code: 'USER_IS_DEACTIVATED',
    message: 'Your account has been deactivated',
  },

  ACTION_NOT_ALLOWED: {
    code: 'ACTION_NOT_ALLOWED',
    message: 'You are not allowed to perform this action',
  },
};

export const _404 = {
  NOT_FOUND: {
    code: 'NOT_FOUND',
    message: 'Resource not found',
  },

  USER_NOT_FOUND: {
    code: 'USER_NOT_FOUND',
    message: 'User not found',
  },
};

/**
 * Helper function to map API error codes for Swagger documentation.
 */
export const mapApiErrorCodes = (
  errors: Array<{ code: string; message: string }>,
) => ({
  description: errors.map((e) => `**${e.code}**: ${e.message}`).join('\n\n'),
});
