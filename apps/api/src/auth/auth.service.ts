import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import {
  AUTH_CONTRACT,
  AuthLoginRequestContract,
  AuthLoginResponseContract,
  AuthLogoutRequestContract,
  AuthLogoutResponseContract,
  AuthRefreshTokenRequestContract,
  AuthRefreshTokenResponseContract,
  AuthRegisterRequestContract,
  AuthRegisterResponseContract,
} from '@pinarik/shared/domain/auth';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  register(data: AuthRegisterRequestContract) {
    return this.authClient.send<
      AuthRegisterRequestContract,
      AuthRegisterResponseContract
    >(AUTH_CONTRACT.AUTH_REGISTER, data);
  }

  login(data: AuthLoginRequestContract) {
    return this.authClient.send<
      AuthLoginResponseContract,
      AuthLoginRequestContract
    >(AUTH_CONTRACT.AUTH_LOGIN, data);
  }

  refresh(data: AuthRefreshTokenRequestContract) {
    return this.authClient.send<
      AuthRefreshTokenRequestContract,
      AuthRefreshTokenResponseContract
    >(AUTH_CONTRACT.AUTH_REFRESH, data);
  }

  logout(data: AuthLogoutRequestContract) {
    return this.authClient.send<
      AuthLogoutRequestContract,
      AuthLogoutResponseContract
    >(AUTH_CONTRACT.AUTH_LOGOUT, data);
  }

  cleanup() {
    return this.authClient.send('auth.cleanup', {});
  }
}
