import { Controller, UseInterceptors } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { LoggerService } from '@pinarik/shared/lib/logger';
import { MetaContextInterceptor } from '@pinarik/shared/lib/meta';
import { RpcValidatedPayload } from '@pinarik/shared/lib/rpc';
import {
  AUTH_CONTRACT,
  AuthLoginContractDto,
  AuthRefreshContractDto,
  AuthRegistrationContractDto,
  AuthLogoutContractDto,
} from '@pinarik/shared/domain/auth';
import { AuthService } from './auth.service';

@UseInterceptors(MetaContextInterceptor)
@Controller()
export class AuthController {
  constructor(
    private authService: AuthService,
    private readonly logger: LoggerService,
  ) {
    this.logger.assign({
      context: AuthController.name,
    });
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_REFRESH)
  refresh(
    @RpcValidatedPayload(AuthRefreshContractDto) data: AuthRefreshContractDto,
  ) {
    this.logger.debug('Incoming refresh token request');
    return this.authService.refresh(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_REGISTER)
  register(
    @RpcValidatedPayload(AuthRegistrationContractDto)
    data: AuthRegistrationContractDto,
  ) {
    this.logger.info('Incoming registration request', data);
    return this.authService.registration(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGIN)
  login(@RpcValidatedPayload(AuthLoginContractDto) data: AuthLoginContractDto) {
    this.logger.debug('Incoming login request', data);
    return this.authService.login(data);
  }

  @MessagePattern(AUTH_CONTRACT.AUTH_LOGOUT)
  logout(
    @RpcValidatedPayload(AuthLogoutContractDto) data: AuthLogoutContractDto,
  ) {
    this.logger.debug('Incoming logout request');
    return this.authService.logout(data);
  }
}
