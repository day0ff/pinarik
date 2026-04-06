import { Controller } from '@nestjs/common';
import { MessagePattern, RpcException } from '@nestjs/microservices';
import { AuthService } from './auth.service';
import {
  AUTH_CONTRACT,
  AuthLoginContractDto,
  AuthRefreshContractDto,
  AuthRegistrationContractDto,
  AuthLogoutContractDto,
} from '@pinarik/shared/domain/auth';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @MessagePattern(AUTH_CONTRACT.AUTH_REFRESH)
  refresh(data: AuthRefreshContractDto) {
    return this.authService.refresh(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_REGISTER)
  register(data: AuthRegistrationContractDto) {
    return this.authService.registration(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGIN)
  login(data: AuthLoginContractDto) {
    return this.authService.login(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGOUT)
  logout(data: AuthLogoutContractDto) {
    return this.authService.logout(data);
  }
}
