export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

export const ERROR_MESSAGES = {
  EMAIL_REQUIRED: 'Email and password are required',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters long',
  USER_EXISTS: 'User with this email already exists',
  INVALID_CREDENTIALS: 'Invalid email or password',
  EMAIL_NOT_VERIFIED: 'Please verify your email before logging in',
  OAUTH_REQUIRED: 'Please sign in with Google for this account',
  TOKEN_MISSING: 'Verification token is missing',
  TOKEN_INVALID: 'Invalid verification token',
  TOKEN_EXPIRED: 'Verification token has expired. Please register again.',
  REGISTRATION_ERROR: 'Error during registration',
  LOGIN_ERROR: 'Error during login',
  VERIFICATION_ERROR: 'Error verifying email',
  CHECKOUT_ERROR: 'Ошибка при обработке заказа',
};

export const SUCCESS_MESSAGES = {
  REGISTRATION_SUCCESS: 'Registration successful! Please check your email to verify your account.',
  EMAIL_VERIFIED: 'Email successfully verified!',
  LOGIN_SUCCESS: 'Login successful',
  LOGOUT_SUCCESS: 'Logout successful',
};

export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 6,
  BCRYPT_ROUNDS: 10,
  TOKEN_BYTES: 32,
  TOKEN_EXPIRY_HOURS: 24,
};

export const CURRENCY = {
  DEFAULT: 'USD',
  CENTS_MULTIPLIER: 100,
};

export const COOKIE = {
  USER_ID: 'userId',
  MAX_AGE_DAYS: 7,
};

