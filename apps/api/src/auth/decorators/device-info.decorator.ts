import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { DeviceInfoType } from '@pinarik/shared/lib/types';

export const DeviceInfo = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): DeviceInfoType => {
    const request = ctx.switchToHttp().getRequest();
    return request.deviceInfo;
  },
);
