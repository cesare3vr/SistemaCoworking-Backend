import {
Injectable,
BadRequestException,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { ReservasRepository } from './reservas.repository';
import { CrearReservaDto } from './dto/crear-reserva.dto';
import { ReservaErrorFactory } from '../factories/reserva-error.factory';

@Injectable()
export class ReservasService {
constructor(
    private readonly reservasRepository: ReservasRepository,
) {}

async listar() {
    return this.reservasRepository.listar();
}

async registrar(dto: CrearReservaDto) {
    if (dto.fecha_fin <= dto.fecha_inicio) {
    throw new BadRequestException('Fechas no validas');
    }

    try {
    const resultado =
        await this.reservasRepository.registrar(dto);

    return {
        mensaje: 'Reserva registrada correctamente',
        id_reserva: resultado[0].id_reserva,
    };
    } catch (error) {
    if (error instanceof QueryFailedError) {
        const sqlError = error.driverError as {
    number?: number;
    originalError?: { info?: { number?: number } };
        };

        const numero =
        sqlError.number ?? sqlError.originalError?.info?.number;

        const excepcion = ReservaErrorFactory.crear(numero);

        if (excepcion) {
        throw excepcion;
        }
    }

    throw error;
    }
}
}