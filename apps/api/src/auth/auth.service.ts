import { Inject, Injectable } from '@nestjs/common';
import {
  AUTH_CONTRACT,
  AuthTokensDto,
  AuthRegistrationContractDto,
  AuthLoginContractDto,
  AuthRefreshContractDto,
  AuthLogoutContractDto,
  AuthSuccessDto,
} from '@pinarik/shared/domain/auth';
import { RcpSender } from '@pinarik/shared/lib/rcp';
import { PinoLogger } from 'nestjs-pino';

@Injectable()
export class AuthService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authSender: RcpSender,
    private readonly logger: PinoLogger,
  ) {}

  registration(data: AuthRegistrationContractDto) {
    this.logger.debug({ data }, 'Sending RPC request to auth.register');
    return this.authSender.send<AuthTokensDto, AuthRegistrationContractDto>(
      AUTH_CONTRACT.AUTH_REGISTER,
      data,
    );
  }

  async login(data: AuthLoginContractDto) {
    return this.authSender.send<AuthTokensDto, AuthLoginContractDto>(
      AUTH_CONTRACT.AUTH_LOGIN,
      data,
    );
  }

  refresh(data: AuthRefreshContractDto) {
    return this.authSender.send<AuthTokensDto, AuthRefreshContractDto>(
      AUTH_CONTRACT.AUTH_REFRESH,
      data,
    );
  }

  async logout(data: AuthLogoutContractDto) {
    return this.authSender.send<AuthSuccessDto, AuthLogoutContractDto>(
      AUTH_CONTRACT.AUTH_LOGOUT,
      data,
    );
  }

  cleanup() {
    return this.authSender.send('auth.cleanup', {});
  }
}
