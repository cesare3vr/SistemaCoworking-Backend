# Sistema Coworking - Backend

## Descripción del proyecto
Sistema de gestión de reservas de salas Coworking desarrollado mediante una API REST con NestJS y TypeScript.

El sistema permite consultar usuarios, visualizar salas y registrar reservas, validando la disponibilidad y evitando conflictos de horarios.

## Tecnologías utilizadas

- Node.js
- NestJS
- TypeScript
- Microsoft SQL Server
- Redis (Memurai para Windows)
- Firebase Authentication
- JSON Web Token (JWT)
- REST Client
- Visual Studio Code
- GitHub

## Funcionalidades

- Consulta de usuarios registrados.
- Consulta de salas Coworking.
- Consulta y registro de reservas.
- Validación de fechas.
- Prevención de reservas con horarios cruzados.
- Manejo de errores personalizados.
- Autenticación mediante Firebase y JWT.
- Almacenamiento en caché mediante Redis.
- Registro de peticiones HTTP mediante Middleware.

## Arquitectura del proyecto

El sistema utiliza una arquitectura modular organizada en capas:

- Controller: recibe las solicitudes HTTP.
- Service: gestiona la lógica de negocio.
- Repository: realiza las operaciones con la base de datos.
- DTO: permite validar los datos de entrada.
- Factory: centraliza la creación de errores.
- Middleware: registra las solicitudes HTTP.
- Guard: controla el acceso mediante autenticación.

## Estructura del proyecto

```text
src/
├── auth/
├── database/
├── factories/
├── middleware/
├── redis/
├── reservas/
├── salas/
├── usuarios/
├── app.module.ts
└── main.ts
```

## Base de datos

Se utiliza Microsoft SQL Server como motor de base de datos relacional.

La base de datos SistenCoworking contiene las siguientes tablas:

- Usuarios
- Salas
- Reservas

También incluye:

- Claves primarias y foráneas.
- Restricciones de integridad.
- Índices no agrupados.
- Procedimientos almacenados.
- Transacciones.
- Control de concurrencia.
- Permisos de acceso.

El procedimiento almacenado RegistrarReserva permite registrar reservas y evitar conflictos de horarios.

Los scripts SQL se organizan en un repositorio independiente de base de datos.

## Patrones de diseño

### Repository Pattern

Permite separar el acceso a la base de datos de la lógica de negocio.

### Factory Pattern

Permite centralizar la creación y gestión de errores personalizados relacionados con las reservas.

### Inyección de dependencias

Permite administrar las dependencias entre los componentes del sistema mediante NestJS.

## Redis

Se utiliza Redis como sistema de almacenamiento en caché para optimizar la consulta de salas y reducir las consultas repetitivas a SQL Server.

## Autenticación y seguridad

El sistema utiliza Firebase Authentication para autenticar usuarios y validar tokens JWT.

Las solicitudes a los endpoints protegidos deben incluir un token válido mediante la cabecera Authorization.

```http
Authorization: Bearer TOKEN_JWT
```

Las credenciales se administran mediante variables de entorno y no deben publicarse en GitHub.

## Endpoints de la API REST

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | /usuarios | Consultar usuarios |
| GET | /salas | Consultar salas |
| GET | /reservas | Consultar reservas |
| POST | /reservas | Registrar una reserva |

## Códigos de respuesta HTTP

| Código | Descripción |
|--------|-------------|
| 200 | Consulta exitosa |
| 201 | Reserva registrada correctamente |
| 400 | Solicitud o fechas incorrectas |
| 401 | Token requerido, inválido o expirado |
| 409 | Conflicto de horarios |

## Requisitos de instalación

- Node.js y npm.
- Microsoft SQL Server.
- Redis o Memurai.
- Proyecto de Firebase Authentication.
- Conexión a Internet para la autenticación.

## Instalación

Descargar el código fuente del repositorio e instalar las dependencias:

```bash
npm install
```

Preparar la base de datos utilizando los scripts SQL del repositorio de base de datos, siguiendo su orden numérico.

Crear el login de SQL Server y configurar sus permisos.

## Variables de entorno

El archivo .env.prueba contiene una plantilla de configuración.

Crear una copia con el nombre .env y completar los valores correspondientes a SQL Server, Redis y Firebase.

No publicar el archivo .env ni las credenciales reales.

## Ejecutar el proyecto

```bash
npm run start:dev
```

El servidor estará disponible en:

text
http://127.0.0.1:3000


## Pruebas de funcionamiento

El archivo request.http contiene solicitudes para probar la API REST mediante la extensión REST Client de Visual Studio Code.

Primero se debe iniciar sesión en Firebase para obtener un token JWT y después ejecutar las solicitudes protegidas.

Casos de prueba realizados durante el desarrollo:

- Consulta de usuarios.
- Consulta de salas.
- Consulta de reservas.
- Registro correcto de reservas.
- Validación de horarios ocupados.
- Validación de fechas incorrectas.
- Rechazo de solicitudes sin token.
- Rechazo de tokens inválidos.



Ingeniería de Software
Proyecto académico - 2026
