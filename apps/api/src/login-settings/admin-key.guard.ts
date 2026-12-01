import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual } from 'node:crypto';
import type { Request } from 'express';

/**
 * Protección temporal de la zona de administración.
 *
 * Mientras OkisDL no tenga cuentas reales, los cambios de diseño se protegen
 * con una clave guardada en la variable de entorno ADMIN_KEY. Cuando existan
 * cuentas y roles, esta comprobación se sustituirá por permisos reales.
 */
@Injectable()
export class AdminKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const expected = process.env.ADMIN_KEY;
    if (!expected) {
      // Si falta la clave, se bloquea: nunca se queda abierto por descuido.
      throw new ServiceUnavailableException('admin_key_not_configured');
    }

    const request = context.switchToHttp().getRequest<Request>();
    const provided = request.header('x-admin-key') ?? '';

    if (!safeEqual(provided, expected)) {
      throw new UnauthorizedException('invalid_admin_key');
    }

    return true;
  }
}

/** Compara sin filtrar información por el tiempo que tarda la respuesta. */
function safeEqual(provided: string, expected: string): boolean {
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  if (providedBuffer.length !== expectedBuffer.length) {
    return false;
  }
  return timingSafeEqual(providedBuffer, expectedBuffer);
}
