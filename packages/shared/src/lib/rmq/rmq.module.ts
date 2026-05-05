import {DynamicModule, Module} from '@nestjs/common';
import {ConfigModule, ConfigService} from '@nestjs/config';
import {RabbitMQModule} from '@golevelup/nestjs-rabbitmq';
import {
    RABBITMQ_EXCHANGE_DLX,
    RABBITMQ_EXCHANGE_MAIN,
    RABBITMQ_PUBLISHER_SERVICE_NAME,
    RABBITMQ_PUBLISHER_SERVICE_OPTIONS,
    RABBITMQ_QUEUES_CONFIG,
} from "./constants";
import {RmqRbacGuard} from "./rmq.rbac.guard";
import {RmqPublisherService} from "./rmq.publisher.service";
import {RmqModuleOptions} from "./types";

@Module({})
export class RabbitConfigModule {
    static forRoot({serviceName, publisherOptions}: RmqModuleOptions): DynamicModule {
        return {
            global: true,
            module: RabbitConfigModule,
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
                        queues: RABBITMQ_QUEUES_CONFIG,
                        uri: configService.get<string>('RABBITMQ_URL', 'amqp://admin:admin@localhost:5672'),
                        connectionInitOptions: {wait: false},
                        enableControllerDiscovery: true,
                    })
                }),
            ],
            providers: [
                {
                    provide: RABBITMQ_PUBLISHER_SERVICE_NAME,
                    useValue: serviceName,
                },
                {
                    provide: RABBITMQ_PUBLISHER_SERVICE_OPTIONS,
                    useValue: publisherOptions,
                },
                RmqPublisherService,
                RmqRbacGuard
            ],
            exports: [RabbitMQModule, RmqPublisherService, RmqRbacGuard],
        };
    }
}