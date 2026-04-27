import { Injectable } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class LoggerService {
  constructor(private readonly logger: PinoLogger) {}

  assign(fields: Record<string, any>) {
    return this.logger.logger.child(fields);
  }

  info(message: string, extra?: Record<string, any>) {
    this.logger.info(extra || {}, message);
  }

  error(message: string, extra?: Record<string, any>) {
    this.logger.error(extra || {}, message);
  }

  warn(message: string, extra?: Record<string, any>) {
    this.logger.warn(extra || {}, message);
  }

  debug(message: string, extra?: Record<string, any>) {
    this.logger.debug(extra || {}, message);
  }
}
