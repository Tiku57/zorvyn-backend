# Zorvyn FinTech - Finance Data Processing API

A robust backend service designed for a finance dashboard system. It handles financial records management, role-based access control (RBAC), and provides aggregated dashboard analytics.

**Author:** Aaditya Sattawan

---

## 🚀 Tech Stack

- **Framework:** Node.js with Express.js  
- **Database:** PostgreSQL (via Neon.tech)  
- **ORM:** Prisma  
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs  

---

## 🔐 Features & Access Control

The system implements strict **Role-Based Access Control (RBAC)** with three tiers:

- **ADMIN**
  - Full access
  - Can create and delete records
  - Can view records
  - Can view dashboard summaries

- **ANALYST**
  - Read-only analytical access
  - Can view records
  - Can view dashboard summaries

- **VIEWER**
  - Restricted access
  - Can only view records

---

## ⚙️ Local Setup Instructions

### 1. Clone the repository & install dependencies

```bash
npm install
```

2. Configure Environment Variables

Create a .env file in the root directory and add:
```
DATABASE_URL="your_postgresql_connection_string"
PORT=8080
JWT_SECRET="your_secure_jwt_secret"
```

3. Initialize the Database
```
npx prisma db push
npx prisma generate
```

4. Run the Server
```
npm run dev
```
```
The server will start on http://localhost:8080
```

## 📡 API Endpoints

### 🔑 Authentication

#### POST `/api/auth/register`
- **Description:** Register a new user  
- **Access:** Public  

#### POST `/api/auth/login`
- **Description:** Authenticate user and receive JWT  
- **Access:** Public  

---

### 💰 Financial Records

#### POST `/api/records`
- **Description:** Create a new financial record  
- **Access:** ADMIN  

#### GET `/api/records`
- **Description:** Get records  
- **Query Filters:** `type`, `category`, `startDate`, `endDate`  
- **Access:** ADMIN, ANALYST, VIEWER  

#### DELETE `/api/records/:id`
- **Description:** Delete a specific record by ID  
- **Access:** ADMIN  

---

### 📊 Dashboard

#### GET `/api/dashboard/summary`
- **Description:** Get aggregated totals (income/expenses) and category breakdowns  
- **Access:** ADMIN, ANALYST  

---

## 🧠 Technical Decisions & Trade-offs

### 📌 PostgreSQL over NoSQL
Financial data requires strict **ACID compliance**, strong data integrity, and structured relationships.  
PostgreSQL was chosen over MongoDB to ensure transactional reliability, which is critical for FinTech applications.

---

### 📌 Database-Level Aggregation
Dashboard calculations (like total income and expenses) are performed at the **database level** using Prisma `groupBy`.

This reduces:
- Server memory usage  
- Network payload size  
- Improves scalability  

---

### 📌 Stateless Authentication
JWT-based authentication keeps the API **stateless**.  

RBAC logic is handled via custom middleware to maintain:
- Clean controllers  
- Modular architecture  
- Strong security  

---

### 📌 Port Configuration
The application runs on **port 8080** by default to avoid conflicts with common development ports.

---

## 🛠️ Future Improvements

- Refresh tokens for better session handling  
- Rate limiting & API throttling  
- Advanced analytics (monthly trends, forecasts)  
- Docker containerization  

## 👨‍💻 Author

Created by Aaditya Sattawan
