import {
Controller,
Get,
Post,
Body,
} from '@nestjs/common';
import { ReservasService } from './reservas.service';
import { CrearReservaDto } from './dto/crear-reserva.dto';

@Controller('reservas')
export class ReservasController {
constructor(
    private readonly reservasService: ReservasService,
) {}

@Get()
async listar() {
    return this.reservasService.listar();
}

@Post()
async registrar(@Body() dto: CrearReservaDto) {
    return this.reservasService.registrar(dto);
}
}