import express from 'express';
import dotenv from 'dotenv';
import database from './Config/db.js';
import userRouter from './Routers/userRouter.js';
import recipeRouter from './Routers/recipeRouter.js';
import cors from 'cors';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(express.json());

// ✅ Proper CORS Setup
app.use(cors({
    origin: true,   // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.get('/', (req, res) => {
    res.send("Hi");
});

// Routes
app.use('/api/user', userRouter);
app.use('/api/recipe', recipeRouter);

// Connect Database
database();

// Start Server
app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});
