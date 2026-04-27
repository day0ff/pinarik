import {Inject, Injectable} from "@nestjs/common";
import {AmqpConnection} from "@golevelup/nestjs-rabbitmq";
import {randomUUID} from 'crypto';
import {MetaContext, MetaData} from "../meta";
import {RABBITMQ_PUBLISHER_SERVICE} from "./constants";
import {RmqMessage} from "./types";

@Injectable()
export class RmqPublisherService {
    constructor(
        @Inject(RABBITMQ_PUBLISHER_SERVICE) private readonly serviceName: string,
        private readonly context: MetaContext,
        private readonly amqpConnection: AmqpConnection
    ) {}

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

        return this.amqpConnection.publish(
            exchange,
            routingKey,
            message,
            {
                correlationId: message.meta.correlationId,
                persistent: true,
            });
    }
}