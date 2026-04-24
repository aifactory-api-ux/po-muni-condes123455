# PO Muni Condes123455

Sistema de gestion del Plan Anual de Compras (PAC) para organizaciones publicas chilenas.

## Arquitectura

Sistema basado en microservicios con:

- **pac-service** ( puerto 9001 ): CRUD para Fichas PAC y Requerimientos
- **document-service** ( puerto 9002 ): Gestion de documentos
- **item-service** ( puerto 9003 ): Catalogo de items de compra
- **user-service** ( puerto 9004 ): Perfiles de usuarios y gestion de roles
- **Frontend** ( puerto 3000 ): Aplicacion React

## Requisitos

- Docker 24.x
- Docker Compose 2.x
- Java 17 (para desarrollo local)
- Node.js 18 (para desarrollo frontend)

## Inicio Rapido

### Usando Docker Compose

```bash
./run.sh
```

Esto iniciara todos los servicios con healthchecks.

### Endpoints

| Servicio | Endpoint | Descripcion |
|----------|----------|-------------|
| PAC Service | http://localhost:9001 | Fichas PAC y Requerimientos |
| Document Service | http://localhost:9002 | Gestion de Documentos |
| Item Service | http://localhost:9003 | Catalogo de Items |
| User Service | http://localhost:9004 | Gestion de Usuarios |
| Frontend | http://localhost:3000 | Aplicacion Web |

### Endpoints de Health

- http://localhost:9001/fichas/health
- http://localhost:9002/health
- http://localhost:9003/items/health
- http://localhost:9004/users/health

## Desarrollo

### Backend

Cada servicio tiene su propio pom.xml y puede ejecutarse独立的:

```bash
cd backend/pac-service
./start.sh
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Variables de Entorno

Ver `.env.example` para todas las variables disponibles.

## License

Proprietary