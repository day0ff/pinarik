import {InjectionToken} from '@nestjs/common';
import {TcpOptions} from '@nestjs/microservices';
import {MetaData} from "../meta";

type RpcConfig = TcpOptions['options'];

export type RpcMiddleware = {
    enrichHeaders?: (headers: Record<string, any>) => void;
    getCorrelationId?: () => string | undefined;
}

export type RpcSenderOptions = {
    enrichers?: RpcMiddleware;
}

export type RpcModuleAsyncOptions<T = any> = {
    inject: InjectionToken[];
    useFactory: (service: T) => Promise<RpcConfig> | RpcConfig;
    senderOptions: RpcSenderOptions;
}

export type RpcMessage<T = any> = T & {
    meta: MetaData;
}