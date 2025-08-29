import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";
import queryRoute from "./route/query.route.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: '*', // Allow all origins for now
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
    credentials: true,
    optionsSuccessStatus: 200
}));

app.options('*', cors());
app.use(express.json());

// Config
const PORT = process.env.PORT || 4000;
   // ✅ Corrected variable name
const URI = process.env.MongoDBURI;  // Match variable name exactly

// Connect to MongoDB
mongoose.connect(URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Root route for testing
app.get('/', (req, res) => {
    res.send('BookStore API is running 🚀');
});

// Routes
app.use("/book", bookRoute);
app.use("/user", userRoute);
app.use("/query", queryRoute);

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
