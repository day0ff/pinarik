import { RabbitSubscribe as RabbitSubscribeDefault } from '@golevelup/nestjs-rabbitmq';
import { applyDecorators } from '@nestjs/common';
import {RABBITMQ_EXCHANGE_DLX} from "./constants";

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
            ...config
        }),
    );
}
