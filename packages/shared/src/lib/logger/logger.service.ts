import {Injectable} from '@nestjs/common';
import {PinoLogger} from 'nestjs-pino';
import {MetaContext} from '../meta';

@Injectable()
export class LoggerService {
    constructor(
        private readonly logger: PinoLogger,
        private readonly context: MetaContext,
    ) {
    }

    private mergeMeta(extra?: Record<string, any>) {
        return {
            ...this.context.get(),
            ...extra,
        };
    }

    assign(fields: Record<string, any>) {
        return this.logger.logger.child(fields);
    }

    info(message: string, extra?: Record<string, any>) {
        this.logger.info(this.mergeMeta(extra), message);
    }

    error(message: string, extra?: Record<string, any>) {
        this.logger.error(this.mergeMeta(extra), message);
    }

    warn(message: string, extra?: Record<string, any>) {
        this.logger.warn(this.mergeMeta(extra), message);
    }

    debug(message: string, extra?: Record<string, any>) {
        this.logger.debug(this.mergeMeta(extra), message);
    }
}