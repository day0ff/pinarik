import { DynamicModule, Module, Scope, Global } from '@nestjs/common';
import { ClientsModule, Transport, ClientProxy } from '@nestjs/microservices';
import { REQUEST } from '@nestjs/core';
import type { Request } from 'express';
import { RcpSender } from './rcp.sender';

@Module({})
export class RcpModule {
    static registerAsync(
        name: string,
        options: {
            inject?: any[];
            useFactory: (...args: any[]) => { port: number; };
        },
    ): DynamicModule {
        const rawClientName = `${name}_RAW`;

        return {
            module: RcpModule,
            imports: [
                ClientsModule.registerAsync([
                    {
                        name: rawClientName,
                        inject: options.inject || [],
                        useFactory: async (...args: any[]) => {
                            const config = await options.useFactory(...args);

                            return {
                                transport: Transport.TCP,
                                options: {
                                    port: config.port,
                                },
                            };
                        },
                    },
                ]),
            ],
            providers: [
                {
                    provide: name,
                    scope: Scope.REQUEST,
                    inject: [rawClientName, REQUEST],
                    useFactory: (client: ClientProxy, request: Request) => {
                        return new RcpSender(name, client, request);
                    },
                },
            ],
            exports: [name],
        };
    }
}
