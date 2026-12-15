# 💰 ExpenseFlow – Personal Expense Tracker

ExpenseFlow is a full-stack expense tracking application designed to help users manage their daily expenses, monitor spending habits, and understand their financial activity through an interactive dashboard.

## 🌟 Features

- **User Authentication:** Secure registration and login using JWT.
- **Dashboard:** View an overview of your spending activity.
- **Add Expenses:** Record expenses with title, amount, category, date, and description.
- **Edit Expenses:** Update previously recorded transactions.
- **Delete Expenses:** Remove unwanted expense records.
- **Expense Categories:** Organize expenses by category.
- **Spending Statistics:** View total expenses, current month's spending, transaction count, and average expense.
- **User-specific Data:** Each user can access their own expense records.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Routing | React Router DOM |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| API Communication | Fetch API |
| Deployment | Render / Vercel (configure as applicable) |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
expense-tracker/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Dashboard.css
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── server.js
│
├── models/
│   ├── Expense.js
│   └── User.js
│
├── routes/
│   ├── auth.js
│   └── expenses.js
│
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Amulyarao7/expense-tracker.git
cd expense-tracker
```

### 2. Configure the backend

Install backend dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
```

Start the backend server:

```bash
node middleware/server.js
```

The backend will run on port `5001` by default.

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5001
```

For production, replace this with your deployed backend URL.

### 4. Run the frontend

```bash
npm run dev
```

Open the application at:

```text
http://localhost:5173
```

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |

### Expense Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Retrieve user expenses |
| GET | `/api/expenses/:id` | Retrieve a specific expense |
| POST | `/api/expenses` | Create an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

Expense endpoints require a valid JWT access token.

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for user authentication.
- Protected expense routes use authentication middleware.
- Expense records are associated with individual users.
- Environment variables are used for database and authentication secrets.

**Important:** Never commit `.env` files, database credentials, or JWT secrets to GitHub.

## 🚀 Future Improvements

- Monthly and yearly spending reports.
- Interactive charts and visual analytics.
- Budget planning and spending limits.
- Export expenses to CSV or PDF.
- Search and filter transactions.
- Improved mobile responsiveness.
- Recurring expense tracking.

## 👩‍💻 Author

**Amulya Sagi**

- GitHub: https://github.com/Amulyarao7
- Portfolio: https://portfolio-frontend-rose-one.vercel.app/

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with ❤️ by Amulya Sagi**
