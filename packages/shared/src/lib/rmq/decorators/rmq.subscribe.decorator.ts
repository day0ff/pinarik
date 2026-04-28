import {Nack, RabbitSubscribe as RabbitSubscribeDefault} from '@golevelup/nestjs-rabbitmq';
import { Logger, applyDecorators } from '@nestjs/common';
import {RABBITMQ_EXCHANGE_DLX, RABBITMQ_MAX_DEATH_COUNT} from "../constants";
import {FatalWorkerError, SilentWorkerError} from "../rmq.errors";

const logger = new Logger('RabbitMQHandler');

type RabbitXDeathType = {
    count: number;
    reason: 'rejected' | 'expired' | 'maxlen';
    queue: string;
    time: {
        isNegative: boolean;
        low: number;
        high: number;
    };
    exchange: string;
    ['routing-keys']: string[];
}

export function RabbitSubscribe(config: Parameters<typeof RabbitSubscribeDefault>[0]) {
    return applyDecorators(
        RabbitSubscribeDefault({
            queueOptions: {
                durable: true,
                arguments: {
                    'x-dead-letter-exchange': RABBITMQ_EXCHANGE_DLX,
                    'x-dead-letter-routing-key': `${config.queue}.retry`,
                },
            },
            //@ts-ignore
            errorHandler: (channel: Channel, msg: ConsumeMessage, error: any) => {
                const meta = msg.properties.meta;
                const headers = msg.properties.headers;
                const traceId = headers['x-request-id'] || meta?.correlationId || 'no-trace';
                const xDeath = headers['x-death'] as Array<RabbitXDeathType>;
                const deathEntry = xDeath?.find(xDeath => xDeath.queue === config.queue);
                const deathCount = deathEntry ? deathEntry.count : 0;
                const errorType = error?.name || error?.constructor?.name;

                const logContext = {
                    ...meta,
                    traceId,
                    routingKey: msg.fields.routingKey,
                    deathCount,
                    error: error.message,
                };

                if (error instanceof SilentWorkerError || errorType === 'SilentWorkerError' || errorType === 'ForbiddenError') {
                    logger.log({ ...logContext }, `[ACK] Skipped: ${error.message}`);

                    channel.ack(msg);

                    return;
                }

                if (error instanceof FatalWorkerError || errorType === 'FatalWorkerError' || errorType === 'UnauthorizedError') {
                    logger.error({ ...logContext, stack: error.stack }, `[REJECT] Critical`);

                    channel.ack(msg);

                    return;
                }

                // Everything else (including the TemporaryWorkerError) is the logic of repetitions.
                if (deathCount >= RABBITMQ_MAX_DEATH_COUNT) {
                    logger.error({ ...logContext },`[FINAL-FAIL] Deleted after ${RABBITMQ_MAX_DEATH_COUNT} attempts: ${error.message}`);

                    channel.ack(msg);
                } else {
                    logger.warn({ ...logContext },`[RETRY] Attempt #${deathCount + 1}: ${error.message}`);

                    channel.nack(msg, false, false);
                }

                return;
            },
            ...config
        }),
    );
}
