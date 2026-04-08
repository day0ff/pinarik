import { AuthLogoutResponseContract } from '@pinarik/shared/domain/auth';

export const AUTH_REFRESH_TOKEN_EXPIRATION_TIME = 7 * 24 * 60 * 60 * 1000;
export const AUTH_REGISTRATION_QUERY_USER_ROLE_CASH_TIME = 60 * 60 * 1000;

export const AUTH_SUCCESS = {
  success: true,
} as const satisfies AuthLogoutResponseContract;
