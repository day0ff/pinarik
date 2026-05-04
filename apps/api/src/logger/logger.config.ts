import { Params } from 'nestjs-pino';
import { randomUUID } from 'crypto';
import { LOGGER_REDACT_OPTIONS } from '@pinarik/shared/lib/logger';

export const createLoggerConfig = (): Params => {
  const isProd = process.env.NODE_ENV === 'production';

  return {
    pinoHttp: {
      level: isProd ? 'info' : 'debug',

      genReqId: (req: any) => {
        if (req.headers?.['x-request-id']) {
          return req.headers['x-request-id'];
        }

        const rmqHeaders =
          req.raw?.properties?.headers ||
          req.properties?.headers ||
          req.headers;

        if (rmqHeaders?.['x-request-id']) {
          return rmqHeaders['x-request-id'];
        }

        return randomUUID();
      },

      mixin: (mergeObject, level) => {
        const reqId = (mergeObject as any)?.req?.id;
        return reqId ? { correlationId: reqId } : {};
      },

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
        req(req) {
          return {
            id: req.id,
            method: req.method,
            url: req.url,
            correlationId: req.id,
          };
        },
      },

      redact: LOGGER_REDACT_OPTIONS,
    },
  };
};
