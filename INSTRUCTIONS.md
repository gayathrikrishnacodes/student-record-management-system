# 🎓 EduManage — Student Record Management System
## Complete Setup & Run Instructions

---

## 📁 Project Structure

```
student-management/
├── backend/
│   ├── models/
│   │   ├── User.js          ← User authentication model
│   │   └── Student.js       ← Student data model
│   ├── routes/
│   │   ├── auth.js          ← Login & Register APIs
│   │   ├── students.js      ← CRUD APIs for students
│   │   └── dashboard.js     ← Dashboard stats API
│   ├── middleware/
│   │   └── auth.js          ← JWT protection middleware
│   ├── .env                 ← Environment variables
│   ├── server.js            ← Main Express server
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── context/
    │   │   └── AuthContext.js   ← Global auth state
    │   ├── components/
    │   │   └── Layout.js        ← Sidebar layout
    │   ├── pages/
    │   │   ├── Login.js         ← Login page
    │   │   ├── Register.js      ← Register page
    │   │   ├── Dashboard.js     ← Dashboard with charts
    │   │   ├── Students.js      ← Students list + search
    │   │   ├── AddStudent.js    ← Add student form
    │   │   └── EditStudent.js   ← Edit student form
    │   ├── App.js               ← Routes & app entry
    │   ├── App.css              ← Global styles
    │   └── index.js             ← React entry point
    └── package.json
```

---

## ⚙️ STEP 1 — Install Prerequisites

Make sure these are installed on your computer:

| Tool | Download Link |
|------|--------------|
| Node.js (v18+) | https://nodejs.org |
| MongoDB Community | https://www.mongodb.com/try/download/community |
| VS Code | https://code.visualstudio.com |
| Git | https://git-scm.com |

---

## 🗄️ STEP 2 — Start MongoDB

### On Windows:
```bash
# MongoDB runs as a service automatically after installation
# Or start manually:
net start MongoDB
```

### On Mac:
```bash
brew services start mongodb-community
```

### On Linux:
```bash
sudo systemctl start mongod
```

✅ Verify MongoDB is running:
```bash
mongosh
# You should see the MongoDB shell prompt
```

---

## 🔧 STEP 3 — Setup Backend

Open a terminal and run:

```bash
# 1. Navigate to backend folder
cd student-management/backend

# 2. Install dependencies
npm install

# 3. The .env file is already created with these values:
#    PORT=5000
#    MONGO_URI=mongodb://localhost:27017/studentmanagement
#    JWT_SECRET=your_super_secret_jwt_key_here_change_this
#    JWT_EXPIRE=7d

# 4. Start the backend server
npm run dev
```

✅ You should see:
```
MongoDB Connected Successfully
Server running on port 5000
```

---

## 💻 STEP 4 — Setup Frontend

Open a NEW terminal and run:

```bash
# 1. Navigate to frontend folder
cd student-management/frontend

# 2. Install dependencies
npm install

# 3. Start the React app
npm start
```

✅ Browser will automatically open at:
```
http://localhost:3000
```

---

## 🚀 STEP 5 — Using the Application

### First Time Setup:
1. Go to `http://localhost:3000/register`
2. Create your admin account
3. Login with your credentials
4. You will be redirected to the Dashboard

### Features Available:
| Feature | How to Use |
|---------|-----------|
| 📊 Dashboard | View stats, charts, recent students |
| 🎓 View Students | Click "Students" in sidebar |
| 🔍 Search | Type in search box on Students page |
| 🔎 Filter | Use Course / Status / Year dropdowns |
| ➕ Add Student | Click "Add Student" button |
| ✏️ Edit Student | Click Edit button on any student row |
| 🗑️ Delete Student | Click Delete button on any student row |

---

## 🌐 API Endpoints Reference

### Auth Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Student Routes (All Protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get single student |
| POST | /api/students | Create student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

### Dashboard Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard | Get all stats & charts data |

---

## 🔐 How JWT Works in This Project

```
1. User logs in → POST /api/auth/login
2. Server generates JWT token
3. Token stored in localStorage
4. Every API request sends: Authorization: Bearer <token>
5. Backend middleware verifies token
6. If valid → access granted
7. If invalid/expired → 401 Unauthorized
```

---

## 📊 Dashboard Features

- **Total Students** — count of all records
- **Active Students** — currently enrolled
- **Graduated Students** — completed course
- **Average Marks** — across all students
- **Students by Course** — bar chart
- **Gender Distribution** — pie chart
- **Monthly Enrollment** — line chart
- **Grade Distribution** — bar chart
- **Recent Students** — last 5 added

---

## 🛠️ Technologies Used

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | JavaScript runtime |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| JWT | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment variables |
| cors | Cross-origin requests |

### Frontend
| Technology | Purpose |
|-----------|---------|
| React.js | UI library |
| React Router | Page navigation |
| Axios | API calls |
| Recharts | Charts & graphs |
| React Hot Toast | Notifications |
| Context API | Global state |

---

## ❗ Common Issues & Fixes

### Issue: MongoDB not connecting
```bash
# Make sure MongoDB is running
sudo systemctl start mongod   # Linux
brew services start mongodb-community  # Mac
```

### Issue: Port 5000 already in use
```bash
# Change PORT in backend/.env
PORT=5001
```

### Issue: CORS error
```bash
# Make sure backend is running on port 5000
# Frontend proxy in package.json points to http://localhost:5000
```

### Issue: npm install fails
```bash
# Clear cache and retry
npm cache clean --force
npm install
```

---

## 🚀 Deploy on Vercel (Frontend)

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Build the React app
cd frontend
npm run build

# 3. Deploy
vercel --prod
```

## 🚀 Deploy Backend on Render

1. Push code to GitHub
2. Go to https://render.com
3. New Web Service → Connect GitHub repo
4. Set Root Directory to `backend`
5. Add Environment Variables from .env
6. Deploy!

---

## 💡 Interview Talking Points

When asked about this project in interviews, mention:

✅ "I built a full-stack MERN application with JWT authentication"
✅ "Implemented CRUD operations with REST APIs using Express.js"
✅ "Used MongoDB with Mongoose for database management"
✅ "Built an interactive dashboard with Recharts for data visualization"
✅ "Implemented search and filter functionality on the frontend"
✅ "Used React Context API for global state management"
✅ "Protected all routes with JWT middleware"
✅ "Deployed the frontend on Vercel"

---

Built with ❤️ by Gayathri Krishna
