import { plainToInstance } from 'class-transformer';
import {UserMetaDto} from "./dto";
import {WithExtra} from "../types";
import {RawUserType} from "./types";

export class UserMetaMapper {
    static toResponse(user: WithExtra<RawUserType>): UserMetaDto {
        return plainToInstance(UserMetaDto, user, {
            excludeExtraneousValues: true,
        });
    }
}