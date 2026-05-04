import {ClientProxy} from '@nestjs/microservices';
import {randomUUID} from 'crypto';
import {storage} from 'nestjs-pino/storage';
import {propagation, context} from '@opentelemetry/api';
import {MetaData} from '../meta';
import {RmqMessage} from '../rmq';

/**
 TODO: Remove OpenTelemetry and pino storage logic from the business logic layer.
 */
export class RcpSender {
    constructor(
        private readonly serviceName: string,
        private readonly client: ClientProxy,
    ) {
    }

    send<TResult = any, TInput = any>(pattern: string, payload: TInput, metaData?: Partial<MetaData>) {
        const store = storage.getStore();
        const bindings = store?.logger?.bindings();
        const correlationId = bindings?.correlationId || bindings?.req?.id || randomUUID();
        const headers: Record<string, any> = {};

        propagation.inject(context.active(), headers);

        const message: RmqMessage<TInput> = {
            ...payload,
            meta: {
                correlationId,
                headers,
                ...metaData,
                id: randomUUID(),
                source: this.serviceName,
                event: pattern,
                timestamp: Date.now(),
            },

        };

        return this.client.send<TResult>(pattern, message);
    }
}
