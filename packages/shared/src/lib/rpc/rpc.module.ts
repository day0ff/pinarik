import {DynamicModule, Module, Scope} from '@nestjs/common';
import {ClientsModule, Transport, ClientProxy, ClientOptions} from '@nestjs/microservices';
import {REQUEST} from '@nestjs/core';
import {RpcSender} from './rpc.sender';
import {RpcModuleAsyncOptions} from "./types";

@Module({})
export class RpcModule {
    static registerAsync<T>(
        name: string,
        options: RpcModuleAsyncOptions,
    ): DynamicModule {
        const rawClientName = `${name}_RAW`;

        return {
            module: RpcModule,
            imports: [
                ClientsModule.registerAsync([
                    {
                        name: rawClientName,
                        inject: options.inject || [],
                        useFactory: async (service: T): Promise<ClientOptions> => {
                            const tcpConfig = await options.useFactory(service);

                            return {
                                transport: Transport.TCP,
                                options: tcpConfig,
                            } as ClientOptions;
                        },
                    },
                ]),
            ],
            providers: [
                {
                    provide: name,
                    scope: Scope.REQUEST,
                    inject: [rawClientName, REQUEST],
                    useFactory: (client: ClientProxy) => {
                        return new RpcSender(name, client, options.senderOptions);
                    },
                },
            ],
            exports: [name],
        };
    }
}
