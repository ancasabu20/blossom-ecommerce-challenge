# Blossom Store — Full-Stack E-Commerce Application

Full-stack e-commerce test built with **Java 21 + Spring Boot 3.5**, **PostgreSQL**, and **React using Vite and Tailwind CSS v4**.

## 1. How to Run Locally

### Environment & Compatibility Note
This project was developed on **macOS 12 (Monterey)**. The selected runtime and tooling versions (**Java 21 LTS**, **Spring Boot 3.5**, **Node.js 20+ LTS**, and cloud-hosted **PostgreSQL on Neon**) were specifically chosen because they are natively supported on macOS 12 without requiring macOS 13+ system dependencies or heavy local virtualization overhead.

### Prerequisites
To execute this priject you need configure:

- Java 21 LTS and Maven (or the included `./mvnw` wrapper)
- Node.js 20+ LTS and npm
- PostgreSQL 16 (cloud instance such as Neon, or local PostgreSQL / Docker)

### Backend Setup (Spring Boot)
1. Navigate to `backend/` and create your local `.env` file from the template:
   ```bash
   cd backend
   cp .env.example .env

### Configure your database and JWT variables inside backend/.env:

Properties
DB_URL=jdbc:postgresql://localhost:5432/blossom_ecommerce
DB_USER=blossom_admin
DB_PASSWORD=blossom_secret_password
JWT_SECRET=7a8f9b2c4d6e1a3f5b7c9d0e2f4a6b8c1d3e5f7a9b0c2d4e6f8a1b3c5d7e9f0a
Start the API server (automatically seeds initial physical and digital products):

Bash
./mvnw spring-boot:run
The backend runs on http://localhost:8080.

### Frontend Setup (React + Vite)
### Open a second terminal, navigate to frontend/, install dependencies, and start ### the dev server:

Bash
cd frontend
npm install
npm run dev
Open http://localhost:5173 in your browser.

Optional: Run with Docker Compose
To spin up PostgreSQL and the Spring Boot API together using containers (compatible with Docker Desktop up to v4.41.2 on macOS 12 or newer versions on macOS 13+/Linux/Windows):

Bash
docker compose up --build
2. API Endpoint Documentation
Interactive OpenAPI / Swagger UI documentation is available while the backend is running:

Swagger UI: http://localhost:8080/swagger-ui/index.html

OpenAPI Spec (JSON): http://localhost:8080/v3/api-docs