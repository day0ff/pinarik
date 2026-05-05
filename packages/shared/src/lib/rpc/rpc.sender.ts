import {ClientProxy} from '@nestjs/microservices';
import {randomUUID} from 'crypto';
import {MetaData} from '../meta';
import {RpcSenderOptions, RpcMessage} from "./types";

export class RpcSender {
    constructor(
        private readonly serviceName: string,
        private readonly client: ClientProxy,
        private readonly options: RpcSenderOptions = {},
    ) {}

    send<TResult = any, TInput = any>(pattern: string, payload: TInput, metaData?: Partial<MetaData>) {
        const headers: Record<string, any> = {};

        this.options.enrichers?.enrichHeaders?.(headers);

        const correlationId = this.options.enrichers?.getCorrelationId?.() || randomUUID();

        const message: RpcMessage<TInput> = {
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
