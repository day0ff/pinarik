import { Global, Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { createLoggerConfig } from './logger.config';

@Global()
@Module({
    imports: [
        PinoLoggerModule.forRootAsync({
            useFactory: createLoggerConfig,
        }),
    ],
    exports: [PinoLoggerModule],
})
export class LoggerModule {}