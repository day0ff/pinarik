import {DynamicModule, Global, Module, Type} from "@nestjs/common";
import {APP_INTERCEPTOR} from "@nestjs/core";
import {MetaContext} from "./meta.context";
import {MetaContextInterceptor} from "./meta.context.interceptor";
import {MetaContextPropagationStrategyBase} from "./meta.context.propagation.strategy.base";
import {NoopMetaContextPropagationStrategy} from "./meta.context.propagation.strategy.noop";

@Global()
@Module({})
export class MetaModule {
    static forRoot(
        strategyClass: Type<MetaContextPropagationStrategyBase>
    ): DynamicModule {
        return {
            module: MetaModule,
            providers: [
                MetaContext,
                MetaContextInterceptor,
                {
                    provide: MetaContextPropagationStrategyBase,
                    useClass: strategyClass ?? NoopMetaContextPropagationStrategy,
                },
                {
                    provide: APP_INTERCEPTOR,
                    useClass: MetaContextInterceptor,
                },
            ],
            exports: [
                MetaContext,
                MetaContextInterceptor,
                MetaContextPropagationStrategyBase
            ],
        };
    }
}