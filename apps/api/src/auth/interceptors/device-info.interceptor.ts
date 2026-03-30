import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { UAParser } from 'ua-parser-js';
import { Request } from 'express';
import { DeviceInfoType } from '@pinarik/shared/lib/types';

interface RequestWithDevice extends Request {
  deviceInfo: DeviceInfoType;
}

@Injectable()
export class DeviceInfoInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<RequestWithDevice>();

    const ua = new UAParser(request.headers['user-agent']).getResult();

    request.deviceInfo = {
      browser: `${ua.browser.name} ${ua.browser.version}`,
      os: `${ua.os.name} ${ua.os.version}`,
      platform: ua.device.model || 'Desktop',
      ipAddress: request.ip ?? 'unknown',
    };

    return next.handle();
  }
}
