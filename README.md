# Node Auth & User Management (Express + Sequelize + MySQL)

A complete authentication & user management boilerplate built using:
- **Node.js + Express**
- **Sequelize ORM**
- **MySQL**
- **JWT Access & Refresh Tokens**
- **Swagger API Documentation**

This project includes registration, login, refresh tokens, forgot/reset password, protected routes, email stub, and Swagger docs.

---

## 🚀 Features
- User registration & login
- Password hashing using bcrypt
- Access token + refresh token rotation
- Forgot password + reset password workflow
- Protected `/me` route
- JWT-based auth middleware
- Swagger UI documentation at `/api/docs`
- Email sending stub (replace with real SMTP provider)
- Sync-based DB table creation (no migrations)

---

## 📦 Installation
```bash
npm install
```

---

## 🛠 Environment Setup
Create `.env` based on `.env.example`:
```env
PORT=4000
DATABASE_URL=mysql://root:@localhost:3306/auth_user
JWT_SECRET=your_random_jwt_secret
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_EXPIRES_IN=7d
EMAIL_FROM=no-reply@example.com
FRONTEND_URL=http://localhost:3000
```
Make sure the database exists. Example:
```sql
CREATE DATABASE auth_user;
```

---

## ▶️ Run the Project
```bash
npm run dev
```
Server starts at:
```
http://localhost:4000
```

---

## 📚 Swagger Documentation
After starting server, open:
```
http://localhost:4000/api/docs
```
Use the **Authorize** button to paste your JWT token:
```
Bearer <your_access_token>
```
Swagger now correctly sends Authorization headers.

---

## 🗂 Project Structure
```
src/
  controllers/
  routes/
  middleware/
  models/
  db/
  utils/
  docs/
```

---

## 🔐 Authentication Flow
### 1. Register
POST `/api/auth/register`

### 2. Login
POST `/api/auth/login`
→ receive `accessToken` + `refreshToken`

### 3. Access Protected Routes
Use header:
```
Authorization: Bearer <token>
```

### 4. Refresh Token
POST `/api/auth/refresh`
→ receive new tokens

### 5. Forgot Password
POST `/api/auth/forgot-password`

### 6. Reset Password
POST `/api/auth/reset-password`

---

## 🧪 Testing Routes (Example)
Register:
```json
{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User"
}
```

Login:
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

---

## ⚙ Database (SYNC mode)
This project currently uses:
```js
await sequelize.sync();
```
which automatically creates tables.  
**Note:** For production, switch to migrations.

---

## 🧩 Future Improvements
- Replace sync with migrations
- Email verification flow
- Store refresh tokens in DB
- Add role-based access control (RBAC)
- Add rate limiting
- Add input validation (Joi / express-validator)
- Optionally add 2FA (TOTP)

---

## 🧑‍💻 Contributing

Contributions welcome — feel free to open issues or PRs. Suggested improvements:

Feel free to fork this project and submit pull requests.
Suggestions and improvements are always welcome!

---

## 📜 License

This project is open-source under the [MIT License](LICENSE).

---

**Built with ❤️ using Node.js.**