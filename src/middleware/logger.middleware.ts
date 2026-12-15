import { Logger } from '@nestjs/common';
import type {
Request,
Response,
NextFunction,
} from 'express';

const logger = new Logger('HTTP');

export function loggerMiddleware(
req: Request,
res: Response,
next: NextFunction,
) {
const inicio = Date.now();

res.on('finish', () => {
    const tiempo = Date.now() - inicio;

    logger.log(
    `${req.method} ${req.path} - ${res.statusCode} - ${tiempo} ms`,
    );
});

next();
}