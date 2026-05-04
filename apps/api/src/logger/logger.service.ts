import { Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class LoggerService {
  constructor(private readonly logger: PinoLogger) {}

  private mergeCorrelationId(extra?: Record<string, any>): Record<string, any> {
    const req = (this.logger as any).logger.bindings()?.req;
    const correlationId = req?.headers?.['x-request-id'] || req?.id;

    return { correlationId, ...extra };
  }

  assign(fields: Record<string, any>) {
    return this.logger.logger.child(fields);
  }

  info(message: string, extra?: Record<string, any>) {
    this.logger.info(this.mergeCorrelationId(extra), message);
  }

  error(message: string, extra?: Record<string, any>) {
    this.logger.error(this.mergeCorrelationId(extra), message);
  }

  warn(message: string, extra?: Record<string, any>) {
    this.logger.warn(this.mergeCorrelationId(extra), message);
  }

  debug(message: string, extra?: Record<string, any>) {
    this.logger.debug(this.mergeCorrelationId(extra), message);
  }
}
