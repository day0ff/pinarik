import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { LoggerService } from '../logger';

@Injectable()
export class XRequestIdMiddleware implements NestMiddleware {
  constructor(private readonly logger: LoggerService) {
    this.logger.assign({
      context: XRequestIdMiddleware.name,
    });
  }

  use(req: any, res: any, next: () => void) {
    const correlationId = Array.isArray(req.headers['x-request-id'])
      ? req.headers['x-request-id'][0]
      : req.headers['x-request-id'] || randomUUID();

    req.headers['x-request-id'] = correlationId;
    res.setHeader('x-request-id', correlationId);
    req.id = correlationId;

    this.logger.debug('Incoming request', {
      method: req.method,
      path: req.path,
      ip: req.ip || req.connection.remoteAddress,
    });

    next();
  }
}
