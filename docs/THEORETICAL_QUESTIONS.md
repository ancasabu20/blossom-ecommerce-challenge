Answer in a separate document:
## 1. Explain how you would implement the Repository pattern in this project.
In this project, I implement the repository pattern using spring Data JPA, to
separate the business logic from the database:
- Repository Interfaces (`UserRepository`, `ProductRepository`, `OrderRepository`):
They extend  `JpaRepository` to get standard CRUD methods, pagination, and sorting
without writing SQL.
- Custom & Dynamic Queries: I use method names (`findByEmail`) for simple searches, `@Query` with `JOIN FETCH` to load user orders with their products efficiently, and `JpaSpecificationExecutor` (`ProductSpecifications`) to filter products dynamically by name, category, and price.
- Testability: Services only depend on these interfaces, so we can use PostgreSQL in production and an H2 database in memory for automated tests.

## 2. Differences between JPA and Hibernate and in which cases you would use each.
- JPA: It is a Java specification that defines how to map Java objects to database tables, without an implementation.
- Hibernate: It is the concrete ORM framework that implements JPA and executes the actual SQL queries, manages sessions, and handles caching.
- When to use each I use standard JPA in almost all entities and repositories to keep the code clean and portable.  

## 3. What advantages does React offer compared to other frontend frameworks?
- The UI is built with small, reusable components (`Navbar`, product cards, `ProtectedRoute`) and uses a Virtual DOM that updates only what changes, making filtering and cart updates very fast.
- Unlike heavier frameworks like Angular, React focuses on the UI and lets us combine lightweight tools such as Vite, React Router, Axios, Context API, and Tailwind CSS.

## 4. Explain how you would organize your time over 2 days to deliver this assignment.
- Day 1 — Backend & Tests (4h):
  - Design entities (`User`, `Product` with `JOINED` inheritance, `Order`, `OrderItem`) and connect PostgreSQL using console.neon.tech.
  - Build repositories, transactional services, REST endpoints (Product, Auth, Orders), and documented apis using Swagger.
  - Add JWT security and write MockMvc + tests to reach at least 80% coverage.

- Day 2 — Frontend, Docker & Docs (6h):
  - Build the React app created componentes Login, Register, Catalog with filters, Product Detail, Cart, and Order History using Context API and Axios.
  -  Add `Dockerfile` and `docker-compose.yml`, and test the full flow.
  - Write `README.md`, answer the theoretical questions, and record the demo video.



