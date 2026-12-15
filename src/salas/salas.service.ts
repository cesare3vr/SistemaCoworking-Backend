import { Injectable, Logger } from '@nestjs/common';
import { SalasRepository } from './salas.repository';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class SalasService {
private readonly logger = new Logger('SalasService');

constructor(
    private readonly salasRepository: SalasRepository,
    private readonly redisService: RedisService,
) {}

async listar() {
    const cache = await this.redisService.obtener('coworking:salas');

    if (cache) {
    this.logger.log('Datos obtenidos desde Redis');
    return JSON.parse(cache);
    }

    const salas = await this.salasRepository.listar();

    await this.redisService.guardar(
    'coworking:salas',
    JSON.stringify(salas),
    );

    this.logger.log('Datos obtenidos desde SQL Server');

    return salas;
}
}