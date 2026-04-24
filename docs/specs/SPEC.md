# SPEC.md

## 1. TECHNOLOGY STACK

- **Backend**
  - Java 17
  - Spring Boot 3.2.0
  - PostgreSQL 15 (primary relational DB)
  - SQL Server 2019 (legacy integration, if required)
  - AWS Lambda (Java runtime)
  - Amazon API Gateway
  - Amazon DynamoDB (for audit logs and event tracking)
  - Amazon SQS (asynchronous messaging)
  - Amazon SNS (notifications)
  - Amazon Cognito (authentication/authorization)
  - Docker 24.x

- **Frontend**
  - React 18.2.0
  - TypeScript 5.2.x
  - Vite 4.x (build tool)
  - Axios 1.4.x (HTTP client)
  - React Router 6.14.x
  - Material UI 5.14.x

- **Infrastructure/Deployment**
  - Docker Compose 2.x
  - Terraform 1.5.x

---

## 2. DATA CONTRACTS

### Backend (Java, Spring Boot — using Lombok and Jackson)

```java
// User.java
public class User {
    private String id;
    private String name;
    private String email;
    private String role;
}

// PacFicha.java
public class PacFicha {
    private String id;
    private String userId;
    private String title;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String status;
}

// RequerimientoFicha.java
public class RequerimientoFicha {
    private String id;
    private String pacFichaId;
    private String description;
    private String itemId;
    private Integer quantity;
    private Double estimatedCost;
}

// Documento.java
public class Documento {
    private String id;
    private String fichaId;
    private String type;
    private String url;
    private LocalDateTime uploadedAt;
}

// ItemCompra.java
public class ItemCompra {
    private String id;
    private String code;
    private String name;
    private String category;
}
```

### Frontend (TypeScript interfaces)

```typescript
// models/User.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

// models/PacFicha.ts
export interface PacFicha {
  id: string;
  userId: string;
  title: string;
  createdAt: string; // ISO8601
  updatedAt: string; // ISO8601
  status: string;
}

// models/RequerimientoFicha.ts
export interface RequerimientoFicha {
  id: string;
  pacFichaId: string;
  description: string;
  itemId: string;
  quantity: number;
  estimatedCost: number;
}

// models/Documento.ts
export interface Documento {
  id: string;
  fichaId: string;
  type: string;
  url: string;
  uploadedAt: string; // ISO8601
}

// models/ItemCompra.ts
export interface ItemCompra {
  id: string;
  code: string;
  name: string;
  category: string;
}
```

---

## 3. API ENDPOINTS

### Fichas (PAC Ficha)

- **POST /fichas**
  - Request body: `PacFichaCreate`
    ```json
    {
      "userId": "string",
      "title": "string",
      "status": "string"
    }
    ```
  - Response: `PacFicha`
    ```json
    {
      "id": "string",
      "userId": "string",
      "title": "string",
      "createdAt": "2024-06-01T12:00:00Z",
      "updatedAt": "2024-06-01T12:00:00Z",
      "status": "string"
    }
    ```

- **GET /fichas/{id}**
  - Response: `PacFicha`
    ```json
    {
      "id": "string",
      "userId": "string",
      "title": "string",
      "createdAt": "2024-06-01T12:00:00Z",
      "updatedAt": "2024-06-01T12:00:00Z",
      "status": "string"
    }
    ```

- **GET /fichas?userId={userId}**
  - Response: `PacFicha[]`

- **POST /fichas/{id}/items**
  - Request body: `RequerimientoFichaCreate`
    ```json
    {
      "description": "string",
      "itemId": "string",
      "quantity": 1,
      "estimatedCost": 1000.0
    }
    ```
  - Response: `RequerimientoFicha`
    ```json
    {
      "id": "string",
      "pacFichaId": "string",
      "description": "string",
      "itemId": "string",
      "quantity": 1,
      "estimatedCost": 1000.0
    }
    ```

- **GET /fichas/{id}/items**
  - Response: `RequerimientoFicha[]`

### Documentos

- **POST /documentos**
  - Request body: `DocumentoCreate`
    ```json
    {
      "fichaId": "string",
      "type": "string",
      "url": "string"
    }
    ```
  - Response: `Documento`
    ```json
    {
      "id": "string",
      "fichaId": "string",
      "type": "string",
      "url": "string",
      "uploadedAt": "2024-06-01T12:00:00Z"
    }
    ```

- **GET /fichas/{id}/documentos**
  - Response: `Documento[]`

### Items de Compra

- **GET /items**
  - Response: `ItemCompra[]`

- **GET /items/{id}**
  - Response: `ItemCompra`

### Usuarios

- **GET /users/{id}**
  - Response: `User`

- **GET /users?role={role}`
  - Response: `User[]`

---

## 4. FILE STRUCTURE

### PORT TABLE

| Service             | Listening Port | Path                        |
|---------------------|---------------|-----------------------------|
| pac-service         | 9001          | backend/pac-service/        |
| document-service    | 9002          | backend/document-service/   |
| item-service        | 9003          | backend/item-service/       |
| user-service        | 9004          | backend/user-service/       |

### SHARED MODULES

| Shared path           | Imported by services                                 |
|-----------------------|-----------------------------------------------------|
| backend/shared/       | pac-service, document-service, item-service, user-service |

### FILE TREE

```
.
├── docker-compose.yml                # Multi-service orchestration
├── .env.example                     # Environment variable template
├── .gitignore                       # Git ignore rules
├── README.md                        # Project documentation
├── terraform/
│   ├── main.tf                      # Terraform root module
│   ├── variables.tf                 # Terraform variables
│   ├── outputs.tf                   # Terraform outputs
│   └── provider.tf                  # AWS provider config
├── backend/
│   ├── shared/                      # Shared Java modules (DTOs, utils)
│   │   ├── models/                  # Shared data models
│   │   │   ├── User.java
│   │   │   ├── PacFicha.java
│   │   │   ├── RequerimientoFicha.java
│   │   │   ├── Documento.java
│   │   │   └── ItemCompra.java
│   │   └── utils/                   # Shared utility classes
│   │       └── DateUtils.java
│   ├── pac-service/
│   │   ├── Dockerfile               # Docker build for PAC service
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── java/com/muni/pac/
│   │   │   │   │   ├── PacServiceApplication.java
│   │   │   │   │   ├── controller/
│   │   │   │   │   │   ├── FichaController.java
│   │   │   │   │   │   └── ItemController.java
│   │   │   │   │   ├── service/
│   │   │   │   │   │   ├── FichaService.java
│   │   │   │   │   │   └── ItemService.java
│   │   │   │   │   └── repository/
│   │   │   │   │       ├── FichaRepository.java
│   │   │   │   │       └── ItemRepository.java
│   │   │   │   └── resources/
│   │   │   │       └── application.yml
│   │   │   └── test/
│   │   │       └── java/com/muni/pac/
│   │   │           └── PacServiceApplicationTests.java
│   │   └── start.sh                 # Startup script
│   ├── document-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── java/com/muni/document/
│   │   │   │   │   ├── DocumentServiceApplication.java
│   │   │   │   │   ├── controller/DocumentController.java
│   │   │   │   │   ├── service/DocumentService.java
│   │   │   │   │   └── repository/DocumentRepository.java
│   │   │   │   └── resources/application.yml
│   │   │   └── test/java/com/muni/document/DocumentServiceApplicationTests.java
│   │   └── start.sh
│   ├── item-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── java/com/muni/item/
│   │   │   │   │   ├── ItemServiceApplication.java
│   │   │   │   │   ├── controller/ItemController.java
│   │   │   │   │   ├── service/ItemService.java
│   │   │   │   │   └── repository/ItemRepository.java
│   │   │   │   └── resources/application.yml
│   │   │   └── test/java/com/muni/item/ItemServiceApplicationTests.java
│   │   └── start.sh
│   ├── user-service/
│   │   ├── Dockerfile
│   │   ├── src/
│   │   │   ├── main/
│   │   │   │   ├── java/com/muni/user/
│   │   │   │   │   ├── UserServiceApplication.java
│   │   │   │   │   ├── controller/UserController.java
│   │   │   │   │   ├── service/UserService.java
│   │   │   │   │   └── repository/UserRepository.java
│   │   │   │   └── resources/application.yml
│   │   │   └── test/java/com/muni/user/UserServiceApplicationTests.java
│   │   └── start.sh
├── frontend/
│   ├── Dockerfile
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── main.tsx                 # Entry point
│   │   ├── App.tsx
│   │   ├── api/
│   │   │   ├── fichas.ts
│   │   │   ├── documentos.ts
│   │   │   ├── items.ts
│   │   │   └── users.ts
│   │   ├── hooks/
│   │   │   ├── useFichas.ts
│   │   │   ├── useItems.ts
│   │   │   ├── useDocumentos.ts
│   │   │   └── useUsers.ts
│   │   ├── components/
│   │   │   ├── FichaList.tsx
│   │   │   ├── FichaForm.tsx
│   │   │   ├── ItemList.tsx
│   │   │   ├── DocumentoUpload.tsx
│   │   │   └── UserProfile.tsx
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── PacFicha.ts
│   │   │   ├── RequerimientoFicha.ts
│   │   │   ├── Documento.ts
│   │   │   └── ItemCompra.ts
│   │   └── utils/
│   │       └── date.ts
│   └── start.sh
```

---

## 5. ENVIRONMENT VARIABLES

| Name                        | Type    | Description                                         | Example Value                      |
|-----------------------------|---------|-----------------------------------------------------|------------------------------------|
| POSTGRES_HOST               | string  | PostgreSQL host                                     | db.example.com                     |
| POSTGRES_PORT               | int     | PostgreSQL port                                     | 5432                               |
| POSTGRES_DB                 | string  | PostgreSQL database name                            | muni_pac                           |
| POSTGRES_USER               | string  | PostgreSQL username                                 | pac_user                           |
| POSTGRES_PASSWORD           | string  | PostgreSQL password                                 | secret123                          |
| SQLSERVER_HOST              | string  | SQL Server host (if used)                           | legacy-db.example.com              |
| SQLSERVER_PORT              | int     | SQL Server port                                     | 1433                               |
| SQLSERVER_DB                | string  | SQL Server database name                            | legacy_db                          |
| SQLSERVER_USER              | string  | SQL Server username                                 | legacy_user                        |
| SQLSERVER_PASSWORD          | string  | SQL Server password                                 | legacy_secret                      |
| AWS_REGION                  | string  | AWS region for deployment                           | us-east-1                          |
| AWS_ACCESS_KEY_ID           | string  | AWS access key                                      | AKIA...                            |
| AWS_SECRET_ACCESS_KEY       | string  | AWS secret key                                      | ...                                |
| COGNITO_USER_POOL_ID        | string  | Cognito user pool ID                                | us-east-1_Abc123                   |
| COGNITO_CLIENT_ID           | string  | Cognito app client ID                               | 12345abcde                         |
| PAC_SERVICE_PORT            | int     | Port for pac-service                                | 9001                               |
| DOCUMENT_SERVICE_PORT       | int     | Port for document-service                           | 9002                               |
| ITEM_SERVICE_PORT           | int     | Port for item-service                               | 9003                               |
| USER_SERVICE_PORT           | int     | Port for user-service                               | 9004                               |
| FRONTEND_PORT               | int     | Port for frontend                                   | 3000                               |
| API_GATEWAY_URL             | string  | Base URL for API Gateway                            | https://api.example.com            |
| SQS_QUEUE_URL               | string  | SQS queue URL for async events                      | https://sqs.us-east-1.amazonaws.com/123/queue |
| SNS_TOPIC_ARN               | string  | SNS topic ARN for notifications                     | arn:aws:sns:us-east-1:123:topic    |
| DYNAMODB_TABLE_AUDIT        | string  | DynamoDB table for audit logs                       | audit-logs-table                   |

---

## 6. IMPORT CONTRACTS

### Backend (Java)

- `import com.muni.shared.models.User;`
- `import com.muni.shared.models.PacFicha;`
- `import com.muni.shared.models.RequerimientoFicha;`
- `import com.muni.shared.models.Documento;`
- `import com.muni.shared.models.ItemCompra;`
- `import com.muni.shared.utils.DateUtils;`
- `import com.muni.pac.controller.FichaController;`
- `import com.muni.pac.controller.ItemController;`
- `import com.muni.pac.service.FichaService;`
- `import com.muni.pac.service.ItemService;`
- `import com.muni.pac.repository.FichaRepository;`
- `import com.muni.pac.repository.ItemRepository;`
- `import com.muni.document.controller.DocumentController;`
- `import com.muni.document.service.DocumentService;`
- `import com.muni.document.repository.DocumentRepository;`
- `import com.muni.item.controller.ItemController;`
- `import com.muni.item.service.ItemService;`
- `import com.muni.item.repository.ItemRepository;`
- `import com.muni.user.controller.UserController;`
- `import com.muni.user.service.UserService;`
- `import com.muni.user.repository.UserRepository;`

### Frontend (TypeScript)

- `import { User } from '../models/User';`
- `import { PacFicha } from '../models/PacFicha';`
- `import { RequerimientoFicha } from '../models/RequerimientoFicha';`
- `import { Documento } from '../models/Documento';`
- `import { ItemCompra } from '../models/ItemCompra';`
- `import { useFichas } from '../hooks/useFichas';`
- `import { useItems } from '../hooks/useItems';`
- `import { useDocumentos } from '../hooks/useDocumentos';`
- `import { useUsers } from '../hooks/useUsers';`
- `import { FichaList } from '../components/FichaList';`
- `import { FichaForm } from '../components/FichaForm';`
- `import { ItemList } from '../components/ItemList';`
- `import { DocumentoUpload } from '../components/DocumentoUpload';`
- `import { UserProfile } from '../components/UserProfile';`
- `import { formatDate } from '../utils/date';`

---

## 7. FRONTEND STATE & COMPONENT CONTRACTS

### React Hooks (State Primitives)

- `useFichas() → { fichas: PacFicha[], loading: boolean, error: string | null, createFicha: (data: PacFichaCreate) => Promise<void>, addItem: (fichaId: string, data: RequerimientoFichaCreate) => Promise<void>, requerimientos: Record<string, RequerimientoFicha[]>, fetchFichas: () => Promise<void> }`
- `useItems() → { items: ItemCompra[], loading: boolean, error: string | null, fetchItems: () => Promise<void> }`
- `useDocumentos() → { documentos: Documento[], loading: boolean, error: string | null, uploadDocumento: (data: DocumentoCreate) => Promise<void>, fetchDocumentos: (fichaId: string) => Promise<void> }`
- `useUsers() → { users: User[], loading: boolean, error: string | null, fetchUsers: (role?: string) => Promise<void> }`

### Reusable Components

- `FichaList` props: `{ fichas: PacFicha[], onSelect: (id: string) => void }`
- `FichaForm` props: `{ onSubmit: (data: PacFichaCreate) => void, loading: boolean }`
- `ItemList` props: `{ items: ItemCompra[], onSelect: (id: string) => void }`
- `DocumentoUpload` props: `{ fichaId: string, onUpload: (data: DocumentoCreate) => void, loading: boolean }`
- `UserProfile` props: `{ user: User }`

---

## 8. FILE EXTENSION CONVENTION

- **Frontend files:** `.tsx` (TypeScript React)
- **Project language:** TypeScript (all frontend files use `.tsx`/`.ts`)
- **Entry point:** `/src/main.tsx` (as referenced in `public/index.html` via `<script type="module" src="/src/main.tsx"></script>`)
- **No `.jsx` or JavaScript-only files permitted in frontend.**
- **Backend:** Java (`.java`), configuration (`.yml`), shell scripts (`.sh`), Dockerfiles (`Dockerfile`), Terraform (`.tf`).

---