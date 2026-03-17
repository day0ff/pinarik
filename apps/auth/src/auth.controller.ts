import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { AuthService } from './auth.service';

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @MessagePattern('auth.refresh')
  refresh(data: any) {
    return this.authService.refresh(data.refreshToken);
  }

  @MessagePattern('auth.register')
  register(data: any) {
    return this.authService.register(data.email, data.password);
  }

  @MessagePattern('auth.login')
  login(data: any) {
    return this.authService.login(data.email, data.password);
  }

  @MessagePattern('auth.logout')
  logout() {
    return this.authService.logout();
  }
}
