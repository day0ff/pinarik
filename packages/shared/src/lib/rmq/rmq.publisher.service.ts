import {Inject, Injectable} from "@nestjs/common";
import {AmqpConnection} from "@golevelup/nestjs-rabbitmq";
import {randomUUID} from 'crypto';
import {MetaContext, MetaData} from "../meta";
import {RABBITMQ_PUBLISHER_SERVICE_NAME, RABBITMQ_PUBLISHER_SERVICE_OPTIONS} from "./constants";
import {RmqMessage, RmqPublisherOptions} from "./types";

@Injectable()
export class RmqPublisherService {
    constructor(
        @Inject(RABBITMQ_PUBLISHER_SERVICE_NAME) private readonly serviceName: string,
        @Inject(RABBITMQ_PUBLISHER_SERVICE_OPTIONS) private readonly options: RmqPublisherOptions,
        private readonly context: MetaContext,
        private readonly amqpConnection: AmqpConnection,
    ) {
    }

    async publish<T>(
        exchange: string,
        routingKey: string,
        payload: T,
        metaData?: Partial<MetaData>
    ) {
        const meta = this.context.get();
        const message: RmqMessage<T> = {
            ...payload,
            meta: {
                correlationId: randomUUID(),
                ...meta,
                ...metaData,
                id: randomUUID(),
                source: this.serviceName,
                event: routingKey,
                timestamp: Date.now(),
            },
        };
        const headers: Record<string, any> = {};

        this.options.enrichers?.enrichHeaders?.(headers);

        return this.amqpConnection.publish(
            exchange,
            routingKey,
            message,
            {
                persistent: true,
                headers,
                correlationId: message.meta.correlationId,
            });
    }
}