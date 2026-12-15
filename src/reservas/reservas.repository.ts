import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CrearReservaDto } from './dto/crear-reserva.dto';

@Injectable()
export class ReservasRepository {
constructor(private readonly dataSource: DataSource) {}

async listar() {
    return this.dataSource.query(`
    SELECT
        id_reserva,
        id_usuario,
        id_sala,
        CONVERT(varchar(33), fecha_inicio, 126) AS fecha_inicio,
        CONVERT(varchar(33), fecha_fin, 126) AS fecha_fin,
        estado
    FROM dbo.Reservas
    ORDER BY id_reserva
    `);
}

async registrar(dto: CrearReservaDto) {
    return this.dataSource.sql`
    EXEC dbo.RegistrarReserva
        @id_usuario = ${dto.id_usuario},
        @id_sala = ${dto.id_sala},
        @fecha_inicio = ${dto.fecha_inicio},
        @fecha_fin = ${dto.fecha_fin}
    `;
}
}