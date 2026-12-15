import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token requerido');
    }

    const token = authorization.substring(7);

    const usuario = await this.authService
      .verificarToken(token)
      .catch(() => {
        throw new UnauthorizedException('Token invalido o expirado');
      });

    if (
      usuario.uid !==
      this.config.getOrThrow<string>('FIREBASE_ALLOWED_UID')
    ) {
      throw new ForbiddenException('Usuario no autorizado');
    }

    request.user = usuario;

    return true;
  }
}