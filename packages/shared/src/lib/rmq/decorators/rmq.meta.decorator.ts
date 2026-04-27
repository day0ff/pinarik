import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import {MetaData} from "../../meta";

export const RmqMetaData = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): MetaData | undefined => {
        return ctx.switchToRpc().getData()?.meta;
    },
);