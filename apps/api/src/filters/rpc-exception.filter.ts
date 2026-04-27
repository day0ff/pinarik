import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { LoggerService } from '../logger';

@Catch()
export class AllRpcExceptionsFilter implements ExceptionFilter {
  constructor(
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: AllRpcExceptionsFilter.name,
    });
  }

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : exception.status ||
          exception.statusCode ||
          HttpStatus.INTERNAL_SERVER_ERROR;

    const message =
      exception instanceof HttpException
        ? exception.getResponse()
        : exception.message || 'Internal server error';

    const errorMessage =
      typeof message === 'object' && message['message']
        ? message['message']
        : message;

    if (status >= 500) {
      this.logger.error('Unhandled exception', {
        method: request.method,
        path: request.path,
        status,
        message: errorMessage,
        stack: exception.stack,
      });
    } else {
      this.logger.warn('HTTP exception', {
        method: request.method,
        path: request.path,
        status,
        message: errorMessage,
      });
    }

    response.status(status).json({
      message: errorMessage,
      timestamp: new Date().toISOString(),
    });
  }
}
