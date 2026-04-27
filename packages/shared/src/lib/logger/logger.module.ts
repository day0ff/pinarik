import { Global, Module } from '@nestjs/common';
import { LoggerModule as PinoLoggerModule } from 'nestjs-pino';
import { createLoggerConfig } from './logger.config';
import {LoggerService} from "./logger.service";

@Global()
@Module({
    imports: [
        PinoLoggerModule.forRootAsync({
            useFactory: createLoggerConfig,
        }),
    ],
    providers: [LoggerService],
    exports: [PinoLoggerModule, LoggerService],
})
export class LoggerModule {}