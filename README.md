# Task Manager Service

### Backend (NestJS)
- **Framework**: NestJS with TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis for task list caching
- **Validation**: Class-validator with DTOs

### Frontend (Nuxt.js)
- **Framework**: Nuxt.js
- **State Management**: Pinia
- **Styling**: Tailwind CSS
- **HTTP Client**: Built-in $fetch with auto-imports

## 🚀 Quick Start

### Setup

1. **Build and start with Docker Compose**
   ```bash
   docker-compose up -d --build
   ```

2. **Access the application: http://localhost:3001**

## 📁 Project Structure

```
task-manager/
├── backend/                 # NestJS API
│   ├── src/
│   │   ├── tasks/          # Task module
│   │   │   ├── dto/        # Data Transfer Objects
│   │   │   ├── entities/   # Task entity
│   │   │   ├── tasks.controller.ts
│   │   │   ├── tasks.service.ts
│   │   │   └── tasks.module.ts
│   │   ├── prisma/         # Prisma service
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma   # Database schema
│   ├── Dockerfile
│   └── package.json
├── frontend/               # Nuxt.js SPA
│   ├── pages/             # Application pages
│   ├── stores/            # Pinia stores
│   ├── types/             # TypeScript types
│   ├── assets/            # Static assets
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml     # Production setup
├── docker-compose.dev.yml # Development setup
└── README.md
```

## 🛠️ API Endpoints

### Tasks
- `GET /tasks` - Get all tasks with filtering and sorting
- `GET /tasks/:id` - Get a specific task
- `POST /tasks` - Create a new task
- `PATCH /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

### Query Parameters
- `status` - Filter by task status (PENDING, IN_PROGRESS, COMPLETED, CANCELLED)
- `sortBy` - Sort by field (dueDate, createdAt, updatedAt)
- `sortOrder` - Sort order (asc, desc)

### Environment Variables
```bash
# Backend
DATABASE_URL=postgresql://user:password@host:port/database
REDIS_HOST=redis-host
REDIS_PORT=6379
PORT=3000
NODE_ENV=production

# Frontend
API_BASE_URL=http://backend-url:3000
```

### Backend Architecture

The backend is implemented quite simply. A src folder with subfolders for modules and the prisma system service. In the current implementation, I decided not to complicate things with a complex folder structure for utils, configs, shared, and modules. I also omitted documentation and testing due to the simplicity of the application and its functionality.

### Frontend Architecture

The client side is largely implemented in index.vue. I added a storage layer for storing and managing the task list. I also implemented API requests in it. Data types are described in a separate file in the types folder. The page itself is a form for creating and editing tasks, filtering by status, and sorting by any date.
