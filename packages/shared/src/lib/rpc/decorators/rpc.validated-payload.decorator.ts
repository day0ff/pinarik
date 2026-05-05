import {RpcPayload} from "./rpc.payload.decorator";
import {RpcValidationPipe} from "../rpc.validation.pipe";

export const RpcValidatedPayload = <T>(dto: new () => T) => RpcPayload({
    pipe: RpcValidationPipe,
    metatype: dto,
});
