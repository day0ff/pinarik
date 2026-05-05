import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import {MetaContext} from "./meta.context";
import {MetaContextPropagationStrategyBase} from "./meta.context.propagation.strategy.base";

@Injectable()
export class MetaContextInterceptor implements NestInterceptor {
    constructor(
        private readonly context: MetaContext,
        private readonly propagator: MetaContextPropagationStrategyBase
    ) {
    }

    intercept(ctx: ExecutionContext, next: CallHandler) {
        const data = ctx.switchToRpc().getData();
        const meta = data?.meta;

        return this.propagator.run(meta?.headers || {}, () => {
            return this.context.run(meta, () => next.handle());
        });
    }
}