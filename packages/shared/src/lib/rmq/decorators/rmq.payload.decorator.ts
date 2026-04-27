import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PipeTransform, ArgumentMetadata } from '@nestjs/common/interfaces';

type RmqPayloadOptions = {
    pipe?: PipeTransform;
    metatype?: any;
};

export const RmqPayload = createParamDecorator(
    async (data: RmqPayloadOptions | PipeTransform | undefined, ctx: ExecutionContext) => {
        const raw = ctx.switchToRpc().getData();
        const { meta, ...payload } = raw;

        let pipe: PipeTransform | undefined;
        let metatype: any;

        if (data) {
            if ('transform' in data) {
                pipe = data;
            } else {
                pipe = data.pipe;
                metatype = data.metatype;
            }
        }

        if (!pipe) {
            return payload;
        }

        const metadata: ArgumentMetadata = {
            type: 'body',
            metatype,
            data: undefined,
        };

        return await pipe.transform(payload, metadata);
    },
);