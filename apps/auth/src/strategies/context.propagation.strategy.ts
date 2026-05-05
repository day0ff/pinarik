import { Injectable } from '@nestjs/common';
import { propagation, context, ROOT_CONTEXT } from'@opentelemetry/api';
import { MetaContextPropagationStrategyBase } from '@pinarik/shared/lib/meta';

@Injectable()
export class OpenTelemetryContextPropagation implements MetaContextPropagationStrategyBase {
  run<T>(headers: Record<string, any>, callback: () => T): T {
    const parentContext = propagation.extract(ROOT_CONTEXT, headers);

    return context.with(parentContext, callback);
  }
}
