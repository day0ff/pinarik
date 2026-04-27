import { SetMetadata } from '@nestjs/common';

export const ALLOW_SELF_KEY = 'allow-self';

export const AllowSelf = (paramKey = 'id') =>
  SetMetadata(ALLOW_SELF_KEY, paramKey);
