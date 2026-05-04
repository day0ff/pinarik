import {Params} from 'nestjs-pino';
import {randomUUID} from 'crypto';
import {LOGGER_REDACT_OPTIONS} from "./constants";

export const createLoggerConfig = (): Params => {
    const isProd = process.env.NODE_ENV === 'production';

    return {
        pinoHttp: {
            level: isProd ? 'info' : 'debug',
            genReqId: () => randomUUID(),
            transport: !isProd
                ? {
                    target: 'pino-pretty',
                    options: {
                        singleLine: true,
                        colorize: true,
                    },
                }
                : undefined,
            serializers: {
                req: () => undefined,
                res: () => undefined,
            },
            formatters: {
                level: (label) => {
                    return {level: label.toUpperCase()};
                },
            },
            redact: LOGGER_REDACT_OPTIONS,
        },
    };
};