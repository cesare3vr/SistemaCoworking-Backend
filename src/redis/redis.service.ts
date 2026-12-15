import {
Injectable,
OnModuleInit,
Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient } from 'redis';

@Injectable()
export class RedisService implements OnModuleInit {
private readonly logger = new Logger('Redis');
private readonly client: ReturnType<typeof createClient>;

constructor(private readonly config: ConfigService) {
    this.client = createClient({
    socket: {
        host: this.config.getOrThrow<string>('REDIS_HOST'),
        port: Number(this.config.getOrThrow('REDIS_PORT')),
    },
    });

    this.client.on('error', (error) => {
    this.logger.error(error.message);
    });
}

async onModuleInit() {
    await this.client.connect();
    this.logger.log('Redis conectado correctamente');
}

async obtener(clave: string) {
    return this.client.get(clave);
}

async guardar(clave: string, valor: string) {
    await this.client.setEx(clave, 60, valor);
}
}