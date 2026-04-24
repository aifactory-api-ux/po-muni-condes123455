# DEVELOPMENT PLAN: PO Muni Condes123455

## 1. ARCHITECTURE OVERVIEW

**Architecture Summary:**  
PO Muni Condes123455 is a microservices-based, cloud-native platform for managing the Plan Anual de Compras (PAC) for Chilean public organizations. The system is split into four backend services (PAC, Document, Item, User), a React frontend, and shared modules for models and utilities. All services are containerized, orchestrated via Docker Compose for local/dev, and designed for AWS Lambda/ECS in production. PostgreSQL is the main transactional DB, SQL Server is used for legacy integration, and AWS services (Cognito, SQS, SNS, DynamoDB) are leveraged for authentication, messaging, and event tracking.

**Key Components:**
- **Backend Microservices (Java 17, Spring Boot 3.2):**
  - **pac-service** (port 9001): CRUD for Fichas PAC, Requerimientos, item association.
  - **document-service** (port 9002): Document upload, retrieval, and management.
  - **item-service** (port 9003): ItemCompra catalog and lookup.
  - **user-service** (port 9004): User profile, role management, authentication integration.
  - **backend/shared/**: Shared Java models (DTOs), utilities (DateUtils).
- **Frontend (React 18, TypeScript, Vite):**
  - Wizard-driven PAC/Requerimiento creation, item association, document management, summary dashboards, role-based access.
  - Components and hooks for all user flows.
- **Infrastructure:**
  - **PostgreSQL 15**: Main relational DB.
  - **SQL Server 2019**: Legacy integration.
  - **Docker Compose**: Local orchestration.
  - **Terraform**: AWS infrastructure as code.
  - **AWS Services**: Cognito (auth), SQS/SNS (messaging), DynamoDB (audit/events), S3 (docs).
- **DevOps:**
  - Multi-stage Dockerfiles, healthchecks, .env management, run.sh for local bootstrap, CI/CD ready.

**Folder Structure:**
```
project-root/
├── frontend/
│   ├── src/
│   └── Dockerfile
├── backend/
│   ├── shared/
│   │   ├── models/
│   │   │   ├── User.java
│   │   │   ├── PacFicha.java
│   │   │   ├── RequerimientoFicha.java
│   │   │   ├── Documento.java
│   │   │   └── ItemCompra.java
│   │   └── utils/DateUtils.java
│   ├── pac-service/...
│   ├── document-service/...
│   ├── item-service/...
│   └── user-service/...
├── terraform/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── provider.tf
├── docker-compose.yml
├── .env.example
├── .gitignore
├── .dockerignore
├── run.sh
├── README.md
└── docs/architecture.md
```

**Data Contracts:**  
Strictly as per SPEC.md §2 — no additional models or fields.

**API Endpoints:**  
Exactly as per SPEC.md §3 — no additions or removals.

**Frontend State/Props:**  
Only as per SPEC.md §7.

**Quality Standards:**  
- Health checks on all services.
- Structured JSON logging.
- Env var validation on startup.
- Input validation on all endpoints.
- No stack traces in error responses.
- RBAC enforced via Cognito and role checks.
- Tests for all endpoints and flows.

---

## 2. ACCEPTANCE CRITERIA

1. **End-to-end PAC Flow:**  
   A Usuario PAC can log in, create a Ficha PAC via a step-by-step wizard (with contextual help), add/edit/delete Requerimientos, associate items, upload documents, and save as draft or submit for approval. All actions are reflected in the backend and visible in the frontend.

2. **Role-based Access & Security:**  
   Only users with the correct role (Usuario PAC or Administrador PAC) can access/perform actions as per their permissions. Authentication is enforced via Cognito, and unauthorized actions are blocked and logged.

3. **Infrastructure & Observability:**  
   All services start and report healthy via healthchecks. The system can be started locally with `./run.sh`, and all endpoints are accessible and functional. Logs are structured, and environment variables are validated on startup.

---

## TEAM SCOPE (MANDATORY — PARSED BY THE PIPELINE)

- **Role:** role-tl (technical_lead) — Item 1 (Foundation)
- **Role:** role-be (backend_developer) — Items 2, 3, 4, 5 (Backend services)
- **Role:** role-fe (frontend_developer) — Item 6 (Frontend)
- **Role:** role-devops (devops_support) — Item 7 (Infrastructure & Deployment)

---

## 3. EXECUTABLE ITEMS

---

### ITEM 1: Foundation — shared types, interfaces, DB schemas, config

**Goal:**  
Create all shared code and contracts for backend and frontend, including:
- Java shared models (DTOs) for User, PacFicha, RequerimientoFicha, Documento, ItemCompra.
- Shared utility class (DateUtils).
- TypeScript interfaces for all models.
- Shared frontend utilities (date formatting).
- No additional models, helpers, or files.

**Files to create:**
- backend/shared/models/User.java
- backend/shared/models/PacFicha.java
- backend/shared/models/RequerimientoFicha.java
- backend/shared/models/Documento.java
- backend/shared/models/ItemCompra.java
- backend/shared/utils/DateUtils.java
- frontend/src/models/User.ts
- frontend/src/models/PacFicha.ts
- frontend/src/models/RequerimientoFicha.ts
- frontend/src/models/Documento.ts
- frontend/src/models/ItemCompra.ts
- frontend/src/utils/date.ts

**Tests required:**
- backend/shared/tests/DateUtilsTest.java: test date formatting/parsing.
- frontend/tests/utils/date.test.ts: test date formatting utility.

**Dependencies:** None

**Validation:**  
- All backend services compile and can import shared models/utilities.
- Frontend compiles and can import shared interfaces/utilities.
- Tests for DateUtils and date.ts pass.

**Role:** role-tl (technical_lead)

---

### ITEM 2: PAC Service — Fichas PAC & Requerimientos endpoints

**Goal:**  
Implement the PAC microservice (Spring Boot, Java 17) with:
- CRUD for Fichas PAC (`POST /fichas`, `GET /fichas/{id}`, `GET /fichas?userId=`)
- CRUD for RequerimientoFicha (`POST /fichas/{id}/items`, `GET /fichas/{id}/items`)
- Health check endpoint (`GET /health`)
- Structured logging, env validation, error handling, RBAC via Cognito
- Uses shared models from backend/shared/
- Dockerfile (multi-stage, non-root), healthcheck, startup script
- Unit tests for all endpoints

**Files to create:**
- backend/pac-service/Dockerfile
- backend/pac-service/src/main/java/com/muni/pac/PacServiceApplication.java
- backend/pac-service/src/main/java/com/muni/pac/controller/FichaController.java
- backend/pac-service/src/main/java/com/muni/pac/controller/ItemController.java
- backend/pac-service/src/main/java/com/muni/pac/service/FichaService.java
- backend/pac-service/src/main/java/com/muni/pac/service/ItemService.java
- backend/pac-service/src/main/java/com/muni/pac/repository/FichaRepository.java
- backend/pac-service/src/main/java/com/muni/pac/repository/ItemRepository.java
- backend/pac-service/src/main/resources/application.yml
- backend/pac-service/start.sh
- backend/pac-service/src/test/java/com/muni/pac/PacServiceApplicationTests.java

**Tests required:**
- Test FichaController: create, get, list fichas (happy/error)
- Test ItemController: add/list requerimientos (happy/error)
- Test health endpoint

**Dependencies:** Item 1

**Validation:**  
- Service builds and runs via Dockerfile.
- All endpoints respond as per SPEC.md.
- Healthcheck returns healthy.
- All tests pass.

**Role:** role-be (backend_developer)

---

### ITEM 3: Document Service — Documentos endpoints

**Goal:**  
Implement the Document microservice (Spring Boot, Java 17) with:
- Document upload (`POST /documentos`)
- List documents for ficha (`GET /fichas/{id}/documentos`)
- Health check endpoint (`GET /health`)
- Structured logging, env validation, error handling, RBAC via Cognito
- Uses shared models from backend/shared/
- Dockerfile (multi-stage, non-root), healthcheck, startup script
- Unit tests for all endpoints

**Files to create:**
- backend/document-service/Dockerfile
- backend/document-service/src/main/java/com/muni/document/DocumentServiceApplication.java
- backend/document-service/src/main/java/com/muni/document/controller/DocumentController.java
- backend/document-service/src/main/java/com/muni/document/service/DocumentService.java
- backend/document-service/src/main/java/com/muni/document/repository/DocumentRepository.java
- backend/document-service/src/main/resources/application.yml
- backend/document-service/start.sh
- backend/document-service/src/test/java/com/muni/document/DocumentServiceApplicationTests.java

**Tests required:**
- Test DocumentController: upload, list documents (happy/error)
- Test health endpoint

**Dependencies:** Item 1

**Validation:**  
- Service builds and runs via Dockerfile.
- All endpoints respond as per SPEC.md.
- Healthcheck returns healthy.
- All tests pass.

**Role:** role-be (backend_developer)

---

### ITEM 4: Item Service — ItemCompra endpoints

**Goal:**  
Implement the Item microservice (Spring Boot, Java 17) with:
- List items (`GET /items`)
- Get item by id (`GET /items/{id}`)
- Health check endpoint (`GET /health`)
- Structured logging, env validation, error handling, RBAC via Cognito
- Uses shared models from backend/shared/
- Dockerfile (multi-stage, non-root), healthcheck, startup script
- Unit tests for all endpoints

**Files to create:**
- backend/item-service/Dockerfile
- backend/item-service/src/main/java/com/muni/item/ItemServiceApplication.java
- backend/item-service/src/main/java/com/muni/item/controller/ItemController.java
- backend/item-service/src/main/java/com/muni/item/service/ItemService.java
- backend/item-service/src/main/java/com/muni/item/repository/ItemRepository.java
- backend/item-service/src/main/resources/application.yml
- backend/item-service/start.sh
- backend/item-service/src/test/java/com/muni/item/ItemServiceApplicationTests.java

**Tests required:**
- Test ItemController: list/get items (happy/error)
- Test health endpoint

**Dependencies:** Item 1

**Validation:**  
- Service builds and runs via Dockerfile.
- All endpoints respond as per SPEC.md.
- Healthcheck returns healthy.
- All tests pass.

**Role:** role-be (backend_developer)

---

### ITEM 5: User Service — User endpoints

**Goal:**  
Implement the User microservice (Spring Boot, Java 17) with:
- Get user by id (`GET /users/{id}`)
- List users by role (`GET /users?role=`)
- Health check endpoint (`GET /health`)
- Structured logging, env validation, error handling, RBAC via Cognito
- Uses shared models from backend/shared/
- Dockerfile (multi-stage, non-root), healthcheck, startup script
- Unit tests for all endpoints

**Files to create:**
- backend/user-service/Dockerfile
- backend/user-service/src/main/java/com/muni/user/UserServiceApplication.java
- backend/user-service/src/main/java/com/muni/user/controller/UserController.java
- backend/user-service/src/main/java/com/muni/user/service/UserService.java
- backend/user-service/src/main/java/com/muni/user/repository/UserRepository.java
- backend/user-service/src/main/resources/application.yml
- backend/user-service/start.sh
- backend/user-service/src/test/java/com/muni/user/UserServiceApplicationTests.java

**Tests required:**
- Test UserController: get/list users (happy/error)
- Test health endpoint

**Dependencies:** Item 1

**Validation:**  
- Service builds and runs via Dockerfile.
- All endpoints respond as per SPEC.md.
- Healthcheck returns healthy.
- All tests pass.

**Role:** role-be (backend_developer)

---

### ITEM 6: Frontend — React app (PAC flows, role-based UI, document mgmt)

**Goal:**  
Implement the React frontend (React 18, TypeScript, Vite) with:
- Entry point, routing, and main app shell
- API modules for fichas, documentos, items, users (Axios)
- Hooks for data fetching and state management
- Components:
  - FichaList.tsx: List and filter Fichas PAC
  - FichaForm.tsx: Wizard for creating/editing Fichas PAC (step-by-step, contextual help, validation)
  - ItemList.tsx: Associate/select items for requerimientos
  - DocumentoUpload.tsx: Upload and manage documents
  - UserProfile.tsx: View/edit user profile
- Uses shared models and utils from frontend/src/models and frontend/src/utils
- Healthcheck endpoint (e.g., `/health` route returns app status)
- Unit tests for all components and hooks

**Files to create:**
- frontend/Dockerfile
- frontend/public/index.html
- frontend/src/main.tsx
- frontend/src/App.tsx
- frontend/src/api/fichas.ts
- frontend/src/api/documentos.ts
- frontend/src/api/items.ts
- frontend/src/api/users.ts
- frontend/src/hooks/useFichas.ts
- frontend/src/hooks/useItems.ts
- frontend/src/hooks/useDocumentos.ts
- frontend/src/hooks/useUsers.ts
- frontend/src/components/FichaList.tsx
- frontend/src/components/FichaForm.tsx
- frontend/src/components/ItemList.tsx
- frontend/src/components/DocumentoUpload.tsx
- frontend/src/components/UserProfile.tsx
- frontend/start.sh
- frontend/tests/FichaForm.test.tsx
- frontend/tests/FichaList.test.tsx
- frontend/tests/ItemList.test.tsx
- frontend/tests/DocumentoUpload.test.tsx
- frontend/tests/UserProfile.test.tsx

**Tests required:**
- FichaForm: wizard flow, validation, save as draft, submit
- FichaList: list, filter, select
- ItemList: associate/select items
- DocumentoUpload: upload, list, delete
- UserProfile: view/edit profile

**Dependencies:** Item 1

**Validation:**  
- App builds and runs via Dockerfile.
- All flows work as per acceptance criteria.
- Healthcheck route returns app status.
- All tests pass.

**Role:** role-fe (frontend_developer)

---

### ITEM 7: Infrastructure & Deployment

**Goal:**  
Provide complete local/dev orchestration and documentation:
- Docker Compose for all services (with healthchecks, depends_on, correct ports)
- .env.example with all required variables and descriptions
- .gitignore and .dockerignore for clean repo/builds
- run.sh: validates Docker, builds, starts, waits for healthy, prints access URL
- README.md: setup, run, test, endpoints, architecture
- docs/architecture.md: diagrams and component descriptions
- Terraform files for AWS infra (main.tf, variables.tf, outputs.tf, provider.tf)

**Files to create:**
- docker-compose.yml
- .env.example
- .gitignore
- .dockerignore
- run.sh
- README.md
- docs/architecture.md
- terraform/main.tf
- terraform/variables.tf
- terraform/outputs.tf
- terraform/provider.tf

**Dependencies:** Items 1–6

**Validation:**  
- `./run.sh` completes without errors.
- All services report healthy.
- Frontend accessible at localhost:PORT.
- All endpoints functional.
- README and architecture docs are complete.

**Role:** role-devops (devops_support)

---