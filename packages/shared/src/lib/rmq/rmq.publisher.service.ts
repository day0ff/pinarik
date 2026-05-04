import {Inject, Injectable} from "@nestjs/common";
import {AmqpConnection} from "@golevelup/nestjs-rabbitmq";
import {context, propagation} from '@opentelemetry/api';
import {randomUUID} from 'crypto';
import {MetaContext, MetaData} from "../meta";
import {RABBITMQ_PUBLISHER_SERVICE} from "./constants";
import {RmqMessage} from "./types";

/**
 TODO: Remove OpenTelemetry and Meta logic from the business logic layer.
 */
@Injectable()
export class RmqPublisherService {
    constructor(
        @Inject(RABBITMQ_PUBLISHER_SERVICE) private readonly serviceName: string,
        private readonly context: MetaContext,
        private readonly amqpConnection: AmqpConnection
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

        propagation.inject(context.active(), headers);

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