import {
BadRequestException,
NotFoundException,
ConflictException,
HttpException,
} from '@nestjs/common';

export class ReservaErrorFactory {
static crear(numero?: number): HttpException | undefined {
    switch (numero) {
    case 50001:
        return new BadRequestException('Fechas no validas');

    case 50002:
        return new NotFoundException('Usuario no existe');

    case 50003:
        return new ConflictException('Sala no disponible');

    case 50004:
        return new ConflictException('Horario ocupado');

    default:
        return undefined;
    }
}
}