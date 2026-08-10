#  Student Record Management System



A full-stack **Student Record Management System** built using the **MERN stack**. The application provides secure user authentication, student record management, search and filtering, and dashboard analytics.



##  Features



###  Authentication



* User registration

* User login

* JWT-based authentication

* Protected routes

* Current user authentication

* Role support for users



###  Student Management



* Add new students

* View student records

* Edit student information

* Delete student records

* Search students by name or email

* Filter students by:



&#x20; * Course

&#x20; * Status

&#x20; * Year

&#x20; * Grade

* Sort students by:



&#x20; * Name

&#x20; * Marks

&#x20; * Created date



###  Dashboard \& Analytics



The dashboard provides:



* Total number of students

* Active students

* Inactive students

* Graduated students

* Students grouped by course

* Students grouped by grade

* Students grouped by gender

* Average marks

* Highest marks

* Lowest marks

* Recently added students

* Monthly enrollment statistics for the last 6 months



###  Automatic Grade Calculation



Student grades are automatically calculated based on marks:



| Marks  | Grade |

| ------ | ----- |

| 90100 | A+    |

| 8089  | A     |

| 7079  | B+    |

| 6069  | B     |

| 5059  | C     |

| 4049  | D     |

| 139   | F     |

| 0      | N/A   |



##  Technologies Used



### Frontend



* React.js

* React Router

* React Hot Toast

* CSS



### Backend



* Node.js

* Express.js

* MongoDB

* Mongoose

* JSON Web Token (JWT)

* bcrypt/password hashing

* CORS

* dotenv



##  Project Structure



```text

student-record-management-system/



 backend/

    config/

    middleware/

       auth.js

    models/

       Student.js

       User.js

    routes/

       auth.js

       dashboard.js

       students.js

    package.json

    server.js



 frontend/

    public/

       index.html

    src/

       components/

          Layout.js

       context/

          AuthContext.js

       pages/

          AddStudent.js

          Dashboard.js

          EditStudent.js

          Login.js

          Register.js

          Students.js

       App.js

       App.css

       index.js

    package.json



 Screenshots/

    add-student.png

    analytics.png

    dashboard.png

    students.png



 .gitignore

 INSTRUCTIONS.md

```



##  API Endpoints



### Authentication



| Method | Endpoint             | Description                    |

| ------ | -------------------- | ------------------------------ |

| POST   | `/api/auth/register` | Register a new user            |

| POST   | `/api/auth/login`    | Login user                     |

| GET    | `/api/auth/me`       | Get current authenticated user |



### Students



| Method | Endpoint            | Description          |

| ------ | ------------------- | -------------------- |

| GET    | `/api/students`     | Get all students     |

| GET    | `/api/students/:id` | Get a single student |

| POST   | `/api/students`     | Create a student     |

| PUT    | `/api/students/:id` | Update a student     |

| DELETE | `/api/students/:id` | Delete a student     |



### Dashboard



| Method | Endpoint         | Description                            |

| ------ | ---------------- | -------------------------------------- |

| GET    | `/api/dashboard` | Get dashboard statistics and analytics |



Student and dashboard routes require JWT authentication.



##  Installation



### 1. Clone the repository



```bash

git clone https://github.com/gayathrikrishnacodes/student-record-management-system.git

```



```bash

cd student-record-management-system

```



### 2. Install backend dependencies



```bash

cd backend

npm install

```



### 3. Configure environment variables



Create a `.env` file inside the `backend` folder:



```env

PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

JWT_EXPIRE=7d

```



Do not commit the `.env` file to GitHub.



### 4. Start the backend



```bash

npm start

```



The backend will run on:



```text

http://localhost:5000

```



### 5. Install frontend dependencies



Open another terminal:



```bash

cd frontend

npm install

```



### 6. Start the frontend



```bash

npm start

```



The React application will normally run on:



```text

http://localhost:3000

```



##  Screenshots



### Dashboard



!\[Dashboard](Screenshots/dashboard.png)



### Student Records



!\[Students](Screenshots/students.png)



### Add Student



!\[Add Student](Screenshots/add-student.png)



### Analytics



!\[Analytics](Screenshots/analytics.png)



##  Security



The application uses:



* JWT authentication

* Protected API routes

* Protected frontend routes

* Password hashing

* Environment variables for sensitive configuration

* `.gitignore` to prevent sensitive files such as `.env` from being committed



##  Purpose



This project was developed to practice and demonstrate full-stack web development concepts including:



* React frontend development

* REST API development

* Node.js and Express

* MongoDB database integration

* Mongoose models

* Authentication and authorization

* CRUD operations

* API integration

* Data filtering and sorting

* Dashboard analytics

* Git and GitHub



##  Author



**Gayathri Krishna**



GitHub:

https://github.com/gayathrikrishnacodes



##  Future Improvements



Possible future improvements include:



* Pagination for large student datasets

* More advanced role-based permissions

* Export student records

* Profile management

* Improved form validation

* Deployment to a cloud platform

* Automated testing




