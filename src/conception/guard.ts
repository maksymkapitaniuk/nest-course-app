import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext) {
    console.log('guard');
    const request = context.switchToHttp().getRequest<Request>();
    const isAuth = request.headers.authorization === 'secret';
    if (!isAuth) throw new UnauthorizedException('Not authorized');

    return isAuth;
  }
}
