import {ClientProxy} from '@nestjs/microservices';
import type {Request} from 'express';
import {randomUUID} from 'crypto';
import {MetaData} from '../meta';
import {RmqMessage} from '../rmq';

export class RcpSender {
    constructor(
        private readonly serviceName: string,
        private readonly client: ClientProxy,
        private readonly request: Request,
    ) {
    }

    send<TResult = any, TInput = any>(pattern: string, payload: TInput, metaData?: Partial<MetaData>) {
        const correlationId = (
            Array.isArray(this.request.headers['x-request-id'])
                ? this.request.headers['x-request-id'][0]
                : this.request.headers['x-request-id']
        ) || randomUUID();

        const message: RmqMessage<TInput> = {
            ...payload,
            meta: {
                correlationId,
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
