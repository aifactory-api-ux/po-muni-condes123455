# Architecture Documentation

## Overview

PO Muni Condes123455 es una plataforma basada en microservicios para gestionar el Plan Anual de Compras (PAC) para organizaciones publicas chilenas.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Frontend (React)                        │
│                     http://localhost:3000                        │
└──────────────────────────────┬──────────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        ▼                      ▼                      ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  pac-service  │    │document-service│    │  item-service │
│   port 9001   │    │   port 9002   │    │   port 9003   │
└───────┬───────┘    └───────┬───────┘    └───────┬───────┘
        │                      │                      │
        └──────────────────────┼──────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
        ▼                      ▼                      ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│   PostgreSQL   │    │     AWS        │    │    AWS         │
│     (DB)       │    │   Cognito      │    │   DynamoDB     │
│   port 5432    │    │   (Auth)       │    │   (Audit)      │
└───────────────┘    └───────────────┘    └───────────────┘
```

## Services

### PAC Service (pac-service)

Maneja el ciclo de vida de las Fichas PAC y sus Requerimientos.

**Endpoints:**
- `POST /fichas` - Crear Ficha PAC
- `GET /fichas/{id}` - Obtener Ficha por ID
- `GET /fichas?userId=` - Listar Fichas por usuario
- `POST /fichas/{id}/items` - Agregar Requerimiento
- `GET /fichas/{id}/items` - Listar Requerimientos

### Document Service (document-service)

Maneja la carga y gestion de documentos asociados a Fichas.

**Endpoints:**
- `POST /documentos` - Subir documento
- `GET /fichas/{id}/documentos` - Listar documentos de una Ficha

### Item Service (item-service)

Catalogo de items de compra disponibles.

**Endpoints:**
- `GET /items` - Listar todos los items
- `GET /items/{id}` - Obtener item por ID

### User Service (user-service)

Gestion de perfiles de usuarios y roles.

**Endpoints:**
- `GET /users/{id}` - Obtener usuario por ID
- `GET /users?role=` - Listar usuarios por rol

## Data Models

### PacFicha
- id: string
- userId: string
- title: string
- createdAt: datetime
- updatedAt: datetime
- status: string

### RequerimientoFicha
- id: string
- pacFichaId: string
- description: string
- itemId: string
- quantity: integer
- estimatedCost: double

### Documento
- id: string
- fichaId: string
- type: string
- url: string
- uploadedAt: datetime

### ItemCompra
- id: string
- code: string
- name: string
- category: string

### User
- id: string
- name: string
- email: string
- role: string

## Security

- Autenticacion via AWS Cognito
- Autorizacion basada en roles (RBAC)
- Roles: Usuario PAC, Administrador PAC

## Infrastructure

### Local Development
- Docker Compose para orquestacion
- PostgreSQL 15 para datos
- Healthchecks en todos los servicios

### Production (AWS)
- ECS/Fargate para contenedores
- RDS PostgreSQL
- S3 para documentos
- CloudWatch para logs