import {Global, Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {RabbitMQModule} from '@golevelup/nestjs-rabbitmq';
import {RABBITMQ_EXCHANGE_DLX, RABBITMQ_EXCHANGE_MAIN, RABBITMQ_MAX_DEATH_COUNT} from "./constants";
import {FatalWorkerError, SilentWorkerError} from "./rmq.errors";

@Global()
@Module({
    imports: [
        RabbitMQModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => ({
                exchanges: [
                    {
                        name: RABBITMQ_EXCHANGE_MAIN,
                        type: 'topic',
                    },
                    {
                        name: RABBITMQ_EXCHANGE_DLX,
                        type: 'topic'
                    },
                ],
                uri: configService.get<string>('RABBITMQ_URL', 'amqp://admin:admin@localhost:5672'),
                // @ts-ignore
                errorHandler: (channel, msg, error) => {
                    const headers = msg.properties.headers;
                    const deathCount = headers['x-death']?.[0]?.count || 0;

                    if (error instanceof SilentWorkerError) {
                        console.log(`[ACK] Skipped: ${error.message}`);

                        return channel.ack(msg);
                    }

                    if (error instanceof FatalWorkerError) {
                        console.error(`[REJECT] Critical error: ${error.message}`);

                        return channel.ack(msg);
                    }

                    // Everything else (including the TemporaryWorkerError) is the logic of repetitions.
                    if (deathCount >= RABBITMQ_MAX_DEATH_COUNT) {
                        console.error(`[FINAL-FAIL] Deleted after ${RABBITMQ_MAX_DEATH_COUNT} attempts: ${error.message}`);

                        channel.ack(msg);
                    } else {
                        console.warn(`[RETRY] Attempt #${deathCount + 1}: ${error.message}`);

                        channel.nack(msg, false, false);
                    }
                },
                connectionInitOptions: {wait: false},
                enableControllerDiscovery: true,
            }),
        }),
    ],
    exports: [RabbitMQModule],
})
export class RabbitConfigModule {
}