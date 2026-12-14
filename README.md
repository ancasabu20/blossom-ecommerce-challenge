# Blossom Store - Full-Stack E-Commerce Application

Full-stack e-commerce project built with **Java 21 + Spring Boot 3.5**, **PostgreSQL**, and **React using Vite and Tailwind CSS v4**.

## 1. How to Run Locally

### Environment & Compatibility Note
This project was developed on **macOS 12 (Monterey)**. The selected runtime and tooling versions (**Java 21 LTS**, **Spring Boot 3.5**, **Node.js 20+ LTS**, and cloud-hosted **PostgreSQL on Neon**) were chosen because they are natively supported on macOS 12 without requiring macOS 13+ system dependencies or heavy local virtualization overhead.

### Prerequisites
To run this project you need:

- Java 21 LTS and Maven (or the included `./mvnw` wrapper)
- Node.js 20+ LTS and npm
- PostgreSQL 16 (cloud instance such as Neon, or local PostgreSQL / Docker)

### Backend Setup (Spring Boot)
1. Navigate to `backend/` and create your local `.env` file from the template:
   ```bash
   cd backend
   cp .env.example .env
   ```

2. Configure your database and JWT variables inside `backend/.env`:
   ```properties
   DB_URL=jdbc:postgresql://localhost:5432/blossom_ecommerce
   DB_USER=blossom_admin
   DB_PASSWORD=blossom_secret_password
   JWT_SECRET=7a8f9b2c4d6e1a3f5b7c9d0e2f4a6b8c1d3e5f7a9b0c2d4e6f8a1b3c5d7e9f0a
   ```

   <img width="1428" height="761" alt="image" src="https://github.com/user-attachments/assets/336ae35c-7d7c-4df2-9130-415e3d52c46d" />


3. Start the API server (automatically seeds initial physical and digital products):
   ```bash
   ./mvnw spring-boot:run
   ```
   The backend runs on `http://localhost:8080`.

### Frontend Setup (React + Vite)
Open a second terminal, navigate to `frontend/`, install dependencies, and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Run with Docker Compose
To package and run PostgreSQL, the Spring Boot API, and the React frontend together using containers:

```bash
docker compose up --build
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`

## 2. Running Tests

Backend integration tests and JaCoCo coverage check:

```bash
cd backend
./mvnw test
```

Frontend unit tests (Jest + React Testing Library):

```bash
cd frontend
npm test
```

## 3. API Endpoint Documentation

Interactive OpenAPI / Swagger UI documentation is available while the backend is running:

- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI Spec (JSON): `http://localhost:8080/v3/api-docs`
