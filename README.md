# 🏦 Bank Ledger

A modern, secure banking ledger application built with **Node.js** and **MongoDB**. Manage accounts, track transactions, and experience seamless financial operations with robust authentication and real-time updates.

---

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based authentication with encrypted passwords (bcryptjs)
- 💼 **Account Management** - Create and manage multiple bank accounts
- 💰 **Transaction Tracking** - Record and monitor all financial transactions
- 📧 **Email Notifications** - Automated email alerts via Nodemailer
- 🍪 **Session Management** - Persistent sessions with cookie-parser
- 🗄️ **MongoDB Integration** - Scalable database for ledger management
- 🚀 **Development Ready** - Hot-reload support with Nodemon

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Express.js** | Web framework for Node.js |
| **MongoDB** | NoSQL database |
| **Mongoose** | ODM for MongoDB |
| **JWT** | Secure authentication |
| **bcryptjs** | Password encryption |
| **Nodemailer** | Email notifications |
| **Cookie-Parser** | Session management |
| **Dotenv** | Environment variables |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14+)
- **npm** or **yarn**
- **MongoDB** (local or cloud instance)

---

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/aryan-chopra-dev/Bank_Ledger.git
cd Bank_Ledger
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_SERVICE=your_email_service
EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
```

### 4. Start the Server

**Development Mode** (with auto-reload):
```bash
npm run dev
```

**Production Mode**:
```bash
npm start
```

The server will start on `http://localhost:3000`

---

## 📁 Project Structure

```
Bank_Ledger/
├── src/
│   ├── app.js           # Express app configuration
│   ├── config/
│   │   └── db.js        # MongoDB connection
│   ├── routes/          # API endpoints
│   ├── controllers/      # Business logic
│   ├── models/          # Database schemas
│   └── middleware/      # Custom middleware
├── server.js            # Server entry point
├── package.json         # Dependencies
└── .env                 # Environment variables
```

---

## 🔗 API Endpoints

### Authentication
- `POST /auth/register` - Create new account
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

### Accounts
- `GET /accounts` - List all accounts
- `POST /accounts` - Create new account
- `GET /accounts/:id` - Get account details

### Transactions
- `GET /transactions` - List transactions
- `POST /transactions` - Create new transaction
- `GET /transactions/:id` - Get transaction details

---

## 🔒 Security Features

✅ Password encryption with bcryptjs  
✅ JWT token-based authentication  
✅ Secure environment variable management  
✅ Session cookies with HttpOnly flag  
✅ MongoDB injection prevention with Mongoose  

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the **ISC License** - see the LICENSE file for details.

---

## 💡 Future Enhancements

- [ ] Advanced analytics and reporting
- [ ] Multi-currency support
- [ ] Transaction filters and search
- [ ] Admin dashboard
- [ ] API rate limiting
- [ ] Two-factor authentication
- [ ] Audit logging

---

## 🙋 Support & Contact

For questions, issues, or suggestions, please:
- Open an [Issue](https://github.com/aryan-chopra-dev/Bank_Ledger/issues)
- Contact: [@aryan-chopra-dev](https://github.com/aryan-chopra-dev)

---

## 📊 Project Stats

- **Language**: JavaScript
- **Framework**: Express.js
- **Database**: MongoDB
- **Version**: 1.0.0

---

**Made with ❤️ by [aryan-chopra-dev](https://github.com/aryan-chopra-dev)**
