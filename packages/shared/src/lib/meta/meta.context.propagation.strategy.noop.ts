import { Injectable } from '@nestjs/common';
import {MetaContextPropagationStrategyBase} from "./meta.context.propagation.strategy.base";

@Injectable()
export class NoopMetaContextPropagationStrategy extends MetaContextPropagationStrategyBase {
    run<T>(_headers: Record<string, any>, callback: () => T): T {
        return callback();
    }
}
