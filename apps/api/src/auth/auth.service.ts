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
import { LoggerService } from '../logger';

@Injectable()
export class AuthService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authSender: RcpSender,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: AuthService.name,
    });
  }

  registration(data: AuthRegistrationContractDto) {
    this.logger.debug(
      `Sending RPC request to ${AUTH_CONTRACT.AUTH_REGISTER}`,
      data,
    );
    return this.authSender.send<AuthTokensDto, AuthRegistrationContractDto>(
      AUTH_CONTRACT.AUTH_REGISTER,
      data,
    );
  }

  async login(data: AuthLoginContractDto) {
    this.logger.debug(
      `Sending RPC request to ${AUTH_CONTRACT.AUTH_LOGIN}`,
      data,
    );
    return this.authSender.send<AuthTokensDto, AuthLoginContractDto>(
      AUTH_CONTRACT.AUTH_LOGIN,
      data,
    );
  }

  refresh(data: AuthRefreshContractDto) {
    this.logger.debug(
      `Sending RPC request to ${AUTH_CONTRACT.AUTH_REFRESH}`,
      data,
    );
    return this.authSender.send<AuthTokensDto, AuthRefreshContractDto>(
      AUTH_CONTRACT.AUTH_REFRESH,
      data,
    );
  }

  async logout(data: AuthLogoutContractDto) {
    this.logger.debug(
      `Sending RPC request to ${AUTH_CONTRACT.AUTH_LOGOUT}`,
      data,
    );
    return this.authSender.send<AuthSuccessDto, AuthLogoutContractDto>(
      AUTH_CONTRACT.AUTH_LOGOUT,
      data,
    );
  }

  cleanup() {
    this.logger.debug(`Sending RPC request to ${'auth.cleanup'}`);
    return this.authSender.send('auth.cleanup', {});
  }
}
