import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  AUTH_CONTRACT,
  AuthTokensDto,
  AuthRegistrationContractDto,
  AuthLoginContractDto,
  AuthRefreshContractDto,
  AuthLogoutContractDto,
  AuthSuccessDto,
} from '@pinarik/shared/domain/auth';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  registration(data: AuthRegistrationContractDto) {
    return this.authClient.send<AuthTokensDto, AuthRegistrationContractDto>(
      AUTH_CONTRACT.AUTH_REGISTER,
      data,
    );
  }

  async login(data: AuthLoginContractDto) {
    return this.authClient.send<AuthTokensDto, AuthLoginContractDto>(
      AUTH_CONTRACT.AUTH_LOGIN,
      data,
    );
  }

  refresh(data: AuthRefreshContractDto) {
    return this.authClient.send<AuthTokensDto, AuthRefreshContractDto>(
      AUTH_CONTRACT.AUTH_REFRESH,
      data,
    );
  }

  async logout(data: AuthLogoutContractDto) {
    return this.authClient.send<AuthSuccessDto, AuthLogoutContractDto>(
      AUTH_CONTRACT.AUTH_LOGOUT,
      data,
    );
  }

  cleanup() {
    return this.authClient.send('auth.cleanup', {});
  }
}
