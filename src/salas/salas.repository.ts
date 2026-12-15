import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class SalasRepository {
constructor(private readonly dataSource: DataSource) {}

async listar() {
return this.dataSource.query(`
SELECT id_sala, nombre, capacidad, estado
FROM dbo.Salas
ORDER BY id_sala
`);
}
}