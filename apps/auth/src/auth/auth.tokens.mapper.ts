import { plainToInstance } from 'class-transformer';
import { WithExtra } from '@pinarik/shared/lib/types';
import { AuthTokensDto, AuthTokensType } from '@pinarik/shared/domain/auth';

export class AuthTokensMapper {
  static toResponse(tokens: WithExtra<AuthTokensType>): AuthTokensDto {
    return plainToInstance(AuthTokensDto, tokens, {
      excludeExtraneousValues: true,
    });
  }
}
