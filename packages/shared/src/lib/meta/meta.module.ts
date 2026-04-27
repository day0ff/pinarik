import {Global, Module} from "@nestjs/common";
import {APP_INTERCEPTOR} from "@nestjs/core";
import {MetaContext} from "./meta.context";
import {MetaContextInterceptor} from "./meta.context.interceptor";

@Global()
@Module({
    providers: [
        MetaContext,
        {
            provide: APP_INTERCEPTOR,
            useClass: MetaContextInterceptor,
        },
    ],
    exports: [MetaContext],
})
export class MetaModule {}