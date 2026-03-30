import { Controller } from '@nestjs/common';
import { MessagePattern, RpcException } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import {
  AUTH_CONTRACT,
  type AuthLoginRequestContract,
  type AuthLogoutRequestContract,
  type AuthRefreshTokenRequestContract,
  type AuthRegisterRequestContract,
} from '@pinarik/shared/domain/auth';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @MessagePattern(AUTH_CONTRACT.AUTH_REFRESH)
  refresh(data: AuthRefreshTokenRequestContract) {
    return this.authService.refresh(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_REGISTER)
  register(data: AuthRegisterRequestContract) {
    return this.authService.register(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGIN)
  login(data: AuthLoginRequestContract) {
    return this.authService.login(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGOUT)
  logout(data: AuthLogoutRequestContract) {
    return this.authService.logout(data);
  }
}
