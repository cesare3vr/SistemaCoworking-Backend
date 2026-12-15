import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class UsuariosRepository {
constructor(private readonly dataSource: DataSource) {}

async listar() {
return this.dataSource.query(`
SELECT id_usuario, nombre, apellido
FROM dbo.Usuarios
ORDER BY id_usuario
`);
}
}