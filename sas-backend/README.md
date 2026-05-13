# Smart Agriculture System — Backend (Marketing & Sales Module)

Java 17 · Spring Boot 3.3 · Spring Security (JWT) · JPA/Hibernate · PostgreSQL

## Architecture (Design Patterns)

- **MVC**: `controller` → `service` → `repository` → `model`
- **Repository Pattern**: Spring Data JPA interfaces (`*Repository`)
- **DTO Pattern**: Request/response objects in `dto.Dtos`
- **Singleton**: Spring beans (services, controllers)
- **Builder**: Lombok `@Builder` on entities
- **Filter Chain**: `JwtAuthFilter` for stateless authentication

## Setup

1. Install Java 17 and Maven.
2. Create PostgreSQL DB:
   ```sql
   CREATE DATABASE sas_db;
   ```
3. Edit `src/main/resources/application.properties` with DB credentials.
4. Run:
   ```bash
   mvn spring-boot:run
   ```
   Backend starts on http://localhost:8080

## Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Get JWT |
| GET | `/api/products` | Public | List products |
| GET | `/api/products/{id}` | Public | Product detail |
| POST | `/api/products/admin` | ADMIN | Create product |
| PUT | `/api/products/admin/{id}` | ADMIN | Update product |
| DELETE | `/api/products/admin/{id}` | ADMIN | Delete product |
| POST | `/api/orders` | Auth | Place order |
| GET | `/api/orders/mine` | Auth | My orders |
| GET | `/api/orders/admin` | ADMIN | All orders |
| PUT | `/api/orders/admin/{id}/status` | ADMIN | Update order status |

Authorization header: `Bearer <jwt-token>`

## Frontend

The companion React frontend (TanStack Start) is in the parent project. Configure it to call this API at `http://localhost:8080`.
