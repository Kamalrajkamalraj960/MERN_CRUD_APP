📌 MERN CRUD Application
A full-stack MERN (MongoDB, Express, React, Node.js) CRUD application that allows users to:

➕ Create a user
📖 View all users
✏️ Update user details
❌ Delete a user 
This project demonstrates full frontend + backend integration using REST APIs.

🚀 Tech Stack
🔹 Frontend
React (Vite)
React Router DOM
Axios
Bootstrap
CSS

🔹 Backend
Node.js
Express.js
MongoDB
Mongoose
CORS
Nodemon

📂 Project Structure
MERN_CRUD_APP/
│
├── client/              # React Frontend (Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Users.jsx
│   │   ├── CreateUser.jsx
│   │   ├── Update.jsx
│   │   └── ...
│   └── package.json
│
├── server/              # Node + Express Backend
│   ├── models/
│   │   └── Users.js
│   ├── index.js
│   └── package.json
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone <your-repo-url>
cd MERN_CRUD_APP
🔹 Backend Setup
Go to server folder
cd server
Install dependencies
npm install
Start MongoDB
Make sure MongoDB is running locally:
mongodb://127.0.0.1:27017/crud

Start backend server
npm start

Server will run on:
http://localhost:3001

🔹 Frontend Setup
Open new terminal
cd client
Install dependencies
npm install
Start frontend
npm run dev


Frontend runs on:
http://localhost:5173

🔌 API Endpoints
Method	Endpoint	Description
POST	/createUser	Create new user
GET	/getUsers	Get all users
GET	/getUser/:id	Get single user
PUT	/updateUser/:id	Update user
DELETE	/deleteUser/:id	Delete user
🗄 Database Schema
{
  name: String,
  email: String (unique),
  age: Number
}

🔥 Features
Full CRUD functionality
Unique email validation
Error handling
Form validation
REST API integration
Responsive UI
Clean folder structure

🛡 Error Handling
Invalid MongoDB ObjectId check
Duplicate email protection
User not found handling
Server error responses