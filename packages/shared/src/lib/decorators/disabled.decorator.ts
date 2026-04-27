import { MethodNotAllowedException } from '@nestjs/common';

export const Disabled = (target: unknown, propertyKey: string, descriptor: PropertyDescriptor) => {
    descriptor.value = () => {
        throw new MethodNotAllowedException(`Method ${propertyKey} is disabled`);
    };
}