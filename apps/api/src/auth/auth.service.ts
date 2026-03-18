import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private authClient: ClientProxy) {}

  register(data: any) {
    return this.authClient.send('auth.register', data);
  }

  login(data: any) {
    return this.authClient.send('auth.login', data);
  }

  logout(refreshToken: string) {
    return this.authClient.send('auth.logout', refreshToken);
  }

  cleanup() {
    return this.authClient.send('auth.cleanup', {});
  }
}
