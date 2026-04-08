import {IsNotEmpty, IsString, IsUUID} from "class-validator";

export class ProfileUserDto {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  readonly userId: string;
}
