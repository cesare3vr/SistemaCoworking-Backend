import {
IsInt,
Min,
Max,
IsISO8601,
Matches,
} from 'class-validator';

export class CrearReservaDto {
@IsInt()
@Min(1)
@Max(2147483647)
id_usuario!: number;

@IsInt()
@Min(1)
@Max(2147483647) 
id_sala!: number;

@IsISO8601({ strict: true })
@Matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
fecha_inicio!: string;

@IsISO8601({ strict: true })
@Matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/)
fecha_fin!: string;
}