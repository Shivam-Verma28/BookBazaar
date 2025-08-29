📚 BookBazaar

BookBazaar is a MERN Stack Project for managing books, users, and queries. It includes a React frontend and a Node.js + Express backend with MongoDB integration.

🚀 Features

User authentication & management

Browse and manage books

Submit and handle user queries

REST API with Express

MongoDB for database storage

Fully responsive frontend

🛠️ Tech Stack

Frontend: React + Vite

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ODM)

Other: dotenv, cors

📂 Project Structure
BookBazaar/
│
├── backend/             # Backend (Node + Express)
│   ├── route/           # Routes (book, user, query)
│   ├── index.js         # Server entry point
│   └── .env             # Environment variables
│
├── frontend/            # Frontend (React + Vite)
│   ├── src/             # React components
│   ├── public/          # Static files
│   └── vite.config.js   # Vite config
│
└── README.md

⚙️ Setup Instructions
1. Clone the Repository
git clone https://github.com/your-username/BookBazaar.git
cd BookBazaar

2. Setup Backend
cd backend
npm install


Create a .env file in backend/:

PORT=4000
MongoDBURI=your-mongodb-uri


Start backend:

npm run dev

3. Setup Frontend
cd ../frontend
npm install
npm run dev