export const Disabled = (target: unknown, propertyKey: string, descriptor: PropertyDescriptor) => {
    descriptor.value = () => {
        throw new Error(`Method ${propertyKey} is disabled`);
    };
}