🎓 TSA – Student Management System

A modern full-stack Student Management System built using React + TypeScript, Node.js, Express, and MySQL.
This project demonstrates real-world CRUD operations, REST API design, database integration, and clean frontend–backend separation.

💡 Designed as a portfolio project to showcase full-stack development skills.






Features

➕ Add new students (Name & Email)

📋 View all registered students

❌ Delete students

🌐 REST API using Express

🗄️ MySQL database integration

🔒 Environment variable support using dotenv

⚡ Type-safe frontend with TypeScript






🔗 Live Demo

🚧 Coming soon (deployment planned)






🛠️ Tech Stack
Frontend
.javascript

.React

.TypeScript

.Axios





Backend

.Node.js

.Express.js

.MySQL (mysql2)

.dotenv

.CORS





Tools

Git & GitHub

VS Code

Postman







📁 Project Structure

TSA/
│
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── students.js
│   │   ├── db.js
│   │   └── app.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   └── App.tsx
│   └── package.json
│
└── README.md






⚙️ Environment Configuration

Create a .env file inside the backend directory:
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tsa_students





🗄️ Database Setup
CREATE DATABASE tsa_students;

USE tsa_students;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL
);




▶️ How to Run Locally
1️⃣ Clone the Repository
git clone [git@github.com:YOUR_GITHUB_USERNAME/TSA.git](https://github.com/ReganLema/TSA.git)
cd TSA



2️⃣ Start Backend
cd backend
npm install
node src/app.js

Backend runs on:
http://localhost:5000





3️⃣ Start Frontend
cd frontend
npm install
npm start

Frontend runs on:
http://localhost:3000



API Endpoints

| Method | Endpoint            | Description        |
| ------ | ------------------- | ------------------ |
| GET    | `/api/students`     | Fetch all students |
| POST   | `/api/students`     | Add a new student  |
| DELETE | `/api/students/:id` | Delete a student   |






What This Project Demonstrates

Clean REST API design

Frontend ↔ Backend communication

MySQL CRUD operations

Environment-based security

TypeScript state typing

Real-world project structure

GitHub workflow & version control






Future Improvements

✏️ Edit student details

🔍 Search & filter students

⏳ Loading & error states

🔐 Authentication (JWT)

☁️ Cloud deployment (Render / Railway)

📘 API documentation (Swagger)






👨‍💻 Author

REGAN
🎓 IT Graduate
💻 Full-Stack Developer
🌍 Tanzania

Passionate about building scalable web applications and backend systems.





📜 License

This project is open-source and available for learning and educational purposes.



