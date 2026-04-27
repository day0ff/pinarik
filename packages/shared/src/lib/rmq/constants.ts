export const RABBITMQ_MAX_DEATH_COUNT = 3;
export const RABBITMQ_EXCHANGE_MAIN = 'main.events';
export const RABBITMQ_EXCHANGE_DLX = 'dlx.exchange';
export const RABBITMQ_PUBLISHER_SERVICE = 'RABBITMQ_PUBLISHER_SERVICE';

export const RABBITMQ_ROUTING = {
    AUTH_USER_CREATED: 'auth.user.created',
    PROFILE_USER_CREATED: 'profile.user.created',
} as const;

