import { Injectable } from '@nestjs/common';
import { UsuariosRepository } from './usuarios.repository';

@Injectable()
export class UsuariosService {
constructor(
private readonly usuariosRepository: UsuariosRepository,
) {}

async listar() {
return this.usuariosRepository.listar();
}
}