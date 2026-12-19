# 🌈 KidoLearn

KidoLearn is a fun learning website for kids. Children can learn alphabets, numbers, colors, shapes and animals, take short quizzes, and earn stars. An admin can manage all the content from an admin panel.

Built with the **MERN stack** (MongoDB, Express, React, Node.js).

## ✨ Features

### For users
- Signup and login (passwords are hashed, login uses JWT)
- Browse categories and read lessons
- Take a quiz for each category
- Get stars based on the score
  - All correct: ⭐⭐⭐
  - Half or more correct: ⭐⭐
  - Less than half (but above 0): ⭐
- **My Progress** page with all past scores, dates and total stars

### For admin
- Add, edit and delete **categories**, **lessons** and **quiz questions**
- **View Quiz** shows all questions with the correct answers highlighted
- Admin cannot take quizzes and has no progress or scores (enforced on both frontend and backend)

## 🛠️ Tech Stack

| Part | Technology |
|---|---|
| Frontend | React, Vite, React Router, Bootstrap |
| Backend | Node.js, Express |
| Database | MongoDB with Mongoose |
| Auth | JWT, bcryptjs |

## 📁 Project Structure

```
KidoLearn/
├── src/                  # React frontend
│   ├── components/       # Navbar, Footer, admin tabs
│   └── pages/            # Home, Categories, Lessons, Quiz, Progress, Admin, Login, Signup
├── backend/              # Express API
│   ├── models/           # User, Category, Lesson, Question, Result
│   ├── routes/           # auth, categories, lessons, questions, results
│   ├── middleware/       # auth.js (verifyToken, isAdmin)
│   ├── seed.js           # fills the database with lessons and questions
│   ├── seedData.js       # the seed content
│   └── makeAdmin.js      # makes a user an admin
├── index.html
└── package.json
```

## 🚀 Getting Started

### Requirements
- [Node.js](https://nodejs.org/) (v18 or newer)
- A MongoDB database (local MongoDB or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone the project

```bash
git clone https://github.com/Aresha-Khalid072/KidoLearn.git
cd KidoLearn
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a file named `.env` inside the `backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_secret
```

> ⚠️ Never commit the `.env` file. It is already listed in `.gitignore`.

Add the starting data (categories, lessons, quiz questions):

```bash
node seed.js
```

Start the server:

```bash
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Set up the frontend

Open a new terminal in the project root:

```bash
npm install
npm run dev
```

The website opens on the address Vite shows (usually `http://localhost:5173`).

> The frontend calls the API at `http://localhost:5000`, so keep `PORT=5000` in your `.env`.

## 👑 Creating an Admin

1. Signup on the website with a normal account.
2. In the `backend` folder run:

```bash
node makeAdmin.js your@email.com
```

3. Logout and login again. Now you will see the **Admin** link.

To make someone a normal user again:

```bash
node makeAdmin.js your@email.com user
```

## 🔌 API Overview

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/api/auth/signup` | Public | Create an account |
| POST | `/api/auth/login` | Public | Login and get a token |
| GET | `/api/categories` | Public | All categories |
| GET | `/api/lessons/category/:id` | Public | Lessons of a category |
| GET | `/api/questions/category/:id` | Public | Quiz questions of a category |
| POST / PUT / DELETE | `/api/categories`, `/api/lessons`, `/api/questions` | Admin | Manage content |
| POST | `/api/results` | User | Save a quiz score |
| GET | `/api/results/my` | User | My scores |

## 📜 Scripts

**Frontend (project root)**

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production |
| `npm run lint` | Run Oxlint |

**Backend (`backend` folder)**

| Command | What it does |
|---|---|
| `npm run dev` | Start the server with nodemon |
| `node seed.js` | Add or refresh lessons and questions |
| `node makeAdmin.js <email>` | Make a user an admin |

## 🔒 Roles at a glance

| | User | Admin |
|---|---|---|
| Learn lessons | ✅ | ✅ |
| Take quizzes | ✅ | ❌ (can only view) |
| Save scores and see progress | ✅ | ❌ |
| Manage content | ❌ | ✅ |

## 🔮 Future Ideas
- Check quiz answers on the server so scores cannot be faked
- Forgot password and email verification
- More categories and a leaderboard

## 👩‍💻 Author

Made by **Aresha Khalid** as a university Advanced Web Development (AWD) project.