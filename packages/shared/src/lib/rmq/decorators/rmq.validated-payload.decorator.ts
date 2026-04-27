import {RmqPayload} from "./rmq.payload.decorator";
import {RmqValidationPipe} from "../rmq.validation.pipe";

export const RmqValidatedPayload = <T>(dto: new () => T) => RmqPayload({
    pipe: RmqValidationPipe,
    metatype: dto,
});
