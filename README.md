# Domain-Driven Design (DDD) Example: Order Management System

This project demonstrates a Domain-Driven Design (DDD) architecture for a simple order management system. It separates concerns into layers: Domain, Application, Infrastructure, and Presentation (API/Frontend).

## Architecture Overview

The architecture follows DDD principles with clean separation:
- **Domain Layer**: Core business logic and rules.
- **Application Layer**: Orchestrates domain objects for use cases.
- **Infrastructure Layer**: Handles external dependencies (e.g., databases, APIs).
- **Presentation Layer**: API endpoints and frontend UI.

## Domain Model

The domain model represents the core entities and value objects in the system.

![Domain](image.png)

## How to Run

### Backend Setup
1. Navigate to the backend/ directory:
```bash
cd backend
```
2. Install dependencies:
```bash
npm install
```
3. Start the backend server:
```bash
npm run dev
```