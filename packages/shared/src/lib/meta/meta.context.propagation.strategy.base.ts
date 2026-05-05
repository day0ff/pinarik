export abstract class MetaContextPropagationStrategyBase {
    abstract run<T>(headers: Record<string, any>, fn: () => T): T;
}
