import { Module } from '@nestjs/common';
import { SalasController } from './salas.controller';
import { SalasService } from './salas.service';
import { SalasRepository } from './salas.repository';
import { RedisModule } from '../redis/redis.module';

@Module({
  imports: [RedisModule],
  controllers: [SalasController],
  providers: [SalasService, SalasRepository],
})
export class SalasModule {}