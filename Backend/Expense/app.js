import express from "express"
import db from "./db/db.js";
import expenseRoute from "./routes/expense.route.js"
import cors from "cors"
import cookieParser from "cookie-parser";
const app=express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173', // Your frontend URL
  credentials:true,
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
app.use("/api",expenseRoute);

export default app;