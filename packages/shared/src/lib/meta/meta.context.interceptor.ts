import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import {MetaContext} from "./meta.context";

@Injectable()
export class MetaContextInterceptor implements NestInterceptor {
    constructor(private readonly context: MetaContext) {
    }

    intercept(ctx: ExecutionContext, next: CallHandler) {

        const data = ctx.switchToRpc().getData();
        const meta = data?.meta;

        return this.context.run(meta, () => next.handle());
    }
}