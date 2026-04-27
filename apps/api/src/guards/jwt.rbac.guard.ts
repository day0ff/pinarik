import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { RoleType } from '@pinarik/shared/domain/roles';
import { ALLOW_SELF_KEY } from '@pinarik/shared/lib/decorators';

@Injectable()
export class JwtRbacGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers.authorization;

    if (!authHeader) throw new UnauthorizedException('No token');

    const token = authHeader.split(' ')[1];

    let payload: any;

    try {
      payload = this.jwtService.verify(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });
      req.user = payload;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    const allowSelfParam = this.reflector.get<string>(
      ALLOW_SELF_KEY,
      context.getHandler(),
    );

    if (
      allowSelfParam &&
      req.params?.[allowSelfParam] &&
      payload.sub === req.params[allowSelfParam]
    ) {
      return true;
    }

    const requiredRoles = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );

    if (
      requiredRoles?.length &&
      !payload.roles?.some((role: RoleType) => requiredRoles.includes(role))
    ) {
      throw new ForbiddenException('Insufficient role');
    }

    const requiredPermissions = this.reflector.get<string[]>(
      'permissions',
      context.getHandler(),
    );

    if (
      requiredPermissions?.length &&
      !requiredPermissions.every((p) => payload.permissions?.includes(p))
    ) {
      throw new ForbiddenException('Insufficient permission');
    }

    return true;
  }
}
