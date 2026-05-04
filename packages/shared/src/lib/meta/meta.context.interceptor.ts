import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import { propagation, context, ROOT_CONTEXT } from '@opentelemetry/api';
import {MetaContext} from "./meta.context";

@Injectable()
export class MetaContextInterceptor implements NestInterceptor {
    constructor(private readonly context: MetaContext) {
    }

    intercept(ctx: ExecutionContext, next: CallHandler) {

        const data = ctx.switchToRpc().getData();
        const meta = data?.meta;

        const parentContext = propagation.extract(
            ROOT_CONTEXT,
            meta?.headers || {}
        );

        return context.with(parentContext, () => {
            return this.context.run(meta, () => next.handle());
        });
    }
}