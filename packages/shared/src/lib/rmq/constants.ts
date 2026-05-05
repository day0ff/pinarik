export const RABBITMQ_MAX_DEATH_COUNT = 3;
export const RABBITMQ_EXCHANGE_MAIN = 'main.events';
export const RABBITMQ_EXCHANGE_DLX = 'dlx.exchange';
export const RABBITMQ_PUBLISHER_SERVICE_NAME = 'RABBITMQ_PUBLISHER_SERVICE_NAME';
export const RABBITMQ_PUBLISHER_SERVICE_OPTIONS = 'RABBITMQ_PUBLISHER_SERVICE_OPTIONS';

export const RABBITMQ_ROUTING = {
    AUTH_USER_CREATED: 'auth.user.created',
} as const;

export const RABBITMQ_QUEUE = {
    PROFILE_USER_CREATED: 'profile.user.created',
} as const;

export const RABBITMQ_QUEUE_ROUTING_MAP = {
    [RABBITMQ_QUEUE.PROFILE_USER_CREATED]: RABBITMQ_ROUTING.AUTH_USER_CREATED
} as const;

type RabbitMQQueue = typeof RABBITMQ_QUEUE[keyof typeof RABBITMQ_QUEUE];

export const RABBITMQ_QUEUES_CONFIG = (Object.keys(RABBITMQ_QUEUE_ROUTING_MAP) as Array<RabbitMQQueue>).map((queue) => ({
    name: `${queue}.wait`,
    exchange: RABBITMQ_EXCHANGE_DLX,
    routingKey: `${queue}.retry`,
    options: {
        arguments: {
            'x-dead-letter-exchange': RABBITMQ_EXCHANGE_MAIN,
            'x-dead-letter-routing-key': RABBITMQ_QUEUE_ROUTING_MAP[queue],
            'x-message-ttl': 30000,
        },
    },
}))