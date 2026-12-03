# BANKORA – Digital Banking Portal

BANKORA is a full-stack digital banking application developed using **React, Spring Boot, REST API, JPA/Hibernate, and MySQL**. The application allows users to create and manage their accounts, perform basic banking operations, and view their transaction history.

## Features

- User Registration
- User Login
- Automatic Account Number Generation
- Account Dashboard
- View Account Details and Balance
- Deposit Money
- Withdraw Money
- Insufficient Balance Validation
- Transaction History
- Logout

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Java
- Spring Boot
- REST API
- JPA / Hibernate
- Maven

**Database**
- MySQL

## Project Architecture

```text
React Frontend
      ↓
Spring Boot REST API
      ↓
JPA / Hibernate
      ↓
MySQL Database
```

## Project Structure

```text
BANKORA-Digital-Banking-Portal/
│
├── backend/
├── frontend/
├── bank_db.sql
└── .gitignore
```

## Database Setup

Create the database in MySQL:

```sql
CREATE DATABASE bank_db;
```

Configure your MySQL credentials in:

```text
backend/src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bank_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

## How to Run

### Backend

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Backend runs on:

```text
http://localhost:8080
```

### Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal.

## API Endpoints

### Authentication

```text
POST /api/auth/register
POST /api/auth/login
```

### Account

```text
GET  /api/accounts/{id}
GET  /api/accounts/{id}/transactions
POST /api/accounts/{id}/deposit
POST /api/accounts/{id}/withdraw
```

## Author

**Aryan Rathore**

## Project Type

**Major Project – Full-Stack Web Application**
