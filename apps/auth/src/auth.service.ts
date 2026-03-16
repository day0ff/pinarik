import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  private user = {
    email: 'dummy',
    password: '12345678',
  };

  login(email: string, password: string) {
    if (email === this.user.email && password === this.user.password) {
      return {
        success: true,
        user: {
          email: this.user.email,
        },
      };
    }

    return {
      success: false,
      message: 'Invalid credentials',
    };
  }

  logout() {
    return {
      success: true,
    };
  }
}
