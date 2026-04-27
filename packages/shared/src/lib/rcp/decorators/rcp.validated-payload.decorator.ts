import {RcpPayload} from "./rcp.payload.decorator";
import {RcpValidationPipe} from "../rcp.validation.pipe";

export const RcpValidatedPayload = <T>(dto: new () => T) => RcpPayload({
    pipe: RcpValidationPipe,
    metatype: dto,
});
