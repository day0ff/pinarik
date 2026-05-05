import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const RpcMetaData = createParamDecorator(
    (_: unknown, ctx: ExecutionContext) => {
        const raw = ctx.switchToRpc().getData();
        return raw?.meta;
    },
);