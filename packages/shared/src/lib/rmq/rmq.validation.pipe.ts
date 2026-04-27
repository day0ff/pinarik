import { ValidationPipe, ValidationError } from '@nestjs/common';
import { FatalWorkerError } from './rmq.errors';

export const RmqValidationPipe = new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    exceptionFactory: (errors: ValidationError[]) => {
        const messages = errors.flatMap((err) =>
            Object.values(err.constraints || {}),
        );

        return new FatalWorkerError(
            messages.length === 1 ? messages[0] : messages.join(', ')
        );
    },
});