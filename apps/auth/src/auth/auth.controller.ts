import { Body, Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { RcpValidationPipe } from '@pinarik/shared/rcp';
import {
  AUTH_CONTRACT,
  AuthLoginContractDto,
  AuthRefreshContractDto,
  AuthRegistrationContractDto,
  AuthLogoutContractDto,
} from '@pinarik/shared/domain/auth';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @MessagePattern(AUTH_CONTRACT.AUTH_REFRESH)
  refresh(@Body(RcpValidationPipe) data: AuthRefreshContractDto) {
    return this.authService.refresh(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_REGISTER)
  register(@Body(RcpValidationPipe) data: AuthRegistrationContractDto) {
    return this.authService.registration(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGIN)
  login(@Body(RcpValidationPipe) data: AuthLoginContractDto) {
    return this.authService.login(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGOUT)
  logout(@Body(RcpValidationPipe) data: AuthLogoutContractDto) {
    return this.authService.logout(data);
  }
}
