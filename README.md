# Challenge Toolbox - Full Stack Application

Monorepo con Backend API (Node.js 14) y Frontend React (Node.js 16).

## Requisitos

**Con Docker (Mas facil y simple):**

- Docker y Docker Compose

**Sin Docker:**

- nvm (Node Version Manager)
- Node.js 14 y 16

## Ejecutar con Docker

```bash
# Clonar repositorio
git clone https://github.com/Jublan87/challenge-toolbox-API.git
cd challenge-toolbox-API

# Levantar servicios
docker-compose up --build

# Detener servicios
docker-compose down
```

**URLs:**

- Backend: http://localhost:3000
- Frontend: http://localhost:3001

## Ejecutar Localmente

```bash
# Instalar dependencias de ambos proyectos
npm run install:all

# Ejecutar Backend (terminal 1)
npm run backend:start

# Ejecutar Frontend (terminal 2)
npm run frontend:start
```

## Endpoints API

### GET /files/data

```bash
# Todos los archivos
curl http://localhost:3000/files/data

# Filtrar por archivo
curl http://localhost:3000/files/data?fileName=file1.csv
```

### GET /files/list

```bash
curl http://localhost:3000/files/list
```

## Testing

**Desde la raíz del proyecto:**

```bash
# Tests del Backend
npm run backend:test

# Tests del Frontend
npm run frontend:test
```

**Con Docker:**

```bash
docker-compose exec backend npm test
docker-compose exec frontend npm test
```

## Scripts Disponibles

**Desde la raíz del proyecto:**

```bash
# Instalación
npm run install:all          # Instalar dependencias de backend y frontend

# Backend
npm run backend:install      # Instalar solo dependencias del backend
npm run backend:start        # Iniciar servidor backend (puerto 3000)
npm run backend:test         # Ejecutar tests del backend

# Frontend
npm run frontend:install     # Instalar solo dependencias del frontend
npm run frontend:start       # Iniciar aplicación frontend (puerto 3001)
npm run frontend:test        # Ejecutar tests del frontend

# Docker
npm run docker:up            # Levantar con Docker Compose
npm run docker:down          # Detener contenedores Docker
```
