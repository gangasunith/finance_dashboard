#  Finance Dashboard Backend

Finance Dashboard Backend System | Node.js, Express, MongoDB

• Developed a secure backend system for managing financial records with role-based access control (RBAC) supporting Viewer, Analyst, and Admin roles  
• Implemented JWT-based authentication and authorization to ensure secure API access  
• Designed and built RESTful APIs for financial record management including CRUD operations and dynamic filtering  
• Built dashboard analytics APIs to calculate total income, expenses, net balance, and category-wise insights using MongoDB aggregation pipelines  
• Ensured multi-user data isolation by linking records to authenticated users  
• Applied input validation, error handling, and middleware-based architecture for maintainability and scalability  
---

## 🧰 Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication

---

## 🔐 Features

### Authentication
- User registration & login
- JWT-based authentication

### Role-Based Access Control
- Viewer: Read-only access
- Analyst: Read + analytics
- Admin: Full access

### Financial Records
- Create, update, delete records
- Filter by type, category, and date

### Dashboard APIs
- Total income & expenses
- Net balance
- Category-wise aggregation
- Monthly trends

---

## 📡 API Endpoints

### Auth
POST /api/auth/register  
POST /api/auth/login  

### Records
GET /api/records  
POST /api/records  
PUT /api/records/:id  
DELETE /api/records/:id  

### Dashboard
GET /api/dashboard/summary  
GET /api/dashboard/category  
GET /api/dashboard/monthly  

---

## ⚙️ Setup

```bash
npm install
npm run dev